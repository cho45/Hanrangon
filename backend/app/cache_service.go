package app

import (
	"context"
	"database/sql"
	"fmt"
	"log"
	"strconv"
	"sync/atomic"
	"time"

	"github.com/cho45/hanrangon/backend/model"
	"github.com/cho45/hanrangon/backend/model/cachedb"
)

const (
	defaultCacheCleanupBatchSize = 200
	defaultCacheCleanupInterval  = 50 * time.Millisecond
	maxCacheCleanupRetries       = 5
	cacheCleanupErrorBackoff     = 500 * time.Millisecond
)

// CacheService はページキャッシュを管理するサービス
type CacheService struct {
	db              *model.Database[cachedb.Querier]
	generation      atomic.Int64
	cleanupNotify   chan struct{}
	cleanupBatch    int64
	cleanupInterval time.Duration
}

// NewCacheService は CacheService を生成
func NewCacheService(db *model.Database[cachedb.Querier]) *CacheService {
	return &CacheService{
		db:              db,
		cleanupNotify:   make(chan struct{}, 1),
		cleanupBatch:    defaultCacheCleanupBatchSize,
		cleanupInterval: defaultCacheCleanupInterval,
	}
}

// Generation は現在有効なキャッシュ世代を返す
func (s *CacheService) Generation() int64 {
	return s.generation.Load()
}

func (s *CacheService) storeMaxGeneration(gen int64) {
	for {
		cur := s.generation.Load()
		if gen <= cur {
			return
		}
		if s.generation.CompareAndSwap(cur, gen) {
			return
		}
	}
}

func (s *CacheService) readGeneration(ctx context.Context, q cachedb.Querier) (int64, error) {
	val, err := q.GetMetadata(ctx, "generation")
	if err != nil {
		if err == sql.ErrNoRows {
			return 0, nil
		}
		return 0, fmt.Errorf("failed to get generation metadata: %w", err)
	}
	gen, err := strconv.ParseInt(val, 10, 64)
	if err != nil {
		return 0, fmt.Errorf("failed to parse generation metadata %q: %w", val, err)
	}
	return gen, nil
}

// LoadGeneration は DB から現在のキャッシュ世代を読み込んでメモリに反映する (書き込みは行わない)
func (s *CacheService) LoadGeneration(ctx context.Context) error {
	gen, err := s.readGeneration(ctx, s.db.Q)
	if err != nil {
		return err
	}
	s.storeMaxGeneration(gen)
	return nil
}

// NotifyCleanup はバックグラウンド掃除ワーカーに旧世代キャッシュの削除開始を通知する
func (s *CacheService) NotifyCleanup() {
	select {
	case s.cleanupNotify <- struct{}{}:
	default:
	}
}

// Set はキャッシュを現行世代で保存し、依存関係を登録
func (s *CacheService) Set(ctx context.Context, key string, content []byte, etag string, contentType string, sourceIDs []string) error {
	return s.SetWithGeneration(ctx, s.Generation(), key, content, etag, contentType, sourceIDs)
}

// SetWithGeneration は指定した世代が現在も有効な場合のみキャッシュを保存し、依存関係を登録
func (s *CacheService) SetWithGeneration(ctx context.Context, gen int64, key string, content []byte, etag string, contentType string, sourceIDs []string) error {
	if s.Generation() != gen {
		return nil
	}

	return s.db.WithTx(ctx, func(q cachedb.Querier) error {
		// 既存の依存関係を明示的に削除 (トリガーによる連鎖削除の混乱を防ぐ)
		if err := q.DeleteCacheRelationsByCacheKey(ctx, key); err != nil {
			return fmt.Errorf("failed to delete old relations: %w", err)
		}

		// キャッシュを保存 (既存があれば置換)
		if err := q.InsertCache(ctx, cachedb.InsertCacheParams{
			CacheKey:    key,
			Content:     content,
			Etag:        etag,
			ContentType: contentType,
			CreatedAt:   Now(),
			Generation:  gen,
		}); err != nil {
			return fmt.Errorf("failed to insert cache: %w", err)
		}

		// 新しい依存関係を登録
		for _, sourceID := range sourceIDs {
			if err := q.InsertCacheRelation(ctx, cachedb.InsertCacheRelationParams{
				CacheKey: key,
				SourceID: sourceID,
			}); err != nil {
				return fmt.Errorf("failed to insert cache relation: %w", err)
			}
		}
		return nil
	})
}

// Get は現行世代のキャッシュを取得
func (s *CacheService) Get(ctx context.Context, key string) (cachedb.Cache, error) {
	cache, err := s.db.Q.GetCache(ctx, cachedb.GetCacheParams{
		CacheKey:   key,
		Generation: s.Generation(),
	})
	if err != nil {
		if err == sql.ErrNoRows {
			return cachedb.Cache{}, err
		}
		return cachedb.Cache{}, fmt.Errorf("failed to get cache: %w", err)
	}

	return cache, nil
}

// UpdateContentToNull はキャッシュのコンテンツをNULLに更新 (容量節約)
func (s *CacheService) UpdateContentToNull(ctx context.Context, key string) error {
	if err := s.db.Q.UpdateCacheContentToNull(ctx, key); err != nil {
		return fmt.Errorf("failed to update cache content to null: %w", err)
	}
	return nil
}

// CheckAppHash は AppHash を確認し、変更または世代未設定であれば generation を進めて旧世代を非同期削除対象にする
func (s *CacheService) CheckAppHash(ctx context.Context, currentAppHash string) error {
	tx, err := s.db.BeginImmediate(ctx)
	if err != nil {
		return fmt.Errorf("failed to begin immediate transaction: %w", err)
	}
	defer func() { _ = tx.Rollback() }()

	storedHash, err := tx.Q.GetMetadata(ctx, "app_hash")
	if err != nil {
		if err != sql.ErrNoRows {
			return fmt.Errorf("failed to get app_hash metadata: %w", err)
		}
		storedHash = ""
	}

	storedGen, err := s.readGeneration(ctx, tx.Q)
	if err != nil {
		return err
	}

	if storedHash != currentAppHash || storedGen == 0 {
		newGen := storedGen + 1
		if err := tx.Q.SetMetadata(ctx, cachedb.SetMetadataParams{
			Key:   "generation",
			Value: strconv.FormatInt(newGen, 10),
		}); err != nil {
			return fmt.Errorf("failed to update generation metadata: %w", err)
		}
		if err := tx.Q.SetMetadata(ctx, cachedb.SetMetadataParams{
			Key:   "app_hash",
			Value: currentAppHash,
		}); err != nil {
			return fmt.Errorf("failed to update app_hash metadata: %w", err)
		}
		if err := tx.Commit(); err != nil {
			return fmt.Errorf("failed to commit app_hash and generation update: %w", err)
		}
		s.storeMaxGeneration(newGen)
		s.NotifyCleanup()
		log.Printf("AppHash mismatch (stored: %s, current: %s). Advanced cache generation to %d; stale entries will be purged asynchronously.\n", storedHash, currentAppHash, newGen)
		return nil
	}

	s.storeMaxGeneration(storedGen)
	return nil
}

// PurgeAll は generation をインクリメントして全キャッシュを即時論理無効化し、非同期削除をトリガーする
func (s *CacheService) PurgeAll(ctx context.Context) error {
	tx, err := s.db.BeginImmediate(ctx)
	if err != nil {
		return fmt.Errorf("failed to begin immediate transaction: %w", err)
	}
	defer func() { _ = tx.Rollback() }()

	currentGen, err := s.readGeneration(ctx, tx.Q)
	if err != nil {
		return err
	}
	newGen := currentGen + 1

	if err := tx.Q.SetMetadata(ctx, cachedb.SetMetadataParams{
		Key:   "generation",
		Value: strconv.FormatInt(newGen, 10),
	}); err != nil {
		return fmt.Errorf("failed to update generation metadata: %w", err)
	}
	if err := tx.Commit(); err != nil {
		return fmt.Errorf("failed to commit generation update: %w", err)
	}

	s.storeMaxGeneration(newGen)
	s.NotifyCleanup()
	log.Printf("Cache generation advanced to %d. Stale entries will be purged asynchronously.\n", newGen)
	return nil
}

// CleanupStaleBatch は現行世代より古いキャッシュを1バッチ分削除し、削除件数を返す
func (s *CacheService) CleanupStaleBatch(ctx context.Context) (int64, error) {
	return s.db.Q.DeleteStaleCacheBatch(ctx, cachedb.DeleteStaleCacheBatchParams{
		Generation: s.Generation(),
		Limit:      s.cleanupBatch,
	})
}

// RunCleanupWorker は旧世代キャッシュを分割コミットでバックグラウンド削除するワーカー
func (s *CacheService) RunCleanupWorker(ctx context.Context) {
	// 起動時に前回の未完了掃除が残っていないか確認する
	s.drainStale(ctx)

	for {
		select {
		case <-ctx.Done():
			return
		case <-s.cleanupNotify:
			s.drainStale(ctx)
		}
	}
}

func (s *CacheService) drainStale(ctx context.Context) {
	var totalDeleted int64
	var consecutiveErrors int

	for {
		if ctx.Err() != nil {
			return
		}

		deleted, err := s.CleanupStaleBatch(ctx)
		if err != nil {
			if ctx.Err() != nil {
				return
			}
			consecutiveErrors++
			log.Printf("Warning: Failed to delete stale cache batch (attempt %d/%d): %v", consecutiveErrors, maxCacheCleanupRetries, err)
			if consecutiveErrors >= maxCacheCleanupRetries {
				return
			}
			timer := time.NewTimer(cacheCleanupErrorBackoff)
			select {
			case <-ctx.Done():
				timer.Stop()
				return
			case <-timer.C:
			}
			continue
		}

		consecutiveErrors = 0
		if deleted == 0 {
			if totalDeleted > 0 {
				log.Printf("Stale cache cleanup completed (deleted %d entries).", totalDeleted)
			}
			return
		}
		totalDeleted += deleted

		timer := time.NewTimer(s.cleanupInterval)
		select {
		case <-ctx.Done():
			timer.Stop()
			return
		case <-timer.C:
		}
	}
}

// InvalidateByKey はキーを指定してキャッシュを無効化
func (s *CacheService) InvalidateByKey(ctx context.Context, key string) error {
	if err := s.db.Q.DeleteCache(ctx, key); err != nil {
		return fmt.Errorf("failed to delete cache: %w", err)
	}

	return nil
}

// InvalidateBySourceID は依存キーから一括無効化
func (s *CacheService) InvalidateBySourceID(ctx context.Context, sourceID string) error {
	// TRIGGER により cache も自動削除される
	if err := s.db.Q.DeleteCacheRelationsBySourceID(ctx, sourceID); err != nil {
		return fmt.Errorf("failed to delete cache relations: %w", err)
	}

	return nil
}

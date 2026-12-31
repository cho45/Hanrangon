-- cache テーブルに世代管理用の generation カラムとインデックスを追加
ALTER TABLE cache ADD COLUMN generation INTEGER NOT NULL DEFAULT 0;
CREATE INDEX IF NOT EXISTS cache_index_generation ON cache (generation, cache_key);

<script lang="ts">
  import { onMount } from 'svelte';
  import strftime from 'strftime';
  import { api } from '../lib/api.svelte';
  import {
    StatusDraft,
    StatusPublic,
    StatusReserved,
    StatusScheduled,
    type Entry,
    type PostponeScheduledEntriesRequest,
    type PostponeScheduledEntriesResponse,
  } from '../lib/types/models';

  let { onEdit }: { onEdit: (id: number) => void } = $props();

  type PostponeUnit = 'hours' | 'days' | 'weeks';

  const STATUS_OPTIONS = [
    { value: '', label: 'すべて' },
    { value: StatusPublic, label: '公開' },
    { value: StatusDraft, label: '下書き' },
    { value: StatusScheduled, label: '公開を遅延' },
    { value: StatusReserved, label: '予約投稿' },
  ] as const;

  const PRESETS: ReadonlyArray<{ label: string; amount: number; unit: PostponeUnit }> = [
    { label: '+1時間', amount: 1, unit: 'hours' },
    { label: '+6時間', amount: 6, unit: 'hours' },
    { label: '+1日', amount: 1, unit: 'days' },
    { label: '+7日', amount: 7, unit: 'days' },
    { label: '+30日', amount: 30, unit: 'days' },
  ];

  const MAX_BY_UNIT: Record<PostponeUnit, number> = {
    hours: 87600,
    days: 3650,
    weeks: 520,
  };

  let entries = $state<Entry[]>([]);
  let hasMore = $state(false);
  let limit = 50;
  let search = $state('');
  let statusFilter = $state('');
  let cursors = $state<number[]>([]);
  let statusMessage = $state('');

  // 一括延長ダイアログの状態
  let postponeDialog = $state<HTMLDialogElement>(null!);
  let postponeAmountInput = $state<HTMLInputElement | null>(null);
  let scheduledEntries = $state<Entry[]>([]);
  let selectedIds = $state<number[]>([]);
  let scheduledLoading = $state(false);
  let scheduledLoadError = $state('');
  let postponeAmount = $state<number | string>(7);
  let postponeUnit = $state<PostponeUnit>('days');
  let postponeError = $state('');
  let postponeAmountInvalid = $state(false);
  let postponing = $state(false);
  let pressedOutsideDialog = false;

  const maxAmountForUnit = $derived(MAX_BY_UNIT[postponeUnit]);
  const allSelected = $derived(
    scheduledEntries.length > 0 && selectedIds.length === scheduledEntries.length
  );
  const someSelected = $derived(
    selectedIds.length > 0 && selectedIds.length < scheduledEntries.length
  );

  async function fetchEntries() {
    try {
      const cursor = cursors[cursors.length - 1];
      const params: Record<string, string | number> = { limit };
      if (search) params.q = search;
      if (statusFilter) params.status = statusFilter;
      if (cursor) {
        params.cursor_id = cursor;
      }

      const data = await api.get<{ entries: Entry[]; has_more: boolean }>('/admin/api/entries', params);
      entries = data.entries || [];
      hasMore = data.has_more || false;
    } catch (e) {
      console.error(e);
    }
  }

  function onSearch(e?: Event) {
    if (e) e.preventDefault();
    cursors = [];
    fetchEntries();
  }

  function selectStatus(status: string) {
    statusFilter = status;
    cursors = [];
    fetchEntries();
  }

  onMount(fetchEntries);

  function goOlder() {
    if (hasMore && entries.length > 0) {
      const last = entries[entries.length - 1];
      cursors.push(last.id);
      fetchEntries();
    }
  }

  function goNewer() {
    if (cursors.length > 0) {
      cursors.pop();
      fetchEntries();
    }
  }

  function formatTime(iso: string) {
    if (!iso) return '-';
    return strftime('%Y-%m-%d %H:%M', new Date(iso));
  }

  function getDeltaMs(amountVal: number | string, unit: PostponeUnit): number | null {
    const num = typeof amountVal === 'number' ? amountVal : Number(amountVal);
    if (!Number.isInteger(num) || num <= 0 || num > MAX_BY_UNIT[unit]) {
      return null;
    }
    const multiplier = unit === 'hours' ? 3600_000 : unit === 'days' ? 86400_000 : 7 * 86400_000;
    return num * multiplier;
  }

  function calcPostponedIso(iso: string | undefined, valid: boolean | undefined): string {
    if (!valid || !iso) return '';
    const deltaMs = getDeltaMs(postponeAmount, postponeUnit);
    if (deltaMs === null) return '';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return new Date(date.getTime() + deltaMs).toISOString();
  }

  async function loadScheduledEntries() {
    scheduledLoading = true;
    scheduledLoadError = '';
    postponeError = '';
    postponeAmountInvalid = false;
    try {
      const data = await api.get<{ entries: Entry[] }>('/admin/api/entries/scheduled');
      scheduledEntries = data.entries || [];
      selectedIds = scheduledEntries.map((e) => e.id);
    } catch (e) {
      console.error(e);
      scheduledEntries = [];
      selectedIds = [];
      scheduledLoadError = '公開を遅延エントリの取得に失敗しました。';
    } finally {
      scheduledLoading = false;
    }
  }

  function openPostponeDialog() {
    postponeError = '';
    postponeAmountInvalid = false;
    postponeDialog.showModal();
    loadScheduledEntries();
  }

  function closePostponeDialog() {
    if (postponing) return;
    postponeDialog.close();
  }

  function handleDialogClose() {
    if (postponeDialog) {
      postponeDialog.returnValue = '';
    }
  }

  function handleDialogCancel(e: Event) {
    if (postponing) {
      e.preventDefault();
    }
  }

  function isPointerOutsideDialog(e: PointerEvent, dialog: HTMLDialogElement): boolean {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  }

  function handleDialogPointerDown(e: PointerEvent) {
    if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }
    pressedOutsideDialog = isPointerOutsideDialog(e, postponeDialog);
  }

  function handleDialogPointerUp(e: PointerEvent) {
    if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }
    if (pressedOutsideDialog && isPointerOutsideDialog(e, postponeDialog)) {
      closePostponeDialog();
    }
    pressedOutsideDialog = false;
  }

  function applyPreset(amount: number, unit: PostponeUnit) {
    postponeAmount = amount;
    postponeUnit = unit;
    clearPostponeError();
  }

  function clearPostponeError() {
    postponeError = '';
    postponeAmountInvalid = false;
  }

  function toggleSelectAll() {
    if (allSelected) {
      selectedIds = [];
    } else {
      selectedIds = scheduledEntries.map((e) => e.id);
    }
    postponeError = '';
  }

  function toggleEntrySelection(id: number) {
    if (selectedIds.includes(id)) {
      selectedIds = selectedIds.filter((selectedId) => selectedId !== id);
    } else {
      selectedIds = [...selectedIds, id];
    }
    postponeError = '';
  }

  async function handlePostponeSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (postponing) return;

    const numAmount = Number(postponeAmount);
    if (!Number.isInteger(numAmount) || numAmount <= 0 || numAmount > maxAmountForUnit) {
      postponeAmountInvalid = true;
      postponeError = `延長期間は 1 以上 ${maxAmountForUnit} 以下の整数で入力してください。`;
      postponeAmountInput?.focus();
      return;
    }

    if (selectedIds.length === 0) {
      postponeError = '延長するエントリを1件以上選択してください。';
      return;
    }

    postponing = true;
    postponeError = '';
    postponeAmountInvalid = false;

    try {
      const payload: PostponeScheduledEntriesRequest = {
        entry_ids: selectedIds,
        amount: numAmount,
        unit: postponeUnit,
      };
      const res = await api.post<PostponeScheduledEntriesResponse>(
        '/admin/api/entries/scheduled/postpone',
        payload
      );
      postponeDialog.close();
      statusMessage = `${res.updated_count}件の公開予定日時を延長しました。`;
      await fetchEntries();
    } catch (err) {
      console.error(err);
      postponeError = err instanceof Error ? err.message : '公開予定日時の延長に失敗しました。';
    } finally {
      postponing = false;
    }
  }
</script>

{#snippet statusBadge(entry: Entry)}
  <span class="status status-{entry.status}">{entry.status}</span>
{/snippet}

{#snippet time(iso: string | undefined, valid: boolean = true)}
  <time datetime={iso}>{valid && iso ? formatTime(iso) : '-'}</time>
{/snippet}

<div class="entry-list">
  <div class="header">
    <h2>エントリ一覧</h2>
    <search class="search-controls">
      <form class="search-box" onsubmit={onSearch}>
        <label for="entry-search" class="visually-hidden">エントリ検索</label>
        <input
          id="entry-search"
          type="search"
          name="q"
          placeholder="検索..."
          bind:value={search}
        />
        <button type="submit">検索</button>
      </form>
    </search>
    <div class="pagination">
      <button type="button" disabled={cursors.length === 0 || api.loading} onclick={goNewer}>新しい方へ</button>
      <button type="button" disabled={!hasMore || api.loading} onclick={goOlder}>古い方へ</button>
    </div>
  </div>

  <div class="filter-bar">
    <div class="status-filter" role="group" aria-label="ステータス絞り込み">
      {#each STATUS_OPTIONS as option}
        <button
          type="button"
          class={['filter-chip', { active: statusFilter === option.value }]}
          aria-pressed={statusFilter === option.value}
          onclick={() => selectStatus(option.value)}
        >
          {option.label}
        </button>
      {/each}
    </div>
    <div class="bulk-actions">
      <button type="button" class="postpone-open-btn" onclick={openPostponeDialog}>
        遅延公開を一括延長...
      </button>
    </div>
  </div>

  {#if statusMessage}
    <div class="status-banner" role="status" aria-live="polite">
      <span>{statusMessage}</span>
      <button type="button" class="banner-close" onclick={() => (statusMessage = '')} aria-label="通知を閉じる">✕</button>
    </div>
  {/if}

  <div class={['table-container', { 'is-loading': api.loading }]}>
    {#if api.loading && entries.length === 0}
      <div class="loading-spinner-container">
        <div class="loading-spinner"></div>
      </div>
    {:else}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>日付</th>
            <th>ステータス</th>
            <th>タイトル / パス</th>
            <th>形式</th>
            <th>作成</th>
            <th>更新</th>
            <th>公開</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {#each entries as entry}
            <tr>
              <td>{entry.id}</td>
              <td class="date">{entry.date}</td>
              <td>
                {@render statusBadge(entry)}
              </td>
              <td>
                <div class="title">{entry.title}</div>
                <div class="path"><a href="/{entry.path}" target="_blank">/{entry.path}</a></div>
              </td>
              <td class="small">{entry.format}</td>
              <td class="time">{@render time(entry.created_at)}</td>
              <td class="time">{@render time(entry.modified_at)}</td>
              <td class="time">{@render time(entry.publish_at?.Time, entry.publish_at?.Valid)}</td>
              <td>
                <button type="button" class="edit-btn" onclick={() => onEdit(entry.id)}>編集</button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
      {#if api.loading}
        <div class="overlay">
          <div class="loading-spinner"></div>
        </div>
      {/if}
    {/if}
  </div>
</div>

<dialog
  bind:this={postponeDialog}
  class="postpone-dialog"
  aria-labelledby="postpone-dialog-title"
  {...({ closedby: postponing ? 'none' : 'any' } as any)}
  onpointerdown={handleDialogPointerDown}
  onpointerup={handleDialogPointerUp}
  oncancel={handleDialogCancel}
  onclose={handleDialogClose}
>
  <div class="dialog-header">
    <h3 id="postpone-dialog-title">公開を遅延エントリの一括延長</h3>
    <button
      type="button"
      class="dialog-close-btn"
      onclick={closePostponeDialog}
      disabled={postponing}
      aria-label="閉じる"
    >
      ✕
    </button>
  </div>

  {#if scheduledLoading}
    <div class="dialog-body loading-spinner-container">
      <div class="loading-spinner"></div>
    </div>
  {:else if scheduledLoadError}
    <div class="dialog-body">
      <p class="error-message" role="alert">{scheduledLoadError}</p>
      <div class="dialog-footer">
        <button type="button" class="cancel-btn" onclick={closePostponeDialog}>閉じる</button>
        <button type="button" class="submit-btn" onclick={loadScheduledEntries}>再試行</button>
      </div>
    </div>
  {:else if scheduledEntries.length === 0}
    <div class="dialog-body">
      <p class="empty-message">「公開を遅延 (scheduled)」状態のエントリはありません。</p>
      <div class="dialog-footer">
        <button type="button" class="cancel-btn" onclick={closePostponeDialog}>閉じる</button>
      </div>
    </div>
  {:else}
    <form class="postpone-form" onsubmit={handlePostponeSubmit} novalidate>
      <div class="dialog-body">
        <div class="duration-section">
          <div class="presets" role="group" aria-label="期間のプリセット">
            {#each PRESETS as preset}
              <button
                type="button"
                class={['preset-btn', { active: Number(postponeAmount) === preset.amount && postponeUnit === preset.unit }]}
                onclick={() => applyPreset(preset.amount, preset.unit)}
              >
                {preset.label}
              </button>
            {/each}
          </div>

          <div class="duration-inputs">
            <label for="postpone-amount">延長期間</label>
            <div class="duration-row">
              <input
                id="postpone-amount"
                name="amount"
                type="number"
                min="1"
                max={maxAmountForUnit}
                step="1"
                required
                bind:this={postponeAmountInput}
                bind:value={postponeAmount}
                oninput={clearPostponeError}
                aria-invalid={postponeAmountInvalid ? 'true' : undefined}
                aria-describedby="postpone-hint"
              />
              <label for="postpone-unit" class="visually-hidden">単位</label>
              <select
                id="postpone-unit"
                name="unit"
                bind:value={postponeUnit}
                onchange={clearPostponeError}
              >
                <option value="hours">時間</option>
                <option value="days">日</option>
                <option value="weeks">週</option>
              </select>
            </div>
            <span id="postpone-hint" class="hint">
              各エントリの現在の公開予定日時から指定した期間を加算します（URL・日付は維持されます）。
            </span>
          </div>
        </div>

        {#if postponeError}
          <div class="error-message" role="alert" aria-live="polite">{postponeError}</div>
        {/if}

        <div class="selection-summary">
          対象エントリ: <strong>{selectedIds.length}</strong> / {scheduledEntries.length} 件
        </div>

        <div class="scheduled-table-wrapper">
          <table class="scheduled-table">
            <thead>
              <tr>
                <th class="col-check">
                  <input
                    type="checkbox"
                    aria-label="すべて選択"
                    checked={allSelected}
                    indeterminate={someSelected}
                    onchange={toggleSelectAll}
                  />
                </th>
                <th>ID</th>
                <th>タイトル / パス</th>
                <th>現在の公開予定</th>
                <th>延長後の公開予定</th>
              </tr>
            </thead>
            <tbody>
              {#each scheduledEntries as entry (entry.id)}
                {const isSelected = $derived(selectedIds.includes(entry.id))}
                {const postponedIso = $derived(calcPostponedIso(entry.publish_at?.Time, entry.publish_at?.Valid))}
                <tr class={{ unselected: !isSelected }}>
                  <td class="col-check">
                    <input
                      type="checkbox"
                      aria-label="エントリ {entry.id} を選択"
                      checked={isSelected}
                      onchange={() => toggleEntrySelection(entry.id)}
                    />
                  </td>
                  <td>{entry.id}</td>
                  <td>
                    <div class="title">{entry.title || '(無題)'}</div>
                    <div class="path">/{entry.path}</div>
                  </td>
                  <td class="time">{@render time(entry.publish_at?.Time, entry.publish_at?.Valid)}</td>
                  <td class="time postponed-time">
                    {#if isSelected && postponedIso}
                      {@render time(postponedIso, true)}
                    {:else}
                      -
                    {/if}
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </div>

      <div class="dialog-footer">
        <button type="button" class="cancel-btn" onclick={closePostponeDialog} disabled={postponing}>
          キャンセル
        </button>
        <button type="submit" class="submit-btn" disabled={postponing}>
          {postponing ? '延長中...' : `${selectedIds.length}件の公開予定を延長する`}
        </button>
      </div>
    </form>
  {/if}
</dialog>

<style>
  .visually-hidden {
    position: absolute;
    clip-path: inset(50%);
    overflow: hidden;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    white-space: nowrap;
  }

  .entry-list {
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    gap: 20px;
  }

  .search-controls {
    flex: 1;
  }

  .search-box {
    display: flex;
    gap: 5px;
  }

  .search-box input {
    flex: 1;
    padding: 6px 10px;
    border: 1px solid #dfe5e7;
    border-radius: 3px;
  }

  .search-box button {
    background: #757575;
    color: #fff;
    border: none;
    padding: 6px 12px;
    border-radius: 3px;
    cursor: pointer;
  }

  .pagination {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .filter-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 16px;
  }

  .status-filter {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .filter-chip {
    background: #fff;
    color: #555;
    border: 1px solid #cfd8dc;
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 0.85rem;
    cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }

  .filter-chip:hover {
    background: #eceff1;
  }

  .filter-chip.active {
    background: #00acc1;
    color: #fff;
    border-color: #00acc1;
    font-weight: bold;
  }

  .postpone-open-btn {
    background: #f57c00;
    color: #fff;
    border: none;
    padding: 7px 14px;
    border-radius: 4px;
    font-size: 0.85rem;
    font-weight: bold;
    cursor: pointer;
  }

  .postpone-open-btn:hover {
    background: #ef6c00;
  }

  .status-banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #e8f5e9;
    color: #2e7d32;
    border: 1px solid #a5d6a7;
    border-radius: 4px;
    padding: 10px 14px;
    margin-bottom: 16px;
    font-size: 0.9rem;
  }

  .banner-close {
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
    font-size: 1rem;
    padding: 2px 6px;
  }

  .table-container {
    position: relative;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    min-height: 200px;
  }

  .table-container.is-loading table {
    opacity: 0.5;
    pointer-events: none;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th, td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #eee;
  }

  th {
    background: #f8f9fa;
    font-weight: bold;
    font-size: 0.9rem;
  }

  .date {
    white-space: nowrap;
    font-family: monospace;
  }

  .time {
    white-space: nowrap;
    font-family: monospace;
    font-size: 0.8rem;
    color: #666;
  }

  .small {
    font-size: 0.8rem;
  }

  .title {
    font-weight: bold;
  }

  .path {
    font-size: 0.8rem;
    color: #666;
  }

  .status {
    font-size: 0.8rem;
    padding: 2px 6px;
    border-radius: 4px;
    text-transform: uppercase;
  }

  .status-public { background: #e3f2fd; color: #1976d2; }
  .status-scheduled { background: #fff3e0; color: #f57c00; }
  .status-reserved { background: #e8f5e9; color: #2e7d32; }
  .status-draft { background: #eee; color: #666; }

  .edit-btn {
    background: #00acc1;
    color: #fff;
    border: none;
    padding: 6px 12px;
    border-radius: 3px;
    cursor: pointer;
  }

  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.3);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1;
  }

  .loading-spinner-container {
    padding: 40px;
    display: flex;
    justify-content: center;
  }

  .loading-spinner {
    border: 4px solid #f3f3f3;
    border-top: 4px solid #00acc1;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    animation: spin 2s linear infinite;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  /* Postpone Modal Dialog */
  .postpone-dialog {
    width: min(860px, 92vw);
    max-height: 88vh;
    padding: 0;
    border: none;
    border-radius: 8px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
    overflow: hidden;
  }

  .postpone-dialog[open] {
    display: flex;
    flex-direction: column;
  }

  .postpone-dialog:modal {
    overscroll-behavior: contain;
  }

  .postpone-dialog::backdrop {
    background: rgba(0, 0, 0, 0.5);
    overflow: hidden;
    overscroll-behavior: contain;
  }

  .dialog-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid #e0e0e0;
    background: #fafafa;
  }

  .dialog-header h3 {
    margin: 0;
    font-size: 1.05rem;
  }

  .dialog-close-btn {
    background: none;
    border: none;
    font-size: 1.1rem;
    color: #555;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 4px;
  }

  .dialog-close-btn:hover {
    background: #eee;
  }

  .postpone-form {
    display: flex;
    flex-direction: column;
    min-height: 0;
    flex: 1;
  }

  .dialog-body {
    padding: 16px 20px;
    overflow-y: auto;
    flex: 1;
  }

  .duration-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
    padding: 14px;
    background: #f8f9fa;
    border: 1px solid #e0e0e0;
    border-radius: 6px;
  }

  .presets {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .preset-btn {
    background: #fff;
    border: 1px solid #cfd8dc;
    color: #333;
    padding: 6px 12px;
    border-radius: 4px;
    font-size: 0.85rem;
    cursor: pointer;
  }

  .preset-btn:hover {
    background: #eceff1;
  }

  .preset-btn.active {
    background: #fff3e0;
    border-color: #f57c00;
    color: #e65100;
    font-weight: bold;
  }

  .duration-inputs {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .duration-inputs label {
    font-size: 0.9rem;
    font-weight: bold;
    color: #333;
  }

  .duration-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .duration-row input[type="number"] {
    width: 120px;
    padding: 8px 10px;
    font-size: max(1rem, 1em);
    border: 1px solid #767676;
    border-radius: 4px;
    box-sizing: border-box;
  }

  .duration-row input[aria-invalid="true"] {
    border-color: #d32f2f;
    background: #ffebee;
  }

  .duration-row select {
    padding: 8px 10px;
    font-size: max(1rem, 1em);
    border: 1px solid #767676;
    border-radius: 4px;
    background: #fff;
  }

  .hint {
    font-size: 0.82rem;
    color: #555;
  }

  .error-message {
    background: #ffebee;
    color: #c62828;
    border: 1px solid #ef9a9a;
    border-radius: 4px;
    padding: 10px 12px;
    margin-bottom: 12px;
    font-size: 0.9rem;
  }

  .empty-message {
    color: #555;
    margin: 12px 0;
  }

  .selection-summary {
    font-size: 0.9rem;
    color: #444;
    margin-bottom: 8px;
  }

  .scheduled-table-wrapper {
    max-height: 40vh;
    overflow: auto;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
  }

  .scheduled-table th,
  .scheduled-table td {
    padding: 8px 10px;
    font-size: 0.85rem;
  }

  .scheduled-table .col-check {
    width: 36px;
    text-align: center;
  }

  .scheduled-table input[type="checkbox"] {
    accent-color: #f57c00;
    width: 16px;
    height: 16px;
    cursor: pointer;
  }

  .scheduled-table tr.unselected {
    opacity: 0.5;
  }

  .postponed-time {
    color: #e65100;
    font-weight: bold;
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    padding: 14px 20px;
    border-top: 1px solid #e0e0e0;
    background: #fafafa;
  }

  .cancel-btn {
    background: #fff;
    color: #444;
    border: 1px solid #bbb;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.9rem;
  }

  .cancel-btn:hover:not(:disabled) {
    background: #f0f0f0;
  }

  .submit-btn {
    background: #f57c00;
    color: #fff;
    border: none;
    padding: 8px 18px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: bold;
  }

  .submit-btn:hover:not(:disabled) {
    background: #ef6c00;
  }

  .submit-btn:disabled,
  .cancel-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
</style>

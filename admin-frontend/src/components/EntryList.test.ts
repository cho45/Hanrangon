import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import EntryList from './EntryList.svelte';
import { api } from '../lib/api.svelte';

// APIのモック
vi.mock('../lib/api.svelte', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
    get loading() { return false; }
  }
}));

const mockEntries = [
  { id: 10, title: 'Entry 10', date: '2025-01-10', created_at: '2025-01-10T10:00:00Z', status: 'public', path: 'p10', format: 'Markdown' },
  { id: 9, title: 'Entry 9', date: '2025-01-09', created_at: '2025-01-09T10:00:00Z', status: 'public', path: 'p9', format: 'Markdown' },
];

const mockScheduledEntries = [
  {
    id: 21,
    title: 'Scheduled Entry 1',
    date: '2026-01-01',
    created_at: '2026-01-01T10:00:00Z',
    modified_at: '2026-01-01T10:00:00Z',
    publish_at: { Time: '2026-02-01T12:00:00Z', Valid: true },
    status: 'scheduled',
    path: '2026/01/01/1',
    format: 'Markdown',
  },
  {
    id: 22,
    title: 'Scheduled Entry 2',
    date: '2026-01-02',
    created_at: '2026-01-02T10:00:00Z',
    modified_at: '2026-01-02T10:00:00Z',
    publish_at: { Time: '2026-02-10T12:00:00Z', Valid: true },
    status: 'scheduled',
    path: '2026/01/02/1',
    format: 'Markdown',
  },
];

describe('EntryList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
      this.open = true;
    });
    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.open = false;
    });
  });

  it('初期表示でエントリを取得して表示すること', async () => {
    (api.get as any).mockResolvedValue({
      entries: mockEntries,
      has_more: true
    });

    render(EntryList, { onEdit: () => {} });

    expect(api.get).toHaveBeenCalledWith('/admin/api/entries', expect.objectContaining({ limit: 50 }));
    
    await waitFor(() => {
      expect(screen.getByText('Entry 10')).toBeTruthy();
      expect(screen.getByText('Entry 9')).toBeTruthy();
    });
  });

  it('検索を実行したとき、正しいパラメータでAPIを再送すること', async () => {
    const user = userEvent.setup();
    (api.get as any).mockResolvedValue({
      entries: [{ id: 5, title: 'Search Result', date: '2025-01-05', created_at: '2025-01-05T10:00:00Z', status: 'public', path: 'p5', format: 'Markdown' }],
      has_more: false
    });

    render(EntryList, { onEdit: () => {} });

    const searchInput = screen.getByPlaceholderText('検索...');
    await user.type(searchInput, 'hello');
    await user.click(screen.getByRole('button', { name: '検索' }));

    expect(api.get).toHaveBeenLastCalledWith('/admin/api/entries', expect.objectContaining({ q: 'hello' }));
    
    await waitFor(() => {
      expect(screen.getByText('Search Result')).toBeTruthy();
    });
  });

  it('ページネーション（古い方へ/新しい方へ）が正しく動作すること', async () => {
    const user = userEvent.setup();
    
    // 初回取得のモック
    (api.get as any).mockResolvedValueOnce({
      entries: mockEntries,
      has_more: true
    });

    render(EntryList, { onEdit: () => {} });

    await waitFor(() => expect(screen.getByText('Entry 10')).toBeTruthy());

    // 「古い方へ」をクリック
    (api.get as any).mockResolvedValueOnce({
      entries: [{ id: 8, title: 'Entry 8', date: '2025-01-08', created_at: '2025-01-08T10:00:00Z', status: 'public', path: 'p8', format: 'Markdown' }],
      has_more: false
    });

    const olderButton = screen.getByRole('button', { name: '古い方へ' });
    await user.click(olderButton);

    // 最後のアイテム(id: 9)がカーソルとして使われること
    expect(api.get).toHaveBeenLastCalledWith('/admin/api/entries', expect.objectContaining({ cursor_id: 9 }));

    await waitFor(() => expect(screen.getByText('Entry 8')).toBeTruthy());

    // 「新しい方へ」をクリック
    (api.get as any).mockResolvedValueOnce({
      entries: mockEntries,
      has_more: true
    });

    const newerButton = screen.getByRole('button', { name: '新しい方へ' });
    await user.click(newerButton);

    // カーソルなし（最初のページ）で呼ばれること
    expect(api.get).toHaveBeenLastCalledWith('/admin/api/entries', expect.not.objectContaining({ cursor_id: expect.anything() }));
    
    await waitFor(() => expect(screen.getByText('Entry 10')).toBeTruthy());
  });

  it('ステータス絞り込みでstatusパラメータ付きでAPIを再送すること', async () => {
    const user = userEvent.setup();
    (api.get as any).mockResolvedValueOnce({
      entries: mockEntries,
      has_more: false,
    });

    render(EntryList, { onEdit: () => {} });
    await waitFor(() => expect(screen.getByText('Entry 10')).toBeTruthy());

    (api.get as any).mockResolvedValueOnce({
      entries: mockScheduledEntries,
      has_more: false,
    });

    await user.click(screen.getByRole('button', { name: '公開を遅延' }));
    expect(api.get).toHaveBeenLastCalledWith(
      '/admin/api/entries',
      expect.objectContaining({ status: 'scheduled', limit: 50 })
    );
    await waitFor(() => expect(screen.getByText('Scheduled Entry 1')).toBeTruthy());

    (api.get as any).mockResolvedValueOnce({
      entries: mockEntries,
      has_more: false,
    });

    await user.click(screen.getByRole('button', { name: 'すべて' }));
    expect(api.get).toHaveBeenLastCalledWith(
      '/admin/api/entries',
      expect.not.objectContaining({ status: expect.anything() })
    );
  });

  it('遅延公開を一括延長ダイアログで全scheduledエントリを抽出し延長実行できること', async () => {
    const user = userEvent.setup();
    (api.get as any).mockImplementation((path: string) => {
      if (path === '/admin/api/entries/scheduled') {
        return Promise.resolve({ entries: mockScheduledEntries });
      }
      return Promise.resolve({ entries: mockEntries, has_more: false });
    });
    (api.post as any).mockResolvedValue({
      updated_count: 2,
      entries: mockScheduledEntries,
    });

    render(EntryList, { onEdit: () => {} });
    await waitFor(() => expect(screen.getByText('Entry 10')).toBeTruthy());

    await user.click(screen.getByRole('button', { name: '遅延公開を一括延長...' }));

    expect(api.get).toHaveBeenCalledWith('/admin/api/entries/scheduled');
    await waitFor(() => {
      expect(screen.getByText('Scheduled Entry 1')).toBeTruthy();
      expect(screen.getByText('Scheduled Entry 2')).toBeTruthy();
    });

    // プリセット「+30日」を選択して実行
    await user.click(screen.getByRole('button', { name: '+30日' }));
    await user.click(screen.getByRole('button', { name: '2件の公開予定を延長する' }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/admin/api/entries/scheduled/postpone', {
        entry_ids: [21, 22],
        amount: 30,
        unit: 'days',
      });
    });

    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain('2件の公開予定日時を延長しました。');
    });
  });

  it('個別チェック解除と単位変更（時間）が正しく送信されること', async () => {
    const user = userEvent.setup();
    (api.get as any).mockImplementation((path: string) => {
      if (path === '/admin/api/entries/scheduled') {
        return Promise.resolve({ entries: mockScheduledEntries });
      }
      return Promise.resolve({ entries: mockEntries, has_more: false });
    });
    (api.post as any).mockResolvedValue({
      updated_count: 1,
      entries: [mockScheduledEntries[0]],
    });

    render(EntryList, { onEdit: () => {} });
    await waitFor(() => expect(screen.getByText('Entry 10')).toBeTruthy());

    await user.click(screen.getByRole('button', { name: '遅延公開を一括延長...' }));
    await waitFor(() => expect(screen.getByText('Scheduled Entry 1')).toBeTruthy());

    // エントリ22のチェックを外す
    await user.click(screen.getByLabelText('エントリ 22 を選択'));

    // 6時間に変更
    const amountInput = screen.getByLabelText('延長期間');
    await user.clear(amountInput);
    await user.type(amountInput, '6');
    await user.selectOptions(screen.getByLabelText('単位'), 'hours');

    await user.click(screen.getByRole('button', { name: '1件の公開予定を延長する' }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/admin/api/entries/scheduled/postpone', {
        entry_ids: [21],
        amount: 6,
        unit: 'hours',
      });
    });
  });

  it('不正な期間や0件選択時にバリデーションエラーを表示し送信しないこと', async () => {
    const user = userEvent.setup();
    (api.get as any).mockImplementation((path: string) => {
      if (path === '/admin/api/entries/scheduled') {
        return Promise.resolve({ entries: mockScheduledEntries });
      }
      return Promise.resolve({ entries: mockEntries, has_more: false });
    });

    render(EntryList, { onEdit: () => {} });
    await waitFor(() => expect(screen.getByText('Entry 10')).toBeTruthy());

    await user.click(screen.getByRole('button', { name: '遅延公開を一括延長...' }));
    await waitFor(() => expect(screen.getByText('Scheduled Entry 1')).toBeTruthy());

    // 0を入力して送信
    const amountInput = screen.getByLabelText('延長期間');
    await user.clear(amountInput);
    await user.type(amountInput, '0');
    await user.click(screen.getByRole('button', { name: '2件の公開予定を延長する' }));

    expect(screen.getByRole('alert').textContent).toContain('1 以上');
    expect(api.post).not.toHaveBeenCalled();

    // 正しい値に戻し、全選択解除して送信
    await user.click(screen.getByRole('button', { name: '+7日' }));
    await user.click(screen.getByLabelText('すべて選択'));
    await user.click(screen.getByRole('button', { name: '0件の公開予定を延長する' }));

    expect(screen.getByRole('alert').textContent).toContain('1件以上選択');
    expect(api.post).not.toHaveBeenCalled();
  });

  it('scheduledエントリが0件のとき空メッセージを表示すること', async () => {
    const user = userEvent.setup();
    (api.get as any).mockImplementation((path: string) => {
      if (path === '/admin/api/entries/scheduled') {
        return Promise.resolve({ entries: [] });
      }
      return Promise.resolve({ entries: mockEntries, has_more: false });
    });

    render(EntryList, { onEdit: () => {} });
    await waitFor(() => expect(screen.getByText('Entry 10')).toBeTruthy());

    await user.click(screen.getByRole('button', { name: '遅延公開を一括延長...' }));

    await waitFor(() => {
      expect(screen.getByText('「公開を遅延 (scheduled)」状態のエントリはありません。')).toBeTruthy();
    });
  });
});

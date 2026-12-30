import { useState } from 'preact/hooks';
import { browser } from 'wxt/browser';
import type { BackgroundRequest, BackgroundResponse } from '../../src/browser/messages';
import { availableCollections } from '../../src/domain/workspaceTools';
import type { LibraryState, Collection } from '../../src/domain/types';
import { getStoredLibrary, replaceStoredLibrary } from '../../src/storage/libraryStore';
import { clearHistory, readHistory, savePoint } from '../../src/storage/checkpoints';
import { choices, combineCopies, planWindow } from '../../src/sync/recovery';
import { assertRestoreSnapshotUnchanged } from '../../src/sync/webdav';

const send = async (request: BackgroundRequest): Promise<BackgroundResponse> =>
  browser.runtime.sendMessage(request);
const title = (c?: Collection) =>
  c
    ? (c.trashedAt ? 'Trashed · ' : '') +
      c.name +
      ' · ' +
      c.tabs.length +
      ' tabs · ' +
      new Date(c.updatedAt).toLocaleString()
    : 'Absent';
export function Recovery({ library, workspaceId }: { library: LibraryState; workspaceId: string }) {
  const [status, note] = useState(''),
    [busy, setBusy] = useState(false),
    [cap, setCap] = useState(10);
  const [history, setHistory] = useState<Awaited<ReturnType<typeof readHistory>>>([]);
  const [preview, setPreview] = useState<{ id: string; open: string[]; version: string } | null>(
    null,
  );
  const [pair, setPair] = useState<{ local: LibraryState; remote: LibraryState } | null>(null);
  const [chosen, pick] = useState<string[]>([]);
  function task(fn: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    note('');
    void fn()
      .catch((e: unknown) => note(e instanceof Error ? e.message : 'Could not complete action.'))
      .finally(() => setBusy(false));
  }
  async function previewWindow(item: Collection) {
    const tabs = await browser.tabs.query({});
    setPreview({ id: item.id, open: tabs.map((t) => t.url ?? ''), version: JSON.stringify(item) });
  }
  const windows = availableCollections(library, workspaceId);
  const selected = windows.find(
    (c) => c.id === preview?.id && JSON.stringify(c) === preview.version,
  );
  const plan = selected && preview ? planWindow(selected, preview.open, cap) : null;
  async function rollback(state: LibraryState) {
    if (
      !confirm(
        'Replace the entire local library? This will also affect automatic sync. A recovery point will be saved.',
      )
    )
      return;
    const current = await getStoredLibrary();
    await savePoint('Before rollback', current);
    await assertRestoreSnapshotUnchanged(current, await getStoredLibrary());
    await replaceStoredLibrary({ ...state, revision: current.revision + 1, updatedAt: Date.now() });
    setHistory(await readHistory());
    setPair(null);
    note('Checkpoint restored.');
  }
  async function review() {
    setPair(null);
    const local = await getStoredLibrary();
    const r = await send({ type: 'preview-recovery' });
    if (!r.ok) throw Error(r.error);
    if (!r.library) throw Error('WebDAV backup missing.');
    await assertRestoreSnapshotUnchanged(local, await getStoredLibrary());
    setPair({ local, remote: r.library });
    pick([]);
  }
  async function apply() {
    if (
      !pair ||
      !confirm(
        'Apply this collection order locally and to WebDAV? A local checkpoint will be saved.',
      )
    )
      return;
    const r = await send({ type: 'apply-recovery', ...pair, chosen });
    if (!r.ok) throw Error(r.error);
    setPair(null);
    setHistory(await readHistory());
    note('Collections synchronized.');
  }
  let summary = '';
  if (pair) {
    try {
      summary = combineCopies(pair.local, pair.remote, chosen)
        .collections.filter((c) => !c.trashedAt)
        .sort((a, b) => a.order - b.order)
        .map((c) => c.name)
        .join(' → ');
    } catch {
      summary = 'Select local for unavailable workspaces.';
    }
  }
  return (
    <details class="settings-card">
      <summary>Restore windows, checkpoints and WebDAV conflicts</summary>
      <fieldset disabled={busy}>
        <legend>Restore one saved window</legend>
        <p>
          Choose a window to preview. This tool skips exact duplicate and restricted URLs. Preview
          again for the next group.
        </p>
        {windows.map((c) => (
          <button class="button ghost" key={c.id} onClick={() => task(() => previewWindow(c))}>
            {c.name} ({c.tabs.length})
          </button>
        ))}
        {selected && plan && (
          <div>
            <h3>{selected.name}</h3>
            <label>
              Tabs per group (1–100){' '}
              <input
                type="number"
                min="1"
                max="100"
                value={cap}
                onInput={(e) => setCap(e.currentTarget.valueAsNumber || 1)}
              />
            </label>
            <p>
              {plan.duplicate} duplicates · {plan.unsupported} restricted · {plan.pinned} pinned
              among eligible tabs · {plan.waiting} remaining
            </p>
            <ol>
              {plan.ready.map((t) => (
                <li key={t.id}>
                  {t.pinned ? 'Pinned · ' : ''}
                  {t.title || t.url}
                </li>
              ))}
            </ol>
            <button
              class="button"
              disabled={!plan.ready.length}
              onClick={() =>
                task(async () => {
                  const r = await send({
                    type: 'restore-collection',
                    collectionId: selected.id,
                    newWindow: true,
                    tabIds: plan.ready.map((t) => t.id),
                    reviewed: JSON.stringify(selected),
                  });
                  if (!r.ok) throw Error(r.error);
                  note(r.message ?? 'Restored');
                  await previewWindow(selected);
                })
              }
            >
              Open {plan.ready.length} tabs in new window
            </button>
          </div>
        )}
      </fieldset>
      <fieldset disabled={busy}>
        <legend>Local checkpoints</legend>
        <p>
          The latest five full libraries stay on this device. Protected folders stay encrypted.
          Clear history to remove previous local copies.
        </p>
        <button
          class="button ghost"
          onClick={() =>
            task(async () => {
              const name = prompt('Name this checkpoint');
              if (name?.trim()) {
                await savePoint(name, await getStoredLibrary());
                setHistory(await readHistory());
              }
            })
          }
        >
          Save checkpoint
        </button>
        <button
          class="button ghost"
          onClick={() => task(async () => setHistory(await readHistory()))}
        >
          Show history
        </button>
        <button
          class="button ghost"
          onClick={() =>
            task(async () => {
              if (confirm('Remove all saved checkpoints?')) {
                await clearHistory();
                setHistory([]);
              }
            })
          }
        >
          Clear history
        </button>
        {history.map((h) => (
          <p key={h.time}>
            {h.name} · {new Date(h.time).toLocaleString()} · {h.state.collections.length} visible
            collections{' '}
            <button class="button ghost" onClick={() => task(() => rollback(h.state))}>
              Roll back
            </button>
          </p>
        ))}
      </fieldset>
      <fieldset disabled={busy}>
        <legend>WebDAV collection review</legend>
        <p>
          Choose the version to keep for each collection. Absent means remove. Differences outside
          collections must be resolved separately.
        </p>
        <button class="button ghost" onClick={() => task(review)}>
          Compare collections
        </button>
        {pair && (
          <>
            {choices(pair.local, pair.remote).map((row) => (
              <p key={row.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={chosen.includes(row.id)}
                    onChange={(e) =>
                      pick(
                        e.currentTarget.checked
                          ? [...chosen, row.id]
                          : chosen.filter((x) => x !== row.id),
                      )
                    }
                  />
                  Use remote · {title(row.remote)}
                </label>{' '}
                / Local · {title(row.local)}
              </p>
            ))}
            <p>Preview by order · {summary}</p>
            <button class="button" onClick={() => task(apply)}>
              Save both copies
            </button>
          </>
        )}
      </fieldset>
      <p role="status">{status}</p>
    </details>
  );
}

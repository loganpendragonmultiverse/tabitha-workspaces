import type { Collection, LibraryState } from '../domain/types';
import { isRestorableUrl } from '../domain/library';

export function planWindow(c: Collection, open: string[], cap: number) {
  const seen = new Set(open);
  let duplicate = 0,
    unsupported = 0;
  const ready = c.tabs.filter((tab) => {
    if (!isRestorableUrl(tab.url)) {
      unsupported++;
      return false;
    }
    if (seen.has(tab.url)) {
      duplicate++;
      return false;
    }
    seen.add(tab.url);
    return true;
  });
  return {
    duplicate,
    unsupported,
    pinned: ready.filter((t) => t.pinned).length,
    ready: ready.slice(0, Math.max(1, Math.min(100, Math.floor(cap) || 1))),
    waiting: Math.max(0, ready.length - Math.max(1, Math.min(100, Math.floor(cap) || 1))),
  };
}
export function choices(local: LibraryState, remote: LibraryState) {
  const map = new Map(remote.collections.map((c) => [c.id, c]));
  const left = new Set(local.collections.map((c) => c.id));
  const rows: { id: string; local: Collection | undefined; remote: Collection | undefined }[] = [];
  for (const item of local.collections) {
    const other = map.get(item.id);
    if (JSON.stringify(item) !== JSON.stringify(other))
      rows.push({ id: item.id, local: item, remote: other });
  }
  for (const item of remote.collections)
    if (!left.has(item.id)) rows.push({ id: item.id, local: undefined, remote: item });
  return rows;
}
export function combineCopies(
  local: LibraryState,
  remote: LibraryState,
  fromRemote: string[],
): LibraryState {
  const selected = new Set(fromRemote);
  const remoteMap = new Map(remote.collections.map((c) => [c.id, c]));
  const localIds = new Set(local.collections.map((c) => c.id));
  const collections = [
    ...local.collections.flatMap((c) => (selected.has(c.id) ? (remoteMap.get(c.id) ?? []) : c)),
    ...remote.collections.filter((c) => !localIds.has(c.id) && selected.has(c.id)),
  ];
  for (const c of collections)
    if (selected.has(c.id)) {
      const workspace = local.workspaces.find((w) => w.id === c.workspaceId && !w.trashedAt);
      const folder = local.folders.find((f) => f.id === workspace?.folderId && !f.trashedAt);
      if (!workspace || !folder || folder.protection)
        throw Error(
          'A remote collection needs an unavailable or protected workspace. Choose its local version.',
        );
    }
  return {
    ...local,
    collections,
    revision: Math.max(local.revision, remote.revision) + 1,
    updatedAt: Date.now(),
  };
}

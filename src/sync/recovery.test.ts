import { describe, expect, it } from 'vitest';
import { choices, combineCopies, planWindow } from './recovery';
import type { Collection, LibraryState } from '../domain/types';
const c = {
  id: 'c',
  workspaceId: 'w',
  tabs: [
    'https://a.example/',
    'https://b.example/',
    'https://b.example/',
    'about:config',
    'https://c.example/',
  ].map((url, i) => ({ url, pinned: i === 1 })),
} as Collection;
const l = {
  collections: [c],
  workspaces: [{ id: 'w', folderId: 'f' }],
  folders: [{ id: 'f' }],
  revision: 1,
} as LibraryState;
const r = { ...l, collections: [{ ...c, name: 'other' }] };
describe('recovery', () => {
  it('limits a unique window', () =>
    expect(planWindow(c, ['https://a.example/'], 1)).toMatchObject({
      duplicate: 2,
      unsupported: 1,
      pinned: 1,
      waiting: 1,
    }));
  it('selects remote changes only on request', () => {
    expect(choices(l, r)).toHaveLength(1);
    expect(combineCopies(l, r, []).collections).toEqual(l.collections);
    expect(combineCopies(l, r, ['c']).collections).toEqual(r.collections);
    expect(combineCopies(l, { ...r, collections: [] }, ['c']).collections).toEqual([]);
    expect(() => combineCopies({ ...l, folders: [] }, r, ['c'])).toThrow();
  });
});

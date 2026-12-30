import { storage } from 'wxt/utils/storage';
import type { LibraryState } from '../domain/types';
interface Checkpoint {
  name: string;
  time: number;
  state: LibraryState;
}
const rows = storage.defineItem<Checkpoint[]>('local:checkpoints-v1', { fallback: [] });
export const readHistory = () => rows.getValue();
export const clearHistory = () => rows.setValue([]);
export async function savePoint(name: string, state: LibraryState) {
  const old = await readHistory();
  await rows.setValue(
    [{ name: name.trim().slice(0, 64) || 'Recovery', time: Date.now(), state }, ...old].slice(0, 5),
  );
}

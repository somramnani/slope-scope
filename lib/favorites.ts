const FAVORITES_KEY = "slopescope-favorites";
const FAVORITES_EVENT = "slopescope-favorites-change";
const EMPTY_FAVORITES: string[] = [];
let cachedStoredValue: string | null = null;
let cachedFavorites: string[] = EMPTY_FAVORITES;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function readFavorites(storage: StorageLike): string[] {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(FAVORITES_KEY) ?? "[]");
    return Array.isArray(parsed) &&
      parsed.every((value) => typeof value === "string")
      ? parsed
      : [];
  } catch {
    return [];
  }
}

export function writeFavorites(storage: StorageLike, favorites: string[]) {
  storage.setItem(FAVORITES_KEY, JSON.stringify([...new Set(favorites)]));
}

/** Keeps client-only favorites out of the server-rendered dashboard. */
export function subscribeToFavorites(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(FAVORITES_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(FAVORITES_EVENT, onStoreChange);
  };
}

export function getBrowserFavoritesSnapshot() {
  const storedValue = window.localStorage.getItem(FAVORITES_KEY);
  if (storedValue === cachedStoredValue) return cachedFavorites;
  cachedStoredValue = storedValue;
  cachedFavorites = readFavorites(window.localStorage);
  return cachedFavorites;
}

export function getServerFavoritesSnapshot() {
  return EMPTY_FAVORITES;
}

export function notifyFavoritesChanged() {
  window.dispatchEvent(new Event(FAVORITES_EVENT));
}

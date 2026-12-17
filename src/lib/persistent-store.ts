export interface PersistentStore<T> {
  get: () => T;
  set: (value: T) => void;
  subscribe: (listener: () => void) => () => void;
}

interface StoreOptions<T> {
  key: string;
  fallback: T;
  /** Stored values can be stale or edited by hand, so check them before use. */
  isValid: (value: unknown) => value is T;
  getStorage?: () => Pick<Storage, 'getItem' | 'setItem'>;
}

/**
 * A small value kept in localStorage and shared between components.
 * If storage is blocked or full, it still works until the page closes.
 */
export function createPersistentStore<T>({
  key,
  fallback,
  isValid,
  getStorage = () => window.localStorage,
}: StoreOptions<T>): PersistentStore<T> {
  const listeners = new Set<() => void>();

  function read(): T {
    try {
      const raw = getStorage().getItem(key);
      const value: unknown = raw === null ? fallback : JSON.parse(raw);
      return isValid(value) ? value : fallback;
    } catch {
      return fallback;
    }
  }

  let current = read();
  const notify = () => listeners.forEach((listener) => listener());

  if (typeof window !== 'undefined') {
    // Fires only for changes made in other tabs. A null key means storage was cleared.
    window.addEventListener('storage', (event) => {
      if (event.key !== key && event.key !== null) return;
      current = read();
      notify();
    });
  }

  return {
    get: () => current,
    set(value) {
      current = value;
      try {
        getStorage().setItem(key, JSON.stringify(value));
      } catch {
        // Keep the in-memory value.
      }
      notify();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

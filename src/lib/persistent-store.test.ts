import { describe, expect, it, vi } from 'vitest';
import { createPersistentStore } from './persistent-store';

const isValid = (value: unknown): value is string => typeof value === 'string';

function createStore(stored: string | null, setItem = vi.fn()) {
  const getStorage = () => ({ getItem: () => stored, setItem });
  return createPersistentStore({ key: 'key', fallback: 'fallback', isValid, getStorage });
}

describe('createPersistentStore', () => {
  it('reads a saved value', () => {
    expect(createStore('"saved"').get()).toBe('saved');
  });

  it.each([
    ['nothing is saved', null],
    ['the saved value is the wrong type', '42'],
    ['the saved value is not JSON', '{oops'],
  ])('uses the fallback when %s', (_, stored) => {
    expect(createStore(stored).get()).toBe('fallback');
  });

  it('saves a new value and tells subscribers until they leave', () => {
    const setItem = vi.fn();
    const listener = vi.fn();
    const store = createStore(null, setItem);
    const unsubscribe = store.subscribe(listener);

    store.set('new');
    unsubscribe();
    store.set('newer');

    expect(setItem).toHaveBeenCalledWith('key', '"new"');
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('keeps working when storage is blocked', () => {
    const store = createPersistentStore({
      key: 'key',
      fallback: 'fallback',
      isValid,
      getStorage: () => {
        throw new Error('blocked');
      },
    });

    store.set('new');
    expect(store.get()).toBe('new');
  });
});

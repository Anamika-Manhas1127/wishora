import assert from 'node:assert/strict';
import test from 'node:test';
import { CardStorageError, createCardStore } from '../src/services/cardStorage.js';

function memoryStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
}

function card(overrides = {}) {
  return {
    recipient: 'Riya',
    sender: 'Alex',
    title: 'A little wish',
    message: 'Happy birthday, Riya!',
    occasion: 'Birthday',
    template: 'floral',
    theme: 'rose',
    font: 'script',
    fontSize: 20,
    alignment: 'center',
    animation: 'confetti',
    ...overrides
  };
}

test('cards can be created, updated, filtered, and removed across store instances', () => {
  const storage = memoryStorage();
  const store = createCardStore(storage);
  const saved = store.create(card());

  assert.equal(createCardStore(storage).get(saved._id).message, 'Happy birthday, Riya!');
  assert.equal(store.list({ search: 'riya', occasion: 'Birthday' })[0]._id, saved._id);
  assert.equal(store.list({ search: 'a little wish' })[0]._id, saved._id);
  assert.deepEqual(store.list({ occasion: 'Graduation' }), []);

  const second = store.create(card({ recipient: 'Jamie', occasion: 'Friendship', message: 'You are wonderful!' }));
  const persisted = [
    { ...saved, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
    { ...second, createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' }
  ];
  storage.setItem('wishora-cards-v1', JSON.stringify(persisted));
  assert.deepEqual(store.list({ sort: 'oldest' }).map(({ _id }) => _id), [saved._id, second._id]);
  assert.deepEqual(store.list().map(({ _id }) => _id), [second._id, saved._id]);

  const updated = store.update(saved._id, card({ message: 'Wishing you a lovely day!' }));
  assert.equal(updated.createdAt, '2025-01-01T00:00:00.000Z');
  assert.equal(updated.message, 'Wishing you a lovely day!');
  assert.equal(createCardStore(storage).get(saved._id).message, 'Wishing you a lovely day!');

  store.remove(saved._id);
  assert.equal(createCardStore(storage).get(saved._id), null);
  assert.throws(() => store.remove(saved._id), CardStorageError);
});

test('card data is validated and malformed saved data is reported without being replaced', () => {
  const storage = memoryStorage();
  const store = createCardStore(storage);

  assert.throws(() => store.create(card({ recipient: ' '.repeat(2) })), /recipient name/i);
  assert.throws(() => store.create(card({ occasion: 'Not an occasion' })), /occasion/i);
  assert.deepEqual(store.list(), []);

  storage.setItem('wishora-cards-v1', '{broken');
  assert.throws(() => store.list(), /could not be read/i);
  assert.equal(storage.getItem('wishora-cards-v1'), '{broken');
});

test('storage write failures are surfaced to the caller', () => {
  const storage = {
    getItem: () => null,
    setItem: () => { throw new Error('quota exceeded'); }
  };
  assert.throws(() => createCardStore(storage).create(card()), /storage may be full or unavailable/i);
});

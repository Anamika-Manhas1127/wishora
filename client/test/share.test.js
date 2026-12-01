import assert from 'node:assert/strict';
import test from 'node:test';
import { createShareHref, readSharedCard } from '../src/services/share.js';

const card = {
  _id: 'card-123',
  recipient: 'Zoë',
  sender: 'Ari',
  title: 'For you',
  message: 'You make every day brighter ✨',
  occasion: 'Friendship',
  template: 'scrapbook',
  theme: 'lilac',
  font: 'script',
  fontSize: 22,
  alignment: 'center',
  animation: 'stars',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z'
};

test('share links carry a readable card snapshot in the URL fragment', () => {
  const href = createShareHref(card);
  const [path, hash] = href.split('#');
  const id = path.split('/').pop();
  const decoded = readSharedCard(id, `#${hash}`);

  assert.equal(path, '/card/card-123');
  assert.equal(decoded.recipient, 'Zoë');
  assert.equal(decoded.message, card.message);
  assert.equal(decoded._id, card._id);
});

test('share links reject mismatched or invalid payloads', () => {
  const href = createShareHref(card);
  const hash = `#${href.split('#')[1]}`;

  assert.throws(() => readSharedCard('different-id', hash), /invalid or incomplete/i);
  assert.throws(() => readSharedCard(card._id, '#not-a-valid-payload'), /invalid or incomplete/i);
  assert.equal(readSharedCard(card._id, ''), null);
});

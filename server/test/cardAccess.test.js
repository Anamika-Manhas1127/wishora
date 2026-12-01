import assert from 'node:assert/strict';
import { once } from 'node:events';
import express from 'express';
import test from 'node:test';
import cardRoutes from '../routes/cardRoutes.js';

test('all card management endpoints require an owner key', async () => {
  const app = express();
  app.use('/api/cards', cardRoutes);
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const requests = [
      ['GET', '/api/cards'],
      ['POST', '/api/cards'],
      ['GET', '/api/cards/507f1f77bcf86cd799439011'],
      ['PUT', '/api/cards/507f1f77bcf86cd799439011'],
      ['DELETE', '/api/cards/507f1f77bcf86cd799439011']
    ];
    for (const [method, path] of requests) {
      const response = await fetch(`http://127.0.0.1:${port}${path}`, { method });
      assert.equal(response.status, 401, `${method} ${path} should require an owner key`);
      assert.match((await response.json()).message, /owner key is required/i);
    }
  } finally {
    server.close();
    await once(server, 'close');
  }
});

test('public card route is readable without an owner key but validates the ID', async () => {
  const app = express();
  app.use('/api/cards', cardRoutes);
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/cards/public/not-an-id`);
    assert.equal(response.status, 400);
    assert.match((await response.json()).message, /invalid card id/i);
  } finally {
    server.close();
    await once(server, 'close');
  }
});

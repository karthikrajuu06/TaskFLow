import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, describe, it } from 'node:test';
import dotenv from 'dotenv';
import { createApp } from '../app.js';
import { connectDB, disconnectDB } from '../config/db.js';

dotenv.config({ path: new URL('../.env', import.meta.url) });

describe('TaskFlow Backend API', () => {
  let server;
  let baseUrl;
  const createdIds = [];

  before(async () => {
    await connectDB();
    const app = createApp();
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    // Clean up any test tasks created during this run
    for (const id of createdIds) {
      await fetch(`${baseUrl}/api/tasks/${id}`, { method: 'DELETE' });
    }
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    await disconnectDB();
  });

  it('rejects missing MONGODB_URI cleanly in connectDB', async () => {
    await assert.rejects(() => connectDB(''), /MONGODB_URI is not defined/);
  });

  it('GET /api/health returns 200', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.success, true);
  });

  it('POST /api/tasks rejects invalid payloads with 400', async () => {
    const cases = [
      {},
      { title: '   ' },
      { title: 'Valid Title', priority: 'Urgent' },
      { title: 'Valid Title', status: 'Archived' },
      { title: 'Valid Title', dueDate: 'not-a-date' },
    ];

    for (const payload of cases) {
      const res = await fetch(`${baseUrl}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      assert.equal(res.status, 400);
      assert.equal(body.success, false);
    }
  });

  it('supports full CRUD lifecycle, filtering, sorting, and stats', async () => {
    const uniqueTitle = `__TestTask_${Date.now()}__`;

    // Create
    const createRes = await fetch(`${baseUrl}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `  ${uniqueTitle}  `,
        description: 'Automated test task',
        priority: 'High',
        status: 'Pending',
        dueDate: '2026-12-20T00:00:00.000Z',
      }),
    });
    const created = await createRes.json();
    assert.equal(createRes.status, 201);
    assert.equal(created.success, true);
    assert.equal(created.data.title, uniqueTitle);
    assert.ok(created.data._id);
    assert.ok(created.data.createdAt);
    createdIds.push(created.data._id);

    // Read by ID
    const getOneRes = await fetch(`${baseUrl}/api/tasks/${created.data._id}`);
    const fetched = await getOneRes.json();
    assert.equal(getOneRes.status, 200);
    assert.equal(fetched.data._id, created.data._id);

    // Search + filter + sort
    const searchRes = await fetch(
      `${baseUrl}/api/tasks?search=${encodeURIComponent(uniqueTitle)}&priority=High&status=Pending&sortBy=dueDate&order=asc`
    );
    const searchBody = await searchRes.json();
    assert.equal(searchRes.status, 200);
    assert.equal(searchBody.data.length, 1);
    assert.equal(searchBody.data[0]._id, created.data._id);

    // Stats
    const statsRes = await fetch(`${baseUrl}/api/tasks/stats`);
    const statsBody = await statsRes.json();
    assert.equal(statsRes.status, 200);
    assert.equal(statsBody.success, true);
    assert.equal(typeof statsBody.data.total, 'number');
    assert.ok(statsBody.data.total >= 1);
    assert.ok(statsBody.data.pending >= 1);

    // Update
    const updateRes = await fetch(`${baseUrl}/api/tasks/${created.data._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'In Progress', priority: 'Medium' }),
    });
    const updated = await updateRes.json();
    assert.equal(updateRes.status, 200);
    assert.equal(updated.data.status, 'In Progress');
    assert.equal(updated.data.priority, 'Medium');

    // Empty update rejected
    const emptyUpdateRes = await fetch(`${baseUrl}/api/tasks/${created.data._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    assert.equal(emptyUpdateRes.status, 400);

    // Delete
    const deleteRes = await fetch(`${baseUrl}/api/tasks/${created.data._id}`, {
      method: 'DELETE',
    });
    const deleted = await deleteRes.json();
    assert.equal(deleteRes.status, 200);
    assert.equal(deleted.success, true);

    // Confirm deleted -> 404
    const afterDeleteRes = await fetch(`${baseUrl}/api/tasks/${created.data._id}`);
    assert.equal(afterDeleteRes.status, 404);
  });

  it('handles invalid ObjectIds (400) and missing IDs (404)', async () => {
    for (const method of ['GET', 'PUT', 'DELETE']) {
      const invalidRes = await fetch(`${baseUrl}/api/tasks/not-a-valid-id`, {
        method,
        ...(method === 'PUT'
          ? {
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ title: 'Updated' }),
            }
          : {}),
      });
      assert.equal(invalidRes.status, 400);

      const missingRes = await fetch(
        `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
        {
          method,
          ...(method === 'PUT'
            ? {
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: 'Updated' }),
              }
            : {}),
        }
      );
      assert.equal(missingRes.status, 404);
    }
  });

  it('sorts tasks by createdAt ascending and descending', async () => {
    const tag = `__SortTest_${Date.now()}__`;
    const firstRes = await fetch(`${baseUrl}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: `${tag}_First` }),
    });
    const first = (await firstRes.json()).data;
    createdIds.push(first._id);

    await new Promise((r) => setTimeout(r, 25));

    const secondRes = await fetch(`${baseUrl}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: `${tag}_Second` }),
    });
    const second = (await secondRes.json()).data;
    createdIds.push(second._id);

    const ascRes = await fetch(
      `${baseUrl}/api/tasks?search=${encodeURIComponent(tag)}&sortBy=createdAt&order=asc`
    );
    const ascBody = await ascRes.json();
    assert.equal(ascRes.status, 200);
    assert.deepEqual(
      ascBody.data.map((t) => t._id),
      [first._id, second._id]
    );

    const descRes = await fetch(
      `${baseUrl}/api/tasks?search=${encodeURIComponent(tag)}&sortBy=createdAt&order=desc`
    );
    const descBody = await descRes.json();
    assert.equal(descRes.status, 200);
    assert.deepEqual(
      descBody.data.map((t) => t._id),
      [second._id, first._id]
    );
  });

  it('returns 404 for unknown routes', async () => {
    const res = await fetch(`${baseUrl}/api/nonexistent`);
    assert.equal(res.status, 404);
  });
});

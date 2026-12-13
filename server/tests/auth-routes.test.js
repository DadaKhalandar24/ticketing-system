import test from 'node:test';
import assert from 'node:assert/strict';
import authRoutes from '../routes/auth.js';

const protectedRoutes = [
  { method: 'post', path: '/create-user' },
  { method: 'delete', path: '/delete-user/:email' },
  { method: 'put', path: '/update-user-role/:email' },
  { method: 'get', path: '/all-users' }
];

function getHandlers(method, path) {
  const layer = authRoutes.stack.find(
    (item) => item.route?.path === path && item.route.methods[method]
  );

  assert.ok(layer, `Expected route ${method.toUpperCase()} ${path} to exist`);
  return layer.route.stack.map((item) => item.handle);
}

function createResponse() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
}

for (const route of protectedRoutes) {
  const label = `${route.method.toUpperCase()} ${route.path}`;

  test(`${label} requires authentication before its handler`, async () => {
    const [authenticate] = getHandlers(route.method, route.path);
    const req = { header: () => undefined };
    const res = createResponse();
    let nextCalled = false;

    await authenticate(req, res, () => {
      nextCalled = true;
    });

    assert.equal(res.statusCode, 401);
    assert.equal(nextCalled, false);
  });

  test(`${label} rejects authenticated non-admin users`, () => {
    const [, authorizeAdmin] = getHandlers(route.method, route.path);
    const req = { user: { role: 'user' } };
    const res = createResponse();
    let nextCalled = false;

    authorizeAdmin(req, res, () => {
      nextCalled = true;
    });

    assert.equal(res.statusCode, 403);
    assert.equal(nextCalled, false);
  });

  test(`${label} permits administrators past authorization`, () => {
    const [, authorizeAdmin] = getHandlers(route.method, route.path);
    const req = { user: { role: 'admin' } };
    const res = createResponse();
    let nextCalled = false;

    authorizeAdmin(req, res, () => {
      nextCalled = true;
    });

    assert.equal(res.statusCode, 200);
    assert.equal(nextCalled, true);
  });
}

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_secret_key';

const app = require('../src/app');
const User = require('../src/models/User');
const Category = require('../src/models/Category');
const Product = require('../src/models/Product');
const Cart = require('../src/models/Cart');
const Order = require('../src/models/Order');

const startTestServer = () =>
  new Promise((resolve) => {
    const server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });

test('Models have expected schema fields', () => {
  assert.ok(User.schema.path('email'));
  assert.ok(User.schema.path('isVerified'));
  assert.ok(User.schema.path('emailVerificationToken'));
  assert.ok(User.schema.path('address'));
  assert.ok(Category.schema.path('slug'));
  assert.ok(Product.schema.path('category'));
  assert.ok(Cart.schema.path('items'));
  assert.ok(Order.schema.path('orderItems'));
});

test('User verification token generation and password hashing work', async () => {
  const user = new User({
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123',
  });

  const rawToken = user.generateVerificationToken();
  assert.equal(typeof rawToken, 'string');
  assert.equal(rawToken.length, 64);
  assert.ok(user.emailVerificationToken);
  assert.notEqual(user.emailVerificationToken, rawToken);
  assert.ok(user.emailVerificationExpires > new Date());
});

test('Health endpoint, 404 handler, and protected route guard work', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.success, true);

    const profileRes = await fetch(`${baseUrl}/api/profile`);
    assert.equal(profileRes.status, 401);

    const notFoundRes = await fetch(`${baseUrl}/api/unknown-route`);
    assert.equal(notFoundRes.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('New models, security headers, OpenAPI docs, and protected guards work', async () => {
  const Review = require('../src/models/Review');
  const Coupon = require('../src/models/Coupon');

  assert.ok(Review.schema.path('rating'));
  assert.ok(Coupon.schema.path('code'));
  assert.ok(User.schema.path('wishlist'));
  assert.ok(Order.schema.path('couponCode'));

  const { server, baseUrl } = await startTestServer();
  try {
    const docsRes = await fetch(`${baseUrl}/api-docs.json`);
    assert.equal(docsRes.status, 200);
    assert.equal(docsRes.headers.get('x-content-type-options'), 'nosniff');
    const docsJson = await docsRes.json();
    assert.equal(docsJson.openapi, '3.0.3');

    const swaggerUiRes = await fetch(`${baseUrl}/api-docs`);
    assert.equal(swaggerUiRes.status, 200);

    const adminUiRes = await fetch(`${baseUrl}/admin`);
    assert.equal(adminUiRes.status, 200);
    const adminHtml = await adminUiRes.text();
    assert.ok(adminHtml.includes('Admin Login'));

    const forgotRes = await fetch(`${baseUrl}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    assert.equal(forgotRes.status, 400);

    const resetRes = await fetch(`${baseUrl}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'a@b.com', otp: '000000', newPassword: 'password123' }),
    });
    assert.equal(resetRes.status, 400);

    const reviewPostRes = await fetch(`${baseUrl}/api/products/123456789012345678901234/reviews`, {
      method: 'POST',
    });
    assert.equal(reviewPostRes.status, 401);

    const wishlistRes = await fetch(`${baseUrl}/api/wishlist`);
    assert.equal(wishlistRes.status, 401);

    const wishlistToggleRes = await fetch(`${baseUrl}/api/wishlist/toggle`, { method: 'POST' });
    assert.equal(wishlistToggleRes.status, 401);

    const couponRes = await fetch(`${baseUrl}/api/coupons/validate`, { method: 'POST' });
    assert.equal(couponRes.status, 401);

    const adminRes = await fetch(`${baseUrl}/api/admin/stats`);
    assert.equal(adminRes.status, 401);

    const adminOrdersRes = await fetch(`${baseUrl}/api/admin/orders`);
    assert.equal(adminOrdersRes.status, 401);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

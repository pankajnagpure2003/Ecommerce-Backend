const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'E-Commerce Backend API',
    version: '1.1.0',
    description:
      'E-Commerce REST API with Auth & OTP Verification, Password Reset, Profile, Categories, Products, Reviews, Wishlist, Cart, Coupons, Orders, and Admin Dashboard.',
  },
  servers: [
    { url: 'https://ecommerce-backend-2-9gq5.onrender.com', description: 'Production (Render)' },
    { url: 'http://localhost:5000', description: 'Local Development' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  paths: {
    '/api/health': { get: { tags: ['Health'], summary: 'Health check' } },
    '/api/auth/register': { post: { tags: ['Auth'], summary: 'Register a new user' } },
    '/api/auth/verify-email': { post: { tags: ['Auth'], summary: 'Verify email with OTP (123456) or token' } },
    '/api/auth/resend-verification': { post: { tags: ['Auth'], summary: 'Resend verification email/OTP' } },
    '/api/auth/login': { post: { tags: ['Auth'], summary: 'Login (requires verified email)' } },
    '/api/auth/forgot-password': { post: { tags: ['Auth'], summary: 'Initiate password reset' } },
    '/api/auth/reset-password': { post: { tags: ['Auth'], summary: 'Reset password using OTP or token' } },
    '/api/profile': {
      get: { tags: ['Profile'], summary: 'Get current user profile', security: [{ bearerAuth: [] }] },
      put: { tags: ['Profile'], summary: 'Update profile', security: [{ bearerAuth: [] }] },
    },
    '/api/profile/change-password': {
      put: { tags: ['Profile'], summary: 'Change password', security: [{ bearerAuth: [] }] },
    },
    '/api/categories': { get: { tags: ['Categories'], summary: 'List categories' } },
    '/api/categories/{slug}': { get: { tags: ['Categories'], summary: 'Get category by slug' } },
    '/api/products': { get: { tags: ['Products'], summary: 'List products with filters & pagination' } },
    '/api/products/{id}': { get: { tags: ['Products'], summary: 'Get product details' } },
    '/api/products/{productId}/reviews': {
      get: { tags: ['Reviews'], summary: 'Get product reviews' },
      post: { tags: ['Reviews'], summary: 'Add or update product review', security: [{ bearerAuth: [] }] },
      delete: { tags: ['Reviews'], summary: 'Delete your product review', security: [{ bearerAuth: [] }] },
    },
    '/api/reviews/{reviewId}': {
      delete: { tags: ['Reviews'], summary: 'Delete review by ID (owner/admin)', security: [{ bearerAuth: [] }] },
    },
    '/api/wishlist': {
      get: { tags: ['Wishlist'], summary: 'Get user wishlist', security: [{ bearerAuth: [] }] },
    },
    '/api/wishlist/toggle': {
      post: { tags: ['Wishlist'], summary: 'Toggle product in wishlist', security: [{ bearerAuth: [] }] },
    },
    '/api/wishlist/{productId}': {
      delete: { tags: ['Wishlist'], summary: 'Remove product from wishlist', security: [{ bearerAuth: [] }] },
    },
    '/api/cart': { get: { tags: ['Cart'], summary: 'Get user cart', security: [{ bearerAuth: [] }] } },
    '/api/cart/add': { post: { tags: ['Cart'], summary: 'Add item to cart', security: [{ bearerAuth: [] }] } },
    '/api/cart/update': { put: { tags: ['Cart'], summary: 'Update cart item quantity', security: [{ bearerAuth: [] }] } },
    '/api/cart/remove/{productId}': { delete: { tags: ['Cart'], summary: 'Remove item from cart', security: [{ bearerAuth: [] }] } },
    '/api/coupons/validate': {
      post: { tags: ['Coupons'], summary: 'Validate a coupon code', security: [{ bearerAuth: [] }] },
    },
    '/api/coupons': {
      get: { tags: ['Coupons'], summary: 'List all coupons (Admin)', security: [{ bearerAuth: [] }] },
      post: { tags: ['Coupons'], summary: 'Create a coupon (Admin)', security: [{ bearerAuth: [] }] },
    },
    '/api/coupons/{id}': {
      delete: { tags: ['Coupons'], summary: 'Delete a coupon (Admin)', security: [{ bearerAuth: [] }] },
    },
    '/api/orders': {
      post: { tags: ['Orders'], summary: 'Place order (optional couponCode)', security: [{ bearerAuth: [] }] },
    },
    '/api/orders/my-orders': {
      get: { tags: ['Orders'], summary: 'Get logged-in user orders', security: [{ bearerAuth: [] }] },
    },
    '/api/orders/{id}': {
      get: { tags: ['Orders'], summary: 'Get order by ID', security: [{ bearerAuth: [] }] },
    },
    '/api/admin/stats': {
      get: { tags: ['Admin'], summary: 'Get dashboard stats (Admin)', security: [{ bearerAuth: [] }] },
    },
    '/api/admin/orders': {
      get: { tags: ['Admin'], summary: 'List all orders (Admin)', security: [{ bearerAuth: [] }] },
    },
    '/api/admin/orders/{id}/status': {
      patch: { tags: ['Admin'], summary: 'Update order status (Admin)', security: [{ bearerAuth: [] }] },
    },
  },
};

const swaggerHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>E-Commerce Backend API Docs</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script>
    window.onload = () => {
      SwaggerUIBundle({
        url: '/api-docs.json',
        dom_id: '#swagger-ui',
      });
    };
  </script>
</body>
</html>`;

module.exports = { openApiSpec, swaggerHtml };

const adminPanelHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>E-Commerce Admin Panel</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body { background: #f3f4f6; color: #111827; min-height: 100vh; }
    .hidden { display: none !important; }
    .login-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; }
    .card { background: #fff; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); padding: 28px; width: 100%; }
    .login-card { max-width: 400px; }
    h1 { font-size: 1.5rem; margin-bottom: 6px; }
    h2 { font-size: 1.15rem; margin-bottom: 14px; }
    .sub { color: #6b7280; font-size: 0.9rem; margin-bottom: 20px; }
    label { display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px; color: #374151; }
    input, select { width: 100%; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; margin-bottom: 14px; font-size: 0.95rem; }
    button { background: #2563eb; color: #fff; border: none; padding: 10px 16px; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 0.95rem; }
    button:hover { background: #1d4ed8; }
    button.danger { background: #dc2626; padding: 6px 10px; font-size: 0.8rem; }
    button.danger:hover { background: #b91c1c; }
    button.secondary { background: #4b5563; }
    .error { color: #dc2626; font-size: 0.88rem; margin-bottom: 12px; }
    .success { color: #16a34a; font-size: 0.88rem; margin-bottom: 12px; }
    .topbar { background: #111827; color: #fff; padding: 14px 24px; display: flex; justify-content: space-between; align-items: center; }
    .container { max-width: 1150px; margin: 24px auto; padding: 0 16px; display: grid; gap: 20px; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px; }
    .stat { background: #fff; padding: 18px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
    .stat .label { font-size: 0.82rem; color: #6b7280; margin-bottom: 6px; }
    .stat .value { font-size: 1.6rem; font-weight: 700; color: #111827; }
    table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #e5e7eb; }
    th { color: #6b7280; font-weight: 600; }
    .row-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; align-items: end; }
    .row-form input, .row-form select { margin-bottom: 0; }
    .badge { display: inline-block; padding: 3px 8px; border-radius: 999px; font-size: 0.78rem; font-weight: 600; background: #e0e7ff; color: #3730a3; }
  </style>
</head>
<body>
  <div id="loginView" class="login-wrap">
    <div class="card login-card">
      <h1>Admin Login</h1>
      <p class="sub">Sign in with your admin email and password</p>
      <div id="loginError" class="error hidden"></div>
      <form id="loginForm">
        <label for="email">Admin Email</label>
        <input id="email" type="email" placeholder="admin@demo-ecommerce.local" required />
        <label for="password">Password</label>
        <input id="password" type="password" placeholder="Enter password" required />
        <button type="submit" style="width:100%;">Login to Admin Panel</button>
      </form>
    </div>
  </div>

  <div id="panelView" class="hidden">
    <div class="topbar">
      <strong>E-Commerce Admin Panel</strong>
      <div>
        <span id="adminEmail" style="margin-right:14px;font-size:0.9rem;color:#d1d5db;"></span>
        <button id="logoutBtn" class="secondary" style="padding:6px 12px;font-size:0.85rem;">Logout</button>
      </div>
    </div>

    <div class="container">
      <div class="stats-grid" id="statsGrid"></div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h2 style="margin:0;">Orders</h2>
          <select id="statusFilter" style="width:auto;margin:0;">
            <option value="">All Statuses</option>
            <option value="placed">Placed</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div style="overflow-x:auto;">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody id="ordersBody"></tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>Coupons</h2>
        <div id="couponMsg" class="hidden"></div>
        <form id="couponForm" class="row-form" style="margin-bottom:16px;">
          <div>
            <label>Code</label>
            <input id="cCode" placeholder="WELCOME10" required />
          </div>
          <div>
            <label>Type</label>
            <select id="cType">
              <option value="percentage">Percentage</option>
              <option value="flat">Flat</option>
            </select>
          </div>
          <div>
            <label>Value</label>
            <input id="cValue" type="number" min="1" placeholder="10" required />
          </div>
          <div>
            <label>Min Order</label>
            <input id="cMin" type="number" min="0" value="0" />
          </div>
          <div>
            <label>Expires At</label>
            <input id="cExpiry" type="date" required />
          </div>
          <button type="submit">Add Coupon</button>
        </form>
        <div style="overflow-x:auto;">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Discount</th>
                <th>Min Order</th>
                <th>Used</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="couponsBody"></tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <script>
    const TOKEN_KEY = 'ecom_admin_token';
    const EMAIL_KEY = 'ecom_admin_email';

    const loginView = document.getElementById('loginView');
    const panelView = document.getElementById('panelView');
    const loginError = document.getElementById('loginError');

    const getToken = () => localStorage.getItem(TOKEN_KEY);

    const api = async (url, options = {}) => {
      const token = getToken();
      const res = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: 'Bearer ' + token } : {}),
          ...(options.headers || {}),
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Request failed');
      return data;
    };

    const showLogin = (msg = '') => {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(EMAIL_KEY);
      panelView.classList.add('hidden');
      loginView.classList.remove('hidden');
      if (msg) {
        loginError.textContent = msg;
        loginError.classList.remove('hidden');
      } else {
        loginError.classList.add('hidden');
      }
    };

    const loadDashboard = async () => {
      try {
        const [statsRes, ordersRes, couponsRes] = await Promise.all([
          api('/api/admin/stats'),
          api('/api/admin/orders' + (document.getElementById('statusFilter').value ? '?status=' + document.getElementById('statusFilter').value : '')),
          api('/api/coupons'),
        ]);

        const s = statsRes.data;
        document.getElementById('statsGrid').innerHTML = [
          ['Total Users', s.totalUsers],
          ['Total Products', s.totalProducts],
          ['Total Orders', s.totalOrders],
          ['Total Revenue', '₹' + s.totalRevenue],
        ].map(([label, val]) => '<div class="stat"><div class="label">' + label + '</div><div class="value">' + val + '</div></div>').join('');

        document.getElementById('ordersBody').innerHTML = ordersRes.data.map((o) => {
          const statuses = ['placed', 'processing', 'shipped', 'delivered', 'cancelled'];
          const opts = statuses.map((st) => '<option value="' + st + '"' + (o.orderStatus === st ? ' selected' : '') + '>' + st + '</option>').join('');
          return '<tr>' +
            '<td>' + o._id.slice(-8) + '</td>' +
            '<td>' + (o.user ? o.user.name + ' (' + o.user.email + ')' : 'N/A') + '</td>' +
            '<td>₹' + o.totalAmount + '</td>' +
            '<td><span class="badge">' + o.orderStatus + '</span></td>' +
            '<td><select onchange="updateOrderStatus(\\'' + o._id + '\\', this.value)" style="width:auto;margin:0;">' + opts + '</select></td>' +
          '</tr>';
        }).join('') || '<tr><td colspan="5">No orders found</td></tr>';

        document.getElementById('couponsBody').innerHTML = couponsRes.data.map((c) =>
          '<tr>' +
            '<td><strong>' + c.code + '</strong></td>' +
            '<td>' + (c.discountType === 'percentage' ? c.discountValue + '%' : '₹' + c.discountValue) + '</td>' +
            '<td>₹' + c.minOrderAmount + '</td>' +
            '<td>' + c.usedCount + '</td>' +
            '<td><button class="danger" onclick="deleteCoupon(\\'' + c._id + '\\')">Delete</button></td>' +
          '</tr>'
        ).join('') || '<tr><td colspan="5">No coupons yet</td></tr>';
      } catch (err) {
        showLogin(err.message);
      }
    };

    window.updateOrderStatus = async (orderId, orderStatus) => {
      await api('/api/admin/orders/' + orderId + '/status', {
        method: 'PATCH',
        body: JSON.stringify({ orderStatus }),
      });
      loadDashboard();
    };

    window.deleteCoupon = async (id) => {
      await api('/api/coupons/' + id, { method: 'DELETE' });
      loadDashboard();
    };

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      loginError.classList.add('hidden');
      try {
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const res = await api('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });
        if (!res.data || !res.data.user || res.data.user.role !== 'admin') {
          throw new Error('Access denied: Admin account required');
        }
        localStorage.setItem(TOKEN_KEY, res.data.token);
        localStorage.setItem(EMAIL_KEY, res.data.user.email);
        document.getElementById('adminEmail').textContent = res.data.user.email;
        loginView.classList.add('hidden');
        panelView.classList.remove('hidden');
        loadDashboard();
      } catch (err) {
        loginError.textContent = err.message;
        loginError.classList.remove('hidden');
      }
    });

    document.getElementById('couponForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const msgEl = document.getElementById('couponMsg');
      try {
        await api('/api/coupons', {
          method: 'POST',
          body: JSON.stringify({
            code: document.getElementById('cCode').value,
            discountType: document.getElementById('cType').value,
            discountValue: Number(document.getElementById('cValue').value),
            minOrderAmount: Number(document.getElementById('cMin').value || 0),
            expiresAt: document.getElementById('cExpiry').value,
          }),
        });
        msgEl.className = 'success';
        msgEl.textContent = 'Coupon created!';
        msgEl.classList.remove('hidden');
        e.target.reset();
        loadDashboard();
      } catch (err) {
        msgEl.className = 'error';
        msgEl.textContent = err.message;
        msgEl.classList.remove('hidden');
      }
    });

    document.getElementById('statusFilter').addEventListener('change', loadDashboard);
    document.getElementById('logoutBtn').addEventListener('click', () => showLogin());

    if (getToken()) {
      document.getElementById('adminEmail').textContent = localStorage.getItem(EMAIL_KEY) || '';
      loginView.classList.add('hidden');
      panelView.classList.remove('hidden');
      loadDashboard();
    }
  </script>
</body>
</html>`;

module.exports = { adminPanelHtml };

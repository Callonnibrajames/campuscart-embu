require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { initDb, run, getOne, getAll } = require('./db');
const { sendCodeEmail } = require('./utils/email');

const app = express();
app.use(express.json({ limit: '12mb' }));
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const codes = new Map();
const ADMIN_EMAIL = 'calvinayisi5@gmail.com';

const PRODUCT_SELLER_CATS = [
  'Product Sellers','Whole Sale Nyanya','Cereals','Mayai Tray','Drinks',
  'Second-hand Items','Electronics Shops','Vendors','Gas Refilling',
  'Men Fashion Designs','Ladies Fashion Designs','Mama Mboga'
];
function sellerFeeFor(category){
  return PRODUCT_SELLER_CATS.includes(category) ? 500 : 300;
}

function auth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Please sign in' });
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { res.status(401).json({ error: 'Session expired' }); }
}

app.get('/api/health', (_, res) => res.json({ ok: true }));

app.get('/api/auth/me', auth, (req, res) => {
  const u = getOne('SELECT id, email, name, phone, role FROM users WHERE id = ?', [req.user.id]);
  if (!u) return res.status(401).json({ error: 'User not found' });
  res.json({ user: u });
});

app.post('/api/auth/send-code', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  if (!email.includes('@')) return res.status(400).json({ error: 'Invalid email' });
  const code = String(Math.floor(100000 + Math.random() * 900000));
  codes.set(email, { code, expires: Date.now() + 600000 });
  try {
    const r = await sendCodeEmail(email, 'Campus Cart Code', code);
    if (r.devMode) return res.json({ success: true, devMode: true, devCode: code });
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/auth/verify-code', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const code = String(req.body.code || '').trim();
  const rec = codes.get(email);
  if (!rec) return res.status(400).json({ error: 'Request code first' });
  if (Date.now() > rec.expires) { codes.delete(email); return res.status(400).json({ error: 'Expired' }); }
  if (rec.code !== code) return res.status(400).json({ error: 'Wrong code' });
  codes.delete(email);
  res.json({ success: true });
});

app.post('/api/auth/register', async (req, res) => {
  const { email, password, name, phone, role } = req.body;
  const e = String(email || '').trim().toLowerCase();
  if (!e || !password || password.length < 6) return res.status(400).json({ error: 'Email + 6 char password' });
  if (getOne('SELECT id FROM users WHERE email = ?', [e])) return res.status(400).json({ error: 'Email registered' });
  const hash = await bcrypt.hash(password, 10);
  const safeRole = (e === ADMIN_EMAIL) ? 'admin' : ((role === 'seller') ? 'seller' : 'customer');
  const id = run('INSERT INTO users (email, password_hash, name, phone, role, created_at) VALUES (?,?,?,?,?,?)',
    [e, hash, name || 'User', phone || '', safeRole, Date.now()]);
  const user = { id, email: e, name: name || 'User', role: safeRole };
  res.json({ success: true, token: jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '365d' }), user });
});

app.post('/api/auth/login', async (req, res) => {
  const e = String(req.body.email || '').trim().toLowerCase();
  let u = getOne('SELECT * FROM users WHERE email = ?', [e]);
  if (!u) return res.status(400).json({ error: 'Invalid login' });
  if (!await bcrypt.compare(String(req.body.password || ''), u.password_hash)) return res.status(400).json({ error: 'Invalid login' });

  if (e === ADMIN_EMAIL && u.role !== 'admin') {
    run('UPDATE users SET role = ? WHERE id = ?', ['admin', u.id]);
    u.role = 'admin';
  }
  const user = { id: u.id, email: u.email, name: u.name, role: u.role };
  res.json({ success: true, token: jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '365d' }), user });
});

// Shops
app.get('/api/shops', (req, res) => {
  const now = Date.now();
  if (req.query.owner) {
    const shops = getAll('SELECT * FROM shops WHERE owner_id = ? ORDER BY id DESC', [req.query.owner]);
    return res.json({ shops });
  }
  const shops = getAll("SELECT * FROM shops WHERE status='approved' ORDER BY id DESC")
    .filter(s => !s.expires_at || Number(s.expires_at) > now);
  res.json({ shops });
});

app.get('/api/shops/:id', (req, res) => {
  const shop = getOne('SELECT * FROM shops WHERE id = ?', [req.params.id]);
  if (!shop) return res.status(404).json({ error: 'Not found' });
  const products = getAll('SELECT * FROM products WHERE shop_id = ?', [shop.id]);
  res.json({ shop, products });
});

app.post('/api/shops', auth, (req, res) => {
  const { name, category, area, description, phone, delivery_fee, icon, photo } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  const id = run(
    'INSERT INTO shops (owner_id, name, category, area, description, phone, delivery_fee, icon, photo, status, available, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
    [req.user.id, name, category || 'Other', area || 'Embu Town', description || '', phone || '', delivery_fee || 'Ask seller', icon || '🏪', photo || '', 'pending_payment', 1, Date.now()]
  );
  res.json({ success: true, shop_id: id });
});

app.put('/api/shops/:id/availability', auth, (req, res) => {
  const shop = getOne('SELECT * FROM shops WHERE id = ?', [req.params.id]);
  if (!shop) return res.status(404).json({ error: 'Shop not found' });
  if (shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Not your shop' });
  const val = req.body.available ? 1 : 0;
  run('UPDATE shops SET available = ?, busy_until = ? WHERE id = ?', [val, val ? null : Date.now() + 10 * 60 * 1000, shop.id]);
  res.json({ success: true });
});

app.put('/api/shops/:id', auth, (req, res) => {
  const shop = getOne('SELECT * FROM shops WHERE id = ?', [req.params.id]);
  if (!shop) return res.status(404).json({ error: 'Not found' });
  if (shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Not your shop' });
  const { name, category, area, description, phone, delivery_fee } = req.body;
  run('UPDATE shops SET name=?, category=?, area=?, description=?, phone=?, delivery_fee=? WHERE id=?',
    [name ?? shop.name, category ?? shop.category, area ?? shop.area, description ?? shop.description, phone ?? shop.phone, delivery_fee ?? shop.delivery_fee, shop.id]);
  res.json({ success: true });
});

// Products
app.post('/api/products', auth, (req, res) => {
  const { shop_id, name, price, description, icon, item_class, photo } = req.body;
  const shop = getOne('SELECT * FROM shops WHERE id = ?', [shop_id]);
  if (!shop || (shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL)) return res.status(403).json({ error: 'Not your shop' });
  const id = run(
    'INSERT INTO products (shop_id, name, price, description, icon, item_class, photo, created_at) VALUES (?,?,?,?,?,?,?,?)',
    [shop_id, name, price || 'Ask seller', description || '', icon || '📦', item_class || 'Others', photo || '', Date.now()]
  );
  res.json({ success: true, product_id: id });
});

app.put('/api/products/:id', auth, (req, res) => {
  const p = getOne('SELECT * FROM products WHERE id = ?', [req.params.id]);
  if (!p) return res.status(404).json({ error: 'Not found' });
  const shop = getOne('SELECT * FROM shops WHERE id = ?', [p.shop_id]);
  if (!shop || (shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL)) return res.status(403).json({ error: 'Not allowed' });
  const { name, price, description, icon, item_class } = req.body;
  run('UPDATE products SET name=?, price=?, description=?, icon=?, item_class=? WHERE id=?',
    [name ?? p.name, price ?? p.price, description ?? p.description, icon ?? p.icon, item_class ?? p.item_class, p.id]);
  res.json({ success: true });
});

app.delete('/api/products/:id', auth, (req, res) => {
  const p = getOne('SELECT * FROM products WHERE id = ?', [req.params.id]);
  if (!p) return res.status(404).json({ error: 'Not found' });
  const shop = getOne('SELECT * FROM shops WHERE id = ?', [p.shop_id]);
  if (!shop || (shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL)) return res.status(403).json({ error: 'Not allowed' });
  run('DELETE FROM products WHERE id = ?', [p.id]);
  res.json({ success: true });
});

// Orders
app.post('/api/orders', auth, (req, res) => {
  const { shop_id, items, landmark, note } = req.body;
  const shop = getOne('SELECT * FROM shops WHERE id = ?', [shop_id]);
  if (!shop) return res.status(404).json({ error: 'Shop not found' });
  let subtotal = 0;
  const cleanItems = items.map(it => {
    const p = getOne('SELECT * FROM products WHERE id = ? AND shop_id = ?', [it.product_id, shop_id]);
    const qty = Math.max(1, Number(it.qty) || 1);
    const numericPrice = Number(String(p.price || '').replace(/[^0-9.]/g, '')) || 0;
    subtotal += numericPrice * qty;
    return { product_id: p.id, name: p.name, price: p.price, qty };
  });
  const commission = Math.round(subtotal * 0.05);
  const id = run(
    'INSERT INTO orders (customer_id, shop_id, items, subtotal, delivery_fee, total, commission, landmark, note, status, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
    [req.user.id, shop_id, JSON.stringify(cleanItems), subtotal, 0, subtotal, commission, landmark || '', note || '', 'pending', Date.now()]
  );
  const availCats = ['Boda Boda Riders','Mama Fua','Plumbers','Nail Tech Services','Taxi Services'];
  if(availCats.includes(shop.category)){
    run('UPDATE shops SET busy_until = ? WHERE id = ?', [Date.now() + 10 * 60 * 1000, shop_id]);
  }
  res.json({ success: true, order_id: id, total: subtotal, commission });
});

app.get('/api/orders/my', auth, (req, res) => {
  const orders = getAll('SELECT o.*, s.name AS shop_name FROM orders o JOIN shops s ON s.id=o.shop_id WHERE o.customer_id=? ORDER BY o.id DESC', [req.user.id]);
  res.json({ orders: orders.map(o => ({ ...o, items: JSON.parse(o.items) })) });
});

// Messages
app.get('/api/messages/:shopId', (req, res) =>
  res.json({ messages: getAll('SELECT * FROM messages WHERE shop_id=? ORDER BY id ASC', [req.params.shopId]) })
);

app.post('/api/messages', auth, (req, res) => {
  const { shop_id, text, from_role } = req.body;
  const id = run('INSERT INTO messages (shop_id, sender_name, from_role, text, created_at) VALUES (?,?,?,?,?)',
    [shop_id, req.user.name || req.user.email, from_role || 'customer', text, Date.now()]);
  res.json({ success: true, message_id: id });
});

// Payments
app.post('/api/payment/seller/initiate', auth, (req, res) => {
  const shopId = req.body.shop_id || 0;
  const shop = shopId ? getOne('SELECT * FROM shops WHERE id = ?', [shopId]) : null;
  const fee = sellerFeeFor(shop ? shop.category : '');
  const till = getOne("SELECT value FROM platform_settings WHERE key='mpesa_till'")?.value || 'SET_YOUR_TILL';
  const ref = 'CC_' + Date.now() + '_' + Math.floor(Math.random() * 9999);
  run('INSERT INTO seller_payments (shop_id, seller_email, amount, reference, status, created_at) VALUES (?,?,?,?,?,?)',
    [shopId, req.user.email, fee, ref, 'pending', Date.now()]);
  res.json({ success: true, reference: ref, fee, till });
});

// Admin
app.get('/api/admin/payments', auth, (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const payments = getAll('SELECT * FROM seller_payments ORDER BY id DESC');
  const totalUsers = getOne('SELECT COUNT(*) c FROM users').c;
  const totalSellers = getOne("SELECT COUNT(*) c FROM users WHERE role='seller'").c;
  const totalCustomers = getOne("SELECT COUNT(*) c FROM users WHERE role='customer'").c;
  const totalShops = getOne('SELECT COUNT(*) c FROM shops').c;
  const totalOrders = getOne('SELECT COUNT(*) c FROM orders').c;
  const totalCommission = getOne('SELECT COALESCE(SUM(commission),0) r FROM orders').r;
  res.json({ payments, stats: { totalUsers, totalSellers, totalCustomers, totalShops, totalOrders, totalCommission } });
});

app.post('/api/admin/payment/confirm/:reference', auth, (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const p = getOne('SELECT * FROM seller_payments WHERE reference = ?', [req.params.reference]);
  if (!p) return res.status(404).json({ error: 'Not found' });
  const now = Date.now();
  const expires = now + 30 * 86400000;
  run('UPDATE seller_payments SET status=?, confirmed_at=? WHERE id=?', ['paid', now, p.id]);
  if (p.shop_id) run("UPDATE shops SET status='approved', expires_at=? WHERE id=?", [expires, p.shop_id]);
  res.json({ success: true });
});

initDb().then(() => {
  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => console.log('CampusCart running at http://localhost:' + PORT));
}).catch(err => {
  console.error('DB init failed:', err);
});
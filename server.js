require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { initDb, run, getOne, getAll } = require('./db');
const { sendCodeEmail } = require('./utils/email');

const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const codes = new Map();
const ADMIN_EMAIL = 'calvinayisi5@gmail.com';

const PRODUCT_SELLER_CATS = [
  'Product Sellers','Whole Sale Nyanya','Cereals','Mayai Tray','Drinks',
  'Second-hand Items','Electronics Shops','Vendors','Gas Refilling',
  'Men Fashion Designs','Ladies Fashion Designs','Cosmetics','Perfume Refillers'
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

app.get('/api/auth/me', auth, async (req, res) => {
  const u = await getOne('SELECT id, email, name, phone, role FROM users WHERE id = $1', [req.user.id]);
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
  const existing = await getOne('SELECT id FROM users WHERE email = $1', [e]);
  if (existing) return res.status(400).json({ error: 'Email registered' });

  const hash = await bcrypt.hash(password, 10);
  const safeRole = (e === ADMIN_EMAIL) ? 'admin' : ((role === 'seller') ? 'seller' : 'customer');
  const id = await run(
    'INSERT INTO users (email, password_hash, name, phone, role, created_at) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id',
    [e, hash, name || 'User', phone || '', safeRole, Date.now()]
  );
  const user = { id, email: e, name: name || 'User', role: safeRole };
  res.json({ success: true, token: jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '365d' }), user });
});

app.post('/api/auth/login', async (req, res) => {
  const e = String(req.body.email || '').trim().toLowerCase();
  const u = await getOne('SELECT * FROM users WHERE email = $1', [e]);
  if (!u) return res.status(400).json({ error: 'Invalid login' });
  if (!await bcrypt.compare(String(req.body.password || ''), u.password_hash)) return res.status(400).json({ error: 'Invalid login' });

  if (e === ADMIN_EMAIL && u.role !== 'admin') {
    await run('UPDATE users SET role = $1 WHERE id = $2', ['admin', u.id]);
    u.role = 'admin';
  }
  const user = { id: u.id, email: u.email, name: u.name, role: u.role };
  res.json({ success: true, token: jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '365d' }), user });
});

app.get('/api/shops', async (req, res) => {
  const now = Date.now();
  if (req.query.owner) {
    const shops = await getAll('SELECT * FROM shops WHERE owner_id = $1 ORDER BY id DESC', [req.query.owner]);
    return res.json({ shops });
  }
  const shops = await getAll("SELECT * FROM shops WHERE status='approved' ORDER BY id DESC");
  res.json({ shops: shops.filter(s => !s.expires_at || Number(s.expires_at) > now) });
});

app.get('/api/shops/:id', async (req, res) => {
  const shop = await getOne('SELECT * FROM shops WHERE id = $1', [req.params.id]);
  if (!shop) return res.status(404).json({ error: 'Not found' });
  const products = await getAll('SELECT * FROM products WHERE shop_id = $1', [shop.id]);
  res.json({ shop, products });
});

app.post('/api/shops', auth, async (req, res) => {
  const { name, category, area, description, phone, delivery_fee, icon, photo } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  const fee = delivery_fee !== undefined && delivery_fee !== null ? String(delivery_fee).trim() : '';
  const id = await run(
    'INSERT INTO shops (owner_id, name, category, area, description, phone, delivery_fee, icon, photo, status, available, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id',
    [req.user.id, name, category || 'Other', area || 'Embu Town', description || '', phone || '', fee, icon || '🏪', photo || '', 'pending_payment', 1, Date.now()]
  );
  res.json({ success: true, shop_id: id });
});

app.put('/api/shops/:id/availability', auth, async (req, res) => {
  const shop = await getOne('SELECT * FROM shops WHERE id = $1', [req.params.id]);
  if (!shop) return res.status(404).json({ error: 'Shop not found' });
  if (shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Not your shop' });
  const val = req.body.available ? 1 : 0;
  await run('UPDATE shops SET available = $1, busy_until = $2 WHERE id = $3',
    [val, val ? null : Date.now() + 10 * 60 * 1000, shop.id]);
  res.json({ success: true });
});

app.post('/api/products', auth, async (req, res) => {
  const { shop_id, name, price, description, icon, item_class, photo } = req.body;
  const shop = await getOne('SELECT * FROM shops WHERE id = $1', [shop_id]);
  if (!shop || (shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL)) return res.status(403).json({ error: 'Not your shop' });
  const id = await run(
    'INSERT INTO products (shop_id, name, price, description, icon, item_class, photo, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id',
    [shop_id, name, Number(price), description || '', icon || '📦', item_class || 'Others', photo || '', Date.now()]
  );
  res.json({ success: true, product_id: id });
});

app.delete('/api/products/:id', auth, async (req, res) => {
  const p = await getOne('SELECT * FROM products WHERE id = $1', [req.params.id]);
  if (!p) return res.status(404).json({ error: 'Not found' });
  const shop = await getOne('SELECT * FROM shops WHERE id = $1', [p.shop_id]);
  if (!shop || (shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL)) return res.status(403).json({ error: 'Not allowed' });
  await run('DELETE FROM products WHERE id = $1', [p.id]);
  res.json({ success: true });
});

app.post('/api/orders', auth, async (req, res) => {
  const { shop_id, items, landmark, note } = req.body;
  const shop = await getOne('SELECT * FROM shops WHERE id = $1', [shop_id]);
  if (!shop) return res.status(404).json({ error: 'Shop not found' });
  let subtotal = 0;
  const cleanItems = [];
  for (const it of items) {
    const p = await getOne('SELECT * FROM products WHERE id = $1 AND shop_id = $2', [it.product_id, shop_id]);
    const qty = Math.max(1, Number(it.qty) || 1);
    subtotal += p.price * qty;
    cleanItems.push({ product_id: p.id, name: p.name, price: p.price, qty });
  }
  const total = subtotal;
  const commission = Math.round(subtotal * 0.05);
  const id = await run(
    'INSERT INTO orders (customer_id, shop_id, items, subtotal, delivery_fee, total, commission, landmark, note, status, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING id',
    [req.user.id, shop_id, JSON.stringify(cleanItems), subtotal, 0, total, commission, landmark || '', note || '', 'pending', Date.now()]
  );
  const availCats = ['Boda Boda Riders','Mama Fua','Plumbers','Nail Tech Services','Taxi Services','Bike Ride Services'];
  if(availCats.includes(shop.category)){
    await run('UPDATE shops SET busy_until = $1 WHERE id = $2', [Date.now() + 10 * 60 * 1000, shop_id]);
  }
  res.json({ success: true, order_id: id, total, commission });
});

app.get('/api/orders/my', auth, async (req, res) => {
  const orders = await getAll('SELECT o.*, s.name AS shop_name FROM orders o JOIN shops s ON s.id=o.shop_id WHERE o.customer_id=$1 ORDER BY o.id DESC', [req.user.id]);
  res.json({ orders: orders.map(o => ({ ...o, items: JSON.parse(o.items) })) });
});

app.get('/api/orders/seller', auth, async (req, res) => {
  const orders = await getAll('SELECT o.*, s.name AS shop_name FROM orders o JOIN shops s ON s.id=o.shop_id WHERE s.owner_id=$1 ORDER BY o.id DESC', [req.user.id]);
  res.json({ orders: orders.map(o => ({ ...o, items: JSON.parse(o.items) })) });
});

app.put('/api/orders/:id/status', auth, async (req, res) => {
  await run('UPDATE orders SET status = $1 WHERE id = $2', [req.body.status, req.params.id]);
  res.json({ success: true });
});

app.get('/api/messages/:shopId', async (req, res) =>
  res.json({ messages: await getAll('SELECT * FROM messages WHERE shop_id=$1 ORDER BY id ASC', [req.params.shopId]) })
);

app.post('/api/messages', auth, async (req, res) => {
  const { shop_id, text, from_role } = req.body;
  const id = await run('INSERT INTO messages (shop_id, sender_name, from_role, text, created_at) VALUES ($1,$2,$3,$4,$5) RETURNING id',
    [shop_id, req.user.name || req.user.email, from_role || 'customer', text, Date.now()]);
  res.json({ success: true, message_id: id });
});

app.get('/api/payment/config', async (_, res) => {
  const row = await getOne("SELECT value FROM platform_settings WHERE key='mpesa_till'");
  res.json({ mpesa_till: row ? row.value : 'SET_YOUR_TILL' });
});

app.post('/api/payment/seller/initiate', auth, async (req, res) => {
  const shopId = req.body.shop_id || 0;
  const shop = shopId ? await getOne('SELECT * FROM shops WHERE id = $1', [shopId]) : null;
  const fee = sellerFeeFor(shop ? shop.category : '');
  const tillRow = await getOne("SELECT value FROM platform_settings WHERE key='mpesa_till'");
  const till = tillRow ? tillRow.value : 'SET_YOUR_TILL';
  const ref = 'CC_' + Date.now() + '_' + Math.floor(Math.random() * 9999);
  await run('INSERT INTO seller_payments (shop_id, seller_email, amount, reference, status, created_at) VALUES ($1,$2,$3,$4,$5,$6)',
    [shopId, req.user.email, fee, ref, 'pending', Date.now()]);
  res.json({ success: true, reference: ref, fee, till });
});

app.get('/api/admin/stats', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const totalUsers = (await getOne('SELECT COUNT(*) c FROM users')).c;
  const totalSellers = (await getOne("SELECT COUNT(*) c FROM users WHERE role='seller'")).c;
  const totalCustomers = (await getOne("SELECT COUNT(*) c FROM users WHERE role='customer'")).c;
  const totalShops = (await getOne('SELECT COUNT(*) c FROM shops')).c;
  const totalOrders = (await getOne('SELECT COUNT(*) c FROM orders')).c;
  res.json({
    totalUsers: Number(totalUsers),
    totalSellers: Number(totalSellers),
    totalCustomers: Number(totalCustomers),
    totalShops: Number(totalShops),
    totalOrders: Number(totalOrders)
  });
});

app.get('/api/admin/payments', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  res.json({ payments: await getAll('SELECT * FROM seller_payments ORDER BY id DESC') });
});

app.get('/api/admin/users', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const users = await getAll('SELECT id,name,email,phone,role,created_at FROM users ORDER BY id DESC LIMIT 100');
  const shops = await getAll("SELECT id,name,owner_id,status FROM shops WHERE status!='approved' ORDER BY id DESC");
  res.json({ users, shops });
});

app.post('/api/admin/shop/:id/approve', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  await run("UPDATE shops SET status='approved', expires_at=$1 WHERE id=$2", [Date.now() + 30*86400000, req.params.id]);
  res.json({ success: true });
});
app.post('/api/admin/payment/confirm/:reference', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const p = await getOne('SELECT * FROM seller_payments WHERE reference = $1', [req.params.reference]);
  if (!p) return res.status(404).json({ error: 'Not found' });
  const now = Date.now();
  const expires = now + 30 * 86400000;
  await run('UPDATE seller_payments SET status=$1, confirmed_at=$2 WHERE id=$3', ['paid', now, p.id]);
  if (p.shop_id) await run("UPDATE shops SET status='approved', expires_at=$1 WHERE id=$2", [expires, p.shop_id]);
  res.json({ success: true });
});

app.post('/api/adverts', auth, async (req, res) => {
  const { name, text, group_name, area, package_name, days, amount, image, reference } = req.body;
  if (!name || !text) return res.status(400).json({ error: 'Enter business name and advert text' });
  const id = await run(
    'INSERT INTO adverts (user_email, name, text, group_name, area, package_name, days, amount, image, reference, status, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id',
    [req.user.email, name, text, group_name || 'Others', area || 'Embu Town', package_name || '7 Days', Number(days) || 7, Number(amount) || 300, image || '', reference || '', 'pending', Date.now()]
  );
  res.json({ success: true, advert_id: id });
});

app.get('/api/adverts', async (req, res) => {
  const adverts = await getAll("SELECT * FROM adverts WHERE status='approved' ORDER BY id DESC");
  res.json({ adverts });
});

app.get('/api/adverts/notifications', async (req, res) => {
  const latest = await getAll("SELECT id, name, text, group_name, area, package_name, created_at FROM adverts WHERE status='approved' ORDER BY id DESC LIMIT 1");
  res.json({ latest: latest[0] || null });
});

app.get('/api/admin/adverts', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  res.json({ adverts: await getAll('SELECT * FROM adverts ORDER BY id DESC') });
});

app.post('/api/admin/advert/confirm/:id', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  await run("UPDATE adverts SET status='approved' WHERE id=$1", [req.params.id]);
  res.json({ success: true });
});

initDb().then(() => {
  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => console.log('CampusCart running at http://localhost:' + PORT));
}).catch(err => {
  console.error('DB init failed:', err);
});
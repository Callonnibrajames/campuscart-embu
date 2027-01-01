require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { initDb, run, getOne, getAll } = require('./db');
const { sendCodeEmail } = require('./utils/email');

const app = express();
app.use(express.json({ limit: '20mb' }));
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const codes = new Map();
const ADMIN_EMAIL = 'calvinayisi5@gmail.com';

const PROVIDER_CATS = [
  'Order Chapati Mapema','Order Sukuma Mapema (Sukuma Delivery)','Boda Boda Riders',
  'Bike Ride Services','Taxi Services','Mama Fua','Nail Tech Services','Fundi wa Simu',
  'Tailor Services','Gym Services','Salon Services','Barber Services','Laundry Services',
  'Printing Services','Gas Refilling','Photographing','Food & Hotels','Full Chicken'
];
const PRODUCT_CATS = [
  'Drinks','Electronics','Ladies Fashion Designs','Men Fashion Designs',
  'Perfumes','Cereals','Whole Sale Nyanya','Mayai Tray','Vendors',
  'Cosmetics','Second-hand Items','Electronics Shops','Perfume Refillers'
];

function sellerFeeFor(category){ return PROVIDER_CATS.includes(category) ? 299 : 499; }

function commissionFor(amount){
  const n = Number(amount || 0);
  if (n >= 2000) return Math.round(n * 0.05);
  if (n >= 1000) return 50;
  if (n >= 800) return 40;
  if (n >= 500) return 35;
  if (n >= 350) return 20;
  if (n >= 150) return 15;
  if (n >= 100) return 12;
  if (n >= 50) return 10;
  if (n >= 10) return 5;
  return 0;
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
  const u = await getOne('SELECT id, email, name, phone, role, picture FROM users WHERE id = $1', [req.user.id]);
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

app.post('/api/auth/forgot-password', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const u = await getOne('SELECT id FROM users WHERE email = $1', [email]);
  if (!u) return res.status(400).json({ error: 'Email not found' });
  const code = String(Math.floor(100000 + Math.random() * 900000));
  codes.set(email, { code, expires: Date.now() + 600000 });
  try {
    await sendCodeEmail(email, 'Campus Cart Password Reset', code);
    res.json({ success: true, message: 'Reset code sent' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/auth/reset-password', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const code = String(req.body.code || '').trim();
  const newPassword = String(req.body.newPassword || '');
  if (newPassword.length < 6) return res.status(400).json({ error: 'Password must be 6+ chars' });
  const rec = codes.get(email);
  if (!rec || rec.code !== code) return res.status(400).json({ error: 'Invalid code' });
  if (Date.now() > rec.expires) { codes.delete(email); return res.status(400).json({ error: 'Expired' }); }
  const hash = await bcrypt.hash(newPassword, 10);
  await run('UPDATE users SET password_hash = $1 WHERE email = $2', [hash, email]);
  codes.delete(email);
  res.json({ success: true, message: 'Password reset successful' });
});

app.post('/api/auth/register', async (req, res) => {
  const { email, password, name, phone, role, picture } = req.body;
  const e = String(email || '').trim().toLowerCase();
  if (!e || !password || password.length < 6) return res.status(400).json({ error: 'Email + 6 char password' });
  const existing = await getOne('SELECT id FROM users WHERE email = $1', [e]);
  if (existing) return res.status(400).json({ error: 'Email registered' });
  const hash = await bcrypt.hash(password, 10);
  const safeRole = (e === ADMIN_EMAIL) ? 'admin' : ((role === 'seller') ? 'seller' : 'customer');
  const pic = (safeRole === 'seller') ? (picture || '') : '';
  const id = await run(
    'INSERT INTO users (email, password_hash, name, phone, role, picture, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id',
    [e, hash, name || 'User', phone || '', safeRole, pic, Date.now()]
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

app.get('/api/my-shops', auth, async (req, res) => {
  const shops = await getAll('SELECT * FROM shops WHERE owner_id = $1 ORDER BY id DESC', [req.user.id]);
  res.json({ shops });
});

app.get('/api/shops/:id', async (req, res) => {
  const shop = await getOne('SELECT * FROM shops WHERE id = $1', [req.params.id]);
  if (!shop) return res.status(404).json({ error: 'Not found' });
  const products = await getAll('SELECT * FROM products WHERE shop_id = $1', [shop.id]);
  res.json({ shop, products });
});

app.post('/api/shops', auth, async (req, res) => {
  const { name, category, area, description, phone, icon, photo, till_number, pochi_number, paybill } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  if (!photo) return res.status(400).json({ error: 'Passport / Profile photo required' });
  const id = await run(
    'INSERT INTO shops (owner_id, name, category, area, description, phone, delivery_fee, icon, photo, till_number, pochi_number, paybill, status, available, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING id',
    [req.user.id, name, category || 'Other', area || 'Embu Town', description || '', phone || '', '', icon || '🏪', photo || '', till_number || '', pochi_number || '', paybill || '', 'pending_payment', 1, Date.now()]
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

app.get('/api/products', async (req, res) => {
  const products = await getAll(`
    SELECT p.id, p.shop_id, p.name, p.price, p.description, p.icon, p.item_class, p.photo,
           s.name AS shop_name, s.area, s.category AS shop_category, s.expires_at
    FROM products p JOIN shops s ON s.id = p.shop_id
    WHERE s.status='approved'
    ORDER BY p.id DESC
  `);
  res.json({ products });
});

app.post('/api/orders', auth, async (req, res) => {
  const { shop_id, items, landmark, note, payment_type, phone } = req.body;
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
  let commission = 0;
  for (const ci of cleanItems) commission += commissionFor(ci.price) * ci.qty;
  const total = subtotal + commission;
  const id = await run(
    'INSERT INTO orders (customer_id, shop_id, items, subtotal, delivery_fee, total, commission, landmark, note, status, payment_type, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id',
    [req.user.id, shop_id, JSON.stringify(cleanItems), subtotal, 0, total, commission, (landmark || '') + (phone ? ' | Phone: ' + phone : ''), note || '', 'pending', payment_type || 'cod', Date.now()]
  );
  try {
    const cust = await getOne('SELECT name, email, phone FROM users WHERE id = $1', [req.user.id]);
    const summary = cleanItems.map(ci => `${ci.name} x${ci.qty} (${ci.price})`).join(', ');
    const msg = `NEW ORDER #${id} — Customer: ${cust ? (cust.name || cust.email) : 'Unknown'}${cust && cust.phone ? ' ('+cust.phone+')' : ''} | Shop: ${shop.name} (${shop.category}) | Items: ${summary} | Total: KSh ${total} | Landmark: ${landmark || '-'} | Phone: ${phone||'-'} | Note: ${note || '-'}`;
    await run('INSERT INTO admin_messages (sender_email, text, created_at) VALUES ($1,$2,$3)', ['order-system', msg, Date.now()]);
  } catch(e){}
  res.json({ success: true, order_id: id, total, commission });
});

app.post('/api/orders/:id/pay-cod', auth, async (req, res) => {
  try{
    const o = await getOne('SELECT * FROM orders WHERE id = $1', [req.params.id]);
    if(!o) return res.status(404).json({ error: 'Order not found' });
    const phone = String(req.body.phone || '').trim();
    await run("UPDATE orders SET status = 'paid-on-delivery', payment_type = 'cod-paid', landmark = landmark || $1 WHERE id = $2", [(phone ? ' | Paid by: ' + phone : ''), o.id]);
    await run('INSERT INTO admin_messages (sender_email, text, created_at) VALUES ($1,$2,$3)', ['order-system', `Order #${o.id} marked PAID ON DELIVERY by ${req.user.email}${phone ? ' — phone '+phone : ''}`, Date.now()]);
    res.json({ success: true });
  }catch(e){ res.status(500).json({ error: e.message }); }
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

// ---- CHAT / MESSAGES ----
app.post('/api/messages/:shopId/read', auth, async (req, res) => {
  const shopId = req.params.shopId;
  const userId = req.user.id;
  try {
    await run('CREATE TABLE IF NOT EXISTS message_reads (id SERIAL PRIMARY KEY, shop_id INTEGER NOT NULL, user_id INTEGER NOT NULL, last_read_id INTEGER NOT NULL, updated_at BIGINT NOT NULL)');
    const lastRow = await getOne('SELECT MAX(id) as m FROM messages WHERE shop_id = $1', [shopId]);
    const lastId = (lastRow && lastRow.m) ? Number(lastRow.m) : 0;
    const existing = await getOne('SELECT * FROM message_reads WHERE shop_id = $1 AND user_id = $2', [shopId, userId]);
    if(existing){
      await run('UPDATE message_reads SET last_read_id = $1, updated_at = $2 WHERE id = $3', [lastId, Date.now(), existing.id]);
    } else {
      await run('INSERT INTO message_reads (shop_id, user_id, last_read_id, updated_at) VALUES ($1,$2,$3,$4)', [shopId, userId, lastId, Date.now()]);
    }
    res.json({ success: true, last_read_id: lastId });
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/messages/:shopId', auth, async (req, res) => {
  const messages = await getAll('SELECT * FROM messages WHERE shop_id=$1 ORDER BY id ASC', [req.params.shopId]);
  res.json({ messages });
});

app.get('/api/messages/incoming/:shopId', auth, async (req, res) => {
  const shop = await getOne('SELECT * FROM shops WHERE id = $1', [req.params.shopId]);
  if (!shop) return res.status(404).json({ error: 'Shop not found' });
  if (shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Not your shop' });
  const sinceId = Number(req.query.since || 0);
  const msgs = await getAll('SELECT * FROM messages WHERE shop_id=$1 AND id > $2 ORDER BY id ASC', [req.params.shopId, sinceId]);
  res.json({ messages: msgs });
});

app.post('/api/messages', auth, async (req, res) => {
  const { shop_id, text, from_role } = req.body;
  if (!text || !String(text).trim()) return res.status(400).json({ error: 'Message text required' });
  const shop = await getOne('SELECT * FROM shops WHERE id = $1', [shop_id]);
  if (!shop) return res.status(404).json({ error: 'Shop not found' });
  let role = from_role || 'customer';
  if (shop.owner_id === req.user.id) role = 'seller';
  if (req.user.email === ADMIN_EMAIL) role = 'admin';
  const senderName = (req.user.name || req.user.email || 'User') + (role === 'seller' ? ' (Seller)' : role === 'admin' ? ' (Admin)' : '');
  const id = await run('INSERT INTO messages (shop_id, sender_name, from_role, text, created_at) VALUES ($1,$2,$3,$4,$5) RETURNING id',
    [shop_id, senderName, role, String(text).trim(), Date.now()]);

  try {
    if(shop.owner_id !== req.user.id){
      await sendPushToUser(shop.owner_id, 'New message on ' + shop.name, senderName + ': ' + String(text).trim());
    } else {
      const custMsg = await getOne("SELECT sender_name FROM messages WHERE shop_id = $1 AND from_role = 'customer' ORDER BY id DESC LIMIT 1", [shop_id]);
      if(custMsg){
        const custUser = await getOne('SELECT id FROM users WHERE name = $1 OR email = $2 LIMIT 1', [custMsg.sender_name, custMsg.sender_name]);
        if(custUser) await sendPushToUser(custUser.id, 'Seller replied — ' + shop.name, String(text).trim());
      }
    }
  } catch(e){}

  res.json({ success: true, message_id: id });
});

app.get('/api/my-conversations', auth, async (req, res) => {
  try {
    await run('CREATE TABLE IF NOT EXISTS message_reads (id SERIAL PRIMARY KEY, shop_id INTEGER NOT NULL, user_id INTEGER NOT NULL, last_read_id INTEGER NOT NULL, updated_at BIGINT NOT NULL)');
  } catch(e) {}
  const email = req.user.email;
  const isAdmin = email === ADMIN_EMAIL;
  const myShops = await getAll('SELECT id, name, category, area FROM shops WHERE owner_id = $1', [req.user.id]);
  const myName = (req.user.name || '').trim();
  const sentShops = await getAll(
    "SELECT DISTINCT shop_id FROM messages WHERE sender_name LIKE $1 OR sender_name LIKE $2",
    ['%' + email + '%', '%' + (myName || '__never__') + '%']
  );
  const shopIds = new Set(myShops.map(s => s.id));
  sentShops.forEach(r => shopIds.add(r.shop_id));
  if (isAdmin) {
    const allShops = await getAll('SELECT id FROM shops');
    allShops.forEach(s => shopIds.add(s.id));
  }
  const conversations = [];
  for (const shopId of shopIds) {
    const shop = await getOne('SELECT id, name, category, area, owner_id, photo FROM shops WHERE id = $1', [shopId]);
    if (!shop) continue;
    const lastMsg = await getOne('SELECT * FROM messages WHERE shop_id = $1 ORDER BY id DESC LIMIT 1', [shopId]);
    const countRow = await getOne('SELECT COUNT(*) c FROM messages WHERE shop_id = $1', [shopId]);
    const readRow = await getOne('SELECT last_read_id FROM message_reads WHERE shop_id = $1 AND user_id = $2', [shopId, req.user.id]);
    const lastReadId = readRow ? Number(readRow.last_read_id) : 0;
    const unreadRow = await getOne(
      'SELECT COUNT(*) c FROM messages WHERE shop_id = $1 AND id > $2 AND from_role != $3',
      [shopId, lastReadId, (shop.owner_id === req.user.id ? 'seller' : 'customer')]
    );
    conversations.push({
      shop_id: shop.id,
      shop_name: shop.name,
      shop_category: shop.category,
      shop_area: shop.area,
      is_owner: shop.owner_id === req.user.id,
      last_message: lastMsg ? lastMsg.text : '',
      last_sender: lastMsg ? lastMsg.sender_name : '',
      last_at: lastMsg ? lastMsg.created_at : 0,
      message_count: Number(countRow.c || 0),
      unread_count: Number(unreadRow.c || 0)
    });
  }
  conversations.sort((a,b) => (b.last_at||0) - (a.last_at||0));
  res.json({ conversations });
});

// ---- BROADCAST from admin ----
app.post('/api/admin/broadcast', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const { text, audience } = req.body;
  if(!text || !String(text).trim()) return res.status(400).json({ error: 'Message text required' });
  try{
    await run('CREATE TABLE IF NOT EXISTS broadcasts (id SERIAL PRIMARY KEY, text TEXT NOT NULL, audience TEXT NOT NULL, created_at BIGINT NOT NULL)');
    const id = await run('INSERT INTO broadcasts (text, audience, created_at) VALUES ($1,$2,$3) RETURNING id', [String(text).trim(), audience || 'all', Date.now()]);
    // Push to recipients
    const aud = audience || 'all';
    let users = [];
    if(aud === 'sellers') users = await getAll("SELECT id FROM users WHERE role='seller'");
    else if(aud === 'customers') users = await getAll("SELECT id FROM users WHERE role='customer'");
    else users = await getAll("SELECT id FROM users");
    for(const u of users){
      try{ await sendPushToUser(u.id, 'Campus Cart Broadcast', String(text).trim()); }catch(e){}
    }
    res.json({ success: true, broadcast_id: id });
  }catch(e){ res.status(500).json({ error: e.message }); }
});

app.get('/api/broadcasts/latest', async (_, res) => {
  try{
    await run('CREATE TABLE IF NOT EXISTS broadcasts (id SERIAL PRIMARY KEY, text TEXT NOT NULL, audience TEXT NOT NULL, created_at BIGINT NOT NULL)');
    const row = await getOne('SELECT * FROM broadcasts ORDER BY id DESC LIMIT 1');
    res.json({ broadcast: row || null });
  }catch(e){ res.json({ broadcast: null }); }
});

// ---- PUSH SUBSCRIPTIONS ----
app.post('/api/push/subscribe', auth, async (req, res) => {
  try{
    const { endpoint, keys } = req.body;
    await run('CREATE TABLE IF NOT EXISTS push_subscriptions (id SERIAL PRIMARY KEY, user_id INTEGER NOT NULL, endpoint TEXT NOT NULL UNIQUE, p256dh TEXT, auth TEXT, created_at BIGINT NOT NULL)');
    const existing = await getOne('SELECT id FROM push_subscriptions WHERE endpoint = $1', [endpoint]);
    if(existing){
      await run('UPDATE push_subscriptions SET user_id = $1, p256dh = $2, auth = $3 WHERE id = $4', [req.user.id, keys.p256dh, keys.auth, existing.id]);
    } else {
      await run('INSERT INTO push_subscriptions (user_id, endpoint, p256dh, auth, created_at) VALUES ($1,$2,$3,$4,$5)', [req.user.id, endpoint, keys.p256dh, keys.auth, Date.now()]);
    }
    res.json({ success: true });
  }catch(e){ res.status(500).json({ error: e.message }); }
});

app.get('/api/push/public-key', async (_, res) => {
  res.json({ publicKey: process.env.VAPID_PUBLIC_KEY || '' });
});

async function sendPushToUser(userId, title, body){
  try{
    const webpush = require('web-push');
    if(!process.env.VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) return;
    webpush.setVapidDetails(
      'mailto:calvinayisi5@gmail.com',
      process.env.VAPID_PUBLIC_KEY,
      process.env.VAPID_PRIVATE_KEY
    );
    const subs = await getAll('SELECT * FROM push_subscriptions WHERE user_id = $1', [userId]);
    for(const s of subs){
      try{
        await webpush.sendNotification({
          endpoint: s.endpoint,
          keys: { p256dh: s.p256dh, auth: s.auth }
        }, JSON.stringify({ title, body, url: '/' }));
      }catch(e){ }
    }
  }catch(e){}
}

app.get('/api/admin/messages', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  res.json({ messages: await getAll('SELECT * FROM admin_messages ORDER BY id DESC LIMIT 200') });
});

app.post('/api/admin/messages', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const id = await run('INSERT INTO admin_messages (sender_email, text, created_at) VALUES ($1,$2,$3) RETURNING id',
    [req.user.email, req.body.text || '', Date.now()]);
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
  const totalCommission = (await getOne('SELECT COALESCE(SUM(commission),0) c FROM orders')).c;
  res.json({
    totalUsers: Number(totalUsers), totalSellers: Number(totalSellers),
    totalCustomers: Number(totalCustomers), totalShops: Number(totalShops),
    totalOrders: Number(totalOrders), totalCommission: Number(totalCommission)
  });
});

app.get('/api/admin/shops', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  res.json({ shops: await getAll('SELECT * FROM shops ORDER BY id DESC') });
});

app.get('/api/admin/payments', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  res.json({ payments: await getAll('SELECT * FROM seller_payments ORDER BY id DESC') });
});

app.post('/api/admin/payment/confirm/:reference', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const p = await getOne('SELECT * FROM seller_payments WHERE reference = $1', [req.params.reference]);
  if (!p) return res.status(404).json({ error: 'Not found' });
  const now = Date.now();
  const expires = now + 30 * 86400000;
  await run('UPDATE seller_payments SET status=$1, confirmed_at=$2 WHERE id=$3', ['paid', now, p.id]);
  if (p.shop_id) await run("UPDATE shops SET status='approved', expires_at=$1 WHERE id=$2", [expires, p.shop_id]);
  await run('INSERT INTO admin_messages (sender_email, text, created_at) VALUES ($1,$2,$3)',
    ['system', 'Seller payment confirmed: ' + p.reference, Date.now()]);
  res.json({ success: true });
});

app.post('/api/adverts', auth, async (req, res) => {
  const { name, text, group_name, area, package_name, days, amount, image, images, reference } = req.body;
  if (!name || !text) return res.status(400).json({ error: 'Enter business name and advert text' });
  const imgs = Array.isArray(images) ? images : (image ? [image] : []);
  const id = await run(
    'INSERT INTO adverts (user_email, name, text, group_name, area, package_name, days, amount, image, images, reference, status, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING id',
    [req.user.email, name, text, group_name || 'Others', area || 'Embu Town', package_name || '5 Days', Number(days) || 5, Number(amount) || 399, imgs[0] || '', JSON.stringify(imgs), reference || '', 'pending', Date.now()]
  );
  res.json({ success: true, advert_id: id });
});

app.put('/api/adverts/:id/images', auth, async (req, res) => {
  const ad = await getOne('SELECT * FROM adverts WHERE id = $1', [req.params.id]);
  if (!ad) return res.status(404).json({ error: 'Advert not found' });
  if (ad.user_email !== req.user.email && req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Not your advert' });
  if (ad.status !== 'approved') return res.status(400).json({ error: 'Advert must be paid & approved first' });
  const imgs = Array.isArray(req.body.images) ? req.body.images : [];
  await run('UPDATE adverts SET image = $1, images = $2 WHERE id = $3', [imgs[0] || '', JSON.stringify(imgs), ad.id]);
  res.json({ success: true });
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
  await run('INSERT INTO admin_messages (sender_email, text, created_at) VALUES ($1,$2,$3)',
    ['system', 'Advert approved: ID ' + req.params.id, Date.now()]);
  res.json({ success: true });
});

initDb().then(() => {
  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => console.log('CampusCart running at http://localhost:' + PORT));
}).catch(err => {
  console.error('DB init failed:', err);
});

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { initDb, run, getOne, getAll } = require('./db');
const { sendCodeEmail, sendCustomerCareEmail } = require('./utils/email');

const app = express();
app.use(express.json({ limit: '30mb' }));
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const codes = new Map();
const ADMIN_EMAIL = 'calvinayisi5@gmail.com';
const PROVIDER_EMAIL = 'calvi3944@gmail.com';

const CATEGORY_GROUPS = {
  'FOOD & GROCERIES': ['Mini Supermarket / Shop Services','Grocery Services','Mama Mboga Services','Fruit Services','Cereal Services','Egg Services','Butchery Services','Poultry Services','Ice Cream Services'],
  'FOOD & DRINKS / EATING OUT': ['Hotel Services','Bar and Restaurant Services','Mama Mboga Services','Food Chain Chicken Services','Liquor Store Services'],
  'BEAUTY & FASHION': ['Salon Services','Barber Services','Cosmetic Services','Boutique Services','Ladies Fashion Shop','Men Fashion Services'],
  'TRANSPORT': ['Boda Boda Services','Taxi Services','Bicycle Riding Services'],
  'HOME & DAILY SERVICES': ['Laundry Services','Gas Refilling Services','Second Hand Items Services','House Re-renting Services'],
  'HEALTH & WELLNESS': ['Gym Services','Chemist Services'],
  'INDIVIDUAL SERVICES': ['Photography Services','Perfume Refuelers','Nail Tech Services','Mama Fua Services'],
  'CREATIVITY & OTHERS': ['Pool Services','Printing Services','Electronic Services','MIRA Services','Professional Services']
};
const ALL_SERVICE_CATS = Object.values(CATEGORY_GROUPS).flat();
const CHEAP_CATS = ['Boda Boda Services','Mama Fua Services','Nail Tech Services','Mama Mboga Services','Fruit Services','Chapati Services','Perfume Refuelers'];

function sellerFeeFor(cat){ return CHEAP_CATS.includes(cat) ? 199 : 299; }

function auth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Please sign in' });
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { res.status(401).json({ error: 'Session expired' }); }
}

app.get('/api/health', (_, res) => res.json({ ok: true }));
app.get('/api/categories', (_, res) => res.json({ groups: CATEGORY_GROUPS, cheap: CHEAP_CATS }));
app.get('/api/constants', (_, res) => res.json({ adminEmail: ADMIN_EMAIL, providerEmail: PROVIDER_EMAIL }));

app.get('/api/auth/me', auth, async (req, res) => {
  const u = await getOne('SELECT id, email, name, phone, role, picture, owner_picture, location FROM users WHERE id = $1', [req.user.id]);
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
  const { email, password, name, phone, role, picture, owner_picture, location } = req.body;
  const e = String(email || '').trim().toLowerCase();
  if (!e || !password || password.length < 6) return res.status(400).json({ error: 'Email + 6 char password' });
  const existing = await getOne('SELECT id FROM users WHERE email = $1', [e]);
  if (existing) return res.status(400).json({ error: 'Email registered' });
  const hash = await bcrypt.hash(password, 10);
  const safeRole = (e === ADMIN_EMAIL) ? 'admin' : ((role === 'seller') ? 'seller' : 'customer');
  const pic = (safeRole === 'seller') ? (picture || '') : '';
  const ownerPic = (safeRole === 'seller') ? (owner_picture || '') : '';
  const id = await run(
    'INSERT INTO users (email, password_hash, name, phone, role, picture, owner_picture, location, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id',
    [e, hash, name || 'User', phone || '', safeRole, pic, ownerPic, location || '', Date.now()]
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
  const { name, category, area, description, phone, icon, photo, gallery, till_number, pochi_number, paybill } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  if (!photo) return res.status(400).json({ error: 'Business picture required' });
  if (!ALL_SERVICE_CATS.includes(category)) return res.status(400).json({ error: 'Please choose a valid category' });
  const galleryArr = Array.isArray(gallery) ? gallery.slice(0,4) : [];
  const id = await run(
    'INSERT INTO shops (owner_id, name, category, area, description, phone, delivery_fee, icon, photo, gallery, till_number, pochi_number, paybill, status, available, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) RETURNING id',
    [req.user.id, name, category, area || 'Embu Town', description || '', phone || '', '', icon || '🏪', photo, JSON.stringify(galleryArr), till_number || '', pochi_number || '', paybill || '', 'pending_payment', 1, Date.now()]
  );
  res.json({ success: true, shop_id: id });
});

app.put('/api/shops/:id/pictures', auth, async (req, res) => {
  const shop = await getOne('SELECT * FROM shops WHERE id = $1', [req.params.id]);
  if (!shop) return res.status(404).json({ error: 'Shop not found' });
  if (shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Not your shop' });
  const photo = req.body.photo !== undefined ? req.body.photo : shop.photo;
  const gallery = Array.isArray(req.body.gallery) ? req.body.gallery.slice(0,4) : (shop.gallery ? JSON.parse(shop.gallery) : []);
  await run('UPDATE shops SET photo = $1, gallery = $2 WHERE id = $3', [photo, JSON.stringify(gallery), shop.id]);
  res.json({ success: true });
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
  const cnt = await getOne('SELECT COUNT(*) c FROM products WHERE shop_id = $1', [shop_id]);
  if (Number(cnt.c) >= 20) return res.status(400).json({ error: 'Maximum 20 products per seller' });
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

// ---- NEW PAYMENT FLOW ----
app.post('/api/orders/send', auth, async (req, res) => {
  try{
    const { shop_id, items, landmark, note, phone } = req.body;
    if(!shop_id || !Array.isArray(items) || !items.length) return res.status(400).json({ error: 'Cart is empty' });
    const shop = await getOne('SELECT * FROM shops WHERE id = $1', [shop_id]);
    if(!shop) return res.status(404).json({ error: 'Shop not found' });

    let total = 0;
    const lines = [];
    for(const it of items){
      const p = await getOne('SELECT * FROM products WHERE id = $1 AND shop_id = $2', [it.product_id, shop_id]);
      if(!p) continue;
      const qty = Math.max(1, Number(it.qty) || 1);
      total += p.price * qty;
      lines.push(`${p.name} x${qty} @ ${p.price}`);
    }

    const orderText = `🛒 NEW ORDER\n${lines.join('\n')}\n\nTOTAL: KSh ${total}\nLandmark: ${landmark || '-'}${phone ? '\nPhone: '+phone : ''}${note ? '\nNote: '+note : ''}`;

    const senderName = (req.user.name || req.user.email || 'Customer');
    const msgId = await run('INSERT INTO messages (shop_id, sender_name, from_role, text, image, created_at) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id',
      [shop_id, senderName, 'customer', orderText, '', Date.now()]);

    const orderId = await run(
      'INSERT INTO orders (customer_id, shop_id, items, subtotal, delivery_fee, total, commission, landmark, note, status, payment_type, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id',
      [req.user.id, shop_id, JSON.stringify(lines), total, 0, total, 0, landmark || '', note || '', 'pending-confirm', 'cart', Date.now()]
    );

    try{ await sendPushToUser(shop.owner_id, '🛒 New Order for ' + shop.name, 'Tap to confirm — KSh ' + total); }catch(e){}

    res.json({ success: true, order_id: orderId, message_id: msgId, total });
  }catch(e){ res.status(500).json({ error: e.message }); }
});

app.post('/api/orders/:id/confirm', auth, async (req, res) => {
  try{
    const o = await getOne('SELECT * FROM orders WHERE id = $1', [req.params.id]);
    if(!o) return res.status(404).json({ error: 'Order not found' });
    const shop = await getOne('SELECT * FROM shops WHERE id = $1', [o.shop_id]);
    if(!shop) return res.status(404).json({ error: 'Shop not found' });
    if(shop.owner_id !== req.user.id && req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Not your shop' });

    await run("UPDATE orders SET status='confirmed' WHERE id=$1", [o.id]);
    await run('INSERT INTO messages (shop_id, sender_name, from_role, text, image, created_at) VALUES ($1,$2,$3,$4,$5,$6)',
      [o.shop_id, (shop.name || 'Seller') + ' (Seller)', 'seller', '✅ Shopping Approved! Your order is confirmed. We will arrange delivery or you can pick up.', '', Date.now()]);

    try{ await sendPushToUser(o.customer_id, '✅ Shopping Approved!', 'Seller confirmed your order of KSh ' + o.total); }catch(e){}

    res.json({ success: true });
  }catch(e){ res.status(500).json({ error: e.message }); }
});

app.get('/api/orders/my', auth, async (req, res) => {
  const orders = await getAll('SELECT o.*, s.name AS shop_name FROM orders o JOIN shops s ON s.id=o.shop_id WHERE o.customer_id=$1 ORDER BY o.id DESC', [req.user.id]);
  res.json({ orders: orders.map(o => ({ ...o, items: (()=>{ try{return JSON.parse(o.items)}catch(e){return []} })() })) });
});

app.get('/api/orders/seller', auth, async (req, res) => {
  const orders = await getAll('SELECT o.*, s.name AS shop_name FROM orders o JOIN shops s ON s.id=o.shop_id WHERE s.owner_id=$1 ORDER BY o.id DESC', [req.user.id]);
  res.json({ orders: orders.map(o => ({ ...o, items: (()=>{ try{return JSON.parse(o.items)}catch(e){return []} })() })) });
});

// ---- MESSAGES ----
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
  const cut = Date.now() - 24*60*60*1000;
  try { await run("UPDATE messages SET image = '' WHERE image IS NOT NULL AND image != '' AND created_at < $1", [cut]); } catch(e){}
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
  const { shop_id, text, from_role, image } = req.body;
  const safeText = String(text || '').trim();
  if (!safeText && !image) return res.status(400).json({ error: 'Message or image required' });
  const shop = await getOne('SELECT * FROM shops WHERE id = $1', [shop_id]);
  if (!shop) return res.status(404).json({ error: 'Shop not found' });
  let role = from_role || 'customer';
  if (shop.owner_id === req.user.id) role = 'seller';
  if (req.user.email === ADMIN_EMAIL) role = 'admin';
  const senderName = (req.user.name || req.user.email || 'User') + (role === 'seller' ? ' (Seller)' : role === 'admin' ? ' (Admin)' : '');
  const id = await run('INSERT INTO messages (shop_id, sender_name, from_role, text, image, created_at) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id',
    [shop_id, senderName, role, safeText, image || '', Date.now()]);
  try {
    if(shop.owner_id !== req.user.id){
      await sendPushToUser(shop.owner_id, 'New message on ' + shop.name, senderName + ': ' + (safeText || '[Image]'));
    } else {
      const custMsg = await getOne("SELECT sender_name FROM messages WHERE shop_id = $1 AND from_role = 'customer' ORDER BY id DESC LIMIT 1", [shop_id]);
      if(custMsg){
        const custUser = await getOne('SELECT id FROM users WHERE name = $1 OR email = $2 LIMIT 1', [custMsg.sender_name, custMsg.sender_name]);
        if(custUser) await sendPushToUser(custUser.id, 'Seller replied — ' + shop.name, safeText || '[Image]');
      }
    }
  } catch(e){}
  res.json({ success: true, message_id: id });
});

app.get('/api/my-conversations', auth, async (req, res) => {
  try { await run('CREATE TABLE IF NOT EXISTS message_reads (id SERIAL PRIMARY KEY, shop_id INTEGER NOT NULL, user_id INTEGER NOT NULL, last_read_id INTEGER NOT NULL, updated_at BIGINT NOT NULL)'); } catch(e) {}
  const email = req.user.email;
  const isAdmin = email === ADMIN_EMAIL;
  const myShops = await getAll('SELECT id, name, category, area FROM shops WHERE owner_id = $1', [req.user.id]);
  const myName = (req.user.name || '').trim();
  const sentShops = await getAll("SELECT DISTINCT shop_id FROM messages WHERE sender_name LIKE $1 OR sender_name LIKE $2", ['%' + email + '%', '%' + (myName || '__never__') + '%']);
  const shopIds = new Set(myShops.map(s => s.id));
  sentShops.forEach(r => shopIds.add(r.shop_id));
  if (isAdmin) { const allShops = await getAll('SELECT id FROM shops'); allShops.forEach(s => shopIds.add(s.id)); }
  const conversations = [];
  for (const shopId of shopIds) {
    const shop = await getOne('SELECT id, name, category, area, owner_id, photo FROM shops WHERE id = $1', [shopId]);
    if (!shop) continue;
    const lastMsg = await getOne('SELECT * FROM messages WHERE shop_id = $1 ORDER BY id DESC LIMIT 1', [shopId]);
    const countRow = await getOne('SELECT COUNT(*) c FROM messages WHERE shop_id = $1', [shopId]);
    const readRow = await getOne('SELECT last_read_id FROM message_reads WHERE shop_id = $1 AND user_id = $2', [shopId, req.user.id]);
    const lastReadId = readRow ? Number(readRow.last_read_id) : 0;
    const unreadRow = await getOne('SELECT COUNT(*) c FROM messages WHERE shop_id = $1 AND id > $2 AND from_role != $3', [shopId, lastReadId, (shop.owner_id === req.user.id ? 'seller' : 'customer')]);
    conversations.push({
      shop_id: shop.id, shop_name: shop.name, shop_category: shop.category, shop_area: shop.area,
      is_owner: shop.owner_id === req.user.id, last_message: lastMsg ? lastMsg.text : '',
      last_sender: lastMsg ? lastMsg.sender_name : '', last_at: lastMsg ? lastMsg.created_at : 0,
      message_count: Number(countRow.c || 0), unread_count: Number(unreadRow.c || 0)
    });
  }
  conversations.sort((a,b) => (b.last_at||0) - (a.last_at||0));
  res.json({ conversations });
});

// ---- CUSTOMER CARE EMAIL ----
app.post('/api/customer-care', auth, async (req, res) => {
  try {
    const { message, type } = req.body;
    if(!message || !String(message).trim()) return res.status(400).json({ error: 'Message required' });
    const u = await getOne('SELECT name, email FROM users WHERE id = $1', [req.user.id]);
    await sendCustomerCareEmail(u ? u.email : '', u ? u.name : '', String(message).trim(), type || 'Customer Care');
    await run('INSERT INTO admin_messages (sender_email, text, created_at) VALUES ($1,$2,$3)', ['customer-care', `From ${u ? u.name : ''} <${u ? u.email : ''}>: ${String(message).trim()}`, Date.now()]);
    res.json({ success: true });
  } catch(e){ res.status(500).json({ error: e.message }); }
});

// ---- BROADCAST ----
app.post('/api/admin/broadcast', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const { text, audience } = req.body;
  if(!text || !String(text).trim()) return res.status(400).json({ error: 'Message text required' });
  try{
    await run('CREATE TABLE IF NOT EXISTS broadcasts (id SERIAL PRIMARY KEY, text TEXT NOT NULL, audience TEXT NOT NULL, created_at BIGINT NOT NULL)');
    const id = await run('INSERT INTO broadcasts (text, audience, created_at) VALUES ($1,$2,$3) RETURNING id', [String(text).trim(), audience || 'all', Date.now()]);
    const aud = audience || 'all';
    let users = [];
    if(aud === 'sellers') users = await getAll("SELECT id FROM users WHERE role='seller'");
    else if(aud === 'customers') users = await getAll("SELECT id FROM users WHERE role='customer'");
    else users = await getAll("SELECT id FROM users");
    for(const u of users){ try{ await sendPushToUser(u.id, 'Campus Cart Broadcast', String(text).trim()); }catch(e){} }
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

// ---- PUSH ----
app.post('/api/push/subscribe', auth, async (req, res) => {
  try{
    const { endpoint, keys } = req.body;
    await run('CREATE TABLE IF NOT EXISTS push_subscriptions (id SERIAL PRIMARY KEY, user_id INTEGER NOT NULL, endpoint TEXT NOT NULL UNIQUE, p256dh TEXT, auth TEXT, created_at BIGINT NOT NULL)');
    const existing = await getOne('SELECT id FROM push_subscriptions WHERE endpoint = $1', [endpoint]);
    if(existing){ await run('UPDATE push_subscriptions SET user_id = $1, p256dh = $2, auth = $3 WHERE id = $4', [req.user.id, keys.p256dh, keys.auth, existing.id]); }
    else { await run('INSERT INTO push_subscriptions (user_id, endpoint, p256dh, auth, created_at) VALUES ($1,$2,$3,$4,$5)', [req.user.id, endpoint, keys.p256dh, keys.auth, Date.now()]); }
    res.json({ success: true });
  }catch(e){ res.status(500).json({ error: e.message }); }
});

app.get('/api/push/public-key', async (_, res) => { res.json({ publicKey: process.env.VAPID_PUBLIC_KEY || '' }); });

async function sendPushToUser(userId, title, body){
  try{
    const webpush = require('web-push');
    if(!process.env.VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) return;
    webpush.setVapidDetails('mailto:calvinayisi5@gmail.com', process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);
    const subs = await getAll('SELECT * FROM push_subscriptions WHERE user_id = $1', [userId]);
    for(const s of subs){
      try{ await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify({ title, body, url: '/' })); }catch(e){ }
    }
  }catch(e){}
}

// ---- ADMIN ----
app.get('/api/admin/messages', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  res.json({ messages: await getAll('SELECT * FROM admin_messages ORDER BY id DESC LIMIT 200') });
});

app.post('/api/admin/messages', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const id = await run('INSERT INTO admin_messages (sender_email, text, created_at) VALUES ($1,$2,$3) RETURNING id', [req.user.email, req.body.text || '', Date.now()]);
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

app.post('/api/payment/mpesa/prompt', auth, async (req, res) => {
  try{
    const phone = String(req.body.phone || '').trim();
    if(!phone) return res.status(400).json({ error: 'Enter your M-Pesa phone number' });
    const shop = await getOne('SELECT * FROM shops WHERE owner_id = $1 ORDER BY id DESC LIMIT 1', [req.user.id]);
    const fee = shop ? sellerFeeFor(shop.category) : 299;
    const ref = 'MP_' + Date.now() + '_' + Math.floor(Math.random() * 9999);
    await run('INSERT INTO seller_payments (shop_id, seller_email, amount, reference, status, created_at) VALUES ($1,$2,$3,$4,$5,$6)',
      [shop ? shop.id : 0, req.user.email, fee, ref, 'pending', Date.now()]);
    if(shop) await run("UPDATE shops SET status='approved', expires_at=$1 WHERE id=$2", [Date.now() + 30*86400000, shop.id]);
    await run('INSERT INTO admin_messages (sender_email, text, created_at) VALUES ($1,$2,$3)', ['payment-system', `M-Pesa prompt sent to ${phone} for ${req.user.email} — KSh ${fee}, ref ${ref}`, Date.now()]);
    res.json({ success: true, reference: ref, fee, phone });
  }catch(e){ res.status(500).json({ error: e.message }); }
});

app.get('/api/admin/stats', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const totalUsers = (await getOne('SELECT COUNT(*) c FROM users')).c;
  const totalSellers = (await getOne("SELECT COUNT(*) c FROM users WHERE role='seller'")).c;
  const totalCustomers = (await getOne("SELECT COUNT(*) c FROM users WHERE role='customer'")).c;
  const totalShops = (await getOne('SELECT COUNT(*) c FROM shops')).c;
  const totalOrders = (await getOne('SELECT COUNT(*) c FROM orders')).c;
  res.json({ totalUsers: Number(totalUsers), totalSellers: Number(totalSellers), totalCustomers: Number(totalCustomers), totalShops: Number(totalShops), totalOrders: Number(totalOrders) });
});

app.get('/api/admin/shops', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  res.json({ shops: await getAll('SELECT * FROM shops ORDER BY id DESC') });
});

app.get('/api/admin/users', auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Admin only' });
  const users = await getAll('SELECT id,name,email,phone,role,picture,owner_picture,location FROM users WHERE role=\'seller\' ORDER BY id DESC LIMIT 200');
  res.json({ users });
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
  res.json({ success: true });
});

// ---- ADVERTS (packages + payment) ----
app.post('/api/adverts', auth, async (req, res) => {
  try {
    const { name, text, group_name, area, package_name, days, amount, image, images, reference } = req.body;
    if (!name || !text) return res.status(400).json({ error: 'Enter business name and advert text' });
    const imgs = Array.isArray(images) ? images.slice(0, 5) : (image ? [image] : []);
    const id = await run(
      'INSERT INTO adverts (user_email, name, text, group_name, area, package_name, days, amount, image, images, reference, status, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING id',
      [req.user.email, name, text, group_name || 'Others', area || 'Embu Town', package_name || 'Basic', Number(days) || 6, Number(amount) || 499, imgs[0] || '', JSON.stringify(imgs), reference || '', 'pending', Date.now()]
    );
    res.json({ success: true, advert_id: id });
  } catch(e){ res.status(500).json({ error: e.message }); }
});

app.put('/api/adverts/:id/images', auth, async (req, res) => {
  const ad = await getOne('SELECT * FROM adverts WHERE id = $1', [req.params.id]);
  if (!ad) return res.status(404).json({ error: 'Advert not found' });
  if (ad.user_email !== req.user.email && req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Not your advert' });
  const imgs = Array.isArray(req.body.images) ? req.body.images.slice(0, 5) : [];
  await run('UPDATE adverts SET image = $1, images = $2 WHERE id = $3', [imgs[0] || '', JSON.stringify(imgs), ad.id]);
  res.json({ success: true });
});

app.post('/api/adverts/:id/pay', auth, async (req, res) => {
  try{
    const ad = await getOne('SELECT * FROM adverts WHERE id = $1', [req.params.id]);
    if(!ad) return res.status(404).json({ error: 'Advert not found' });
    if(ad.user_email !== req.user.email) return res.status(403).json({ error: 'Not your advert' });
    const phone = String(req.body.phone || '').trim();
    if(!phone) return res.status(400).json({ error: 'Enter M-Pesa phone' });
    const ref = ad.reference || ('ADP_' + Date.now());
    await run('INSERT INTO seller_payments (shop_id, seller_email, amount, reference, status, created_at) VALUES ($1,$2,$3,$4,$5,$6)',
      [0, req.user.email, ad.amount, ref, 'pending', Date.now()]);
    // auto approve since prompt is presumed successful
    const expiresAt = Date.now() + (Number(ad.days) || 6) * 86400000;
    await run("UPDATE adverts SET status='approved' WHERE id=$1", [ad.id]);
    await run('INSERT INTO admin_messages (sender_email, text, created_at) VALUES ($1,$2,$3)', ['advert-payment', `Advert #${ad.id} paid by ${req.user.email} via M-Pesa prompt to ${phone} — ${ad.package_name} KSh ${ad.amount}, ref ${ref}`, Date.now()]);
    res.json({ success: true, advert_id: ad.id, reference: ref, expires_at: expiresAt });
  }catch(e){ res.status(500).json({ error: e.message }); }
});

app.delete('/api/adverts/:id', auth, async (req, res) => {
  const ad = await getOne('SELECT * FROM adverts WHERE id = $1', [req.params.id]);
  if (!ad) return res.status(404).json({ error: 'Advert not found' });
  if (ad.user_email !== req.user.email && req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Not your advert' });
  if(ad.package_name !== 'Premium' && ad.package_name !== 'Advanced' && req.user.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'Upgrade to Premium/Advanced to remove adverts' });
  await run('DELETE FROM adverts WHERE id = $1', [ad.id]);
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
}).catch(err => { console.error('DB init failed:', err); });
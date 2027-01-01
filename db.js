const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT, phone TEXT,
      role TEXT DEFAULT 'customer',
      picture TEXT,
      created_at BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS shops (
      id SERIAL PRIMARY KEY,
      owner_id INTEGER NOT NULL,
      name TEXT NOT NULL, category TEXT, area TEXT,
      description TEXT, phone TEXT,
      delivery_fee TEXT DEFAULT '',
      icon TEXT DEFAULT '🏪', photo TEXT,
      till_number TEXT, pochi_number TEXT, paybill TEXT,
      status TEXT DEFAULT 'pending_payment',
      available INTEGER DEFAULT 1,
      busy_until BIGINT, expires_at BIGINT,
      created_at BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      shop_id INTEGER NOT NULL,
      name TEXT NOT NULL, price INTEGER NOT NULL,
      description TEXT, icon TEXT DEFAULT '📦',
      item_class TEXT DEFAULT 'Others', photo TEXT,
      created_at BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      customer_id INTEGER NOT NULL, shop_id INTEGER NOT NULL,
      items TEXT NOT NULL, subtotal INTEGER NOT NULL,
      delivery_fee INTEGER DEFAULT 0, total INTEGER NOT NULL,
      commission INTEGER NOT NULL, landmark TEXT, note TEXT,
      payment_type TEXT DEFAULT 'cod',
      status TEXT DEFAULT 'pending', created_at BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS messages (
      id SERIAL PRIMARY KEY,
      shop_id INTEGER NOT NULL, sender_name TEXT,
      from_role TEXT DEFAULT 'customer', text TEXT NOT NULL,
      created_at BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS admin_messages (
      id SERIAL PRIMARY KEY,
      sender_email TEXT,
      text TEXT NOT NULL,
      created_at BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS seller_payments (
      id SERIAL PRIMARY KEY,
      shop_id INTEGER NOT NULL, seller_email TEXT NOT NULL,
      amount INTEGER NOT NULL, reference TEXT UNIQUE NOT NULL,
      status TEXT DEFAULT 'pending', confirmed_at BIGINT,
      created_at BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS platform_settings (
      key TEXT PRIMARY KEY, value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS adverts (
      id SERIAL PRIMARY KEY,
      user_email TEXT,
      name TEXT NOT NULL, text TEXT NOT NULL,
      group_name TEXT DEFAULT 'Others', area TEXT,
      package_name TEXT, days INTEGER DEFAULT 5,
      amount INTEGER DEFAULT 399,
      image TEXT, images TEXT,
      reference TEXT, status TEXT DEFAULT 'pending',
      created_at BIGINT NOT NULL
    );
  `);

  await addColumnIfMissing('users', 'picture', 'TEXT');
  await addColumnIfMissing('shops', 'till_number', 'TEXT');
  await addColumnIfMissing('shops', 'pochi_number', 'TEXT');
  await addColumnIfMissing('shops', 'paybill', 'TEXT');
  await addColumnIfMissing('orders', 'payment_type', "TEXT DEFAULT 'cod'");
  await addColumnIfMissing('adverts', 'images', 'TEXT');

  await pool.query("INSERT INTO platform_settings (key, value) VALUES ('mpesa_till','SET_YOUR_TILL') ON CONFLICT (key) DO NOTHING");
  await pool.query("UPDATE users SET role='customer' WHERE role='admin' AND email!='calvinayisi5@gmail.com'");
  await pool.query("UPDATE users SET role='admin' WHERE email='calvinayisi5@gmail.com'");
}

async function addColumnIfMissing(table, col, def) {
  try { await pool.query(`ALTER TABLE ${table} ADD COLUMN IF NOT EXISTS ${col} ${def}`); } catch(e){}
}

async function run(sql, params = []) {
  const res = await pool.query(sql, params);
  return res.rows[0] ? res.rows[0].id : null;
}
async function getOne(sql, params = []) {
  const res = await pool.query(sql, params);
  return res.rows[0] || null;
}
async function getAll(sql, params = []) {
  const res = await pool.query(sql, params);
  return res.rows;
}
module.exports = { initDb, run, getOne, getAll, pool };
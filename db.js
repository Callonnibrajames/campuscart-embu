const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');
const DB_PATH = path.join(__dirname, 'campuscart.db');
let db = null;

async function initDb() {
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    db = new SQL.Database(fs.readFileSync(DB_PATH));
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT, phone TEXT,
      role TEXT DEFAULT 'customer',
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS shops (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      owner_id INTEGER NOT NULL,
      name TEXT NOT NULL, category TEXT, area TEXT,
      description TEXT, phone TEXT,
      delivery_fee INTEGER DEFAULT 0,
      icon TEXT DEFAULT '🏪',
      status TEXT DEFAULT 'pending_payment',
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shop_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      price INTEGER NOT NULL,
      description TEXT, icon TEXT DEFAULT '📦',
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL,
      shop_id INTEGER NOT NULL,
      items TEXT NOT NULL,
      subtotal INTEGER NOT NULL,
      delivery_fee INTEGER DEFAULT 0,
      total INTEGER NOT NULL,
      commission INTEGER NOT NULL,
      landmark TEXT, note TEXT,
      status TEXT DEFAULT 'pending',
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shop_id INTEGER NOT NULL,
      sender_name TEXT,
      from_role TEXT DEFAULT 'customer',
      text TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS seller_payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shop_id INTEGER NOT NULL,
      seller_email TEXT NOT NULL,
      amount INTEGER NOT NULL,
      reference TEXT UNIQUE NOT NULL,
      status TEXT DEFAULT 'pending',
      confirmed_at INTEGER,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS platform_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  run("INSERT OR IGNORE INTO platform_settings (key, value) VALUES ('seller_join_fee', '500')");
  run("INSERT OR IGNORE INTO platform_settings (key, value) VALUES ('mpesa_till', 'SET_YOUR_TILL')");

  const cnt = getOne('SELECT COUNT(*) AS c FROM shops').c;
  if (cnt === 0) {
    const now = Date.now();
    run('INSERT INTO shops (owner_id, name, category, area, description, phone, delivery_fee, icon, status, created_at) VALUES (1,?,?,?,?,?,?,?,?,?)',
      ['Embu Fresh Kitchen','Restaurants','University of Embu','Hot meals delivered to hostels','0700000001',50,'🍛','approved',now]);
    run('INSERT INTO products (shop_id, name, price, description, icon, created_at) VALUES (1,?,?,?,?,?)',
      ['Rice and chicken',250,'Full plate','🍗',now]);
    run('INSERT INTO products (shop_id, name, price, description, icon, created_at) VALUES (1,?,?,?,?,?)',
      ['Chapati (2 pcs)',60,'Soft chapati','🫓',now]);
  }

  saveDb();
}

function saveDb() { fs.writeFileSync(DB_PATH, Buffer.from(db.export())); }
function run(sql, params = []) { db.run(sql, params); const r = getOne('SELECT last_insert_rowid() AS id'); saveDb(); return r.id; }
function getOne(sql, params = []) { const s = db.prepare(sql); s.bind(params); let row = null; if (s.step()) row = s.getAsObject(); s.free(); return row; }
function getAll(sql, params = []) { const s = db.prepare(sql); s.bind(params); const a = []; while (s.step()) a.push(s.getAsObject()); s.free(); return a; }

module.exports = { initDb, run, getOne, getAll };
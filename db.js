const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');
const DB_PATH = path.join(__dirname, 'campuscart.db');
let db = null;

async function initDb() {
  const SQL = await initSqlJs();
  db = fs.existsSync(DB_PATH) ? new SQL.Database(fs.readFileSync(DB_PATH)) : new SQL.Database();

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
      delivery_fee TEXT DEFAULT 'Ask seller',
      icon TEXT DEFAULT '🏪', photo TEXT,
      status TEXT DEFAULT 'pending_payment',
      available INTEGER DEFAULT 1,
      busy_until INTEGER,
      expires_at INTEGER,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shop_id INTEGER NOT NULL,
      name TEXT NOT NULL, price TEXT DEFAULT 'Ask seller',
      description TEXT, icon TEXT DEFAULT '📦',
      item_class TEXT DEFAULT 'Others', photo TEXT,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL, shop_id INTEGER NOT NULL,
      items TEXT NOT NULL, subtotal INTEGER NOT NULL,
      delivery_fee INTEGER DEFAULT 0, total INTEGER NOT NULL,
      commission INTEGER NOT NULL, landmark TEXT, note TEXT,
      status TEXT DEFAULT 'pending', created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shop_id INTEGER NOT NULL, sender_name TEXT,
      from_role TEXT DEFAULT 'customer', text TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS seller_payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shop_id INTEGER NOT NULL, seller_email TEXT NOT NULL,
      amount INTEGER NOT NULL, reference TEXT UNIQUE NOT NULL,
      status TEXT DEFAULT 'pending', confirmed_at INTEGER,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS platform_settings (
      key TEXT PRIMARY KEY, value TEXT NOT NULL
    );    CREATE TABLE IF NOT EXISTS adverts (
      id SERIAL PRIMARY KEY,
      user_email TEXT,
      name TEXT NOT NULL,
      text TEXT NOT NULL,
      group_name TEXT DEFAULT 'Others',
      area TEXT,
      package_name TEXT,
      days INTEGER DEFAULT 7,
      amount INTEGER DEFAULT 300,
      image TEXT,
      reference TEXT,
      status TEXT DEFAULT 'pending',
      created_at BIGINT NOT NULL
    );
  `);

  addColumnIfMissing('shops', 'phone', 'TEXT');
  addColumnIfMissing('shops', 'photo', 'TEXT');
  addColumnIfMissing('shops', 'available', 'INTEGER DEFAULT 1');
  addColumnIfMissing('shops', 'busy_until', 'INTEGER');
  addColumnIfMissing('shops', 'expires_at', 'INTEGER');
  addColumnIfMissing('products', 'item_class', "TEXT DEFAULT 'Others'");
  addColumnIfMissing('products', 'photo', 'TEXT');

  run("UPDATE users SET role='customer' WHERE role='admin' AND email!='calvinayisi5@gmail.com'");
  run("UPDATE users SET role='admin' WHERE email='calvinayisi5@gmail.com'");
  run("INSERT OR IGNORE INTO platform_settings (key, value) VALUES ('mpesa_till', 'SET_YOUR_TILL')");
  saveDb();
}

function addColumnIfMissing(table, col, def) {
  try {
    const res = db.exec(`PRAGMA table_info(${table})`);
    if (!res.length) return;
    const cols = res[0].values.map(r => r[1]);
    if (!cols.includes(col)) db.run(`ALTER TABLE ${table} ADD COLUMN ${col} ${def}`);
  } catch(e){}
}

function saveDb(){ fs.writeFileSync(DB_PATH, Buffer.from(db.export())); }
function run(sql, params=[]){ db.run(sql, params); const r=getOne('SELECT last_insert_rowid() AS id'); saveDb(); return r.id; }
function getOne(sql, params=[]){ const s=db.prepare(sql); s.bind(params); let row=null; if(s.step()) row=s.getAsObject(); s.free(); return row; }
function getAll(sql, params=[]){ const s=db.prepare(sql); s.bind(params); const a=[]; while(s.step()) a.push(s.getAsObject()); s.free(); return a; }

module.exports = { initDb, run, getOne, getAll };
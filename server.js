<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Campus Cart</title>
<link rel="icon" type="image/gif" href="/logo.gif">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:system-ui,-apple-system,sans-serif;background:#f4f7f4;color:#1e352b;width:100%;overflow-x:hidden}
  header{background:#143e32;color:#fff;padding:12px 3%;display:flex;align-items:center;justify-content:space-between;gap:10px;position:sticky;top:0;z-index:50;box-shadow:0 2px 10px rgba(0,0,0,.15)}
  .header-left{display:flex;align-items:center;gap:10px}
  .hamburger{background:#285747;border:1px solid #477565;color:#fff;font-size:20px;padding:6px 12px;border-radius:8px;cursor:pointer}
  .brand-box{background:#fff;padding:4px 10px;border-radius:10px;display:flex;align-items:center}
  .brand-box img{height:52px;width:auto;display:block}
  .header-right{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  header button{cursor:pointer;padding:8px 12px;border-radius:8px;border:none;background:#285747;color:#fff;font-weight:600;font-size:13px}
  .loc-bar{background:#176448;color:#fff;padding:10px 4%;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}
  .loc-bar select{padding:8px 12px;border-radius:8px;border:none;font-weight:700;color:#143e32;background:#fff;font-size:14px}
  .dashboard{width:100%;max-width:1400px;margin:0 auto;padding:12px 0 90px}
  .hero{background:linear-gradient(120deg,#164735,#277653);color:#fff;border-radius:18px;padding:22px;margin:0 4% 16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px}
  .hero h1{font-size:clamp(22px,4vw,34px);margin-bottom:6px}
  .hero p{color:#d3e8d9;font-size:13px;max-width:640px}
  .hero-btn{background:#b7ed87;color:#143e32;border:none;padding:12px 18px;border-radius:10px;font-weight:800;cursor:pointer;font-size:14px}
  .search-wrap{width:100%;padding:8px 4% 6px}
  .search-box{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #d5e2d7;border-radius:24px;padding:10px 16px}
  .search-box input{border:none;outline:none;margin:0;padding:0;font-size:15px;flex:1;background:transparent}
  .cat-circles{display:flex;gap:14px;overflow-x:auto;padding:10px 4% 14px;-webkit-overflow-scrolling:touch}
  .cat-circles::-webkit-scrollbar{display:none}
  .circle-item{flex:0 0 auto;width:80px;text-align:center;cursor:pointer}
  .circle-img{width:66px;height:66px;border-radius:50%;object-fit:cover;border:2px solid #d5e2d7;margin:0 auto 5px;display:block;background:#e2f0d9}
  .circle-item.active .circle-img{border-color:#176448;box-shadow:0 0 0 2px #b7ed87}
  .circle-label{font-size:11px;font-weight:700;color:#1e352b;line-height:1.2}
  .h-section{margin:8px 0 18px}
  .h-head{display:flex;justify-content:space-between;align-items:center;padding:0 4%;margin-bottom:8px}
  .h-head h3{font-size:17px;color:#143e32}
  .h-head button{background:#176448;color:#fff;border:none;border-radius:20px;padding:5px 12px;font-size:12px;font-weight:700;cursor:pointer}
  .h-scroll{display:flex;gap:12px;overflow-x:auto;padding:4px 4% 10px;-webkit-overflow-scrolling:touch}
  .h-scroll::-webkit-scrollbar{display:none}
  .h-card{flex:0 0 168px;background:#fff;border:1px solid #e2ebe3;border-radius:14px;padding:8px;position:relative;display:flex;flex-direction:column}
  .h-card img{width:100%;height:116px;object-fit:cover;border-radius:10px;background:#eef5ee}
  .h-plus{position:absolute;top:12px;right:12px;width:30px;height:30px;border-radius:50%;background:#1e352b;color:#fff;border:none;font-size:19px;cursor:pointer}
  .h-name{font-size:13px;font-weight:700;margin:6px 0 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .h-meta{font-size:11px;color:#617267}
  .h-price{font-size:13px;font-weight:800;color:#176448;margin-top:4px}
  .avail-pill{display:inline-block;font-size:10px;font-weight:800;padding:2px 7px;border-radius:10px;margin-top:4px}
  .avail-yes{background:#dff5e5;color:#126230}
  .avail-no{background:#fde2e2;color:#8c1d1d}
  .section-title{font-size:20px;margin:20px 4% 10px;display:flex;align-items:center;justify-content:space-between}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;padding:0 4%}
  .card{background:#fff;border:1px solid #dce6dd;border-radius:16px;overflow:hidden;display:flex;flex-direction:column}
  .card-img{height:150px;width:100%;object-fit:cover;background:#e2f0d9}
  .card-body{padding:14px;flex:1;display:flex;flex-direction:column}
  .tag{display:inline-block;background:#e4f1e0;color:#225738;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:800;align-self:flex-start}
  .card h3{margin:8px 0 4px;font-size:17px}
  .price{font-size:18px;font-weight:800;color:#176448;margin:6px 0}
  .muted{color:#617267;font-size:13px}
  .btn{background:#176448;color:#fff;border:none;padding:10px 14px;border-radius:9px;cursor:pointer;font-weight:700;width:100%;margin-top:8px;font-size:14px}
  .btn-outline{background:#fff;color:#176448;border:1.5px solid #176448}
  .btn-sm{width:auto;padding:6px 12px;font-size:13px;margin-top:0}
  .btn-wa{background:#25D366;color:#fff;border:none;padding:9px 14px;border-radius:9px;cursor:pointer;font-weight:700;width:100%;margin-top:8px;font-size:14px}
  .side-menu{position:fixed;top:0;left:-320px;width:300px;height:100vh;background:#fff;z-index:200;box-shadow:4px 0 20px rgba(0,0,0,.25);transition:left .25s ease;padding:20px;overflow-y:auto}
  .side-menu.open{left:0}
  .side-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:150;display:none}
  .side-overlay.open{display:block}
  .side-menu h2{margin-bottom:14px;color:#143e32}
  .menu-item{padding:12px 10px;border-bottom:1px solid #e6eee7;cursor:pointer;font-weight:600;display:flex;align-items:center;gap:10px}
  .badge-blue{background:#1d6fe8;color:#fff;font-size:11px;font-weight:800;padding:2px 8px;border-radius:12px;margin-left:auto}
  .modal-bg{position:fixed;inset:0;background:rgba(10,30,20,.55);display:none;align-items:center;justify-content:center;padding:14px;z-index:300}
  .modal-bg.open{display:flex}
  .modal{background:#fff;max-width:480px;width:100%;max-height:88vh;overflow:auto;border-radius:16px;padding:20px}
  input,select,textarea{width:100%;padding:10px;margin:6px 0 12px;border:1px solid #c8d6ca;border-radius:8px;font:inherit}
  label{font-size:13px;font-weight:700;display:block}
  .notice{background:#fff3d6;border:1px solid #ebd8a5;padding:10px;border-radius:8px;font-size:13px;margin:10px 0}
  .success{background:#dff5e5;border-color:#8dd3a3;color:#124b29}
  .error{background:#fde2e2;border-color:#f2a3a3;color:#7a1c1c}
  .list-item{border-bottom:1px solid #e4ece4;padding:12px 0;display:flex;justify-content:space-between;align-items:center;gap:10px}
  .tabs{display:flex;gap:10px;margin-bottom:12px}
  .tabs button{flex:1}
  .chat-box{height:200px;overflow:auto;border:1px solid #d5e2d7;border-radius:10px;padding:10px;background:#fafcfa;margin-bottom:10px}
  @media(max-width:600px){.brand-box img{height:40px}.hero{padding:16px}}
</style>
</head>
<body>
<div class="side-overlay" id="sideOverlay" onclick="toggleMenu()"></div>
<div class="side-menu" id="sideMenu">
  <h2>Menu</h2>
  <div id="menuProfile" class="notice">Not signed in</div>
  <div class="menu-item" onclick="toggleMenu(); openAuth()">👤 Profile / Sign In</div>
  <div class="menu-item" onclick="toggleMenu(); openMessages()">💬 Messages & Chats <span id="msgBadge" class="badge-blue" style="display:none">0</span></div>
  <div class="menu-item" onclick="toggleMenu(); openNotifications()">🔔 Notifications</div>
  <div class="menu-item" onclick="toggleMenu(); openCustomerCare()">☎️ Customer Care</div>
  <div class="menu-item" onclick="toggleMenu(); openAccountSettings()">⚙️ Account Settings</div>
  <div class="menu-item" onclick="toggleMenu(); openUpdates()">📣 Updates & Ads</div>
  <div class="menu-item" onclick="toggleMenu(); openDashboard()">🏪 Seller Dashboard</div>
  <div class="menu-item" id="adminMenuItem" style="display:none" onclick="toggleMenu(); openAdmin()">🛡️ Admin Panel</div>
  <div class="menu-item" onclick="toggleMenu(); confirmExit()">🚪 Exit Website</div>
  <div class="menu-item" onclick="toggleMenu()">✖ Close Menu</div>
</div>

<header>
  <div class="header-left">
    <button class="hamburger" onclick="toggleMenu()">☰</button>
    <div class="brand-box"><img src="/logo.gif" alt="Campus Cart"></div>
  </div>
  <div class="header-right">
    <button id="authBtn" onclick="openAuth()">Sign In / Register</button>
    <button onclick="openCustomerCare()">☎️ Care</button>
    <button onclick="openUpdates()">📣 Updates</button>
  </div>
</header>

<div class="loc-bar">
  <span>📍 Your Location:</span>
  <select id="locSelect" onchange="changeLocation(this.value)">
    <option value="">Select your area...</option>
    <option value="Kangaru">Kangaru</option>
    <option value="Kingdom">Kingdom</option>
    <option value="G-Town">G-Town</option>
    <option value="Gakwe Gori">Gakwe Gori</option>
    <option value="Njukiri">Njukiri</option>
    <option value="Kayole">Kayole</option>
    <option value="Level 5">Level 5</option>
    <option value="Koimugo">Koimugo</option>
    <option value="Embu Town">Embu Town</option>
    <option value="Iveche">Iveche</option>
    <option value="Mutunduri">Mutunduri</option>
    <option value="Leaders">Leaders</option>
    <option value="Bagik">Bagik</option>
    <option value="Kamiu">Kamiu</option>
    <option value="Spring Valley">Spring Valley</option>
  </select>
</div>

<main class="dashboard">
  <div class="search-wrap">
    <div class="search-box">
      <span>🔍</span>
      <input id="searchInput" placeholder="Search on Campus Cart..." oninput="filterSearch(this.value)">
    </div>
  </div>
  <div class="cat-circles" id="catStrip"></div>

  <section class="hero">
    <div>
      <h1>Campus Cart</h1>
      <p>Chapati Mapema, Mboga Mapema, Taxi, Boda Boda, Nail Tech, Nyanya Wholesale, Drinks, Cereals, Mayai Tray, Full Chicken, Fundi wa Simu, Tailor, Gym, Cosmetics, Photographing, Perfume Refillers, Salon & more.</p>
    </div>
    <button class="hero-btn" onclick="openUpdates()">View Adverts & Updates</button>
  </section>

  <div id="shopsSection"><div id="shopsGrid"></div></div>
  <div id="ordersSection" style="margin-top:22px;display:none">
    <h2 class="section-title" style="padding:0 4%">My Orders</h2>
    <div id="ordersList" class="card" style="padding:16px;margin:0 4%"></div>
  </div>
  <div id="updatesSection" style="display:none;margin-top:16px">
    <h2 class="section-title" style="padding:0 4%">Updates & Advertisements</h2>
    <div id="updatesList" style="display:flex;flex-direction:column;gap:14px;padding:0 4%"></div>
  </div>
</main>

<div class="modal-bg" id="modalBg"><div class="modal" id="modalContent"></div></div>

<script>
const LOCATIONS = ['Kangaru','Kingdom','G-Town','Gakwe Gori','Njukiri','Kayole','Level 5','Koimugo','Embu Town','Iveche','Mutunduri','Leaders','Bagik','Kamiu','Spring Valley'];
const ADMIN_EMAIL = 'calvinayisi5@gmail.com';
const CARE_PHONE = '254187457099';
const AVAILABILITY_CATS = ['Boda Boda Riders','Mama Fua','Plumbers','Nail Tech Services','Taxi Services','Bike Ride Services'];
const PRODUCT_SELLER_CATS = ['Product Sellers','Whole Sale Nyanya','Cereals','Mayai Tray','Drinks','Second-hand Items','Electronics Shops','Vendors','Gas Refilling','Men Fashion Designs','Ladies Fashion Designs','Cosmetics','Perfume Refillers'];
const ITEM_CLASSES = ['Electronics','Furniture','Utensils','Others'];

const CATEGORIES = [
  { name:'Order Chapati Mapema', icon:'🫓', img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=60' },
  { name:'Order Mboga Mapema', icon:'🥬', img:'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=60' },
  { name:'Nail Tech Services', icon:'💅', img:'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=400&q=60' },
  { name:'Whole Sale Nyanya', icon:'🍅', img:'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=60' },
  { name:'Drinks', icon:'🍻', img:'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=400&q=60' },
  { name:'Cereals', icon:'🌾', img:'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=60' },
  { name:'Mayai Tray', icon:'🥚', img:'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=400&q=60' },
  { name:'Full Chicken', icon:'🍗', img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=400&q=60' },
  { name:'Boda Boda Riders', icon:'🛵', img:'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=400&q=60' },
  { name:'Bike Ride Services', icon:'🚲', img:'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=400&q=60' },
  { name:'Taxi Services', icon:'🚕', img:'https://images.unsplash.com/photo-1511527844068-006b95d162c2?auto=format&fit=crop&w=400&q=60' },
  { name:'Mama Fua', icon:'🧹', img:'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=60' },
  { name:'Plumbers', icon:'🔧', img:'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=400&q=60' },
  { name:'Fundi wa Simu', icon:'📱', img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=60' },
  { name:'Tailor Services', icon:'🧵', img:'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=400&q=60' },
  { name:'Gym Services', icon:'🏋️', img:'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=60' },
  { name:'Cosmetics', icon:'💄', img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=60' },
  { name:'Photographing', icon:'📸', img:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=60' },
  { name:'Perfume Refillers', icon:'🧴', img:'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=400&q=60' },
  { name:'Salon Services', icon:'💇', img:'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=400&q=60' },
  { name:'Laundry Services', icon:'🧺', img:'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=400&q=60' },
  { name:'Printing Services', icon:'🖨️', img:'https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=400&q=60' },
  { name:'Men Fashion Designs', icon:'👔', img:'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=60' },
  { name:'Ladies Fashion Designs', icon:'👗', img:'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=60' },
  { name:'Second-hand Items', icon:'👕', img:'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=400&q=60' },
  { name:'Electronics Shops', icon:'📺', img:'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=400&q=60' },
  { name:'Vendors', icon:'🛒', img:'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=60' },
  { name:'Gas Refilling', icon:'🔥', img:'/gas.jpg' },
  { name:'Loan Services', icon:'💰', img:'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=400&q=60' },
  { name:'Food & Hotels', icon:'🍛', img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=60' }
];

let token = localStorage.getItem('cc_token') || '';
let user = null;
try { user = JSON.parse(localStorage.getItem('cc_user') || 'null'); } catch {}
let cart = [], verifiedEmail = '', currentCategory = '', currentLocation = localStorage.getItem('cc_loc') || '', searchQuery = '', allShops = [], pendingAdImage = '', lastAdvertSeen = localStorage.getItem('cc_last_advert') || '';

function esc(s){ return String(s??'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function money(n){ return 'KSh ' + Number(n||0).toLocaleString('en-KE'); }
function showModal(html){ document.getElementById('modalContent').innerHTML = html; document.getElementById('modalBg').classList.add('open'); }
function closeModal(){ document.getElementById('modalBg').classList.remove('open'); }
function toggleMenu(){ document.getElementById('sideMenu').classList.toggle('open'); document.getElementById('sideOverlay').classList.toggle('open'); }
function whatsappLink(phone, text){ return 'https://wa.me/' + String(phone||'').replace(/[^0-9]/g,'') + '?text=' + encodeURIComponent(text); }
function goHome(){ closeModal(); document.getElementById('updatesSection').style.display='none'; document.getElementById('shopsSection').style.display='block'; window.scrollTo({top:0,behavior:'smooth'}); }
function confirmExit(){
  if(confirm('Are you sure you want to exit Campus Cart?')){
    closeModal();
    document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:system-ui;background:#143e32;color:#fff;font-size:20px;text-align:center;padding:20px"><div>You have exited Campus Cart.<br><br><a href="/" style="color:#b7ed87">Tap here to return</a></div></div>';
  }
}
function updateUnreadBadge(n){
  const b = document.getElementById('msgBadge');
  if(!b) return;
  if(n>0){ b.style.display='inline-block'; b.textContent=n; } else b.style.display='none';
}
function updateAuthUI(){
  document.getElementById('authBtn').textContent = user ? ('👤 ' + (user.name || user.email)) : 'Sign In / Register';
  document.getElementById('ordersSection').style.display = user ? 'block' : 'none';
  document.getElementById('menuProfile').innerHTML = user ? `<b>${esc(user.name||user.email)}</b><br><span class="muted">${esc(user.role)} · ${esc(user.email)}</span>` : 'Not signed in';
  const adminItem = document.getElementById('adminMenuItem');
  if(adminItem) adminItem.style.display = (user && user.email === ADMIN_EMAIL) ? 'flex' : 'none';
  if(user) loadMyOrders();
}
async function api(url, opts = {}){
  opts.headers = { ...(opts.headers||{}), 'Content-Type': 'application/json' };
  if(token) opts.headers['Authorization'] = 'Bearer ' + token;
  const r = await fetch(url, opts);
  const d = await r.json();
  if(r.status === 401 && token){ token=''; user=null; localStorage.removeItem('cc_token'); localStorage.removeItem('cc_user'); updateAuthUI(); }
  if(!r.ok) throw new Error(d.error || 'Request failed');
  return d;
}
async function restoreSession(){
  if(!token) return;
  try{
    const r = await fetch('/api/auth/me', { headers: { 'Authorization': 'Bearer ' + token } });
    if(r.ok){ const d = await r.json(); user = d.user; localStorage.setItem('cc_user', JSON.stringify(user)); updateAuthUI(); }
  }catch(e){}
}
function filterSearch(val){ searchQuery = String(val||'').toLowerCase().trim(); renderShops(); }
function renderCategories(){
  document.getElementById('catStrip').innerHTML = `
    <div class="circle-item ${!currentCategory?'active':''}" onclick="filterCategory('')">
      <img class="circle-img" src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=200&q=60" alt="All">
      <div class="circle-label">All</div>
    </div>
    ${CATEGORIES.map(c => `
      <div class="circle-item ${currentCategory===c.name?'active':''}" onclick="chooseCategory('${esc(c.name)}')">
        <img class="circle-img" src="${c.img}" alt="${esc(c.name)}">
        <div class="circle-label">${esc(c.name)}</div>
      </div>`).join('')}`;
}
function chooseCategory(name){
  if(name === 'Drinks'){
    if(!confirm('⚠️ AGE LIMIT WARNING (18+)\n\nDrinks category contains alcoholic beverages. Are you 18 years or older?')) return;
  }
  filterCategory(name);
}
function filterCategory(name){ currentCategory = name; renderCategories(); renderShops(); }
function changeLocation(val){ currentLocation = val; localStorage.setItem('cc_loc', val); renderShops(); }
function isExpired(shop){ return shop.expires_at && Date.now() > Number(shop.expires_at); }

async function loadShops(){
  try{
    const d = await api('/api/shops');
    allShops = (d.shops || []).filter(s => !isExpired(s));
    if(!allShops.length){
      allShops = [
        {id:101,name:'Chapati Mapema Point',category:'Order Chapati Mapema',area:'Kangaru',delivery_fee:'KSh 20',status:'approved',img:CATEGORIES[0].img,description:'Hot chapati made fast'},
        {id:102,name:'Mboga Mapema Vendor',category:'Order Mboga Mapema',area:'G-Town',delivery_fee:'KSh 30',status:'approved',img:CATEGORIES[1].img,description:'Fresh cooked vegetables'},
        {id:104,name:'Glam Nails Embu',category:'Nail Tech Services',area:'Embu Town',delivery_fee:'Free pickup',status:'approved',available:1,img:CATEGORIES[2].img,description:'Nail art & manicure'},
        {id:105,name:'Nyanya Wholesale Hub',category:'Whole Sale Nyanya',area:'Koimugo',delivery_fee:'1.5 km - KSh 60',status:'approved',img:CATEGORIES[3].img,description:'Wholesale tomatoes'},
        {id:106,name:'Embu Drinks Depot',category:'Drinks',area:'Level 5',delivery_fee:'KSh 50',status:'approved',img:CATEGORIES[4].img,description:'Cold drinks & beverages'},
        {id:107,name:'Cereals & Grains Store',category:'Cereals',area:'Njukiri',delivery_fee:'KSh 40',status:'approved',img:CATEGORIES[5].img,description:'Maize, beans, flour'},
        {id:108,name:'Mayai Tray Supplier',category:'Mayai Tray',area:'Kingdom',delivery_fee:'KSh 50',status:'approved',img:CATEGORIES[6].img,description:'Fresh eggs per tray'},
        {id:109,name:'Full Chicken Grill',category:'Full Chicken',area:'Kayole',delivery_fee:'KSh 50',status:'approved',img:CATEGORIES[7].img,description:'Roasted full chicken'},
        {id:110,name:'Kangaru Boda Riders',category:'Boda Boda Riders',area:'Kangaru',delivery_fee:'KSh 50',status:'approved',available:1,img:CATEGORIES[8].img,description:'Fast student rides'},
        {id:111,name:'Campus Bike Rides',category:'Bike Ride Services',area:'Embu Town',delivery_fee:'KSh 40',status:'approved',available:1,img:CATEGORIES[9].img,description:'Bicycle ride services'},
        {id:112,name:'Embu Taxi Services',category:'Taxi Services',area:'Embu Town',delivery_fee:'KSh 100',status:'approved',available:1,img:CATEGORIES[10].img,description:'Reliable campus taxi'},
        {id:113,name:'Mama Fua Services',category:'Mama Fua',area:'Gakwe Gori',delivery_fee:'KSh 40',status:'approved',available:1,img:CATEGORIES[11].img,description:'Washing & cleaning'},
        {id:114,name:'Plumbers Embu',category:'Plumbers',area:'Embu Town',delivery_fee:'KSh 80',status:'approved',available:1,img:CATEGORIES[12].img,description:'Pipe & water repairs'},
        {id:115,name:'Fundi wa Simu Hub',category:'Fundi wa Simu',area:'G-Town',delivery_fee:'Free pickup',status:'approved',img:CATEGORIES[13].img,description:'Phone repair & unlock'},
        {id:116,name:'Tailor Services Kayole',category:'Tailor Services',area:'Kayole',delivery_fee:'KSh 40',status:'approved',img:CATEGORIES[14].img,description:'Custom tailoring'},
        {id:117,name:'Campus Gym Embu',category:'Gym Services',area:'Level 5',delivery_fee:'Free pickup',status:'approved',img:CATEGORIES[15].img,description:'Student gym packages'},
        {id:118,name:'Glow Cosmetics',category:'Cosmetics',area:'Embu Town',delivery_fee:'KSh 50',status:'approved',img:CATEGORIES[16].img,description:'Beauty & cosmetics'},
        {id:119,name:'Embu Photographing',category:'Photographing',area:'Level 5',delivery_fee:'KSh 80',status:'approved',img:CATEGORIES[17].img,description:'Events & portrait photography'},
        {id:120,name:'Perfume Refillers Hub',category:'Perfume Refillers',area:'Embu Town',delivery_fee:'KSh 40',status:'approved',img:CATEGORIES[18].img,description:'Perfume refilling & oils'},
        {id:121,name:'Classic Salon Services',category:'Salon Services',area:'G-Town',delivery_fee:'Free pickup',status:'approved',img:CATEGORIES[19].img,description:'Haircuts, braiding & styling'},
        {id:122,name:'Fresh Laundry Koimugo',category:'Laundry Services',area:'Koimugo',delivery_fee:'KSh 50',status:'approved',img:CATEGORIES[20].img,description:'Wash, iron & fold'},
        {id:123,name:'Campus Print Hub',category:'Printing Services',area:'G-Town',delivery_fee:'KSh 30',status:'approved',img:CATEGORIES[21].img,description:'Printing & binding'},
        {id:124,name:'Gas Point Koimugo',category:'Gas Refilling',area:'Koimugo',delivery_fee:'1.5 km - KSh 60',status:'approved',img:'/gas.jpg',description:'6kg & 13kg PRO GAS refill'},
        {id:125,name:'Hotel Delight',category:'Food & Hotels',area:'Level 5',delivery_fee:'KSh 50',status:'approved',img:CATEGORIES[29].img,description:'Hot meals delivered'}
      ];
    }
    renderShops();
  }catch(e){
    document.getElementById('shopsGrid').innerHTML = '<p class="muted" style="padding:16px 4%">Cannot connect to server.</p>';
  }
}

function renderShops(){
  let list = allShops;
  if(currentCategory) list = list.filter(s => s.category === currentCategory);
  if(currentLocation) list = list.filter(s => (s.area||'').toLowerCase().includes(currentLocation.toLowerCase()));
  if(searchQuery) list = list.filter(s => [s.name, s.category, s.area, s.description].join(' ').toLowerCase().includes(searchQuery));

  const grid = document.getElementById('shopsGrid');
  if(!list.length){ grid.innerHTML = '<p class="muted" style="padding:16px 4%">No providers in this area yet.</p>'; return; }

  const groups = {};
  list.forEach(s => { const cat = s.category || 'Other'; if(!groups[cat]) groups[cat]=[]; groups[cat].push(s); });

  grid.innerHTML = Object.keys(groups).map(catName => {
    const catObj = CATEGORIES.find(c => c.name === catName) || CATEGORIES[29];
    const items = groups[catName];
    const supportsAvail = AVAILABILITY_CATS.includes(catName);
    return `
      <div class="h-section">
        <div class="h-head">
          <h3>${catObj.icon} ${esc(catName)}</h3>
          <button onclick="filterCategory('${esc(catName)}')">See all →</button>
        </div>
        <div class="h-scroll">
          ${items.map(s => {
            const img = s.photo || s.img || catObj.img;
            let availHtml = '';
            if(supportsAvail){
              const busyUntil = s.busy_until && Number(s.busy_until) > Date.now();
              const avail = (s.available !== 0) && !busyUntil;
              availHtml = avail ? `<span class="avail-pill avail-yes">🟢 Available</span>` : `<span class="avail-pill avail-no">🔴 Busy / 10 min</span>`;
            }
            const feeText = (s.delivery_fee !== null && s.delivery_fee !== undefined && String(s.delivery_fee).trim() !== '') ? s.delivery_fee : 'Set by seller';
            return `
              <div class="h-card">
                <button class="h-plus" onclick="openChat(${s.id}, '${esc(s.name)}')">+</button>
                <img src="${esc(img)}" alt="${esc(s.name)}" onerror="this.src='https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=60'">
                <div class="h-name">${esc(s.name)}</div>
                <div class="h-meta">📍 ${esc(s.area || 'Embu')}</div>
                <div class="h-price">Delivery: ${esc(feeText)}</div>
                ${availHtml}
                <button class="btn btn-sm" style="margin-top:6px;width:100%" onclick="openShop(${s.id})">View & Order</button>
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }).join('');
}

async function openShop(id){
  const shop = allShops.find(s => s.id === id);
  if(!shop){ alert('Provider not found'); return; }
  let products = [];
  try{ const d = await api('/api/shops/' + id); products = d.products || []; }catch(e){}
  if(!products.length) products = [{id:1, name:'Sample Service / Item', price:100, icon:'📦'}];
  const feeText = (shop.delivery_fee !== null && shop.delivery_fee !== undefined && String(shop.delivery_fee).trim() !== '') ? shop.delivery_fee : 'Set by seller';
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">${esc(shop.name)}</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p class="muted">📍 ${esc(shop.area)} · Delivery: ${esc(feeText)}</p>
    <h3 style="margin:12px 0 6px">Products / Services</h3>
    ${products.map(p => `
      <div class="list-item">
        <div style="display:flex;align-items:center;gap:10px">
          ${p.photo ? `<img src="${esc(p.photo)}" style="width:48px;height:48px;border-radius:8px;object-fit:cover">` : `<b style="font-size:22px">${esc(p.icon || '📦')}</b>`}
          <div><b>${esc(p.name)}</b><div class="muted">${p.price ? money(p.price) : 'Ask seller'}</div></div>
        </div>
        <button class="btn btn-sm" onclick="addToCart(${shop.id}, ${p.id}, '${esc(p.name)}', ${p.price || 0})">+ Add</button>
      </div>`).join('')}
    <div style="margin-top:14px">
      <button class="btn btn-outline" onclick="openChat(${shop.id}, '${esc(shop.name)}')">💬 Chat Seller</button>
      <button class="btn" onclick="viewCart(${shop.id}, '${esc(feeText)}')">Cart (<span id="cartCount">${cart.length}</span>)</button>
      <button class="btn btn-outline" onclick="closeModal()">⬅ Back to Dashboard</button>
    </div>`);
}

function addToCart(shopId, productId, name, price){
  if(cart.length && cart[0].shop_id !== shopId) cart = [];
  const ex = cart.find(c => c.product_id === productId);
  if(ex) ex.qty++; else cart.push({ shop_id: shopId, product_id: productId, name, price, qty: 1 });
  const el = document.getElementById('cartCount');
  if(el) el.textContent = cart.reduce((a,c)=>a+c.qty, 0);
}

function attachLiveLocation(){
  if(!navigator.geolocation){ alert('GPS not supported'); return; }
  navigator.geolocation.getCurrentPosition(pos => {
    const el = document.getElementById('landmark');
    if(el) el.value = (el.value ? el.value + ' · ' : '') + 'GPS: ' + pos.coords.latitude.toFixed(5) + ',' + pos.coords.longitude.toFixed(5);
    alert('Live location attached!');
  }, () => alert('Could not get location. Allow location permission.'));
}

function viewCart(shopId, deliveryText){
  if(!user){ closeModal(); openAuth(); return; }
  const subtotal = cart.reduce((a,c)=>a+c.price*c.qty, 0);
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Your Order</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    ${cart.map(c=>`<div class="list-item"><span>${esc(c.name)} x${c.qty}</span><b>${money(c.price*c.qty)}</b></div>`).join('')}
    <div class="list-item"><span>Items Subtotal</span><b>${money(subtotal)}</b></div>
    <div class="list-item"><span>Delivery</span><b>${esc(deliveryText || 'Set by seller')}</b></div>
    <label>Delivery Landmark / Pin</label><input id="landmark" placeholder="e.g. Hostel B, near gate">
    <button class="btn btn-outline btn-sm" type="button" onclick="attachLiveLocation()">📍 Attach My Live Location</button>
    <label style="margin-top:10px">Your Location Area</label>
    <select id="orderLoc">${LOCATIONS.map(l => `<option ${currentLocation===l?'selected':''}>${l}</option>`).join('')}</select>
    <label>Note (optional)</label><input id="note" placeholder="Any instructions">
    <button class="btn" onclick="placeOrder(${shopId})">Place Order (Cash on Delivery)</button>
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back</button>`);
}

async function placeOrder(shopId){
  try{
    const landmark = document.getElementById('landmark').value;
    const note = document.getElementById('note').value;
    const loc = document.getElementById('orderLoc').value;
    const d = await api('/api/orders', { method:'POST', body: JSON.stringify({ shop_id: shopId, items: cart.map(c=>({product_id:c.product_id, qty:c.qty})), landmark: loc + ' - ' + landmark, note }) });
    const shop = allShops.find(s => s.id === shopId);
    if(shop && AVAILABILITY_CATS.includes(shop.category)) shop.busy_until = Date.now() + 10*60*1000;
    cart = []; closeModal(); alert('Order placed! Total: ' + money(d.total));
    if(shop && shop.phone && confirm('Notify seller on WhatsApp now?')){
      window.open(whatsappLink(shop.phone, 'New Campus Cart order! Area: ' + loc + ', Landmark: ' + landmark), '_blank');
    }
    loadMyOrders(); renderShops();
  }catch(e){ alert(e.message); }
}

async function loadMyOrders(){
  if(!user) return;
  try{
    const d = await api('/api/orders/my');
    document.getElementById('ordersList').innerHTML = d.orders.map(o => `
      <div class="list-item">
        <div><b>${esc(o.shop_name)}</b><div class="muted">${(o.items||[]).map(i=>esc(i.name)+' x'+i.qty).join(', ')}</div><div class="muted">📍 ${esc(o.landmark)}</div></div>
        <div style="text-align:right"><b>${money(o.total)}</b><div class="muted">${esc(o.status)}</div></div>
      </div>`).join('') || '<p class="muted">No orders yet.</p>';
  }catch(e){}
}

function openAuth(){
  if(user){ if(confirm('Sign out?')){ token=''; user=null; localStorage.removeItem('cc_token'); localStorage.removeItem('cc_user'); updateAuthUI(); } return; }
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Welcome to Campus Cart</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <div class="tabs">
      <button id="tabSignIn" class="btn" onclick="showSignIn()">Sign In</button>
      <button id="tabRegister" class="btn btn-outline" onclick="showRegister()">Register</button>
    </div>
    <div id="authArea"></div>
    <button class="btn btn-outline" style="margin-top:8px" onclick="closeModal()">⬅ Back</button>`);
  showSignIn();
}

function showSignIn(){
  document.getElementById('tabSignIn').className='btn'; document.getElementById('tabRegister').className='btn btn-outline';
  document.getElementById('authArea').innerHTML = `
    <label>Email</label><input id="siEmail" type="email" placeholder="you@gmail.com">
    <label>Password</label><input id="siPass" type="password" placeholder="Your password">
    <div id="siMsg" class="notice" style="display:none"></div>
    <button class="btn" onclick="doSignIn()">Sign In</button>`;
}

function showRegister(){
  document.getElementById('tabRegister').className='btn'; document.getElementById('tabSignIn').className='btn btn-outline';
  document.getElementById('authArea').innerHTML = `
    <label>Email</label><input id="aEmail" type="email" placeholder="you@gmail.com">
    <button class="btn btn-outline" onclick="sendCode()">Send Verification Code</button>
    <div id="codeBox" style="display:none;margin-top:10px">
      <label>6-Digit Code</label><input id="aCode" maxlength="6" placeholder="123456">
      <button class="btn" onclick="verifyCodeStep()">Verify Code</button>
    </div>
    <div id="authMsg" class="notice" style="display:none"></div>
    <div id="afterVerify" style="display:none;margin-top:10px">
      <label>Password (6+ chars)</label><input id="aPass" type="password">
      <label>Full Name</label><input id="aName">
      <label>Phone (for WhatsApp)</label><input id="aPhone" placeholder="07XXXXXXXX">
      <label>Location</label><select id="aArea">${LOCATIONS.map(l=>`<option>${l}</option>`).join('')}</select>
      <label>Account Type</label><select id="aRole"><option value="customer">Student / Customer</option><option value="seller">Service Provider / Seller</option></select>
      <button class="btn" onclick="finishAuth('register')">Create Account</button>
    </div>`;
}

async function doSignIn(){
  const email = document.getElementById('siEmail').value.trim().toLowerCase();
  const password = document.getElementById('siPass').value;
  const msg = document.getElementById('siMsg'); msg.style.display='block'; msg.className='notice'; msg.textContent='Signing in...';
  try{
    const d = await api('/api/auth/login', { method:'POST', body: JSON.stringify({ email, password }) });
    token=d.token; user=d.user; localStorage.setItem('cc_token', token); localStorage.setItem('cc_user', JSON.stringify(user));
    closeModal(); updateAuthUI(); alert('Welcome back ' + (user.name||user.email) + '!');
    if(user.email === ADMIN_EMAIL) setTimeout(()=>openAdmin(), 300);
  }catch(e){ msg.className='notice error'; msg.textContent=e.message; }
}

async function sendCode(){
  const email = document.getElementById('aEmail').value.trim().toLowerCase();
  const msg = document.getElementById('authMsg'); msg.style.display='block'; msg.className='notice'; msg.textContent='Sending code...';
  try{
    const d = await api('/api/auth/send-code', { method:'POST', body: JSON.stringify({ email }) });
    msg.className='notice success';
    if(d.devMode){ msg.textContent='DEV MODE: ' + d.devCode; document.getElementById('aCode').value=d.devCode; }
    else msg.textContent='Code sent! Check your Gmail.';
    document.getElementById('codeBox').style.display='block'; verifiedEmail=email;
  }catch(e){ msg.className='notice error'; msg.textContent=e.message; }
}

async function verifyCodeStep(){
  const code = document.getElementById('aCode').value.trim();
  const msg = document.getElementById('authMsg');
  try{
    await api('/api/auth/verify-code', { method:'POST', body: JSON.stringify({ email: verifiedEmail, code }) });
    msg.className='notice success'; msg.textContent='Verified! Complete details below.';
    document.getElementById('afterVerify').style.display='block';
  }catch(e){ msg.className='notice error'; msg.textContent=e.message; }
}

async function finishAuth(mode){
  const msg = document.getElementById('authMsg');
  try{
    const body = { email: verifiedEmail, password: document.getElementById('aPass').value, name: document.getElementById('aName').value, phone: document.getElementById('aPhone').value, role: document.getElementById('aRole').value };
    const d = await api('/api/auth/' + mode, { method:'POST', body: JSON.stringify(body) });
    token=d.token; user=d.user; localStorage.setItem('cc_token', token); localStorage.setItem('cc_user', JSON.stringify(user));
    closeModal(); updateAuthUI(); alert('Welcome ' + (user.name||user.email) + '!');
    if('Notification' in window && Notification.permission==='default') setTimeout(()=>Notification.requestPermission(), 600);
    if(user.email === ADMIN_EMAIL) setTimeout(()=>openAdmin(), 300);
  }catch(e){ msg.className='notice error'; msg.textContent=e.message; }
}

async function openChat(shopId, shopName){
  if(!user){ closeModal(); openAuth(); return; }
  let msgs = [];
  try{ const d = await api('/api/messages/' + shopId); msgs = d.messages || []; }catch(e){}
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Chat: ${esc(shopName||'Provider')}</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p class="muted">📍 Area: ${esc(currentLocation||'Not set')}</p>
    <div class="chat-box">${msgs.map(m=>`<div style="margin-bottom:6px"><b>${esc(m.sender_name)}:</b> ${esc(m.text)}</div>`).join('') || '<p class="muted">No messages yet.</p>'}</div>
    <input id="chatInput" placeholder="Type message...">
    <button class="btn" onclick="sendChat(${shopId}, '${esc(shopName||'')}')">Send</button>
    <button class="btn-wa" onclick="sendChatWA('${esc(shopName||'')}')">📲 Send via WhatsApp</button>
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back</button>`);
}

async function sendChat(shopId, shopName){
  const text = document.getElementById('chatInput').value.trim();
  if(!text) return;
  try{ await api('/api/messages', { method:'POST', body: JSON.stringify({ shop_id: shopId, text, from_role:'customer' }) }); openChat(shopId, shopName); }catch(e){ alert(e.message); }
}
function sendChatWA(shopName){
  const input = document.getElementById('chatInput');
  const text = input ? input.value.trim() : '';
  if(!text){ alert('Type a message first.'); return; }
  window.open(whatsappLink(CARE_PHONE, 'Campus Cart message to ' + shopName + ': ' + text), '_blank');
}

function openMessages(){
  if(!user){ openAuth(); return; }
  updateUnreadBadge(0);
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Messages & Chats</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p class="muted">Select a provider on the dashboard to chat directly.</p>
    <button class="btn btn-outline" onclick="closeModal(); goHome()">⬅ Back to Dashboard</button>`);
}

function openNotifications(){
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Notifications</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p class="muted">Order updates and seller replies appear here.</p>
    <button class="btn btn-outline" onclick="closeModal(); goHome()">⬅ Back to Dashboard</button>`);
}

function openCustomerCare(){
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Customer Care Support</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p class="muted">Call or WhatsApp Customer Care directly:</p>
    <div class="notice" style="font-size:16px"><b>📞 Customer Care: <a href="tel:0187457099">0187457099</a></b></div>
    <label>Or leave a message for care</label>
    <textarea id="careMsg" rows="3" placeholder="Describe your issue..."></textarea>
    <button class="btn" onclick="sendCareMsg()">Save Message</button>
    <button class="btn-wa" onclick="sendCareWA()">📲 Send via WhatsApp (Free)</button>
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back</button>`);
}
function sendCareMsg(){
  const text = document.getElementById('careMsg').value.trim();
  if(!text){ alert('Please describe your issue.'); return; }
  alert('Message saved for Customer Care.'); closeModal();
}
function sendCareWA(){
  const text = document.getElementById('careMsg').value.trim();
  if(!text){ alert('Please describe your issue.'); return; }
  window.open(whatsappLink(CARE_PHONE, 'Campus Cart Customer Care:\n' + text), '_blank');
}

function openAccountSettings(){
  if(!user){ openAuth(); return; }
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Account Settings</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p><b>Name:</b> ${esc(user.name||'')}</p>
    <p><b>Email:</b> ${esc(user.email||'')}</p>
    <p><b>Role:</b> ${esc(user.role||'')}</p>
    <button class="btn btn-outline" onclick="closeModal(); openAuth()">Sign Out</button>
    <button class="btn" onclick="closeModal(); goHome()">⬅ Back to Dashboard</button>`);
}

async function openUpdates(){
  closeModal();
  document.getElementById('shopsSection').style.display='none';
  document.getElementById('updatesSection').style.display='block';

  const adGroups = {
    'Fashion & Design': [{title:'Ladies Glam Salon', text:'Student haircut + wash KSh 150 every Tuesday.', area:'Embu Town', img:CATEGORIES[19].img}],
    'Bars & Restaurants': [
      {title:'Hotel Delight', text:'Fresh nyama choma & chips — 20% off for students this week!', area:'Level 5', img:CATEGORIES[29].img},
      {title:'Embu Drinks Depot', text:'Cold drinks delivered to hostels.', area:'Level 5', img:CATEGORIES[4].img}
    ],
    'Soccer Events': [{title:'Campus Derby Match', text:'University of Embu vs Embu Town FC — Saturday 3PM at Embu Stadium.', area:'Embu Town', img:CATEGORIES[15].img}],
    'Public Functions': [{title:'Thrift Items Njukiri', text:'New bales of branded items just arrived — KSh 100 & KSh 200 sections!', area:'Njukiri', img:CATEGORIES[24].img}]
  };

  try{
    const adRes = await api('/api/adverts');
    (adRes.adverts || []).forEach(ad => {
      const g = ad.group_name || 'Others';
      if(!adGroups[g]) adGroups[g] = [];
      adGroups[g].push({ title: ad.name, text: ad.text, area: ad.area, img: ad.image || CATEGORIES[29].img });
    });
  }catch(e){}

  document.getElementById('updatesList').innerHTML = `
    <div class="card" style="padding:16px;margin-bottom:8px">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <h3 style="margin:0">Advertise on Campus Cart</h3>
        <button class="btn btn-outline btn-sm" onclick="goHome()">⬅ Back to Dashboard</button>
      </div>
      <p class="muted" style="margin:6px 0">Reach students daily across all areas.</p>
      <button class="btn" onclick="openPostAd()">Want to Advertise? Click Here</button>
    </div>
  ` + Object.keys(adGroups).map(group => `
    <div>
      <h3 style="font-size:17px;color:#143e32;margin:10px 0 8px">📌 ${esc(group)}</h3>
      <div class="grid" style="padding:0">
        ${adGroups[group].map(a => `
          <div class="card">
            <img class="card-img" src="${a.img}" alt="${a.title}">
            <div class="card-body">
              <span class="tag">${esc(group)}</span>
              <h3>${a.title}</h3>
              <div class="muted">📍 ${a.area}</div>
              <p style="margin:8px 0">${a.text}</p>
            </div>
          </div>`).join('')}
      </div>
    </div>`).join('');
  document.getElementById('updatesSection').scrollIntoView({behavior:'smooth'});
}

function openPostAd(){
  if(!user){ alert('Please sign in first.'); openAuth(); return; }
  pendingAdImage = '';
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Post an Advert</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <label>Advert Category</label>
    <select id="adGroup">
      <option>Fashion & Design</option><option>Bars & Restaurants</option>
      <option>Soccer Events</option><option>Public Functions</option>
      <option>Electronics</option><option>Furniture</option>
      <option>Utensils</option><option>Others</option>
    </select>
    <label>Business / Hotel Name</label><input id="adName" value="${esc(user.name||'')}">
    <label>Advert Text</label><textarea id="adText" rows="3"></textarea>
    <label>Ad Package</label>
    <select id="adPackage">
      <option value="300|7|7 Days">7 Days — KES 300</option>
      <option value="1000|15|Half Month">Half Month — KES 1,000</option>
      <option value="2000|30|Whole Month">Whole Month — KES 2,000</option>
    </select>
    <label>Location Area</label><select id="adArea">${LOCATIONS.map(l=>`<option>${l}</option>`).join('')}</select>
    <label>Advert Picture</label><input type="file" id="adImgFile" accept="image/*" onchange="previewAdImage(event)">
    <img id="adPreview" style="display:none;max-width:100%;border-radius:10px;margin:8px 0">
    <div class="notice">Pay via M-Pesa Till and include the reference code. Admin will approve and customers will be notified.</div>
    <button class="btn" onclick="submitAdvert()">Submit Advert</button>
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back to Updates</button>`);
}

function previewAdImage(ev){
  const file = ev.target.files[0]; if(!file) return;
  const reader = new FileReader();
  reader.onload = e => { pendingAdImage = e.target.result; const img = document.getElementById('adPreview'); img.src = pendingAdImage; img.style.display='block'; };
  reader.readAsDataURL(file);
}

async function submitAdvert(){
  const name = document.getElementById('adName').value.trim();
  const text = document.getElementById('adText').value.trim();
  const pkg = document.getElementById('adPackage').value.split('|');
  if(!name || !text){ alert('Enter business name and advert text.'); return; }
  const ref = 'AD_' + Date.now() + '_' + Math.floor(Math.random()*9999);
  try{
    await api('/api/adverts', { method:'POST', body: JSON.stringify({
      name, text,
      group_name: document.getElementById('adGroup').value,
      area: document.getElementById('adArea').value,
      package_name: pkg[2], days: Number(pkg[1]), amount: Number(pkg[0]),
      image: pendingAdImage || '', reference: ref
    })});
    alert('✅ Advert submitted!\nPackage: ' + pkg[2] + ' (' + pkg[1] + ' days)\nAmount: KES ' + pkg[0] + '\nReference: ' + ref + '\n\nAdmin will approve and customers will be notified.');
    closeModal();
  }catch(e){ alert(e.message); }
}

function openDashboard(){
  if(!user){ openAuth(); return; }
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Seller / Provider Dashboard</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p class="muted">Signed in as ${esc(user.email)}</p>
    <div class="notice"><b>Joining Fee:</b> KES 300/month (Service Providers) · KES 500/month (Product Sellers)</div>
    <label>Business Name</label><input id="sName" placeholder="e.g. Kangaru Boda Riders">
    <label>Category</label><select id="sCat">${CATEGORIES.map(c=>`<option>${c.name}</option>`).join('')}</select>
    <label>Location Area</label><select id="sArea">${LOCATIONS.map(l=>`<option>${l}</option>`).join('')}</select>
    <label>Description</label><input id="sDesc" placeholder="What you offer">
    <label>Phone (for WhatsApp orders)</label><input id="sPhone" placeholder="07XXXXXXXX">
    <label>Delivery Fee / Distance (written by YOU — numbers or letters)</label>
    <input id="sFee" type="text" placeholder="e.g. 1.5 km · KSh 80 or Free pickup">
    <button class="btn" onclick="createShop()">Save Shop & Pay</button>
    <button class="btn btn-outline" onclick="openMyShop()">My Shop, Availability & Products</button>
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back to Dashboard</button>`);
}

async function createShop(){
  try{
    const s = await api('/api/shops', { method:'POST', body: JSON.stringify({
      name: document.getElementById('sName').value,
      category: document.getElementById('sCat').value,
      area: document.getElementById('sArea').value,
      description: document.getElementById('sDesc').value,
      phone: document.getElementById('sPhone').value,
      delivery_fee: document.getElementById('sFee').value,
      icon: '🏪'
    })});
    const p = await api('/api/payment/seller/initiate', { method:'POST', body: JSON.stringify({ shop_id: s.shop_id }) });
    showModal(`
      <h2>Activate Your Shop — ${money(p.fee)}</h2>
      <div class="notice">Pay <b>${money(p.fee)}</b> to M-Pesa Till <b>${esc(p.till||'SET_YOUR_TILL')}</b>.</div>
      <p><b>Reference:</b> ${esc(p.reference)}</p>
      <p class="muted">After payment is confirmed, your shop goes live for 30 days.</p>
      <button class="btn-wa" onclick="window.open('${whatsappLink(CARE_PHONE, 'Seller payment reference ' + p.reference)}','_blank')">📲 Send Proof on WhatsApp</button>
      <button class="btn" onclick="closeModal(); loadShops();">Got it</button>
      <button class="btn btn-outline" onclick="openDashboard()">⬅ Back</button>`);
  }catch(e){ alert(e.message); }
}

async function openMyShop(){
  if(!user){ openAuth(); return; }
  try{
    const d = await api('/api/shops?owner=' + user.id);
    if(!d.shops || !d.shops.length){ alert('Create a shop first.'); return; }
    const shop = d.shops[0];
    const p = await api('/api/shops/' + shop.id);
    let expiryHtml = '';
    if(shop.expires_at){
      const daysLeft = Math.ceil((Number(shop.expires_at) - Date.now()) / 86400000);
      if(daysLeft <= 0) expiryHtml = `<div class="notice error"><b>⚠️ Subscription Expired!</b> Your shop is hidden. Renew to go live again.</div>`;
      else if(daysLeft <= 3) expiryHtml = `<div class="notice error"><b>⚠️ Expiring soon:</b> ${daysLeft} day(s) left.</div>`;
      else expiryHtml = `<div class="notice success">✅ Subscription active — ${daysLeft} day(s) left.</div>`;
    }
    const supportsAvail = AVAILABILITY_CATS.includes(shop.category);
    let availHtml = '';
    if(supportsAvail){
      const busyUntil = shop.busy_until && Number(shop.busy_until) > Date.now();
      const isAvail = (shop.available !== 0) && !busyUntil;
      availHtml = `<div class="notice"><b>Availability:</b> ${isAvail?'🟢 Available':'🔴 Not Available / Busy'}<br>
        <button class="btn btn-sm" style="margin-top:6px" onclick="toggleAvailability(${shop.id}, ${isAvail?0:1})">${isAvail?'Set Not Available':'Set Available'}</button></div>`;
    }
    showModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <h2 style="margin:0">${esc(shop.name)}</h2>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
      </div>
      <p class="muted">Status: ${esc(shop.status)} · Area: ${esc(shop.area)} · Delivery: ${esc(shop.delivery_fee || 'Set by seller')}</p>
      ${expiryHtml}${availHtml}
      <h3 style="margin:12px 0 6px">Your Products (Add / Remove)</h3>
      ${(p.products||[]).map(pr=>`<div class="list-item"><div><b>${esc(pr.icon||'📦')} ${esc(pr.name)}</b> <span class="tag">${esc(pr.item_class||'')}</span><div class="muted">${money(pr.price)}</div></div><button class="btn btn-outline btn-sm" onclick="deleteProduct(${pr.id})">Remove</button></div>`).join('') || '<p class="muted">No products yet.</p>'}
      <h3 style="margin:12px 0 6px">Add Product</h3>
      <label>Name</label><input id="pName" placeholder="e.g. Chapati">
      <label>Price (KSh)</label><input id="pPrice" type="number" placeholder="50">
      <label>Description</label><input id="pDesc" placeholder="Optional">
      <label>Icon</label><input id="pIcon" value="📦">
      <label>Classification</label><select id="pClass" onchange="toggleCustomClass()">${ITEM_CLASSES.map(c=>`<option>${c}</option>`).join('')}</select>
      <input id="pCustomClass" placeholder="Write your own category" style="display:none;margin-top:-6px">
      <button class="btn" onclick="addProduct(${shop.id})">Add Product</button>
      <button class="btn btn-outline" onclick="openDashboard()">⬅ Back to Dashboard</button>`);
  }catch(e){ alert(e.message); }
}

function toggleCustomClass(){
  const sel = document.getElementById('pClass'), inp = document.getElementById('pCustomClass');
  if(sel && inp) inp.style.display = (sel.value === 'Others') ? 'block' : 'none';
}

async function toggleAvailability(shopId, val){
  try{ await api('/api/shops/' + shopId + '/availability', { method:'PUT', body: JSON.stringify({ available: val }) }); alert(val?'You are now Available 🟢':'You are now Not Available 🔴'); openMyShop(); loadShops(); }catch(e){ alert(e.message); }
}

async function addProduct(shopId){
  const name = document.getElementById('pName').value.trim();
  const price = Number(document.getElementById('pPrice').value);
  if(!name || !price){ alert('Enter name and price'); return; }
  let itemClass = document.getElementById('pClass').value;
  if(itemClass === 'Others'){
    const custom = document.getElementById('pCustomClass').value.trim();
    if(!custom){ alert('Please write your custom category'); return; }
    itemClass = custom;
  }
  try{
    await api('/api/products', { method:'POST', body: JSON.stringify({ shop_id: shopId, name, price, description: document.getElementById('pDesc').value, icon: document.getElementById('pIcon').value, item_class: itemClass }) });
    alert('Product added!'); openMyShop();
  }catch(e){ alert(e.message); }
}

async function deleteProduct(id){
  if(!confirm('Remove this product?')) return;
  try{ await api('/api/products/' + id, { method:'DELETE' }); alert('Product removed'); openMyShop(); }catch(e){ alert(e.message); }
}

async function openAdmin(){
  if(!user){ openAuth(); return; }
  if(user.email !== ADMIN_EMAIL){ alert('Admin access is restricted to Calvin only.'); return; }
  try{
    const stats = await api('/api/admin/stats');
    const d = await api('/api/admin/payments');
    const adRes = await api('/api/admin/adverts');

    const totalUsers = stats.totalUsers ?? stats.total_users ?? 0;
    const totalSellers = stats.totalSellers ?? stats.total_sellers ?? 0;
    const totalCustomers = stats.totalCustomers ?? stats.total_customers ?? 0;
    const totalShops = stats.totalShops ?? stats.total_shops ?? 0;
    const totalOrders = stats.totalOrders ?? stats.total_orders ?? 0;

    showModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <h2 style="margin:0">Admin Dashboard</h2>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
      </div>
      <p class="muted">Calvin only · 5% commission tracked internally</p>

      <div class="notice">
        <b>Total Joined Users:</b> ${totalUsers}<br>
        Sellers: ${totalSellers} · Customers: ${totalCustomers}<br>
        Shops: ${totalShops} · Orders: ${totalOrders}
      </div>

      <h3 style="margin:12px 0 6px">Seller Payments (Approve Manually)</h3>
      ${(d.payments||[]).map(p=>`
        <div class="list-item">
          <div>
            <b>${esc(p.seller_email)}</b>
            <div class="muted">Shop ID: ${p.shop_id} · ${money(p.amount)}</div>
            <div class="muted">Ref: ${esc(p.reference)}</div>
          </div>
          <div style="text-align:right">
            <div class="muted">${esc(p.status)}</div>
            ${p.status==='pending'?`<button class="btn btn-sm" onclick="confirmPayment('${esc(p.reference)}')">Confirm Paid</button>`:''}
          </div>
        </div>`).join('') || '<p class="muted">No payments yet.</p>'}

      <h3 style="margin:12px 0 6px">Adverts Pending Approval</h3>
      ${(adRes.adverts||[]).filter(a=>a.status==='pending').map(a=>`
        <div class="list-item">
          <div>
            <b>${esc(a.name)}</b>
            <div class="muted">${esc(a.group_name)} · ${esc(a.area)} · ${esc(a.package_name)} (KES ${a.amount})</div>
            <div class="muted">${esc(a.text)}</div>
          </div>
          <div style="text-align:right">
            <button class="btn btn-sm" onclick="confirmAdvert(${a.id})">Approve Advert</button>
          </div>
        </div>`).join('') || '<p class="muted">No pending adverts.</p>'}

      <button class="btn btn-outline" style="margin-top:12px" onclick="closeModal()">⬅ Back to Dashboard</button>
    `);
  }catch(e){
    alert('Admin stats error: ' + e.message);
  }
}

async function confirmPayment(ref){
  if(!confirm('Confirm payment for reference ' + ref + '?')) return;
  try{ await api('/api/admin/payment/confirm/' + ref, { method:'POST' }); alert('Payment confirmed! Shop is live for 30 days.'); openAdmin(); loadShops(); }catch(e){ alert(e.message); }
}

async function confirmAdvert(id){
  if(!confirm('Approve this advert? Customers will be notified.')) return;
  try{ await api('/api/admin/advert/confirm/' + id, { method:'POST' }); alert('Advert approved and customers notified!'); openAdmin(); }catch(e){ alert(e.message); }
}

async function checkAdvertNotifications(){
  try{
    const d = await api('/api/adverts/notifications');
    if(d.latest && String(d.latest.id) !== lastAdvertSeen){
      const ad = d.latest;
      const banner = document.createElement('div');
      banner.style.cssText = 'position:fixed;bottom:18px;right:18px;background:#143e32;color:#fff;padding:14px 18px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.3);z-index:999;max-width:310px;font-size:13px';
      banner.innerHTML = `<b>🔔 New Update / Advert</b><br>${esc(ad.name)}<br><span style="color:#b7ed87">${esc(ad.package_name || '')}</span> · ${esc(ad.group_name || '')}<br><small>${esc((ad.text||'').slice(0,90))}</small><br>
        <button style="margin-top:8px;background:#b7ed87;color:#143e32;border:none;padding:6px 10px;border-radius:8px;font-weight:700;cursor:pointer" onclick="openUpdates();this.parentElement.remove()">View Updates</button>
        <button style="margin-top:8px;margin-left:6px;background:#285747;color:#fff;border:none;padding:6px 10px;border-radius:8px;cursor:pointer" onclick="this.parentElement.remove()">Dismiss</button>`;
      document.body.appendChild(banner);
      lastAdvertSeen = String(ad.id);
      localStorage.setItem('cc_last_advert', lastAdvertSeen);
      if('Notification' in window && Notification.permission === 'granted'){
        new Notification('Campus Cart Update', { body: ad.name + ' — ' + (ad.text||'').slice(0, 80) });
      }
    }
  }catch(e){}
}

setInterval(() => { if(!document.getElementById('modalBg').classList.contains('open')) loadShops(); }, 60000);
setTimeout(checkAdvertNotifications, 1800);
setInterval(checkAdvertNotifications, 30000);

restoreSession();
updateAuthUI();
renderCategories();
loadShops();
document.getElementById('locSelect').value = currentLocation;
</script>
</body>
</html>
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
  .header-cart{background:#1d6fe8 !important;display:flex;align-items:center;gap:6px;font-weight:800 !important}
  .header-cart .badge-blue{background:#fff;color:#1d6fe8;font-size:12px;font-weight:900;border-radius:12px;padding:2px 8px;margin:0}
  .loc-bar{background:#176448;color:#fff;padding:10px 4%;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}
  .loc-bar select{padding:8px 12px;border-radius:8px;border:none;font-weight:700;color:#143e32;background:#fff;font-size:14px}
  .dashboard{width:100%;max-width:1400px;margin:0 auto;padding:12px 0 90px}
  .hero{background:linear-gradient(120deg,#164735,#277653);color:#fff;border-radius:18px;padding:22px;margin:0 4% 16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px}
  .hero h1{font-size:clamp(22px,4vw,34px);margin-bottom:6px}
  .hero p{color:#d3e8d9;font-size:13px;max-width:640px}
  .hero-btn{background:#b7ed87;color:#143e32;border:none;padding:12px 18px;border-radius:10px;font-weight:800;cursor:pointer;font-size:14px}
  .free-delivery{background:#dff5e5;border:1.5px solid #8dd3a3;color:#124b29;border-radius:12px;padding:10px 14px;margin:0 4% 14px;font-weight:700;text-align:center;font-size:14px}
  .search-wrap{width:100%;padding:8px 4% 6px}
  .search-box{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #d5e2d7;border-radius:24px;padding:10px 16px}
  .search-box input{border:none;outline:none;margin:0;padding:0;font-size:15px;flex:1;background:transparent}
  .filter-row{display:flex;gap:8px;padding:8px 4%;flex-wrap:wrap;align-items:center}
  .filter-row select{padding:8px 10px;border-radius:8px;border:1px solid #c8d6ca;font-size:13px;font-weight:600;background:#fff}
  .border-nav{display:flex;gap:8px;padding:8px 4%;overflow-x:auto;-webkit-overflow-scrolling:touch}
  .border-nav::-webkit-scrollbar{display:none}
  .border-btn{flex:0 0 auto;padding:10px 14px;border-radius:20px;border:1.5px solid #176448;background:#fff;color:#176448;font-weight:700;cursor:pointer;font-size:13px;white-space:nowrap}
  .border-btn.active{background:#176448;color:#fff}
  .cat-circles{display:flex;gap:14px;overflow-x:auto;padding:10px 4% 14px;-webkit-overflow-scrolling:touch}
  .cat-circles::-webkit-scrollbar{display:none}
  .circle-item{flex:0 0 auto;width:80px;text-align:center;cursor:pointer}
  .circle-img{width:66px;height:66px;border-radius:50%;object-fit:cover;border:2px solid #d5e2d7;margin:0 auto 5px;display:block;background:#e2f0d9}
  .circle-item.active .circle-img{border-color:#176448;box-shadow:0 0 0 2px #b7ed87}
  .circle-label{font-size:11px;font-weight:700;color:#1e352b;line-height:1.2}

  .prod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;padding:8px 4% 14px}
  .prod-strip{display:flex;gap:12px;overflow-x:auto;padding:6px 4% 10px;-webkit-overflow-scrolling:touch}
  .prod-strip::-webkit-scrollbar{display:none}
  .prod-strip .p-card{flex:0 0 155px}
  .p-card{background:#fff;border:1px solid #e2ebe3;border-radius:14px;padding:8px;position:relative;display:flex;flex-direction:column;transition:box-shadow .15s}
  .p-card:hover{box-shadow:0 4px 14px rgba(0,0,0,.08)}
  .p-card img{width:100%;height:130px;object-fit:cover;border-radius:10px;background:#eef5ee}
  .p-plus{position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:50%;background:#1e352b;color:#fff;border:none;font-size:18px;cursor:pointer}
  .p-name{font-size:13px;font-weight:700;margin:6px 0 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .p-desc{font-size:11px;color:#617267;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px}
  .p-price{font-size:14px;font-weight:800;color:#176448;margin-top:auto}
  .p-cat{font-size:10px;color:#176448;font-weight:700;background:#e4f1e0;border-radius:8px;padding:2px 6px;display:inline-block;margin-top:4px;align-self:flex-start}
  .p-demo-badge{position:absolute;top:10px;left:10px;background:#b7ed87;color:#143e32;font-size:9px;font-weight:800;padding:2px 6px;border-radius:8px}

  .service-strip{display:flex;gap:14px;overflow-x:auto;padding:8px 4% 14px;-webkit-overflow-scrolling:touch}
  .service-strip::-webkit-scrollbar{display:none}
  .service-card{flex:0 0 60%;max-width:520px;min-width:280px;background:#fff;border:1px solid #e2ebe3;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;cursor:pointer}
  .service-card .svc-img{width:100%;height:200px;object-fit:cover;background:#eef5ee;display:block}
  .service-card .svc-body{padding:10px 12px}
  .service-card .svc-name{font-weight:800;font-size:15px}
  .service-card .svc-meta{font-size:12px;color:#617267;margin-top:2px}
  .service-card .svc-desc{font-size:12px;color:#1e352b;margin-top:6px;line-height:1.35;max-height:3.9em;overflow:hidden}
  .service-vertical{display:flex;flex-direction:column;gap:14px;padding:8px 4% 14px;max-height:70vh;overflow-y:auto}
  .service-vertical .service-card{flex:0 0 auto;max-width:100%;width:100%}
  .svc-tag{display:inline-block;background:#e4f1e0;color:#225738;padding:2px 8px;border-radius:10px;font-size:11px;font-weight:800;margin-bottom:4px}

  .promo-full{width:100%;min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:24px;color:#fff}
  .promo-full.sukuma{background:linear-gradient(120deg,#1c7a3b,#0e5c2a)}
  .promo-full.chapati{background:linear-gradient(120deg,#8a5a1c,#5c3a0e)}
  .promo-full.chips{background:linear-gradient(120deg,#c77700,#8a4f00)}
  .promo-full.meat{background:linear-gradient(120deg,#8c1d1d,#5c0e0e)}
  .promo-full h2{font-size:clamp(26px,5vw,44px);margin-bottom:12px;font-weight:900}
  .promo-full p{font-size:clamp(14px,2.2vw,18px);max-width:720px;line-height:1.5;color:#f0f7f0}
  .promo-full .promo-price{font-size:clamp(20px,3vw,30px);font-weight:900;margin:10px 0}
  .promo-full button{margin-top:16px;background:#fff;color:#143e32;border:none;padding:12px 20px;border-radius:10px;font-weight:800;cursor:pointer;font-size:14px}

  .h-section{margin:8px 0 18px}
  .h-head{display:flex;justify-content:space-between;align-items:center;padding:0 4%;margin-bottom:8px}
  .h-head h3{font-size:17px;color:#143e32}
  .h-head button{background:#176448;color:#fff;border:none;border-radius:20px;padding:5px 12px;font-size:12px;font-weight:700;cursor:pointer}
  .section-title{font-size:20px;margin:20px 4% 10px;display:flex;align-items:center;justify-content:space-between}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;padding:0 4%}
  .card{background:#fff;border:1px solid #dce6dd;border-radius:16px;overflow:hidden;display:flex;flex-direction:column}
  .card-img{height:150px;width:100%;object-fit:cover;background:#e2f0d9}
  .card-body{padding:14px;flex:1;display:flex;flex-direction:column}
  .tag{display:inline-block;background:#e4f1e0;color:#225738;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:800;align-self:flex-start}
  .card h3{margin:8px 0 4px;font-size:17px}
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
  .modal{background:#fff;max-width:600px;width:100%;max-height:88vh;overflow:auto;border-radius:16px;padding:20px}
  input,select,textarea{width:100%;padding:10px;margin:6px 0 12px;border:1px solid #c8d6ca;border-radius:8px;font:inherit}
  label{font-size:13px;font-weight:700;display:block}
  .notice{background:#fff3d6;border:1px solid #ebd8a5;padding:10px;border-radius:8px;font-size:13px;margin:10px 0}
  .success{background:#dff5e5;border-color:#8dd3a3;color:#124b29}
  .error{background:#fde2e2;border-color:#f2a3a3;color:#7a1c1c}
  .list-item{border-bottom:1px solid #e4ece4;padding:12px 0;display:flex;justify-content:space-between;align-items:center;gap:10px}
  .tabs{display:flex;gap:10px;margin-bottom:12px}
  .tabs button{flex:1}
  .chat-box{height:240px;overflow:auto;border:1px solid #d5e2d7;border-radius:10px;padding:10px;background:#fafcfa;margin-bottom:10px}
  .chat-bubble{padding:8px 10px;border-radius:10px;margin:6px 0;max-width:85%;word-wrap:break-word;font-size:13px}
  .chat-bubble.mine{background:#dff5e5;margin-left:auto;text-align:right}
  .chat-bubble.theirs{background:#eef2ee;margin-right:auto}
  .chat-bubble .sender{font-size:10px;color:#617267;font-weight:700;display:block}
  .eye-btn{position:relative;margin-top:-38px;margin-left:calc(100% - 48px);margin-bottom:14px;width:38px;background:none;border:none;font-size:18px;cursor:pointer;color:#617267}
  .svc-gallery{display:flex;overflow-x:auto;gap:8px;margin:10px 0;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}
  .svc-gallery img{flex:0 0 90%;max-width:640px;height:340px;object-fit:cover;border-radius:12px;scroll-snap-align:start;background:#eef5ee}
  .incoming-popup{position:fixed;bottom:18px;right:18px;background:#143e32;color:#fff;padding:14px 16px;border-radius:14px;box-shadow:0 6px 20px rgba(0,0,0,.35);z-index:9999;max-width:320px;font-size:13px}
  .incoming-popup b{color:#b7ed87}
  .incoming-popup button{margin-top:8px;background:#b7ed87;color:#143e32;border:none;padding:7px 12px;border-radius:8px;font-weight:800;cursor:pointer;font-size:12px}
  @media(max-width:600px){.brand-box img{height:40px}.hero{padding:16px}.service-card{flex:0 0 84%}}
</style>
</head>
<body>
<div class="side-overlay" id="sideOverlay" onclick="toggleMenu()"></div>
<div class="side-menu" id="sideMenu">
  <h2>Menu</h2>
  <div id="menuProfile" class="notice">Not signed in</div>
  <div class="menu-item" onclick="toggleMenu(); openAuth()">👤 Profile / Sign In</div>
  <div class="menu-item" onclick="toggleMenu(); openCart()">🛒 Cart <span id="cartBadge" class="badge-blue">0</span></div>
  <div class="menu-item" onclick="toggleMenu(); openMessages()">💬 Messages & Chats <span id="msgBadge" class="badge-blue" style="display:none">0</span></div>
  <div class="menu-item" onclick="toggleMenu(); openNotifications()">🔔 Notifications</div>
  <div class="menu-item" onclick="toggleMenu(); openCustomerCare()">☎️ Customer Care</div>
  <div class="menu-item" onclick="toggleMenu(); openAccountSettings()">⚙️ Account Settings</div>
  <div class="menu-item" onclick="toggleMenu(); openUpdates()">📣 Updates & Ads</div>
  <div class="menu-item" onclick="toggleMenu(); openDashboard()">🏪 Seller Dashboard</div>
  <div class="menu-item" id="adminMenuItem" style="display:none" onclick="toggleMenu(); openAdmin()">🛡️ Admin Panel</div>
  <div class="menu-item" id="adminMsgItem" style="display:none" onclick="toggleMenu(); openAdminMessages()">✉️ Admin Messages <span id="adminMsgBadge" class="badge-blue" style="display:none">0</span></div>
  <div class="menu-item" onclick="toggleMenu(); confirmExit()">🚪 Exit Website</div>
  <div class="menu-item" onclick="toggleMenu(); doSignOut()">🔓 Sign Out</div>
  <div class="menu-item" onclick="toggleMenu()">✖ Close Menu</div>
</div>

<header>
  <div class="header-left">
    <button class="hamburger" onclick="toggleMenu()">☰</button>
    <div class="brand-box"><img src="/logo.gif" alt="Campus Cart"></div>
  </div>
  <div class="header-right">
    <button id="authBtn" onclick="openAuth()">Sign In / Register</button>
    <button class="header-cart" onclick="openCart()">🛒 Cart <span id="headerCartCount" class="badge-blue">0</span></button>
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

  <section class="promo-full sukuma" id="promoSukuma">
    <h2>🥬 FREE SUKUMA WIKI DELIVERY</h2>
    <p>Order Sukuma Wiki from <b>6:00 to 7:30</b> → delivered to your door <b>before 8:00</b>.<br>
    Order from <b>8:00 to 8:30</b> → delivered <b>by 9:00</b>.</p>
    <p class="promo-price">FREE DELIVERY</p>
  </section>

  <section class="promo-full chapati" id="promoChapati">
    <h2>🫓 CHAPATI MAPEMA</h2>
    <p>Order Chapati from <b>6:00 to 7:30</b> → at your door <b>before 8:00</b>.<br>
    Order from <b>8:00 to 8:30</b> → delivered <b>by 9:00</b>.</p>
    <p class="promo-price">FREE DELIVERY</p>
  </section>

  <section class="promo-full chips" id="promoChips">
    <h2>🍟 CHIPS — FREE DELIVERY</h2>
    <p>Chips portions start from <b>KES 120</b> → <b>170</b> → <b>230 maximum</b>.<br>Free delivery on every order.</p>
    <p class="promo-price">120 · 170 · 230</p>
  </section>

  <section class="promo-full meat" id="promoMeat">
    <h2>🥩 FRESH MEAT DELIVERY — MUKUMBI</h2>
    <p>Fresh meat from <b>Mukumbi</b>, delivered to your door. Order today.</p>
  </section>

  <div class="search-wrap">
    <div class="search-box">
      <span>🔍</span>
      <input id="searchInput" placeholder="Search products on Campus Cart..." oninput="filterSearch(this.value)">
    </div>
  </div>

  <div class="border-nav" id="borderNav"></div>

  <div class="filter-row">
    <select id="sortSelect" onchange="sortProducts(this.value)">
      <option value="new">Sort: Newest</option>
      <option value="low">Price: Low to High</option>
      <option value="high">Price: High to Low</option>
      <option value="az">Name A-Z</option>
    </select>
  </div>

  <div class="cat-circles" id="catStrip"></div>

  <div id="productsSection">
    <h2 class="section-title" style="padding:0 4%">Products</h2>
    <div id="productsGrid"></div>
  </div>

  <section class="hero">
    <div>
      <h1>Campus Cart</h1>
      <p>Order Chapati Mapema, Sukuma Delivery, Taxi, Boda Boda, Nail Tech, Nyanya Wholesale, Drinks, Cereals, Mayai Tray, Full Chicken, Fundi wa Simu, Tailor, Gym, Cosmetics, Photographing, Perfume Refillers, Salon, Laundry & more.</p>
    </div>
    <button class="hero-btn" onclick="openUpdates()">View Adverts & Updates</button>
  </section>

  <div id="servicesSection">
    <h2 class="section-title" style="padding:0 4%">Services</h2>
    <div id="servicesWrap"></div>
  </div>

  <div id="shopsSection"><div id="shopsGrid"></div></div>
  <div id="ordersSection" style="margin-top:22px;display:none">
    <h2 class="section-title" style="padding:0 4%">My Orders</h2>
    <div id="ordersList" class="card" style="padding:16px;margin:0 4%"></div>
  </div>
  <div id="updatesSection" style="display:none;margin-top:16px">
    <h2 class="section-title" style="padding:0 4%">Updates & Advertisements</h2>
    <div id="updatesList" style="display:flex;flex-direction:column;gap:18px;padding:0 4%"></div>
  </div>
</main>

<div class="modal-bg" id="modalBg"><div class="modal" id="modalContent"></div></div>

<script>
const LOCATIONS = ['Kangaru','Kingdom','G-Town','Gakwe Gori','Njukiri','Kayole','Level 5','Koimugo','Embu Town','Iveche','Mutunduri','Leaders','Bagik','Kamiu','Spring Valley'];
const ADMIN_EMAIL = 'calvinayisi5@gmail.com';
const CARE_PHONE = '254187457099';
const AVAILABILITY_CATS = ['Boda Boda Riders','Mama Fua','Nail Tech Services','Taxi Services','Bike Ride Services'];
const PROVIDER_CATS = [
  'Order Chapati Mapema','Order Sukuma Mapema (Sukuma Delivery)','Boda Boda Riders',
  'Bike Ride Services','Taxi Services','Mama Fua','Nail Tech Services','Fundi wa Simu',
  'Tailor Services','Gym Services','Salon Services','Barber Services','Laundry Services',
  'Printing Services','Gas Refilling','Photographing','Food & Hotels','Full Chicken'
];
const SERVICE_CATS = [
  'Boda Boda Riders','Taxi Services','Mama Fua','Laundry Services',
  'Salon Services','Barber Services','Printing Services','Food & Hotels',
  'Full Chicken','Nail Tech Services','Fundi wa Simu','Tailor Services',
  'Gym Services','Gas Refilling','Photographing','Bike Ride Services',
  'Order Chapati Mapema','Order Sukuma Mapema (Sukuma Delivery)'
];
const PRODUCT_CATS = [
  'Drinks','Electronics','Ladies Fashion Designs','Men Fashion Designs',
  'Perfumes','Cereals','Whole Sale Nyanya','Mayai Tray','Vendors',
  'Cosmetics','Second-hand Items','Electronics Shops','Perfume Refillers'
];
const ITEM_CLASSES = ['Electronics','Furniture','Utensils','Drinks','Ladies Fashion Designs','Men Fashion Designs','Perfumes','Cereals','Others'];

const PRODUCT_KEYWORDS = {
  'Drinks': ['beer','alcohol','wine','juice','quincha','water','soda','cocktail','whisky','gin','vodka','drink','beverage','energy','milk'],
  'Electronics': ['phone','laptop','tv','charger','cable','earphone','headphone','speaker','camera','tablet','watch','smart','electronic','powerbank','adapter','usb'],
  'Ladies Fashion Designs': ['ladies','woman','women','dress','wig','blouse','skirt','heels','handbag','lady','female','sandal','jewelry','necklace','bracelet'],
  'Men Fashion Designs': ['men','man','shirt','trouser','suit','tie','belt','shoe','shoes','sneaker','sweater','jacket','male','jeans','short','t-shirt'],
  'Perfumes': ['perfume','fragrance','cologne','oil','attar','spray','scent'],
  'Cereals': ['bean','soya','wheat','maize','rice','flour','cereal','grain','lentil','barley','millet','sorghum','ugali','posho'],
  'Whole Sale Nyanya': ['tomato','nyanya'],
  'Mayai Tray': ['egg','mayai'],
  'Cosmetics': ['cosmetic','lotion','cream','soap','makeup','lipstick','foundation','skincare'],
  'Second-hand Items': ['second','used','thrift','pre-loved'],
  'Electronics Shops': ['electronic','gadget','appliance'],
  'Perfume Refillers': ['refill'],
  'Vendors': ['vendor','shop']
};

function autoCategorise(name, itemClass, shopCategory){
  const hay = ((name||'') + ' ' + (itemClass||'') + ' ' + (shopCategory||'')).toLowerCase();
  if(itemClass && PRODUCT_CATS.includes(itemClass)) return itemClass;
  if(shopCategory && PRODUCT_CATS.includes(shopCategory)) return shopCategory;
  for (const cat of Object.keys(PRODUCT_KEYWORDS)){
    for (const kw of PRODUCT_KEYWORDS[cat]){
      if(hay.includes(kw)) return cat;
    }
  }
  return 'Electronics';
}

const CATEGORIES = [
  { name:'Order Chapati Mapema', icon:'🫓', img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=60' },
  { name:'Order Sukuma Mapema (Sukuma Delivery)', icon:'🥬', img:'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=60' },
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
  { name:'Laundry Services', icon:'🧺', img:'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=400&q=60' },
  { name:'Fundi wa Simu', icon:'📱', img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=60' },
  { name:'Tailor Services', icon:'🧵', img:'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=400&q=60' },
  { name:'Gym Services', icon:'🏋️', img:'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=60' },
  { name:'Cosmetics', icon:'💄', img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=60' },
  { name:'Photographing', icon:'📸', img:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=60' },
  { name:'Perfumes', icon:'🧴', img:'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=400&q=60' },
  { name:'Salon Services', icon:'💇', img:'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=400&q=60' },
  { name:'Barber Services', icon:'💈', img:'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=400&q=60' },
  { name:'Printing Services', icon:'🖨️', img:'https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=400&q=60' },
  { name:'Men Fashion Designs', icon:'👔', img:'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=60' },
  { name:'Ladies Fashion Designs', icon:'👗', img:'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=60' },
  { name:'Second-hand Items', icon:'👕', img:'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=400&q=60' },
  { name:'Electronics', icon:'📺', img:'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=400&q=60' },
  { name:'Vendors', icon:'🛒', img:'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=60' },
  { name:'Gas Refilling', icon:'🔥', img:'/gas.jpg' },
  { name:'Food & Hotels', icon:'🍛', img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=60' }
];

const DEMO_PRODUCTS = [
  { id: 9001, shop_id: 0, name: 'Men Leather Shoes', price: 2000, description: 'Classic formal shoes', icon: '👞', item_class: 'Men Fashion Designs', auto_cat: 'Men Fashion Designs', photo: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=60', area: 'Embu Town', shop_category: 'Men Fashion Designs', demo: true },
  { id: 9002, shop_id: 0, name: 'Ladies Summer Dress', price: 1800, description: 'Stylish ladies dress', icon: '👗', item_class: 'Ladies Fashion Designs', auto_cat: 'Ladies Fashion Designs', photo: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&q=60', area: 'Embu Town', shop_category: 'Ladies Fashion Designs', demo: true },
  { id: 9003, shop_id: 0, name: 'Fresh Juice 1L', price: 150, description: 'Chilled tropical juice', icon: '🥤', item_class: 'Drinks', auto_cat: 'Drinks', photo: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&q=60', area: 'Kangaru', shop_category: 'Drinks', demo: true },
  { id: 9004, shop_id: 0, name: 'Rice 2kg', price: 280, description: 'Basmati rice', icon: '🍚', item_class: 'Cereals', auto_cat: 'Cereals', photo: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=60', area: 'Kangaru', shop_category: 'Cereals', demo: true },
  { id: 9005, shop_id: 0, name: 'Beans 1kg', price: 160, description: 'Fresh dry beans', icon: '🫘', item_class: 'Cereals', auto_cat: 'Cereals', photo: 'https://images.unsplash.com/photo-1551462147-37885acc36f1?auto=format&fit=crop&w=400&q=60', area: 'G-Town', shop_category: 'Cereals', demo: true },
  { id: 9006, shop_id: 0, name: 'Phone Charger', price: 650, description: 'Fast USB charger', icon: '🔌', item_class: 'Electronics', auto_cat: 'Electronics', photo: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=60', area: 'Embu Town', shop_category: 'Electronics', demo: true },
  { id: 9007, shop_id: 0, name: 'Perfume 50ml', price: 1200, description: 'Long lasting fragrance', icon: '🧴', item_class: 'Perfumes', auto_cat: 'Perfumes', photo: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=400&q=60', area: 'Embu Town', shop_category: 'Perfumes', demo: true },
  { id: 9008, shop_id: 0, name: 'Men Formal Shirt', price: 1400, description: 'Cotton slim fit shirt', icon: '👔', item_class: 'Men Fashion Designs', auto_cat: 'Men Fashion Designs', photo: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=60', area: 'G-Town', shop_category: 'Men Fashion Designs', demo: true }
];

let token = localStorage.getItem('cc_token') || '';
let user = null;
try { user = JSON.parse(localStorage.getItem('cc_user') || 'null'); } catch {}
let cart = [];
try { cart = JSON.parse(localStorage.getItem('cc_cart') || '[]'); } catch {}
let verifiedEmail = '';
let currentCategory = '';
let currentLocation = localStorage.getItem('cc_loc') || '';
let searchQuery = '';
let sortMode = 'new';
let allProducts = [];
let allShops = [];
let pendingAdImages = [];
let lastAdvertSeen = localStorage.getItem('cc_last_advert') || '';
let productDraft = {};
let myShops = [];
let lastMsgId = Number(localStorage.getItem('cc_last_msg_id') || 0);

function esc(s){ return String(s??'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function money(n){ return 'KSh ' + Number(n||0).toLocaleString('en-KE'); }
function showModal(html){ document.getElementById('modalContent').innerHTML = html; document.getElementById('modalBg').classList.add('open'); }
function closeModal(){ document.getElementById('modalBg').classList.remove('open'); }
function toggleMenu(){ document.getElementById('sideMenu').classList.toggle('open'); document.getElementById('sideOverlay').classList.toggle('open'); }
function whatsappLink(phone, text){ return 'https://wa.me/' + String(phone||'').replace(/[^0-9]/g,'') + '?text=' + encodeURIComponent(text); }
function goHome(){ closeModal(); document.getElementById('updatesSection').style.display='none'; document.getElementById('shopsSection').style.display='block'; document.getElementById('productsSection').style.display='block'; document.getElementById('servicesSection').style.display='block'; window.scrollTo({top:0,behavior:'smooth'}); }

function saveCart(){ localStorage.setItem('cc_cart', JSON.stringify(cart)); updateCartBadge(); }
function updateCartBadge(){
  const total = cart.reduce((a,c)=>a+c.qty, 0);
  const badge = document.getElementById('cartBadge');
  if(badge) badge.textContent = total;
  const h = document.getElementById('headerCartCount');
  if(h) h.textContent = total;
}

function confirmExit(){
  if(confirm('Are you sure you want to exit Campus Cart?')){
    closeModal();
    document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:system-ui;background:#143e32;color:#fff;font-size:20px;text-align:center;padding:20px"><div>You have exited Campus Cart.<br><br><a href="/" style="color:#b7ed87">Tap here to return</a></div></div>';
  }
}

function doSignOut(){
  if(confirm('Sign out of Campus Cart?')){
    token=''; user=null;
    localStorage.removeItem('cc_token');
    localStorage.removeItem('cc_user');
    updateAuthUI();
    closeModal();
  }
}

function updateAuthUI(){
  document.getElementById('authBtn').textContent = user ? ('👤 ' + (user.name || user.email)) : 'Sign In / Register';
  document.getElementById('ordersSection').style.display = user ? 'block' : 'none';
  document.getElementById('menuProfile').innerHTML = user ? `<b>${esc(user.name||user.email)}</b><br><span class="muted">${esc(user.role)} · ${esc(user.email)}</span>` : 'Not signed in';
  const adminItem = document.getElementById('adminMenuItem');
  if(adminItem) adminItem.style.display = (user && user.email === ADMIN_EMAIL) ? 'flex' : 'none';
  const adminMsg = document.getElementById('adminMsgItem');
  if(adminMsg) adminMsg.style.display = (user && user.email === ADMIN_EMAIL) ? 'flex' : 'none';
  if(user) loadMyOrders();
  if(user && user.email === ADMIN_EMAIL) checkAdminMessages();
  if(user) loadMyShopsForMessages();
}

async function api(url, opts = {}){
  opts.headers = { ...(opts.headers||{}), 'Content-Type': 'application/json' };
  if(token) opts.headers['Authorization'] = 'Bearer ' + token;
  const r = await fetch(url, opts);
  const d = await r.json();
  if(r.status === 401 && token){
    token=''; user=null;
    localStorage.removeItem('cc_token'); localStorage.removeItem('cc_user');
    updateAuthUI();
  }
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

function filterSearch(val){ searchQuery = String(val||'').toLowerCase().trim(); renderProducts(); }
function sortProducts(val){ sortMode = val; renderProducts(); }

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

function renderBorderNav(){
  document.getElementById('borderNav').innerHTML = `
    <button class="border-btn ${currentCategory==='SHOP_PRODUCTS_ONLY'?'active':''}" onclick="filterCategory('__SHOP_PRODUCTS__')">🛍️ Shop Products</button>
    ${SERVICE_CATS.map(s => `<button class="border-btn ${currentCategory===s?'active':''}" onclick="filterCategory('${esc(s)}')">${esc(s)}</button>`).join('')}
  `;
}

function chooseCategory(name){
  if(name === 'Drinks'){
    if(!confirm('⚠️ AGE LIMIT WARNING (18+)\n\nDrinks category contains alcoholic beverages. Are you 18 years or older?')) return;
  }
  filterCategory(name);
}

function filterCategory(name){
  if(name === '__SHOP_PRODUCTS__'){
    currentCategory = 'SHOP_PRODUCTS_ONLY';
  } else {
    currentCategory = name;
  }
  renderCategories(); renderBorderNav(); renderProducts(); renderShops(); renderServices();
}

function changeLocation(val){ currentLocation = val; localStorage.setItem('cc_loc', val); renderProducts(); renderShops(); renderServices(); }

async function loadProducts(){
  try{
    const d = await api('/api/products');
    const raw = d.products || [];
    if(raw.length > 0){
      allProducts = raw.map(p => {
        const auto = autoCategorise(p.name, p.item_class, p.shop_category);
        return { ...p, auto_cat: auto };
      });
    } else {
      allProducts = DEMO_PRODUCTS.slice();
    }
    renderProducts();
  }catch(e){
    allProducts = DEMO_PRODUCTS.slice();
    renderProducts();
  }
}

function productCardHTML(p){
  const catObj = CATEGORIES.find(c => c.name === p.auto_cat) || CATEGORIES[25];
  const img = p.photo || catObj.img;
  return `
    <div class="p-card">
      ${p.demo ? `<span class="p-demo-badge">Example</span>` : ''}
      <button class="p-plus" onclick="quickAddCart(${p.shop_id || 0}, ${p.id}, '${esc(p.name)}', ${p.price})">+</button>
      <img src="${esc(img)}" alt="${esc(p.name)}" onerror="this.src='https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=60'">
      <div class="p-name">${esc(p.name)}</div>
      ${p.description ? `<div class="p-desc">${esc(p.description)}</div>` : ''}
      <div class="p-price">${money(p.price)}</div>
      <span class="p-cat">${esc(p.auto_cat)}</span>
    </div>`;
}

function renderProducts(){
  let list = allProducts.slice();

  if(currentCategory === 'SHOP_PRODUCTS_ONLY'){
    list = list.filter(p => PRODUCT_CATS.includes(p.auto_cat) || p.demo);
  } else if(currentCategory){
    list = list.filter(p => p.auto_cat === currentCategory || p.shop_category === currentCategory);
  }

  if(currentLocation && !list.every(p => p.demo)){
    list = list.filter(p => p.demo || (p.area||'').toLowerCase().includes(currentLocation.toLowerCase()));
  }
  if(searchQuery) list = list.filter(p => [p.name, p.description, p.auto_cat, p.shop_category].join(' ').toLowerCase().includes(searchQuery));

  if(sortMode === 'low') list.sort((a,b)=>Number(a.price)-Number(b.price));
  else if(sortMode === 'high') list.sort((a,b)=>Number(b.price)-Number(a.price));
  else if(sortMode === 'az') list.sort((a,b)=>String(a.name).localeCompare(String(b.name)));

  const grid = document.getElementById('productsGrid');
  if(!list.length){ grid.innerHTML = '<p class="muted" style="padding:16px 4%">No products yet.</p>'; return; }

  const searching = searchQuery.length > 0 || (currentCategory && currentCategory !== 'SHOP_PRODUCTS_ONLY');

  if(searching){
    // GRID form when searching or when a specific category is chosen
    grid.className = 'prod-grid';
    grid.innerHTML = list.map(productCardHTML).join('');
  } else {
    // HORIZONTAL SCROLL per category on the normal home screen
    grid.className = '';
    const groups = {};
    list.forEach(p => {
      const k = p.auto_cat || 'Electronics';
      if(!groups[k]) groups[k] = [];
      groups[k].push(p);
    });
    grid.innerHTML = Object.keys(groups).map(catName => {
      const catObj = CATEGORIES.find(c => c.name === catName) || CATEGORIES[25];
      return `
        <div class="h-section">
          <div class="h-head">
            <h3>${catObj.icon} ${esc(catName)}</h3>
            <button onclick="filterCategory('${esc(catName)}')">See all →</button>
          </div>
          <div class="prod-strip">
            ${groups[catName].map(productCardHTML).join('')}
          </div>
        </div>`;
    }).join('');
  }
}

async function loadShops(){
  try{
    const d = await api('/api/shops');
    allShops = (d.shops || []).filter(s => !s.expires_at || Date.now() < Number(s.expires_at));
    renderShops();
    renderServices();
  }catch(e){
    document.getElementById('shopsGrid').innerHTML = '<p class="muted" style="padding:16px 4%">Cannot connect to server.</p>';
  }
}

function renderServices(){
  const wrap = document.getElementById('servicesWrap');
  let list = allShops.filter(s => SERVICE_CATS.includes(s.category));
  if(currentLocation) list = list.filter(s => (s.area||'').toLowerCase().includes(currentLocation.toLowerCase()));
  if(searchQuery) list = list.filter(s => [s.name, s.category, s.area, s.description].join(' ').toLowerCase().includes(searchQuery));

  if(!list.length){ wrap.innerHTML = '<p class="muted" style="padding:16px 4%">No services yet.</p>'; return; }

  const groups = {};
  list.forEach(s => { if(!groups[s.category]) groups[s.category] = []; groups[s.category].push(s); });

  wrap.innerHTML = Object.keys(groups).map(catName => {
    const catObj = CATEGORIES.find(c => c.name === catName) || CATEGORIES[10];
    const items = groups[catName];
    const isLaundry = catName === 'Laundry Services';
    const stripClass = isLaundry ? 'service-vertical' : 'service-strip';
    return `
      <div class="h-section">
        <div class="h-head">
          <h3>${catObj.icon} ${esc(catName)}</h3>
          <button onclick="filterCategory('${esc(catName)}')">See all →</button>
        </div>
        <div class="${stripClass}">
          ${items.map(s => {
            const img = s.photo || catObj.img;
            let meta = `📍 ${esc(s.area || 'Embu')}`;
            if(catName === 'Boda Boda Riders' || catName === 'Taxi Services' || catName === 'Mama Fua' || catName === 'Laundry Services'){
              meta += ` · ${esc(s.phone || '')}`;
            }
            return `
              <div class="service-card" onclick="openService('${esc(s.name)}', ${s.id}, '${esc(catName)}', '${esc(s.area||'')}')">
                <img class="svc-img" src="${esc(img)}" alt="${esc(s.name)}" onerror="this.src='${catObj.img}'">
                <div class="svc-body">
                  <span class="svc-tag">${esc(catName)}</span>
                  <div class="svc-name">${esc(s.name)}</div>
                  <div class="svc-meta">${meta}</div>
                  ${s.description ? `<div class="svc-desc">${esc(s.description)}</div>` : ''}
                  <button class="btn btn-sm" style="margin-top:8px;width:100%" onclick="event.stopPropagation(); openChat(${s.id}, '${esc(s.name)}', '${esc(catName)}')">💬 Chat</button>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }).join('');
}

async function openService(shopName, shopId, cat, area){
  let photos = [];
  try{
    const d = await api('/api/shops/' + shopId);
    const shop = d.shop || {};
    photos = [shop.photo].filter(Boolean);
    if(d.products) d.products.forEach(p => { if(p.photo) photos.push(p.photo); });
  }catch(e){}
  if(!photos.length) photos = [CATEGORIES.find(c=>c.name===cat)?.img || CATEGORIES[10].img];

  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">${esc(shopName)}</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p class="muted">📍 ${esc(area||'')} · ${esc(cat)}</p>
    <div class="svc-gallery">
      ${photos.map(im => `<img src="${esc(im)}" alt="">`).join('')}
    </div>
    <div style="margin-top:10px">
      <button class="btn btn-outline" onclick="openChat(${shopId}, '${esc(shopName)}', '${esc(cat)}')">💬 Chat Service Provider</button>
      <button class="btn btn-outline" onclick="closeModal()">⬅ Back</button>
    </div>`);
}

function renderShops(){
  let list = allShops;
  if(currentCategory && currentCategory !== 'SHOP_PRODUCTS_ONLY') list = list.filter(s => s.category === currentCategory);
  if(currentLocation) list = list.filter(s => (s.area||'').toLowerCase().includes(currentLocation.toLowerCase()));
  if(searchQuery) list = list.filter(s => [s.name, s.category, s.area, s.description].join(' ').toLowerCase().includes(searchQuery));

  const grid = document.getElementById('shopsGrid');
  if(!list.length){ grid.innerHTML = ''; return; }

  const groups = {};
  list.forEach(s => { const cat = s.category || 'Other'; if(!groups[cat]) groups[cat]=[]; groups[cat].push(s); });

  grid.innerHTML = Object.keys(groups).map(catName => {
    const catObj = CATEGORIES.find(c => c.name === catName) || CATEGORIES[29];
    const items = groups[catName];
    const supportsAvail = AVAILABILITY_CATS.includes(catName);
    const canChat = PROVIDER_CATS.includes(catName);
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
            return `
              <div class="h-card">
                ${canChat ? `<button class="h-plus" onclick="openChat(${s.id}, '${esc(s.name)}', '${esc(catName)}')">+</button>` : ''}
                <img src="${esc(img)}" alt="${esc(s.name)}" onerror="this.src='https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=60'">
                <div class="h-name">${esc(s.name)}</div>
                <div class="h-meta">📍 ${esc(s.area || 'Embu')}</div>
                <div class="h-price">${money(s.delivery_fee || 0)}</div>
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
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">${esc(shop.name)}</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p class="muted">📍 ${esc(shop.area)}</p>
    <h3 style="margin:12px 0 6px">Products / Services</h3>
    ${products.map(p => `
      <div class="list-item">
        <div style="display:flex;align-items:center;gap:10px">
          ${p.photo ? `<img src="${esc(p.photo)}" style="width:48px;height:48px;border-radius:8px;object-fit:cover">` : `<b style="font-size:22px">${esc(p.icon || '📦')}</b>`}
          <div><b>${esc(p.name)}</b><div class="muted">${money(p.price)}</div></div>
        </div>
        <button class="btn btn-sm" onclick="quickAddCart(${shop.id}, ${p.id}, '${esc(p.name)}', ${p.price})">+ Add</button>
      </div>`).join('')}
    <div style="margin-top:14px">
      ${PROVIDER_CATS.includes(shop.category) ? `<button class="btn btn-outline" onclick="openChat(${shop.id}, '${esc(shop.name)}', '${esc(shop.category)}')">💬 Chat Seller</button>` : ''}
      <button class="btn" onclick="openCart()">View Cart</button>
      <button class="btn btn-outline" onclick="closeModal()">⬅ Back</button>
    </div>`);
}

function quickAddCart(shopId, productId, name, price){
  const ex = cart.find(c => c.product_id === productId);
  if(ex) ex.qty++;
  else cart.push({ shop_id: shopId, product_id: productId, name, price, qty: 1 });
  saveCart();
  alert(name + ' added to cart');
}

function openCart(){
  if(!cart.length){ alert('Your cart is empty.'); return; }
  let total = 0;
  const itemsHtml = cart.map(c=>{
    total += c.price * c.qty;
    return `<div class="list-item"><span>${esc(c.name)} x${c.qty}</span><b>${money(c.price*c.qty)}</b></div>`;
  }).join('');
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Your Cart</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    ${itemsHtml}
    <div class="list-item"><b>Total</b><b>${money(total)}</b></div>
    <div class="notice success">🚚 Delivery is FREE for the first month</div>
    <button class="btn" onclick="checkoutCart()">Proceed to Checkout</button>
    <button class="btn btn-outline" onclick="cart=[];saveCart();closeModal();">Clear Cart</button>
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back</button>`);
}

function checkoutCart(){
  if(!user){ closeModal(); openAuth(); return; }
  const firstShop = cart[0].shop_id;
  if(!firstShop || cart.some(c => c.shop_id !== firstShop)){
    alert('Please order items from one shop at a time.');
    return;
  }
  let total = 0;
  cart.forEach(c => total += c.price * c.qty);
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Checkout</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <div class="list-item"><b>Items Total</b><b>${money(total)}</b></div>
    <div class="list-item"><b>Delivery</b><b>FREE</b></div>
    <label>Delivery Landmark / Pin</label><input id="landmark" placeholder="e.g. Hostel B, main gate">
    <button class="btn btn-outline btn-sm" type="button" onclick="attachLiveLocation()">📍 Attach My Live Location</button>
    <label style="margin-top:10px">Your Location Area</label>
    <select id="orderLoc">${LOCATIONS.map(l => `<option ${currentLocation===l?'selected':''}>${l}</option>`).join('')}</select>
    <label>Note (optional)</label><input id="note">
    <label>Payment Option</label>
    <select id="paymentType">
      <option value="cod">Payment on Delivery</option>
      <option value="instant">Instant Payment (M-Pesa prompt)</option>
    </select>
    <div class="notice">A small service fee is automatically included in your total.</div>
    <button class="btn" onclick="placeCartOrder(${firstShop})">Confirm Order</button>
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back</button>`);
}

async function placeCartOrder(shopId){
  try{
    const landmark = document.getElementById('landmark').value;
    const note = document.getElementById('note').value;
    const loc = document.getElementById('orderLoc').value;
    const payment_type = document.getElementById('paymentType').value;
    const d = await api('/api/orders', { method:'POST', body: JSON.stringify({
      shop_id: shopId,
      items: cart.map(c=>({product_id:c.product_id, qty:c.qty})),
      landmark: loc + ' - ' + landmark,
      note,
      payment_type
    })});
    cart = []; saveCart();
    closeModal();
    alert('Order placed! Total: ' + money(d.total));
    loadMyOrders();
  }catch(e){ alert(e.message); }
}

function attachLiveLocation(){
  if(!navigator.geolocation){ alert('GPS not supported'); return; }
  navigator.geolocation.getCurrentPosition(pos => {
    const el = document.getElementById('landmark');
    if(el) el.value = (el.value ? el.value + ' · ' : '') + 'GPS: ' + pos.coords.latitude.toFixed(5) + ',' + pos.coords.longitude.toFixed(5);
    alert('Live location attached!');
  }, () => alert('Could not get location. Allow location permission.'));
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
  if(user){ doSignOut(); return; }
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
    <label>Password</label>
    <input id="siPass" type="password" placeholder="Your password">
    <button class="eye-btn" type="button" onclick="togglePass('siPass', this)">👁️</button>
    <div id="siMsg" class="notice" style="display:none"></div>
    <button class="btn" onclick="doSignIn()">Sign In</button>
    <button class="btn btn-outline" onclick="showForgot()">Forgot Password?</button>`;
}

function showForgot(){
  document.getElementById('authArea').innerHTML = `
    <label>Email</label><input id="fpEmail" type="email" placeholder="you@gmail.com">
    <button class="btn btn-outline" onclick="sendResetCode()">Send Reset Code</button>
    <div id="fpCodeBox" style="display:none">
      <label>6-Digit Code</label><input id="fpCode" maxlength="6">
      <label>New Password</label>
      <input id="fpNewPass" type="password">
      <button class="eye-btn" type="button" onclick="togglePass('fpNewPass', this)">👁️</button>
      <button class="btn" onclick="doResetPassword()">Reset Password</button>
    </div>
    <div id="fpMsg" class="notice" style="display:none"></div>
    <button class="btn btn-outline" onclick="showSignIn()">⬅ Back to Sign In</button>`;
}

async function sendResetCode(){
  const email = document.getElementById('fpEmail').value.trim().toLowerCase();
  const msg = document.getElementById('fpMsg'); msg.style.display='block'; msg.textContent='Sending reset code...';
  try{
    await api('/api/auth/forgot-password', { method:'POST', body: JSON.stringify({ email }) });
    msg.className='notice success'; msg.textContent='Code sent to your email.';
    document.getElementById('fpCodeBox').style.display='block';
  }catch(e){ msg.className='notice error'; msg.textContent=e.message; }
}

async function doResetPassword(){
  const email = document.getElementById('fpEmail').value.trim().toLowerCase();
  const code = document.getElementById('fpCode').value.trim();
  const newPassword = document.getElementById('fpNewPass').value;
  const msg = document.getElementById('fpMsg');
  try{
    await api('/api/auth/reset-password', { method:'POST', body: JSON.stringify({ email, code, newPassword }) });
    msg.className='notice success'; msg.textContent='Password reset! You can Sign In now.';
    setTimeout(showSignIn, 1500);
  }catch(e){ msg.className='notice error'; msg.textContent=e.message; }
}

function togglePass(id, btn){
  const inp = document.getElementById(id);
  if(!inp) return;
  if(inp.type === 'password'){ inp.type = 'text'; btn.textContent = '🙈'; }
  else { inp.type = 'password'; btn.textContent = '👁️'; }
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
      <label>Password (6+ chars)</label>
      <input id="aPass" type="password">
      <button class="eye-btn" type="button" onclick="togglePass('aPass', this)">👁️</button>
      <label>Full Name</label><input id="aName">
      <label>Phone (for WhatsApp)</label><input id="aPhone" placeholder="07XXXXXXXX">
      <label>Location</label><select id="aArea">${LOCATIONS.map(l=>`<option>${l}</option>`).join('')}</select>
      <label>Account Type</label>
      <select id="aRole" onchange="togglePictureField()">
        <option value="customer">Student / Customer</option>
        <option value="seller">Service Provider / Seller</option>
      </select>
      <div id="picWrap" style="display:none">
        <label>Your Picture (for sellers / service providers only)</label>
        <input type="file" id="aPic" accept="image/*">
      </div>
      <button class="btn" onclick="finishAuth('register')">Create Account</button>
    </div>`;
}

function togglePictureField(){
  const role = document.getElementById('aRole').value;
  const wrap = document.getElementById('picWrap');
  if(wrap) wrap.style.display = (role === 'seller') ? 'block' : 'none';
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
    togglePictureField();
  }catch(e){ msg.className='notice error'; msg.textContent=e.message; }
}

async function finishAuth(mode){
  const msg = document.getElementById('authMsg');
  try{
    const role = document.getElementById('aRole').value;
    let picture = '';
    if(role === 'seller'){
      const picInput = document.getElementById('aPic');
      const picFile = picInput ? picInput.files[0] : null;
      if(picFile){
        picture = await new Promise(resolve => {
          const r = new FileReader();
          r.onload = e => resolve(e.target.result);
          r.readAsDataURL(picFile);
        });
      }
    }
    const body = { email: verifiedEmail, password: document.getElementById('aPass').value, name: document.getElementById('aName').value, phone: document.getElementById('aPhone').value, role, picture };
    const d = await api('/api/auth/' + mode, { method:'POST', body: JSON.stringify(body) });
    token=d.token; user=d.user; localStorage.setItem('cc_token', token); localStorage.setItem('cc_user', JSON.stringify(user));
    closeModal(); updateAuthUI(); alert('Welcome ' + (user.name||user.email) + '!');
    if('Notification' in window && Notification.permission==='default') setTimeout(()=>Notification.requestPermission(), 600);
    if(user.email === ADMIN_EMAIL) setTimeout(()=>openAdmin(), 300);
  }catch(e){ msg.className='notice error'; msg.textContent=e.message; }
}

// -------- CHAT / MESSAGES (two-way, seller + customer) --------
async function openChat(shopId, shopName, shopCategory){
  if(!user){ closeModal(); openAuth(); return; }
  let msgs = [];
  try{ const d = await api('/api/messages/' + shopId); msgs = d.messages || []; }catch(e){}
  const myName = (user.name || user.email || 'Me');
  let html = `<div class="chat-box" id="chatBox">`;
  html += msgs.map(m => {
    const mine = (m.sender_name||'').includes(myName) || (user.email && (m.sender_name||'').includes(user.email));
    return `<div class="chat-bubble ${mine?'mine':'theirs'}"><span class="sender">${esc(m.sender_name||'User')}</span>${esc(m.text)}</div>`;
  }).join('') || '<p class="muted">No messages yet.</p>';
  html += `</div>`;

  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Chat: ${esc(shopName||'Provider')}</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p class="muted">📍 Area: ${esc(currentLocation||'Not set')}</p>
    ${html}
    <input id="chatInput" placeholder="Type message...">
    <button class="btn" onclick="sendChat(${shopId}, '${esc(shopName||'')}', '${esc(shopCategory||'')}')">Send</button>
    <button class="btn-wa" onclick="sendChatWA('${esc(shopName||'')}')">📲 Send via WhatsApp</button>
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back</button>`);
  setTimeout(()=>{ const b=document.getElementById('chatBox'); if(b) b.scrollTop=b.scrollHeight; }, 50);
}

async function sendChat(shopId, shopName, shopCategory){
  const input = document.getElementById('chatInput');
  const text = input ? input.value.trim() : '';
  if(!text) return;
  try{
    await api('/api/messages', { method:'POST', body: JSON.stringify({ shop_id: shopId, text }) });
    openChat(shopId, shopName, shopCategory);
  }catch(e){ alert(e.message); }
}

function sendChatWA(shopName){
  const input = document.getElementById('chatInput');
  const text = input ? input.value.trim() : '';
  if(!text){ alert('Type a message first.'); return; }
  window.open(whatsappLink(CARE_PHONE, 'Campus Cart message to ' + shopName + ': ' + text), '_blank');
}

async function loadMyShopsForMessages(){
  if(!user || user.email === ADMIN_EMAIL) return;
  try{
    const d = await api('/api/my-shops');
    myShops = d.shops || [];
  }catch(e){ myShops = []; }
}

async function pollMyIncomingMessages(){
  if(!user || !myShops.length) return;
  for(const shop of myShops){
    try{
      const d = await api('/api/messages/incoming/' + shop.id + '?since=' + lastMsgId);
      const arr = d.messages || [];
      if(arr.length){
        const last = arr[arr.length - 1];
        lastMsgId = Math.max(lastMsgId, last.id);
        localStorage.setItem('cc_last_msg_id', String(lastMsgId));
        const incoming = arr.filter(m => m.from_role !== 'seller');
        if(incoming.length){
          const first = incoming[0];
          popupIncoming(first, shop);
          const badge = document.getElementById('msgBadge');
          if(badge){
            const cur = Number(badge.textContent) || 0;
            badge.style.display='inline-block';
            badge.textContent = cur + incoming.length;
          }
        }
      }
    }catch(e){}
  }
}

function popupIncoming(msg, shop){
  const popup = document.createElement('div');
  popup.className = 'incoming-popup';
  popup.innerHTML = `<b>💬 New message for ${esc(shop.name)}</b><br>${esc(msg.sender_name)}: ${esc(msg.text)}<br>
    <button onclick="openChat(${shop.id}, '${esc(shop.name)}', '${esc(shop.category||'')}'); this.parentElement.remove()">Open & Reply</button>
    <button style="background:#285747;color:#fff;margin-left:6px" onclick="this.parentElement.remove()">Dismiss</button>`;
  document.body.appendChild(popup);
  if('Notification' in window && Notification.permission==='granted'){
    new Notification('Campus Cart — New message', { body: msg.sender_name + ': ' + msg.text });
  }
  setTimeout(()=>popup.remove(), 15000);
}

function openMessages(){
  if(!user){ openAuth(); return; }
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Messages & Chats</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <p class="muted">Select a Service Provider on the dashboard to chat directly.</p>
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
    <button class="btn btn-outline" onclick="closeModal(); goHome()">⬅ Back to Dashboard</button>`);
}

async function openUpdates(){
  closeModal();
  document.getElementById('shopsSection').style.display='none';
  document.getElementById('productsSection').style.display='none';
  document.getElementById('servicesSection').style.display='none';
  document.getElementById('updatesSection').style.display='block';

  const adGroups = {};

  try{
    const adRes = await api('/api/adverts');
    (adRes.adverts || []).forEach(ad => {
      const g = ad.group_name || 'Others';
      if(!adGroups[g]) adGroups[g] = [];
      let imgs = [];
      try { imgs = ad.images ? JSON.parse(ad.images) : (ad.image ? [ad.image] : []); } catch(e){ imgs = ad.image ? [ad.image] : []; }
      adGroups[g].push({ id: ad.id, title: ad.name, text: ad.text, area: ad.area, img: imgs[0] || CATEGORIES[25].img, images: imgs, user_email: ad.user_email });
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
      <div style="display:flex;flex-direction:column;gap:16px">
        ${adGroups[group].map(a => {
          const imgs = a.images && a.images.length ? a.images : [a.img];
          const isMine = user && (user.email === a.user_email || user.email === ADMIN_EMAIL);
          return `
            <div class="card" style="display:flex;flex-direction:column">
              <div style="width:100%;height:75vh;max-height:450px;overflow-x:auto;display:flex;scroll-snap-type:x mandatory">
                ${imgs.map(im => `<img src="${esc(im)}" style="flex:0 0 100%;width:100%;height:100%;object-fit:cover;scroll-snap-align:start" onerror="this.src='https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=60'">`).join('')}
              </div>
              <div class="card-body" style="min-height:90px">
                <span class="tag">${esc(group)}</span>
                <h3>${esc(a.title)}</h3>
                <div class="muted">📍 ${esc(a.area)}</div>
                <p style="margin:8px 0">${esc(a.text)}</p>
                ${isMine ? `<button class="btn btn-outline btn-sm" onclick="manageAdImages(${a.id}, ${JSON.stringify(imgs).replace(/"/g, '&quot;')})">Manage Pictures</button>` : ''}
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>`).join('');
  document.getElementById('updatesSection').scrollIntoView({behavior:'smooth'});
}

function openPostAd(){
  if(!user){ alert('Please sign in first.'); openAuth(); return; }
  pendingAdImages = [];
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
    <label>Advert Description (describe your picture / business — no limit)</label>
    <textarea id="adText" rows="5" placeholder="Describe your image / business in detail..."></textarea>
    <label>Ad Package</label>
    <select id="adPackage">
      <option value="399|5|5 Days">5 Days — KES 399</option>
      <option value="1499|15|15 Days">15 Days — KES 1,499</option>
      <option value="1999|30|30 Days / Monthly">30 Days / Monthly — KES 1,999</option>
    </select>
    <label>Location Area</label><select id="adArea">${LOCATIONS.map(l=>`<option>${l}</option>`).join('')}</select>
    <label>Advert Pictures (add as many as you like)</label>
    <input type="file" id="adImgFiles" accept="image/*" multiple onchange="previewAdImages(event)">
    <div id="adPreview"></div>
    <button class="btn btn-outline btn-sm" type="button" onclick="addMoreAdImages()">+ Add More Pictures</button>
    <div id="adMoreWrap"></div>
    <div class="notice">After submitting, Admin approves payment manually and your advert goes live.</div>
    <button class="btn" onclick="submitAdvert()">Submit Advert</button>
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back to Updates</button>`);
}

function addMoreAdImages(){
  const wrap = document.getElementById('adMoreWrap');
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = 'image/*';
  inp.multiple = true;
  inp.onchange = (ev) => previewAdImages(ev);
  wrap.appendChild(inp);
  inp.click();
}

function previewAdImages(ev){
  const files = Array.from(ev.target.files || []);
  if(!files.length) return;
  files.forEach(file => {
    const r = new FileReader();
    r.onload = e => {
      pendingAdImages.push(e.target.result);
      document.getElementById('adPreview').innerHTML = pendingAdImages.map(im => `<img src="${im}" style="width:90px;height:70px;object-fit:cover;border-radius:8px;margin:4px">`).join('');
    };
    r.readAsDataURL(file);
  });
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
      images: pendingAdImages, image: pendingAdImages[0] || '', reference: ref
    })});
    alert('✅ Advert submitted!\nPackage: ' + pkg[2] + ' (' + pkg[1] + ' days)\nAmount: KES ' + pkg[0] + '\nReference: ' + ref);
    closeModal();
  }catch(e){ alert(e.message); }
}

async function manageAdImages(advertId, currentImages){
  let imgs = currentImages || [];
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h2 style="margin:0">Manage Advert Pictures</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
    </div>
    <div id="adImgsList">
      ${imgs.map((im,i)=>`<div class="list-item"><img src="${esc(im)}" style="width:70px;height:50px;object-fit:cover;border-radius:6px"><button class="btn btn-outline btn-sm" onclick="removeAdImage(${advertId},${i})">Remove</button></div>`).join('')}
    </div>
    <label>Add picture</label>
    <input type="file" id="addAdImg" accept="image/*" onchange="addAdPicture(${advertId})">
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back</button>`);
}

async function addAdPicture(advertId){
  const file = document.getElementById('addAdImg').files[0];
  if(!file) return;
  const dataUrl = await new Promise(resolve => {
    const r = new FileReader();
    r.onload = e => resolve(e.target.result);
    r.readAsDataURL(file);
  });
  try{
    const d = await api('/api/adverts');
    const ad = (d.adverts||[]).find(a => a.id === advertId);
    let imgs = ad && ad.images ? JSON.parse(ad.images) : [];
    imgs.push(dataUrl);
    await api('/api/adverts/' + advertId + '/images', { method:'PUT', body: JSON.stringify({ images: imgs }) });
    alert('Picture added');
    manageAdImages(advertId, imgs);
  }catch(e){ alert(e.message); }
}

async function removeAdImage(advertId, idx){
  try{
    const d = await api('/api/adverts');
    const ad = (d.adverts||[]).find(a => a.id === advertId);
    let imgs = ad && ad.images ? JSON.parse(ad.images) : [];
    imgs.splice(idx, 1);
    await api('/api/adverts/' + advertId + '/images', { method:'PUT', body: JSON.stringify({ images: imgs }) });
    alert('Picture removed');
    manageAdImages(advertId, imgs);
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
    <div class="notice"><b>Joining Fee:</b> KES 299 (Service Providers) · KES 499 (Product Sellers)</div>
    <label>Business Name</label><input id="sName" placeholder="e.g. Kangaru Boda Riders">
    <label>Category</label><select id="sCat">${CATEGORIES.map(c=>`<option>${c.name}</option>`).join('')}</select>
    <label>Location Area</label><select id="sArea">${LOCATIONS.map(l=>`<option>${l}</option>`).join('')}</select>
    <label>Description</label><input id="sDesc" placeholder="What you offer">
    <label>Phone (for WhatsApp orders)</label><input id="sPhone" placeholder="07XXXXXXXX">
    <label>Till / Pochi la Biashara / Paybill (for payouts)</label><input id="sTill" placeholder="e.g. Till 123456 / Pochi 07XXXXXXXX">
    <label>Your Passport / Profile Photo (REQUIRED for Admin verification)</label>
    <input type="file" id="sPassport" accept="image/*" required>
    <button class="btn" onclick="createShop()">Save Shop & Pay</button>
    <button class="btn btn-outline" onclick="openMyShop()">My Shop, Availability & Products</button>
    <button class="btn btn-outline" onclick="closeModal()">⬅ Back to Dashboard</button>`);
}

async function createShop(){
  try{
    const tillNumber = document.getElementById('sTill').value.trim();
    const passportFile = document.getElementById('sPassport').files[0];
    if(!passportFile){ alert('Please upload your passport / profile photo before saving.'); return; }
    const passport = await new Promise(resolve => {
      const r = new FileReader();
      r.onload = e => resolve(e.target.result);
      r.readAsDataURL(passportFile);
    });
    const s = await api('/api/shops', { method:'POST', body: JSON.stringify({
      name: document.getElementById('sName').value,
      category: document.getElementById('sCat').value,
      area: document.getElementById('sArea').value,
      description: document.getElementById('sDesc').value,
      phone: document.getElementById('sPhone').value,
      delivery_fee: '',
      till_number: tillNumber,
      pochi_number: tillNumber,
      photo: passport,
      icon: '🏪'
    })});
    const p = await api('/api/payment/seller/initiate', { method:'POST', body: JSON.stringify({ shop_id: s.shop_id }) });
    showModal(`
      <h2>Activate Your Shop — ${money(p.fee)}</h2>
      <div class="notice">Pay <b>${money(p.fee)}</b> to M-Pesa Till <b>${esc(p.till||'SET_YOUR_TILL')}</b>.</div>
      <p><b>Reference:</b> ${esc(p.reference)}</p>
      <p class="muted">After payment is confirmed, your shop goes live for 30 days.</p>
      <button class="btn-wa" onclick="window.open('${whatsappLink(CARE_PHONE, 'Seller payment reference ' + p.reference)}','_blank')">📲 Send Proof on WhatsApp</button>
      <button class="btn" onclick="closeModal(); loadShops(); loadProducts();">Got it</button>
      <button class="btn btn-outline" onclick="openDashboard()">⬅ Back</button>`);
  }catch(e){ alert(e.message); }
}

function rememberProductField(key, val){ productDraft[key] = val; }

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
      <p class="muted">Status: ${esc(shop.status)} · Area: ${esc(shop.area)}</p>
      ${expiryHtml}${availHtml}
      <h3 style="margin:12px 0 6px">Your Products (Add / Remove)</h3>
      ${(p.products||[]).map(pr=>`<div class="list-item"><div><b>${esc(pr.icon||'📦')} ${esc(pr.name)}</b> <span class="tag">${esc(pr.item_class||'')}</span><div class="muted">${money(pr.price)}</div></div><button class="btn btn-outline btn-sm" onclick="deleteProduct(${pr.id})">Remove</button></div>`).join('') || '<p class="muted">No products yet.</p>'}
      <h3 style="margin:12px 0 6px">Add Product</h3>
      <label>Name</label><input id="pName" placeholder="e.g. Chapati" oninput="rememberProductField('name', this.value)">
      <label>Price (KSh)</label><input id="pPrice" type="number" placeholder="50" oninput="rememberProductField('price', this.value)">
      <label>Description</label><input id="pDesc" placeholder="Optional" oninput="rememberProductField('desc', this.value)">
      <label>Icon</label><input id="pIcon" value="📦" oninput="rememberProductField('icon', this.value)">
      <label>Product Picture</label><input type="file" id="pPhoto" accept="image/*" onchange="rememberProductField('photoChosen', '1')">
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
  const name = (document.getElementById('pName').value || productDraft.name || '').trim();
  const price = Number(document.getElementById('pPrice').value || productDraft.price || 0);
  if(!name || !price){ alert('Enter name and price'); return; }
  let itemClass = document.getElementById('pClass').value;
  if(itemClass === 'Others'){
    const custom = document.getElementById('pCustomClass').value.trim();
    if(!custom){ alert('Please write your custom category'); return; }
    itemClass = custom;
  }
  let photo = '';
  const file = document.getElementById('pPhoto').files[0];
  if(file){
    photo = await new Promise(resolve => {
      const r = new FileReader();
      r.onload = e => resolve(e.target.result);
      r.readAsDataURL(file);
    });
  }
  try{
    await api('/api/products', { method:'POST', body: JSON.stringify({ shop_id: shopId, name, price, description: (document.getElementById('pDesc').value || productDraft.desc || ''), icon: (document.getElementById('pIcon').value || productDraft.icon || '📦'), item_class: itemClass, photo }) });
    productDraft = {};
    alert('Product added and visible immediately!');
    openMyShop();
    loadProducts();
    setTimeout(loadProducts, 500);
  }catch(e){ alert(e.message); }
}

async function deleteProduct(id){
  if(!confirm('Remove this product?')) return;
  try{ await api('/api/products/' + id, { method:'DELETE' }); alert('Product removed'); openMyShop(); loadProducts(); }catch(e){ alert(e.message); }
}

async function openAdmin(){
  if(!user){ openAuth(); return; }
  if(user.email !== ADMIN_EMAIL){ alert('Admin access is restricted to Calvin only.'); return; }
  try{
    const stats = await api('/api/admin/stats');
    const d = await api('/api/admin/payments');
    const adRes = await api('/api/admin/adverts');
    const sres = await api('/api/admin/shops');
    showModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <h2 style="margin:0">Admin Dashboard</h2>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
      </div>
      <p class="muted">Calvin only · Platform earnings visible here</p>

      <div class="notice">
        <b>Total Joined Users:</b> ${stats.totalUsers ?? 0}<br>
        Sellers: ${stats.totalSellers ?? 0} · Customers: ${stats.totalCustomers ?? 0}<br>
        Shops: ${stats.totalShops ?? 0} · Orders: ${stats.totalOrders ?? 0}<br>
        <b>Commission Collected:</b> ${money(stats.totalCommission ?? 0)}
      </div>

      <h3 style="margin:12px 0 6px">Registered Sellers / Providers (with Passport)</h3>
      ${(sres.shops||[]).map(sh=>`
        <div class="list-item">
          <div style="display:flex;gap:10px;align-items:center">
            ${sh.photo ? `<img src="${esc(sh.photo)}" style="width:52px;height:52px;border-radius:8px;object-fit:cover">` : `<div style="width:52px;height:52px;border-radius:8px;background:#e4ece4;display:flex;align-items:center;justify-content:center">👤</div>`}
            <div><b>${esc(sh.name)}</b><div class="muted">${esc(sh.category)} · ${esc(sh.area)}</div><div class="muted">📞 ${esc(sh.phone||'-')}</div></div>
          </div>
          <div class="muted">${esc(sh.status)}</div>
        </div>`).join('') || '<p class="muted">No sellers yet.</p>'}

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

      <button class="btn btn-outline" style="margin-top:12px" onclick="closeModal()">⬅ Back to Dashboard</button>`);
  }catch(e){ alert('Admin stats error: ' + e.message); }
}

async function openAdminMessages(){
  if(!user || user.email !== ADMIN_EMAIL){ alert('Admin only'); return; }
  try{
    const d = await api('/api/admin/messages');
    showModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <h2 style="margin:0">Admin Messages</h2>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✖</button>
      </div>
      ${(d.messages||[]).map(m=>`<div class="list-item"><div><b>${esc(m.sender_email)}</b><div class="muted">${esc(m.text)}</div></div></div>`).join('') || '<p class="muted">No messages yet.</p>'}
      <button class="btn btn-outline" onclick="closeModal()">⬅ Back</button>`);
  }catch(e){ alert(e.message); }
}

async function confirmPayment(ref){
  if(!confirm('Confirm payment for reference ' + ref + '?')) return;
  try{ await api('/api/admin/payment/confirm/' + ref, { method:'POST' }); alert('Payment confirmed! Shop is live for 30 days.'); openAdmin(); loadShops(); loadProducts(); }catch(e){ alert(e.message); }
}

async function confirmAdvert(id){
  if(!confirm('Approve this advert? Customers will be notified.')) return;
  try{ await api('/api/admin/advert/confirm/' + id, { method:'POST' }); alert('Advert approved and customers notified!'); openAdmin(); }catch(e){ alert(e.message); }
}

async function checkAdminMessages(){
  if(!user || user.email !== ADMIN_EMAIL) return;
  try{
    const d = await api('/api/admin/messages');
    const badge = document.getElementById('adminMsgBadge');
    const count = (d.messages||[]).length;
    if(badge && count > 0){ badge.style.display='inline-block'; badge.textContent = count; }
  }catch(e){}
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

setInterval(() => {
  if(!document.getElementById('modalBg').classList.contains('open')){
    loadShops(); loadProducts(); checkAdminMessages(); pollMyIncomingMessages();
  }
}, 15000);
setTimeout(checkAdvertNotifications, 1800);
setInterval(checkAdvertNotifications, 30000);
setTimeout(pollMyIncomingMessages, 3000);
setInterval(pollMyIncomingMessages, 8000);

restoreSession();
updateAuthUI();
renderCategories();
renderBorderNav();
renderServices();
updateCartBadge();
loadProducts();
loadShops();
checkAdminMessages();
document.getElementById('locSelect').value = currentLocation;
</script>
</body>
</html>
/* Fastgrow.online — Exact Clone + Cloud Sync & Profile Admin (V31.25.1)
 * 100% DOM & CSS parity with fastgrow_online_dairy_erp_e_commerce_suite.html
 * Server-Verified SHA-256 Admin ERP Passcode (Zero hardcoded PIN) + Google Sheet Sync
 */
const STORAGE_KEY = 'fastgrow_site_state_v31_25_1';
const COMPANY_GS_URL_KEY = 'dairy_gs_url';

const DEFAULT_POLICIES = {
  'Preference Center': 'Manage your language (Hinglish/English) and display preferences stored locally in your browser. Fastgrow respects user control over saved settings.',
  'Careers': 'Fastgrow is growing! We welcome passionate developers, dairy field executives, and customer support specialists. Share your profile at support@fastgrow.online.',
  'About Us': 'Fastgrow.online builds practical, mobile-first software for Indian dairies — including Dairy Mitra ERP (/erp/), Fastgrow Buyer Shop (/shop/), and Delivery Rider Portal (/delivery/).',
  'Locations': 'Headquartered in India with remote onboarding and WhatsApp/online support across rural and urban dairy centers.',
  'Sitemap': 'Main Portals: Company Profile (fastgrow.online) • Dairy Mitra ERP (/erp/) • Fastgrow Buyer Shop (/shop/) • Delivery Rider Portal (/delivery/). Sections: Products (#products) • How It Works (#how) • Pricing Plans (#plans) • Leadership (#team) • Contact (#contact).',
  'Privacy Statement': 'We collect only inquiry details you submit voluntarily (name, phone, business name, message) to schedule product demos and onboarding. Records are stored securely in Fastgrow Google Sheets and are never sold to third parties.',
  'Terms & Conditions': 'Pricing shown on the website is sample/indicative. Final software plans, custom modules, SMS/WhatsApp API charges, and support SLAs are confirmed at onboarding.',
  'Cookie Policy/Settings': 'This site uses essential browser storage (no third-party ad cookies) to save your language choice and cache public company profile data for fast loading.',
  'Accessibility Statement': 'Fastgrow.online is designed with high-contrast text, keyboard-accessible modals (Escape to close), clear focus outlines, and mobile-friendly touch targets.'
};

const DEFAULT_STATE = {
  lang: 'hi',
  billing: 'yearly',
  prodFilter: 'all',
  ticker: 'Fastgrow Ecosystem: Dairy Mitra ERP (fastgrow.online/erp/) • Fastgrow Buyer Shop (fastgrow.online/shop/) • Delivery Rider Portal (fastgrow.online/delivery/)',
  company: {
    email: 'support@fastgrow.online',
    whatsapp: '910000000000',
    location: 'India (Online Support)',
    tagline: 'Pure Milk, Healthy Life. Complete Dairy ERP, Online Shop & Delivery Suite.',
    stats: [
      { value: '150+', label: 'Rural Dairies' },
      { value: '50,000+', label: 'Farmers' },
      { value: '25L+', label: 'Litres' },
      { value: 'Live', label: 'Real-Time Sync' }
    ]
  },
  software: [
    {
      id: 'sw-erp',
      name: 'Dairy Mitra ERP',
      url: 'https://fastgrow.online/erp/',
      urlLabel: 'fastgrow.online/erp/',
      badge: 'live',
      category: 'Dairy ERP',
      featured: true,
      visible: true,
      emoji: '🖥️',
      color: '#dbeafe',
      tagline: 'Milk procurement, FAT/SNF rate chart, farmer ledger & payout billing.',
      description: 'Complete dairy collection center management software. Morning aur evening shift entries, automatic cow/buffalo FAT-SNF rate calculation, digital passbook, thermal print slip aur free WhatsApp milk slip support.',
      features: ['Milk collection entries', 'FAT/SNF auto rates', 'Farmer ledger & passbook', 'Print & WhatsApp slip'],
      image: ''
    },
    {
      id: 'sw-shop',
      name: 'Fastgrow Buyer Shop',
      url: 'https://fastgrow.online/shop/',
      urlLabel: 'fastgrow.online/shop/',
      badge: 'live',
      category: 'E-Commerce',
      featured: false,
      visible: true,
      emoji: '🛒',
      color: '#dcfce7',
      tagline: 'Direct-to-home milk, ghee, dahi store with daily subscriptions.',
      description: 'Customers ke liye mobile-friendly online dairy store. Daily, alternate aur weekend subscription plans, vacation pause, online UPI/Cashfree payment aur automatic stock sync Dairy Mitra ERP ke saath.',
      features: ['Milk, Ghee, Dahi catalog', 'Daily subscriptions', 'UPI & Cashfree payment', 'Order cart & history'],
      image: ''
    },
    {
      id: 'sw-rider',
      name: 'Delivery & Rider Portal',
      url: 'https://fastgrow.online/delivery/',
      urlLabel: 'fastgrow.online/delivery/',
      badge: 'live',
      category: 'Logistics',
      featured: false,
      visible: true,
      emoji: '🛵',
      color: '#ffedd5',
      tagline: 'Route sheets, live delivery status updates & COD cash tracking.',
      description: 'Delivery boys ke liye simple mobile portal. Pickup done, on-the-way aur delivered updates customer aur admin dono ko real-time dikhte hain. Cash-on-delivery collection seedha ledger mein sync hota hai.',
      features: ['Live delivery routes', 'Orders delivered sync', 'COD cash deposits'],
      image: ''
    }
  ],
  plans: [
    {
      id: 'pl-starter',
      name: 'Starter Dairy',
      yearly: '₹4,999',
      monthly: '₹499',
      popular: false,
      features: ['Milk collection & FAT/SNF', 'Farmer ledger', 'Print & WhatsApp slip', '1 operator login']
    },
    {
      id: 'pl-pro',
      name: 'Pro Dairy + Shop',
      yearly: '₹12,999',
      monthly: '₹1,299',
      popular: true,
      features: ['Starter ke saare features', 'Buyer Shop & subscriptions', 'UPI / Cashfree online payment', 'Rider app (up to 5 riders)']
    },
    {
      id: 'pl-ent',
      name: 'Enterprise',
      yearly: 'Custom',
      monthly: 'Custom',
      popular: false,
      features: ['Multiple dairies (Master Panel)', 'GST & double-entry accounts', 'License & expiry control', 'Custom software modules']
    }
  ],
  leadership: {
    showManager: true,
    ceo: {
      name: 'CEO Name',
      role: 'CEO & Founder',
      focus: 'Product Vision, Strategy & Growth',
      phone: '+91 XXXXX XXXXX',
      email: 'ceo@fastgrow.online',
      whatsapp: '',
      linkedin: '',
      image: ''
    },
    manager: {
      name: 'Manager Name',
      role: 'Operations Manager',
      focus: 'Client Onboarding, Dairy Support & Operations',
      phone: '+91 XXXXX XXXXX',
      email: 'manager@fastgrow.online',
      whatsapp: '',
      linkedin: '',
      image: ''
    }
  },
  policies: JSON.parse(JSON.stringify(DEFAULT_POLICIES)),
  leads: []
};

const I18N = {
  hi: {
    nav_products: 'Products', nav_how: 'How It Works', nav_plans: 'Pricing', nav_team: 'Leadership', nav_contact: 'Contact',
    btn_admin: 'Profile Admin', hero_pill: 'Dairy Tech & E-Commerce Suite', hero_t1: 'Complete', hero_t2: '& E-Commerce Ecosystem',
    hero_sub: 'Doodh collection, automatic FAT/SNF billing, online customer shop aur delivery boy tracking — sab ek hi compact, fast software mein.',
    cta_demo: 'Free Demo Maangein →', cta_plans: 'Plans Dekhein',
    prod_eye: 'Our Products', prod_title: 'Ek Platform, Poori Dairy Ke Liye', prod_sub: 'Har software alag se kaam karta hai, lekin real-time mein ek-dusre se juda hai.',
    flt_all: 'All', flt_live: 'Live', flt_soon: 'Coming Soon',
    how_eye: 'Kis Chiz Ke Liye Hai?', how_title: 'Aapka poora dairy business, ek jagah', how_sub: 'Rural dairy centers se lekar city home-delivery brands tak ke liye built-in workflow.',
    use1_t: 'Milk Collection & FAT/SNF', use1_d: 'Morning/evening shift entry, auto rate aur farmer slip.',
    use2_t: 'Buyer Shop & Subscriptions', use2_d: 'Customers ke liye daily doodh, ghee aur online UPI store.',
    use3_t: 'Rider Routing & COD Ledger', use3_d: 'Delivery boy status updates aur daily cash deposit hisaab.',
    use4_t: 'Accounting, GST & Payouts', use4_d: 'Khata ledger, expense reports aur 10-day farmer bills.',
    form_title: 'Contact Us / Request Free Demo', form_sub: 'Form bharein — aapki inquiry seedha Profile Admin Leads Inbox mein save hogi.',
    lbl_name: 'Name *', lbl_phone: 'Phone (10 digits) *', lbl_biz: 'Dairy / Business Name', lbl_plan: 'Interested Plan', lbl_msg: 'Message',
    btn_submit: 'Inquiry Bhejein', btn_wa_chat: 'WhatsApp par Baat Karein',
    plan_eye: 'Pricing Plans', plan_title: 'Apne Business ke Hisaab se Plan', plan_sub: 'Demo dekhne ke baad hi decide karein. Neeche sample pricing hai.',
    team_eye: 'Leadership', team_title: 'CEO & Operations Manager', team_sub: 'Fastgrow team se seedha connect karein.',
    lock_note: 'Protected — Sirf Profile Admin (Admin ERP Passcode) se editable'
  },
  en: {
    nav_products: 'Products', nav_how: 'How It Works', nav_plans: 'Pricing', nav_team: 'Leadership', nav_contact: 'Contact',
    btn_admin: 'Profile Admin', hero_pill: 'Dairy Tech & E-Commerce Suite', hero_t1: 'Complete', hero_t2: '& E-Commerce Ecosystem',
    hero_sub: 'Milk collection, automated FAT/SNF billing, online customer storefront, and delivery boy tracking — unified in one fast platform.',
    cta_demo: 'Request Free Demo →', cta_plans: 'View Plans',
    prod_eye: 'Our Products', prod_title: 'One Platform for Your Entire Dairy', prod_sub: 'Each app works independently and syncs seamlessly in real time.',
    flt_all: 'All', flt_live: 'Live', flt_soon: 'Coming Soon',
    how_eye: 'Built For', how_title: 'Your entire dairy business in one place', how_sub: 'Streamlined workflows from rural milk centers to doorstep delivery brands.',
    use1_t: 'Milk Collection & FAT/SNF', use1_d: 'Morning/evening shift entry, auto pricing, and farmer slips.',
    use2_t: 'Buyer Shop & Subscriptions', use2_d: 'Daily milk, ghee, and paneer store with UPI payments.',
    use3_t: 'Rider Routing & COD Ledger', use3_d: 'Live delivery stage updates and daily cash handover tracking.',
    use4_t: 'Accounting, GST & Payouts', use4_d: 'Customer khata ledger, expenses, and scheduled farmer payouts.',
    form_title: 'Contact Us / Request Free Demo', form_sub: 'Submit your details — leads are saved directly to the Profile Admin Inbox.',
    lbl_name: 'Name *', lbl_phone: 'Phone (10 digits) *', lbl_biz: 'Dairy / Business Name', lbl_plan: 'Interested Plan', lbl_msg: 'Message',
    btn_submit: 'Send Inquiry', btn_wa_chat: 'Chat on WhatsApp',
    plan_eye: 'Pricing Plans', plan_title: 'Plans That Fit Your Business', plan_sub: 'Decide after a live demo. Sample pricing shown below.',
    team_eye: 'Leadership', team_title: 'CEO & Operations Manager', team_sub: 'Connect directly with the Fastgrow leadership team.',
    lock_note: 'Protected — Editable only via Profile Admin (Server Passcode Locked)'
  }
};

let state = loadState();
let adminUnlocked = false;
let sessionPasscodeHash = '';
let sessionAdminInfo = null;
let cloudSyncStatus = 'local';
let activeAdminTab = 'software';
let editingSoftwareId = null;

function cloneObj(o) {
  return JSON.parse(JSON.stringify(o));
}

function getCompanyGsUrl() {
  try {
    const saved = localStorage.getItem(COMPANY_GS_URL_KEY);
    if (saved && /^https:\/\/script\.google\.com\//i.test(saved.trim())) return saved.trim();
  } catch (e) {}
  if (typeof DEFAULT_GS_URL === 'string' && DEFAULT_GS_URL.trim()) return DEFAULT_GS_URL.trim();
  return '';
}

function mergeProfileState(incoming, keepLeads) {
  const base = cloneObj(DEFAULT_STATE);
  if (!incoming || typeof incoming !== 'object') return base;
  const merged = Object.assign(base, incoming);
  merged.company = Object.assign({}, DEFAULT_STATE.company, incoming.company || {});
  if (!Array.isArray(merged.company.stats) || merged.company.stats.length === 0) {
    merged.company.stats = cloneObj(DEFAULT_STATE.company.stats);
  }
  merged.leadership = {
    showManager: incoming.leadership ? incoming.leadership.showManager !== false : true,
    ceo: Object.assign({}, DEFAULT_STATE.leadership.ceo, (incoming.leadership && incoming.leadership.ceo) || {}),
    manager: Object.assign({}, DEFAULT_STATE.leadership.manager, (incoming.leadership && incoming.leadership.manager) || {})
  };
  merged.policies = Object.assign({}, DEFAULT_POLICIES, incoming.policies || {});
  if (Array.isArray(incoming.software) && incoming.software.length) merged.software = incoming.software;
  if (Array.isArray(incoming.plans) && incoming.plans.length) merged.plans = incoming.plans;
  if (incoming.company && incoming.company.ticker && !incoming.ticker) merged.ticker = incoming.company.ticker;
  merged.leads = Array.isArray(keepLeads) ? keepLeads : (Array.isArray(incoming.leads) ? incoming.leads : []);
  delete merged.pin;
  return merged;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneObj(DEFAULT_STATE);
    return mergeProfileState(JSON.parse(raw));
  } catch (e) {
    return cloneObj(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    const cacheable = {
      lang: state.lang,
      billing: state.billing,
      prodFilter: state.prodFilter,
      ticker: state.ticker,
      company: state.company,
      software: state.software,
      plans: state.plans,
      leadership: state.leadership,
      policies: state.policies
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cacheable));
  } catch (e) {
    toast('Storage full! Remove large photo or export backup.');
  }
}

function escHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeHttpUrl(url, allowDataImage) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  if (raw.startsWith('#') || raw.startsWith('/')) return raw;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (allowDataImage && /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(raw)) return raw;
  return '';
}

function cleanDigits(num) {
  return String(num || '').replace(/\D/g, '');
}

async function hashPasscodeClient(plain) {
  const raw = String(plain || '').trim();
  if (!raw) return '';
  if (raw.toUpperCase().startsWith('SHA256:')) return raw.toUpperCase();
  if (window.crypto && window.crypto.subtle) {
    const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
    const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    return 'SHA256:' + hex;
  }
  return raw;
}

function updateSyncBadge() {
  const el = document.getElementById('cloudSyncBadge');
  if (!el) return;
  if (cloudSyncStatus === 'synced') {
    el.className = 'sync-pill ok';
    el.textContent = '☁️ Sheet Synced';
  } else if (cloudSyncStatus === 'saving') {
    el.className = 'sync-pill';
    el.textContent = '⏳ Syncing...';
  } else if (cloudSyncStatus === 'error') {
    el.className = 'sync-pill warn';
    el.textContent = '⚠️ Offline / Retry';
  } else {
    el.className = 'sync-pill';
    el.textContent = '☁️ Local Cache';
  }
}

function toast(msg) {
  const wrap = document.getElementById('toast-wrap');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s'; setTimeout(() => el.remove(), 260); }, 2500);
}

/* ---------- CLOUD SYNC (Google Sheet Company_Profile & Company_Leads) ---------- */
async function syncPublicProfileFromCloud() {
  const gsUrl = getCompanyGsUrl();
  if (!gsUrl) return;
  try {
    const res = await fetch(gsUrl + '?action=getCompanyProfile&_t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.status === 'success' && data.profile && typeof data.profile === 'object') {
      const keepLang = state.lang;
      const keepBilling = state.billing;
      const keepFilter = state.prodFilter;
      const keepLeads = state.leads;
      state = mergeProfileState(data.profile, keepLeads);
      state.lang = keepLang;
      state.billing = keepBilling;
      state.prodFilter = keepFilter;
      cloudSyncStatus = 'synced';
      saveState();
      renderAll();
      applyLang();
      updateSyncBadge();
    }
  } catch (err) {
    cloudSyncStatus = 'error';
    updateSyncBadge();
  }
}

async function pushProfileToCloud() {
  saveState();
  const gsUrl = getCompanyGsUrl();
  if (!gsUrl || !sessionPasscodeHash) return { status: 'local' };
  cloudSyncStatus = 'saving';
  updateSyncBadge();
  try {
    const payload = {
      action: 'saveCompanyProfile',
      passcodeHash: sessionPasscodeHash,
      profile: {
        ticker: state.ticker,
        company: state.company,
        software: state.software,
        plans: state.plans,
        leadership: state.leadership,
        policies: state.policies
      }
    };
    const res = await fetch(gsUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data && data.status === 'success') {
      cloudSyncStatus = 'synced';
      updateSyncBadge();
      return data;
    }
    cloudSyncStatus = 'error';
    updateSyncBadge();
    toast((data && data.message) || 'Cloud save failed');
    return data;
  } catch (err) {
    cloudSyncStatus = 'error';
    updateSyncBadge();
    toast('Network error — saved locally, retry cloud sync.');
    return { status: 'error' };
  }
}

function applyLang() {
  const dict = I18N[state.lang] || I18N.hi;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  const hi = document.getElementById('langHi');
  const en = document.getElementById('langEn');
  if (hi) hi.classList.toggle('active', state.lang === 'hi');
  if (en) en.classList.toggle('active', state.lang === 'en');
}

function setLang(lang) {
  state.lang = lang;
  saveState();
  applyLang();
  toast(lang === 'hi' ? 'Hinglish mode ON' : 'English mode ON');
}

function toggleMobileMenu(open) {
  const el = document.getElementById('mobileDrawer');
  if (el) el.classList.toggle('open', open);
}

/* Interactive Hero Preview Tabs (Exact original widget) */
function setPreviewTab(tab, btn) {
  if (btn && btn.parentElement) {
    btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const body = document.getElementById('previewBody');
  if (!body) return;
  if (tab === 'erp') {
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="font-size:12.5px;">Morning Milk Collection</strong>
        <span class="status-pill st-ok">WhatsApp Slip Ready</span>
      </div>
      <table class="mini-table tabular">
        <thead><tr><th>Member</th><th>Ltr</th><th>FAT/SNF</th><th>Total</th></tr></thead>
        <tbody>
          <tr><td><b>Ramesh K.</b></td><td>10.5</td><td>4.2 / 8.5</td><td><b>₹472</b></td></tr>
          <tr><td><b>Suresh P.</b></td><td>14.0</td><td>6.1 / 9.0</td><td><b>₹812</b></td></tr>
          <tr><td><b>Meena D.</b></td><td>8.0</td><td>4.5 / 8.6</td><td><b>₹384</b></td></tr>
        </tbody>
      </table>
      <div style="margin-top:10px;display:flex;justify-content:space-between;font-size:11px;color:var(--subtle);">
        <span>Shift Total: <b style="color:var(--ink)">32.5 Ltr</b></span>
        <span>Amount: <b style="color:var(--green-d)">₹1,668</b></span>
      </div>`;
  } else if (tab === 'shop') {
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="font-size:12.5px;">fastgrow.online/shop/</strong>
        <span class="status-pill st-blue">Cart (2)</span>
      </div>
      <div class="mini-grid">
        <div class="mini-item"><div class="emo">🥛</div><b>Cow Milk</b><span>₹65 / Ltr</span></div>
        <div class="mini-item"><div class="emo">🧈</div><b>Desi Ghee</b><span>₹360 / 500g</span></div>
        <div class="mini-item"><div class="emo">🧀</div><b>Fresh Paneer</b><span>₹95 / 200g</span></div>
      </div>
      <div style="margin-top:12px;padding:8px 10px;border-radius:9px;background:var(--blue-soft);border:1px solid #bfdbfe;font-size:11px;display:flex;justify-content:space-between;">
        <span>Daily Subscription Active</span><b style="color:var(--blue)">UPI / Cashfree ✓</b>
      </div>`;
  } else {
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="font-size:12.5px;">Route #1 • Morning</strong>
        <span class="status-pill st-ok">COD: ₹1,840</span>
      </div>
      <div class="rider-card">
        <div><b style="font-size:11.5px;">Amit Verma</b><div style="font-size:10.5px;color:var(--subtle);">2 Ltr Cow Milk • ₹130</div></div>
        <span class="status-pill st-ok">Delivered</span>
      </div>
      <div class="rider-card">
        <div><b style="font-size:11.5px;">Sunita Joshi</b><div style="font-size:10.5px;color:var(--subtle);">3 Ltr Buffalo Milk • ₹210</div></div>
        <span class="status-pill st-warn">On the Way</span>
      </div>
      <div style="margin-top:10px;font-size:11px;color:var(--subtle);">Cash syncs automatically to Dairy ERP Ledger.</div>`;
  }
}

/* Render Main Site */
function renderAll() {
  const ticker = document.getElementById('tickerBar');
  if (ticker) ticker.textContent = state.ticker;
  const fTag = document.getElementById('footerTagline');
  if (fTag) fTag.textContent = state.company.tagline;

  const waDigits = cleanDigits(state.company.whatsapp) || '910000000000';
  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent('Hi Fastgrow! Mujhe Dairy Mitra ERP & Shop ka demo chahiye.')}`;
  const cWa = document.getElementById('contactWaBtn');
  if (cWa) cWa.href = waHref;
  const fWa = document.getElementById('fabWa');
  if (fWa) fWa.href = waHref;

  const statsEl = document.getElementById('heroStats');
  if (statsEl) {
    statsEl.innerHTML = (state.company.stats || []).map(s => `
      <div class="stat-item"><b class="tabular">${escHtml(s.value)}</b><span>${escHtml(s.label)}</span></div>
    `).join('');
  }

  renderProducts();
  renderPlans();
  renderLeadership();
  updatePlanDropdown();
  updateLeadBadge();
}

function setProdFilter(f, btn) {
  state.prodFilter = f;
  if (btn && btn.parentElement) {
    btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('prodGrid');
  if (!grid) return;
  const items = state.software.filter(s => {
    if (s.visible === false) return false;
    if (state.prodFilter === 'all') return true;
    return s.badge === state.prodFilter;
  });

  let html = items.map(s => {
    const safeLink = safeHttpUrl(s.url, false);
    const safeImg = safeHttpUrl(s.image, true);
    return `
      <div class="prod-card ${s.featured ? 'featured' : ''}">
        <div class="prod-thumb" style="background:${escHtml(s.color || '#f1f5f9')}">
          <span class="prod-badge ${s.badge === 'live' ? 'b-live' : 'b-soon'}">${s.badge === 'live' ? 'LIVE' : 'SOON'}</span>
          ${safeImg ? `<img src="${escHtml(safeImg)}" alt="${escHtml(s.name)}" />` : `<span style="font-size:38px">${escHtml(s.emoji || '🚀')}</span>`}
        </div>
        <h3>${escHtml(s.name)}</h3>
        <span class="prod-url">${escHtml(s.urlLabel || s.url)}</span>
        <ul class="prod-list">
          ${(s.features || []).slice(0, 4).map(f => `<li>${escHtml(f)}</li>`).join('')}
        </ul>
        <div class="prod-actions">
          <button type="button" class="btn btn-line" onclick="openSoftwareDetails('${escHtml(s.id)}')">Details</button>
          ${safeLink ? `<a class="btn btn-blue" href="${escHtml(safeLink)}" target="_blank" rel="noopener noreferrer">Visit ↗</a>` : ''}
        </div>
      </div>`;
  }).join('');

  // Show "+ Add Future Software" card ONLY when Profile Admin is unlocked
  if (adminUnlocked) {
    html += `
      <div class="future-card" onclick="openAdminModal('software')">
        <div class="future-plus">+</div>
        <h3 style="font-size:15px;font-weight:800;">Add Future Software</h3>
        <p style="font-size:12px;color:var(--muted);margin-top:4px;">Profile Admin unlocked — naya software &amp; photo add karein</p>
        <div class="chip-wrap">
          <span>PACS</span><span>DCCB</span><span>HRM</span><span>Custom</span>
        </div>
      </div>`;
  }
  grid.innerHTML = html;
}

function openSoftwareDetails(id) {
  const s = state.software.find(x => x.id === id);
  if (!s) return;
  const safeLink = safeHttpUrl(s.url, false);
  const safeImg = safeHttpUrl(s.image, true);
  document.getElementById('detTitle').textContent = s.name;
  document.getElementById('detBody').innerHTML = `
    <div style="height:170px;border-radius:12px;overflow:hidden;border:1px solid var(--line);background:${escHtml(s.color || '#f1f5f9')};display:flex;align-items:center;justify-content:center;margin-bottom:14px;">
      ${safeImg ? `<img src="${escHtml(safeImg)}" alt="${escHtml(s.name)}" style="width:100%;height:100%;object-fit:cover;" />` : `<span style="font-size:56px">${escHtml(s.emoji || '🚀')}</span>`}
    </div>
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
      <span class="status-pill ${s.badge === 'live' ? 'st-ok' : 'st-warn'}">${s.badge === 'live' ? 'LIVE' : 'Coming Soon'}</span>
      <span style="font-size:12px;color:var(--subtle);font-weight:600;">${escHtml(s.category || 'Software')}</span>
    </div>
    <p style="font-size:13.5px;color:var(--muted);line-height:1.6;margin-bottom:12px;">${escHtml(s.description || s.tagline)}</p>
    <h4 style="font-size:13px;font-weight:800;margin-bottom:6px;">Key Features</h4>
    <ul class="prod-list" style="margin-bottom:16px;">
      ${(s.features || []).map(f => `<li>${escHtml(f)}</li>`).join('')}
    </ul>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      ${safeLink ? `<a href="${escHtml(safeLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-blue" style="flex:1;">Open ${escHtml(s.urlLabel || 'Site')} ↗</a>` : ''}
      <button type="button" class="btn btn-line" style="flex:1;" onclick="closeModal('detailsModal');selectPlanForContact('${escHtml(s.name)} Demo');">Request Demo</button>
    </div>`;
  openModal('detailsModal');
}

function setBilling(mode) {
  state.billing = mode;
  document.getElementById('billYearly').classList.toggle('active', mode === 'yearly');
  document.getElementById('billMonthly').classList.toggle('active', mode === 'monthly');
  renderPlans();
}

function renderPlans() {
  const grid = document.getElementById('planGrid');
  if (!grid) return;
  const unit = state.billing === 'yearly' ? '/ saal' : '/ mahina';
  grid.innerHTML = state.plans.map(p => {
    const price = state.billing === 'yearly' ? p.yearly : p.monthly;
    const isCustom = String(price).toLowerCase().includes('custom');
    return `
      <div class="plan-card ${p.popular ? 'popular' : ''}">
        ${p.popular ? `<div class="pop-badge">MOST POPULAR</div>` : ''}
        <h3>${escHtml(p.name)}</h3>
        <div class="plan-price tabular">${escHtml(price)} ${isCustom ? '' : `<small>${unit}</small>`}</div>
        <ul class="plan-list">
          ${(p.features || []).map(f => `<li>${escHtml(f)}</li>`).join('')}
        </ul>
        <button type="button" class="btn ${p.popular ? 'btn-blue' : 'btn-line'}" style="width:100%;" onclick="selectPlanForContact('${escHtml(p.name)}')">
          ${isCustom ? 'Contact Sales' : 'Demo Lein →'}
        </button>
      </div>`;
  }).join('');
}

function updatePlanDropdown() {
  const sel = document.getElementById('fPlan');
  if (!sel) return;
  const opts = state.plans.map(p => `<option value="${escHtml(p.name)}">${escHtml(p.name)}</option>`).join('');
  sel.innerHTML = `<option value="General Demo">General Demo</option>${opts}`;
}

function selectPlanForContact(planName) {
  const sel = document.getElementById('fPlan');
  if (sel) {
    let found = false;
    for (const opt of sel.options) {
      if (opt.value === planName) { sel.value = planName; found = true; break; }
    }
    if (!found) {
      const opt = document.createElement('option');
      opt.value = planName; opt.textContent = planName;
      sel.appendChild(opt);
      sel.value = planName;
    }
  }
  const cEl = document.getElementById('contact');
  if (cEl) cEl.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => { const fn = document.getElementById('fName'); if (fn) fn.focus(); }, 400);
}

function silhouetteSvg(color1, color2) {
  return `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="8" r="4" fill="${color1}"/>
    <path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" fill="${color2}"/>
  </svg>`;
}

function renderLeadership() {
  const grid = document.getElementById('teamGrid');
  if (!grid) return;
  const cards = [state.leadership.ceo];
  if (state.leadership.showManager) cards.push(state.leadership.manager);
  grid.classList.toggle('single', cards.length === 1);

  grid.innerHTML = cards.map((p, idx) => {
    const waDigits = cleanDigits(p.whatsapp || p.phone);
    const waLink = waDigits ? `https://wa.me/${waDigits}` : `https://wa.me/${cleanDigits(state.company.whatsapp)}`;
    const liLink = safeHttpUrl(p.linkedin, false);
    const safeImg = safeHttpUrl(p.image, true);
    return `
      <div class="person-card">
        <div class="avatar-ring">
          ${safeImg ? `<img src="${escHtml(safeImg)}" alt="${escHtml(p.name)}" />` : silhouetteSvg(idx === 0 ? '#1d6fd1' : '#16a34a', idx === 0 ? '#60a5fa' : '#4ade80')}
        </div>
        <div class="person-info">
          <span class="person-role">${escHtml(p.role)}</span>
          <h3>${escHtml(p.name)}</h3>
          <div class="person-focus">${escHtml(p.focus)}</div>
          <div class="person-contact">
            <span>📞 <a href="tel:${cleanDigits(p.phone)}" class="tabular">${escHtml(p.phone)}</a></span>
            <span>✉️ <a href="mailto:${escHtml(p.email)}">${escHtml(p.email)}</a></span>
          </div>
          <div class="person-icons">
            <a class="ico-btn wa" href="${escHtml(waLink)}" target="_blank" rel="noopener noreferrer" title="WhatsApp">💬</a>
            <a class="ico-btn" href="mailto:${escHtml(p.email)}" title="Email">✉️</a>
            ${liLink ? `<a class="ico-btn" href="${escHtml(liLink)}" target="_blank" rel="noopener noreferrer" title="LinkedIn">in</a>` : ''}
          </div>
        </div>
      </div>`;
  }).join('');
}

/* Contact / Lead Form -> Synced to Google Sheet Company_Leads */
async function submitLead(e) {
  e.preventDefault();
  const name = document.getElementById('fName').value.trim();
  const phone = cleanDigits(document.getElementById('fPhone').value).slice(-10);
  const biz = document.getElementById('fBiz').value.trim();
  const plan = document.getElementById('fPlan').value;
  const msg = document.getElementById('fMsg').value.trim();

  if (phone.length !== 10) { toast('Sahi 10-digit phone number daalein.'); return; }

  const lead = {
    id: 'LD-' + Date.now(),
    name, phone, biz, plan, msg,
    status: 'New',
    date: new Date().toLocaleString('en-IN')
  };

  const gsUrl = getCompanyGsUrl();
  if (gsUrl) {
    try {
      await fetch(gsUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'submitCompanyLead', lead })
      });
      if (window.FastgrowMasterGate && typeof window.FastgrowMasterGate.submitInquiry === 'function') { window.FastgrowMasterGate.submitInquiry(lead); }
    } catch (err) {}
  }

  state.leads.unshift(lead);
  updateLeadBadge();

  const waDigits = cleanDigits(state.company.whatsapp) || '910000000000';
  const waText = `Hi Fastgrow! Main ${name} (${phone}) hoon. Dairy: ${biz || '-'}, Plan: ${plan}. Message: ${msg || 'Demo chahiye.'}`;
  document.getElementById('leadWaQuick').href = `https://wa.me/${waDigits}?text=${encodeURIComponent(waText)}`;
  document.getElementById('leadOk').style.display = 'block';
  document.getElementById('leadForm').reset();
  toast('Inquiry saved! Hamari team jaldi contact karegi.');
}

function updateLeadBadge() {
  const unread = (state.leads || []).filter(l => String(l.status || '').toLowerCase() === 'new').length;
  const el = document.getElementById('leadCountBadge');
  if (el) el.textContent = unread;
}

/* Info / Legal Modal -> Reads from state.policies (cloud-editable!) */
function openInfoModal(title) {
  document.getElementById('infoTitle').textContent = title;
  const txt = (state.policies && state.policies[title]) || DEFAULT_POLICIES[title] || 'Details coming soon.';
  document.getElementById('infoBody').innerHTML = `
    <p style="white-space:pre-line;">${escHtml(txt)}</p>
    <div style="margin-top:14px;padding-top:10px;border-top:1px solid var(--line);font-size:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      <span>Contact: <strong>${escHtml(state.company.email)}</strong></span>
      ${adminUnlocked ? `<button type="button" class="btn btn-xs btn-line" onclick="closeModal('infoModal');openAdminModal('policies');">Edit in Profile Admin</button>` : ''}
    </div>`;
  openModal('infoModal');
}

/* Modals helper */
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    ['detailsModal', 'infoModal', 'adminModal'].forEach(closeModal);
    toggleMobileMenu(false);
  }
});

/* PROFILE ADMIN (Server SHA-256 Verified via Admin ERP Passcode) */
function openAdminModal(targetTab) {
  if (targetTab) activeAdminTab = targetTab;
  if (adminUnlocked) {
    document.getElementById('pinBox').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'flex';
    updateSyncBadge();
    switchAdminTab(activeAdminTab);
  } else {
    document.getElementById('pinBox').style.display = 'flex';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('pinInput').value = '';
    document.getElementById('pinError').style.display = 'none';
    setTimeout(() => document.getElementById('pinInput').focus(), 100);
  }
  openModal('adminModal');
}

async function verifyPin() {
  const inp = document.getElementById('pinInput');
  const err = document.getElementById('pinError');
  const btn = document.getElementById('pinSubmitBtn');
  const val = (inp.value || '').trim();
  if (!val) {
    err.textContent = 'Kripya apna Admin ERP Passcode daalein.';
    err.style.display = 'block';
    return;
  }
  const gsUrl = getCompanyGsUrl();
  if (!gsUrl) {
    err.textContent = 'Apps Script URL configured nahi hai.';
    err.style.display = 'block';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Verifying...';
  err.style.display = 'none';

  try {
    const passcodeHash = await hashPasscodeClient(val);
    const res = await fetch(gsUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'verifyCompanyAdminPin', passcodeHash })
    });
    const data = await res.json();
    if (data && data.status === 'success') {
      adminUnlocked = true;
      sessionPasscodeHash = passcodeHash;
      sessionAdminInfo = data.admin || { name: 'Admin' };
      if (data.profile && typeof data.profile === 'object') {
        state = mergeProfileState(data.profile, Array.isArray(data.leads) ? data.leads : state.leads);
      } else if (Array.isArray(data.leads)) {
        state.leads = data.leads;
      }
      cloudSyncStatus = 'synced';
      saveState();
      document.getElementById('pinBox').style.display = 'none';
      document.getElementById('adminPanel').style.display = 'flex';
      renderAll();
      updateSyncBadge();
      switchAdminTab(activeAdminTab);
      toast('Profile Admin unlocked (' + (sessionAdminInfo.name || 'Admin') + ')');
    } else {
      err.textContent = (data && data.message) || 'Galat Passcode! Kripya sahi Admin ERP passcode daalein.';
      err.style.display = 'block';
      const box = document.getElementById('pinBox');
      box.classList.remove('shake');
      void box.offsetWidth;
      box.classList.add('shake');
    }
  } catch (e) {
    err.textContent = 'Server se connect nahi ho paya. Internet check karein.';
    err.style.display = 'block';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Unlock Profile Admin';
  }
}

function lockAdmin() {
  adminUnlocked = false;
  sessionPasscodeHash = '';
  sessionAdminInfo = null;
  state.leads = [];
  closeModal('adminModal');
  renderProducts();
  toast('Profile Admin locked.');
}

function switchAdminTab(tab) {
  activeAdminTab = tab;
  document.querySelectorAll('.admin-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  const body = document.getElementById('adminTabBody');
  if (tab === 'software') renderAdminSoftware(body);
  else if (tab === 'leadership') renderAdminLeadership(body);
  else if (tab === 'company') renderAdminCompany(body);
  else if (tab === 'policies') renderAdminPolicies(body);
  else if (tab === 'leads') renderAdminLeads(body);
  else if (tab === 'security') renderAdminSecurity(body);
}

/* Image Compression Helper */
function compressImageFile(file, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const maxW = 900;
      let w = img.width, h = img.height;
      if (w > maxW) { h = Math.round(h * (maxW / w)); w = maxW; }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      callback(canvas.toDataURL('image/jpeg', 0.78));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

/* TAB 1: SOFTWARE & PHOTOS */
function renderAdminSoftware(body) {
  const editing = state.software.find(s => s.id === editingSoftwareId);
  const sw = editing || { id: '', name: '', url: '', urlLabel: '', badge: 'soon', category: '', emoji: '🚀', tagline: '', description: '', features: [], image: '', visible: true };
  body.innerHTML = `
    <div class="admin-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="font-size:13.5px;">${editing ? 'Edit Software: ' + escHtml(editing.name) : '+ Add New Software'}</strong>
        ${editing ? `<button type="button" class="btn btn-xs btn-line" onclick="editingSoftwareId=null;renderAdminSoftware(document.getElementById('adminTabBody'))">New</button>` : ''}
      </div>
      <form onsubmit="saveSoftwareForm(event)">
        <div class="form-row">
          <div class="field"><label>Software Name *</label><input class="input" name="name" required value="${escHtml(sw.name)}" placeholder="e.g. PACS / DCCB ERP" /></div>
          <div class="field"><label>URL Label (display)</label><input class="input" name="urlLabel" value="${escHtml(sw.urlLabel)}" placeholder="e.g. fastgrow.online/erp/" /></div>
        </div>
        <div class="form-row">
          <div class="field"><label>Website Link (https://...)</label><input class="input" name="url" value="${escHtml(sw.url)}" placeholder="https://fastgrow.online/..." /></div>
          <div class="field"><label>Status Badge</label>
            <select class="input" name="badge">
              <option value="live" ${sw.badge==='live'?'selected':''}>Live</option>
              <option value="soon" ${sw.badge==='soon'?'selected':''}>Coming Soon</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="field"><label>Category</label><input class="input" name="category" value="${escHtml(sw.category)}" placeholder="e.g. Dairy ERP / HRM" /></div>
          <div class="field"><label>Emoji Icon (if no photo)</label><input class="input" name="emoji" value="${escHtml(sw.emoji || '🚀')}" maxlength="4" /></div>
        </div>
        <div class="field"><label>Full Description</label><textarea class="input" name="description" placeholder="Software ke baare mein detail...">${escHtml(sw.description || sw.tagline)}</textarea></div>
        <div class="field"><label>Features (ek line mein ek feature)</label><textarea class="input" name="features" placeholder="Feature 1&#10;Feature 2">${escHtml((sw.features || []).join('\n'))}</textarea></div>
        <div class="form-row" style="align-items:end;">
          <div class="field"><label>Upload Photo / Screenshot</label><input class="input" type="file" accept="image/*" onchange="handleSwPhotoUpload(this)" /></div>
          <div class="field"><label>Or Image URL</label><input class="input" id="swImgUrl" name="image" value="${escHtml(sw.image)}" placeholder="https://... or upload" /></div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <div class="thumb-preview" id="swThumbImg">${sw.image ? `<img src="${escHtml(safeHttpUrl(sw.image, true))}" />` : '<span style="font-size:10px;color:var(--subtle)">No img</span>'}</div>
          <button type="button" class="btn btn-xs btn-danger" onclick="document.getElementById('swImgUrl').value='';document.getElementById('swThumbImg').innerHTML='No img'">Remove Photo</button>
          <label style="margin-left:auto;font-size:12px;font-weight:600;display:flex;align-items:center;gap:5px;">
            <input type="checkbox" name="visible" ${sw.visible !== false ? 'checked' : ''} /> Visible on site
          </label>
        </div>
        <button type="submit" class="btn btn-blue btn-sm">${editing ? 'Save &amp; Sync to Sheet' : 'Add Software &amp; Sync'}</button>
      </form>
    </div>

    <div class="admin-card">
      <strong style="font-size:13px;display:block;margin-bottom:8px;">Saved Software (${state.software.length})</strong>
      ${state.software.map(s => `
        <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #f1f5f9;">
          <div class="thumb-preview" style="width:46px;height:36px;">${s.image ? `<img src="${escHtml(safeHttpUrl(s.image, true))}" />` : escHtml(s.emoji || '🚀')}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-weight:700;font-size:13px;">${escHtml(s.name)} <span class="status-pill ${s.badge==='live'?'st-ok':'st-warn'}">${escHtml(s.badge)}</span></div>
            <div style="font-size:11px;color:var(--subtle);">${escHtml(s.urlLabel || s.url)}</div>
          </div>
          <button type="button" class="btn btn-xs btn-line" onclick="editingSoftwareId='${escHtml(s.id)}';renderAdminSoftware(document.getElementById('adminTabBody'))">Edit</button>
          <button type="button" class="btn btn-xs btn-danger" onclick="deleteSoftware('${escHtml(s.id)}')">Delete</button>
        </div>
      `).join('')}
    </div>`;
}

function handleSwPhotoUpload(input) {
  compressImageFile(input.files[0], dataUrl => {
    document.getElementById('swImgUrl').value = dataUrl;
    document.getElementById('swThumbImg').innerHTML = `<img src="${dataUrl}" />`;
    toast('Photo compressed & ready!');
  });
}

async function saveSoftwareForm(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const obj = {
    id: editingSoftwareId || ('sw-' + Date.now()),
    name: fd.get('name').trim(),
    url: safeHttpUrl(fd.get('url').trim(), false),
    urlLabel: fd.get('urlLabel').trim() || fd.get('url').trim(),
    badge: fd.get('badge'),
    category: fd.get('category').trim() || 'Software',
    emoji: fd.get('emoji').trim() || '🚀',
    color: '#eff6ff',
    description: fd.get('description').trim(),
    tagline: fd.get('description').trim(),
    features: String(fd.get('features') || '').split('\n').map(x => x.trim()).filter(Boolean),
    image: safeHttpUrl(fd.get('image').trim(), true),
    visible: fd.get('visible') === 'on',
    featured: false
  };
  if (editingSoftwareId) {
    const idx = state.software.findIndex(s => s.id === editingSoftwareId);
    if (idx >= 0) { obj.featured = state.software[idx].featured; obj.color = state.software[idx].color; state.software[idx] = obj; }
    editingSoftwareId = null;
  } else {
    state.software.push(obj);
  }
  renderProducts();
  renderAdminSoftware(document.getElementById('adminTabBody'));
  await pushProfileToCloud();
  toast('Software saved & synced to Google Sheet!');
}

async function deleteSoftware(id) {
  state.software = state.software.filter(s => s.id !== id);
  if (editingSoftwareId === id) editingSoftwareId = null;
  renderProducts();
  renderAdminSoftware(document.getElementById('adminTabBody'));
  await pushProfileToCloud();
  toast('Software removed & synced.');
}

/* TAB 2: LEADERSHIP */
function renderAdminLeadership(body) {
  const c = state.leadership.ceo, m = state.leadership.manager;
  body.innerHTML = `
    <form onsubmit="saveLeadershipForm(event)">
      <div class="admin-card">
        <label style="font-size:12.5px;font-weight:700;display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input type="checkbox" name="showManager" ${state.leadership.showManager ? 'checked' : ''} />
          Show Operations Manager card (2 cards / 1 card toggle)
        </label>
      </div>
      ${[['ceo', 'CEO & Founder', c], ['manager', 'Operations Manager', m]].map(([k, title, p]) => `
        <div class="admin-card">
          <strong style="font-size:13.5px;display:block;margin-bottom:8px;">${title}</strong>
          <div class="form-row">
            <div class="field"><label>Name</label><input class="input" name="${k}_name" value="${escHtml(p.name)}" /></div>
            <div class="field"><label>Role</label><input class="input" name="${k}_role" value="${escHtml(p.role)}" /></div>
          </div>
          <div class="field"><label>Focus / Bio</label><input class="input" name="${k}_focus" value="${escHtml(p.focus)}" /></div>
          <div class="form-row">
            <div class="field"><label>Phone</label><input class="input" name="${k}_phone" value="${escHtml(p.phone)}" /></div>
            <div class="field"><label>Email</label><input class="input" name="${k}_email" value="${escHtml(p.email)}" /></div>
          </div>
          <div class="form-row">
            <div class="field"><label>WhatsApp (digits)</label><input class="input" name="${k}_whatsapp" value="${escHtml(p.whatsapp)}" placeholder="91XXXXXXXXXX" /></div>
            <div class="field"><label>LinkedIn URL</label><input class="input" name="${k}_linkedin" value="${escHtml(p.linkedin)}" placeholder="https://linkedin.com/in/..." /></div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="thumb-preview" id="thumb_${k}">${p.image ? `<img src="${escHtml(safeHttpUrl(p.image, true))}" />` : '<span style="font-size:10px;color:var(--subtle)">Avatar</span>'}</div>
            <input type="file" accept="image/*" onchange="handleLeaderPhoto(this,'${k}')" style="font-size:11px;flex:1;" />
            <input type="hidden" id="img_${k}" name="${k}_image" value="${escHtml(p.image)}" />
            <button type="button" class="btn btn-xs btn-danger" onclick="document.getElementById('img_${k}').value='';document.getElementById('thumb_${k}').innerHTML='Avatar'">Remove</button>
          </div>
        </div>
      `).join('')}
      <button type="submit" class="btn btn-blue btn-sm">Save &amp; Sync Leadership</button>
    </form>`;
}

function handleLeaderPhoto(input, key) {
  compressImageFile(input.files[0], url => {
    document.getElementById('img_' + key).value = url;
    document.getElementById('thumb_' + key).innerHTML = `<img src="${url}" />`;
    toast('Profile photo ready!');
  });
}

async function saveLeadershipForm(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  state.leadership.showManager = fd.get('showManager') === 'on';
  ['ceo', 'manager'].forEach(k => {
    state.leadership[k] = {
      name: fd.get(k + '_name').trim() || (k === 'ceo' ? 'CEO Name' : 'Manager Name'),
      role: fd.get(k + '_role').trim(),
      focus: fd.get(k + '_focus').trim(),
      phone: fd.get(k + '_phone').trim(),
      email: fd.get(k + '_email').trim(),
      whatsapp: fd.get(k + '_whatsapp').trim(),
      linkedin: safeHttpUrl(fd.get(k + '_linkedin').trim(), false),
      image: safeHttpUrl(fd.get(k + '_image').trim(), true)
    };
  });
  renderLeadership();
  await pushProfileToCloud();
  toast('Leadership details synced to Google Sheet!');
}

/* TAB 3: COMPANY & PLANS */
function renderAdminCompany(body) {
  body.innerHTML = `
    <form onsubmit="saveCompanyForm(event)">
      <div class="admin-card">
        <strong style="font-size:13.5px;display:block;margin-bottom:8px;">Company Details &amp; Ticker</strong>
        <div class="field"><label>Top Ticker Text</label><input class="input" name="ticker" value="${escHtml(state.ticker)}" /></div>
        <div class="form-row">
          <div class="field"><label>Company Email</label><input class="input" name="email" value="${escHtml(state.company.email)}" /></div>
          <div class="field"><label>Primary WhatsApp (digits with 91)</label><input class="input" name="whatsapp" value="${escHtml(state.company.whatsapp)}" /></div>
        </div>
        <div class="field"><label>Location / City</label><input class="input" name="location" value="${escHtml(state.company.location)}" /></div>
        <strong style="font-size:12px;display:block;margin:8px 0 6px;">4 Hero Stats</strong>
        <div class="form-row">
          ${state.company.stats.map((s, i) => `
            <div style="display:flex;gap:6px;">
              <input class="input" name="st_v_${i}" value="${escHtml(s.value)}" placeholder="Value" style="width:45%" />
              <input class="input" name="st_l_${i}" value="${escHtml(s.label)}" placeholder="Label" />
            </div>
          `).join('')}
        </div>
      </div>
      <div class="admin-card">
        <strong style="font-size:13.5px;display:block;margin-bottom:8px;">Pricing Plans</strong>
        ${state.plans.map((p, i) => `
          <div style="padding:10px 0;border-bottom:1px solid #f1f5f9;">
            <div class="form-row">
              <div class="field"><label>Plan ${i + 1} Name</label><input class="input" name="pl_n_${i}" value="${escHtml(p.name)}" /></div>
              <div style="display:flex;gap:6px;">
                <div class="field" style="flex:1"><label>Yearly</label><input class="input" name="pl_y_${i}" value="${escHtml(p.yearly)}" /></div>
                <div class="field" style="flex:1"><label>Monthly</label><input class="input" name="pl_m_${i}" value="${escHtml(p.monthly)}" /></div>
              </div>
            </div>
            <div class="field"><label>Features (one per line)</label><textarea class="input" name="pl_f_${i}" style="min-height:54px;">${escHtml((p.features || []).join('\n'))}</textarea></div>
          </div>
        `).join('')}
      </div>
      <button type="submit" class="btn btn-blue btn-sm">Save &amp; Sync Company &amp; Plans</button>
    </form>`;
}

async function saveCompanyForm(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  state.ticker = fd.get('ticker').trim();
  state.company.email = fd.get('email').trim();
  state.company.whatsapp = cleanDigits(fd.get('whatsapp'));
  state.company.location = fd.get('location').trim();
  state.company.stats = [0,1,2,3].map(i => ({ value: fd.get('st_v_' + i).trim(), label: fd.get('st_l_' + i).trim() }));
  state.plans = state.plans.map((p, i) => Object.assign({}, p, {
    name: fd.get('pl_n_' + i).trim(),
    yearly: fd.get('pl_y_' + i).trim(),
    monthly: fd.get('pl_m_' + i).trim(),
    features: String(fd.get('pl_f_' + i) || '').split('\n').map(x => x.trim()).filter(Boolean)
  }));
  renderAll();
  await pushProfileToCloud();
  toast('Company & Plans synced to Google Sheet!');
}

/* TAB 4: POLICIES & LEGAL (NEW — Privacy Statement, Terms & Conditions, About Us, etc.) */
function renderAdminPolicies(body) {
  const keys = Object.keys(DEFAULT_POLICIES);
  body.innerHTML = `
    <form onsubmit="savePoliciesForm(event)">
      <div style="margin-bottom:10px;font-size:12.5px;color:var(--muted);">
        Privacy Statement, Terms &amp; Conditions, About Us, Cookie Policy aur saare footer pages yahan se edit karein — changes seedha Google Sheet me sync honge.
      </div>
      ${keys.map((k, idx) => `
        <div class="policy-editor-card">
          <label for="pol_${idx}">${escHtml(k)}</label>
          <textarea class="input" id="pol_${idx}" name="pol_${idx}">${escHtml((state.policies && state.policies[k]) || DEFAULT_POLICIES[k])}</textarea>
        </div>
      `).join('')}
      <button type="submit" class="btn btn-blue btn-sm">Save All Policies &amp; Sync to Sheet</button>
    </form>`;
}

async function savePoliciesForm(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const keys = Object.keys(DEFAULT_POLICIES);
  if (!state.policies) state.policies = {};
  keys.forEach((k, idx) => {
    const val = String(fd.get('pol_' + idx) || '').trim();
    state.policies[k] = val || DEFAULT_POLICIES[k];
  });
  await pushProfileToCloud();
  toast('Policies & Legal pages synced to Google Sheet!');
}

/* TAB 5: LEADS INBOX */
function renderAdminLeads(body) {
  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
      <strong style="font-size:13.5px;">Leads / Inquiries (${state.leads.length})</strong>
      <button type="button" class="btn btn-xs btn-line" onclick="exportLeadsCsv()">⬇ Export Leads CSV</button>
    </div>
    ${state.leads.length === 0 ? `<div class="admin-card" style="text-align:center;color:var(--subtle);padding:26px;">Abhi koi lead nahi hai. Contact form submit hote hi yahan (aur Google Sheet <strong>Company_Leads</strong> tab me) dikhegi!</div>` :
      state.leads.map(l => {
        const isNew = String(l.status || '').toLowerCase() === 'new';
        return `
          <div class="admin-card" style="margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
              <div>
                <strong style="font-size:13.5px;">${escHtml(l.name)}</strong>
                <span class="status-pill ${isNew ? 'st-warn' : 'st-ok'}" style="margin-left:6px;">${isNew ? 'New' : 'Contacted'}</span>
                <div style="font-size:11.5px;color:var(--subtle);margin-top:2px;">${escHtml(l.phone)} • ${escHtml(l.biz || 'Dairy')} • <b>${escHtml(l.plan)}</b> • ${escHtml(l.date)}</div>
              </div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                <a class="btn btn-xs btn-line" href="tel:${cleanDigits(l.phone)}">📞 Call</a>
                <a class="btn btn-xs btn-wa" href="https://wa.me/91${cleanDigits(l.phone)}?text=${encodeURIComponent('Hi ' + l.name + ', Fastgrow demo ke regarding contact kar rahe hain.')}" target="_blank" rel="noopener noreferrer">💬 WA</a>
                <button type="button" class="btn btn-xs btn-line" onclick="toggleLeadStatus('${escHtml(l.id)}')">${isNew ? 'Mark Contacted' : 'Mark New'}</button>
                <button type="button" class="btn btn-xs btn-danger" onclick="deleteLead('${escHtml(l.id)}')">Delete</button>
              </div>
            </div>
            ${l.msg ? `<div style="margin-top:8px;padding:8px 10px;background:#f8fafc;border-radius:8px;font-size:12px;color:var(--muted);">${escHtml(l.msg)}</div>` : ''}
          </div>`;
      }).join('')}`;
}

async function toggleLeadStatus(id) {
  const l = state.leads.find(x => x.id === id);
  if (!l) return;
  const isNew = String(l.status || '').toLowerCase() === 'new';
  l.status = isNew ? 'Contacted' : 'New';
  updateLeadBadge();
  renderAdminLeads(document.getElementById('adminTabBody'));
  const gsUrl = getCompanyGsUrl();
  if (gsUrl && sessionPasscodeHash) {
    try {
      await fetch(gsUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'updateCompanyLeadStatus', passcodeHash: sessionPasscodeHash, id: l.id, status: l.status })
      });
    } catch (e) {}
  }
}

async function deleteLead(id) {
  state.leads = state.leads.filter(x => x.id !== id);
  updateLeadBadge();
  renderAdminLeads(document.getElementById('adminTabBody'));
  const gsUrl = getCompanyGsUrl();
  if (gsUrl && sessionPasscodeHash) {
    try {
      await fetch(gsUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'deleteCompanyLead', passcodeHash: sessionPasscodeHash, id })
      });
    } catch (e) {}
  }
  toast('Lead deleted.');
}

function exportLeadsCsv() {
  if (state.leads.length === 0) { toast('No leads to export.'); return; }
  const rows = [['Date', 'Name', 'Phone', 'Business', 'Plan', 'Status', 'Message']];
  state.leads.forEach(l => rows.push([l.date, l.name, l.phone, l.biz, l.plan, l.status, l.msg].map(v => `"${String(v||'').replace(/"/g,'""')}"`)));
  const blob = new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fastgrow_leads.csv';
  a.click();
  toast('Leads CSV exported!');
}

/* TAB 6: SECURITY & DATA */
function renderAdminSecurity(body) {
  body.innerHTML = `
    <div class="admin-card">
      <strong style="font-size:13.5px;display:block;margin-bottom:6px;">🔐 Centralized Passcode Security</strong>
      <p style="font-size:12.5px;color:var(--muted);line-height:1.6;margin-bottom:10px;">
        Profile Admin aapke <strong>Admin ERP SHA-256 Passcode</strong> se directly Google Apps Script par verify hota hai (5-attempt / 15-min lockout + Security Audit Log). Browser me koi plaintext PIN save nahi hota.
      </p>
      <a class="btn btn-xs btn-blue" href="erp/" target="_blank" rel="noopener noreferrer">Manage Passcodes in Admin ERP (/erp/) ↗</a>
    </div>
    <div class="admin-card">
      <strong style="font-size:13.5px;display:block;margin-bottom:8px;">☁️ Cloud Sync &amp; Backup (JSON)</strong>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="btn btn-sm btn-blue" onclick="pushProfileToCloud().then(()=>toast('Synced to Google Sheet!'))">☁️ Force Sync Now</button>
        <button type="button" class="btn btn-sm btn-line" onclick="exportBackupJson()">⬇ Export JSON Backup</button>
        <label class="btn btn-sm btn-line" style="cursor:pointer;">⬆ Import JSON<input type="file" accept="application/json" style="display:none" onchange="importBackupJson(this)" /></label>
        <button type="button" class="btn btn-sm btn-danger" onclick="resetDemoData()">Reset Defaults</button>
        <button type="button" class="btn btn-sm btn-line" onclick="lockAdmin()">🔒 Lock Panel Now</button>
      </div>
    </div>`;
}

function exportBackupJson() {
  const backup = {
    ticker: state.ticker,
    company: state.company,
    software: state.software,
    plans: state.plans,
    leadership: state.leadership,
    policies: state.policies
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fastgrow_company_profile_backup.json';
  a.click();
  toast('JSON Backup downloaded!');
}

function importBackupJson(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (!parsed || !parsed.software) throw new Error('Invalid');
      state = mergeProfileState(parsed, state.leads);
      renderAll(); applyLang();
      await pushProfileToCloud();
      toast('Backup restored & synced to Google Sheet!');
      switchAdminTab('software');
    } catch (err) { toast('Invalid JSON backup file.'); }
  };
  reader.readAsText(file);
}

async function resetDemoData() {
  state = mergeProfileState(DEFAULT_STATE, state.leads);
  editingSoftwareId = null;
  renderAll(); applyLang();
  await pushProfileToCloud();
  switchAdminTab('software');
  toast('Defaults restored & synced.');
}

/* Scroll Events & Guaranteed Reveal (Never stays opacity:0!) */
window.addEventListener('scroll', () => {
  const fab = document.getElementById('fabTop');
  if (fab) fab.classList.toggle('show', window.scrollY > 360);
});

function initRevealSections() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('in'));
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('in'); });
  }, { threshold: 0.05 });
  els.forEach(el => obs.observe(el));
  // Safety fallback: ensure all sections are revealed even if observer doesn't fire on edge viewports
  setTimeout(() => {
    els.forEach(el => el.classList.add('in'));
  }, 600);
}

/* Init */
function initCompanyProfile() {
  applyLang();
  renderAll();
  const firstTab = document.querySelector('.preview-tabs button');
  setPreviewTab('erp', firstTab);
  initRevealSections();
  syncPublicProfileFromCloud();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initCompanyProfile);
} else {
  initCompanyProfile();
}

/* Fastgrow.online — Company Profile & Profile Admin CMS (V31.25.0)
 * Cloud-Synced with Google Sheets (Company_Profile & Company_Leads tabs)
 * Server-Verified SHA-256 Admin ERP Passcode (Zero hardcoded PIN)
 */

const STORAGE_KEY = 'fastgrow_company_profile_v31_25_0';
const COMPANY_GS_URL_KEY = 'dairy_gs_url';

const DEFAULT_POLICIES = {
  'Privacy Statement': 'We collect only the inquiry details you voluntarily submit (name, phone number, business name, and message) to schedule product demos and onboarding support. Inquiry records are stored securely in Fastgrow Google Sheets and are never sold or shared with third-party advertisers.',
  'Terms & Conditions': 'Indicative pricing displayed on Fastgrow.online is for guidance. Final software plans, custom modules, SMS/WhatsApp API charges, and support SLAs are confirmed in writing at the time of onboarding.',
  'About Us': 'Fastgrow.online builds practical, mobile-first software for Indian dairies — including Dairy Mitra ERP (/erp/) for procurement & billing, Fastgrow Buyer Shop (/shop/) for e-commerce & subscriptions, and Delivery Rider Portal (/delivery/).',
  'Careers': 'Fastgrow is growing! We welcome passionate developers, dairy field executives, and customer support specialists. Share your profile at support@fastgrow.online.',
  'Locations': 'Headquartered in India with remote onboarding, training, and WhatsApp/online support across rural and urban dairy centers.',
  'Cookie Policy/Settings': 'This website uses essential browser storage (no third-party advertising cookies) to remember your preferred display language (Hinglish/English) and cache public company profile details for fast loading.',
  'Accessibility Statement': 'Fastgrow.online is designed with high-contrast text, keyboard-accessible modals (Escape to close), clear focus outlines, and mobile-friendly touch targets.',
  'Preference Center': 'Manage your display language (Hinglish/English) using the top-right language switcher. Public visitors do not need an account to browse products or submit a demo request.',
  'Sitemap': 'Main Portals: Company Profile (fastgrow.online) • Dairy Mitra ERP (/erp/) • Fastgrow Buyer Shop (/shop/) • Delivery Rider Portal (/delivery/). Sections: Products (#products) • How It Works (#how) • Pricing Plans (#plans) • Leadership (#team) • Contact (#contact).'
};

const DEFAULT_DATA = {
  lang: 'hi',
  billing: 'monthly',
  filter: 'all',
  company: {
    name: 'Fastgrow',
    ticker: 'Fastgrow Ecosystem: Dairy Mitra ERP (fastgrow.online/erp/) • Fastgrow Buyer Shop (fastgrow.online/shop/) • Delivery Rider Portal (fastgrow.online/delivery/)',
    phone: '+91 98765 43210',
    email: 'support@fastgrow.online',
    whatsapp: '919876543210',
    address: 'India • Remote Onboarding & Pan-India Support'
  },
  software: [
    {
      id: 'sw-erp',
      name: 'Dairy Mitra ERP',
      category: 'Dairy ERP',
      status: 'Live',
      featured: true,
      url: 'https://fastgrow.online/erp/',
      urlLabel: 'fastgrow.online/erp/',
      summary: 'Complete milk collection, FAT/SNF rate chart, farmer payouts, POS billing, and GST-ready accounting for Indian dairies.',
      features: [
        'Morning & evening milk collection with FAT/SNF auto rate',
        'Farmer passbook, advance deduction & scheduled payouts',
        'In-house POS sales, monthly khata & GST billing',
        'Multi-branch cloud sync with real-time daily reports'
      ],
      photo: ''
    },
    {
      id: 'sw-shop',
      name: 'Fastgrow Buyer Shop',
      category: 'E-Commerce',
      status: 'Live',
      featured: true,
      url: 'https://fastgrow.online/shop/',
      urlLabel: 'fastgrow.online/shop/',
      summary: 'Mobile-first online dairy store for fresh milk, ghee, paneer & curd with daily subscriptions, wallet & instant UPI checkout.',
      features: [
        'Daily, alternate-day & custom milk subscription plans',
        'Prepaid Milk Wallet & instant UPI / Cashfree payments',
        'One-click vacation pause & morning slot delivery tracking',
        'Live catalog sync directly from Dairy Mitra ERP'
      ],
      photo: ''
    },
    {
      id: 'sw-delivery',
      name: 'Delivery & Rider Portal',
      category: 'Logistics',
      status: 'Live',
      featured: false,
      url: 'https://fastgrow.online/delivery/',
      urlLabel: 'fastgrow.online/delivery/',
      summary: 'Area-wise delivery routing, doorstep delivery verification, empty bottle tracking, and daily rider COD cash settlement.',
      features: [
        'Area-wise morning & evening route assignment',
        'One-tap Out for Delivery & Delivered status updates',
        'COD cash collection & daily admin cash handover log',
        'Zero-install mobile web portal for delivery staff'
      ],
      photo: ''
    },
    {
      id: 'sw-future',
      name: 'Smart Cattle & Feed Suite',
      category: 'Coming Soon',
      status: 'Coming Soon',
      featured: false,
      url: '#contact',
      urlLabel: 'Request Early Access',
      summary: 'Upcoming module for cattle health logs, breeding/vaccination reminders, fodder inventory, and yield analytics.',
      features: [
        'Individual cattle milk yield & health history',
        'Automatic vaccination & breeding alerts',
        'Feed stock tracking & cost-per-liter calculator',
        'Seamless add-on for existing Fastgrow ERP users'
      ],
      photo: ''
    }
  ],
  plans: [
    {
      id: 'plan-starter',
      name: 'Starter Dairy',
      tag: 'For Single Collection Center',
      monthly: 999,
      yearly: 799,
      popular: false,
      features: [
        'Dairy Mitra ERP (1 Branch)',
        'Milk Collection & FAT/SNF Billing',
        'Farmer Passbook & Slip Print',
        'WhatsApp Support'
      ]
    },
    {
      id: 'plan-growth',
      name: 'Growth Suite',
      tag: 'Most Popular • ERP + Shop',
      monthly: 2499,
      yearly: 1999,
      popular: true,
      features: [
        'Full Dairy Mitra ERP + GST Reports',
        'Fastgrow Buyer Shop (/shop/)',
        'Subscriptions, Wallet & UPI Checkout',
        'Delivery Rider Portal Included'
      ]
    },
    {
      id: 'plan-enterprise',
      name: 'Enterprise Cloud',
      tag: 'Multi-Branch & Custom Domain',
      monthly: 4999,
      yearly: 3999,
      popular: false,
      features: [
        'Unlimited Branches & Staff Logins',
        'Custom Domain & Branded Mobile PWA',
        'Dedicated Onboarding & Priority SLA',
        'Custom API / Tally / WhatsApp Alerts'
      ]
    }
  ],
  leadership: {
    ceo: {
      role: 'Chief Executive Officer (CEO)',
      name: 'Founder & CEO',
      bio: 'Leading product vision and dairy digitization across India with practical, reliable software for farms, collection centers, and D2C milk brands.',
      phone: '+91 98765 43210',
      email: 'ceo@fastgrow.online',
      photo: ''
    },
    manager: {
      role: 'Operations & Onboarding Manager',
      name: 'Operations Manager',
      bio: 'Overseeing client onboarding, ERP setup, buyer store launch, and dedicated daily WhatsApp support for dairy partners.',
      phone: '+91 98765 43211',
      email: 'manager@fastgrow.online',
      photo: ''
    }
  },
  policies: JSON.parse(JSON.stringify(DEFAULT_POLICIES)),
  leads: []
};

const I18N = {
  hi: {
    nav_products: 'Products', nav_how: 'Kaise Kaam Karta Hai', nav_plans: 'Pricing', nav_team: 'Leadership', nav_contact: 'Contact',
    btn_admin: 'Profile Admin',
    hero_badge: 'Fastgrow.online • Official Suite',
    hero_title: 'Dairy Business ka Complete ERP &amp; Online Store',
    hero_sub: 'Milk collection, FAT/SNF billing, farmer payouts, buyer shop aur rider delivery — sab kuch ek simple mobile-first platform par.',
    cta_demo: 'Request Free Demo', cta_products: 'Explore Products',
    m1_l: 'Core Portals', m2_l: 'Mobile-First', m3_l: 'Dairy Ready',
    prod_eye: 'Product Showcase', prod_title: 'Fastgrow Software Suite', prod_sub: 'Har dairy workflow ke liye ready modules — live demos ke saath.',
    flt_all: 'All', flt_live: 'Live', flt_soon: 'Coming Soon',
    how_eye: 'Built For', how_title: 'Aapka poora dairy business ek jagah', how_sub: 'Gaon ke milk collection center se lekar shahar ke doorstep delivery tak smooth workflow.',
    use1_t: 'Milk Collection &amp; FAT/SNF', use1_d: 'Subah-shaam shift entry, auto rate calculation aur farmer slips.',
    use2_t: 'Buyer Shop &amp; Subscriptions', use2_d: 'Daily doodh, ghee, paneer store with Prepaid Wallet &amp; UPI payments.',
    use3_t: 'Rider Routing &amp; COD Ledger', use3_d: 'Live delivery updates aur rider cash handover ka poora hisab.',
    use4_t: 'Accounting, GST &amp; Payouts', use4_d: 'Customer khata, expenses aur scheduled farmer payments.',
    form_title: 'Contact Us / Request Free Demo', form_sub: 'Details submit karein — aapki inquiry seedha hamare cloud desk par save hogi.',
    lbl_name: 'Naam *', lbl_phone: 'Phone (10 digits) *', lbl_biz: 'Dairy / Business Name', lbl_plan: 'Interested Plan', lbl_msg: 'Message',
    btn_submit: 'Send Inquiry', btn_wa_chat: 'WhatsApp par Baat Karein',
    plan_eye: 'Pricing Plans', plan_title: 'Plans Jo Aapke Business Par Fit Hon', plan_sub: 'Live demo dekhne ke baad decide karein. Neeche sample pricing di gayi hai.',
    team_eye: 'Leadership', team_title: 'CEO &amp; Operations Manager', team_sub: 'Fastgrow leadership team se seedha connect karein.',
    lock_note: 'Protected — Editable only via Profile Admin (Server Passcode Locked)'
  },
  en: {
    nav_products: 'Products', nav_how: 'How It Works', nav_plans: 'Pricing', nav_team: 'Leadership', nav_contact: 'Contact',
    btn_admin: 'Profile Admin',
    hero_badge: 'Fastgrow.online • Official Suite',
    hero_title: 'Complete Dairy ERP &amp; Online Store Suite',
    hero_sub: 'Milk collection, FAT/SNF billing, farmer payouts, buyer shop, and rider delivery — unified on one clean mobile-first platform.',
    cta_demo: 'Request Free Demo', cta_products: 'Explore Products',
    m1_l: 'Core Portals', m2_l: 'Mobile-First', m3_l: 'Dairy Ready',
    prod_eye: 'Product Showcase', prod_title: 'Fastgrow Software Suite', prod_sub: 'Purpose-built modules for every stage of your dairy operations.',
    flt_all: 'All', flt_live: 'Live', flt_soon: 'Coming Soon',
    how_eye: 'Built For', how_title: 'Your entire dairy business in one place', how_sub: 'Streamlined workflows from rural milk centers to doorstep delivery brands.',
    use1_t: 'Milk Collection &amp; FAT/SNF', use1_d: 'Morning/evening shift entry, auto pricing, and farmer slips.',
    use2_t: 'Buyer Shop &amp; Subscriptions', use2_d: 'Daily milk, ghee, and paneer store with Prepaid Wallet &amp; UPI payments.',
    use3_t: 'Rider Routing &amp; COD Ledger', use3_d: 'Live delivery stage updates and daily cash handover tracking.',
    use4_t: 'Accounting, GST &amp; Payouts', use4_d: 'Customer khata ledger, expenses, and scheduled farmer payouts.',
    form_title: 'Contact Us / Request Free Demo', form_sub: 'Submit your details — inquiries are saved directly to our cloud desk.',
    lbl_name: 'Name *', lbl_phone: 'Phone (10 digits) *', lbl_biz: 'Dairy / Business Name', lbl_plan: 'Interested Plan', lbl_msg: 'Message',
    btn_submit: 'Send Inquiry', btn_wa_chat: 'Chat on WhatsApp',
    plan_eye: 'Pricing Plans', plan_title: 'Plans That Fit Your Business', plan_sub: 'Decide after a live demo. Sample pricing shown below.',
    team_eye: 'Leadership', team_title: 'CEO &amp; Operations Manager', team_sub: 'Connect directly with the Fastgrow leadership team.',
    lock_note: 'Protected — Editable only via Profile Admin (Server Passcode Locked)'
  }
};

let state = loadState();
let adminUnlocked = false;
let sessionPasscodeHash = '';
let sessionAdminInfo = null;
let cloudSyncStatus = 'local'; // 'local' | 'synced' | 'error'
let activeAdminTab = 'software';
let editingSoftwareId = null;

function getCompanyGsUrl() {
  try {
    const saved = localStorage.getItem(COMPANY_GS_URL_KEY);
    if (saved && /^https:\/\/script\.google\.com\//i.test(saved.trim())) return saved.trim();
  } catch (e) {}
  if (typeof DEFAULT_GS_URL === 'string' && DEFAULT_GS_URL.trim()) return DEFAULT_GS_URL.trim();
  return '';
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_DATA));
    const parsed = JSON.parse(raw);
    return mergeProfileState(parsed);
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function mergeProfileState(incoming, keepLeads) {
  const base = JSON.parse(JSON.stringify(DEFAULT_DATA));
  if (!incoming || typeof incoming !== 'object') return base;
  const merged = Object.assign(base, incoming);
  merged.company = Object.assign({}, DEFAULT_DATA.company, incoming.company || {});
  merged.leadership = {
    ceo: Object.assign({}, DEFAULT_DATA.leadership.ceo, (incoming.leadership && incoming.leadership.ceo) || {}),
    manager: Object.assign({}, DEFAULT_DATA.leadership.manager, (incoming.leadership && incoming.leadership.manager) || {})
  };
  merged.policies = Object.assign({}, DEFAULT_POLICIES, incoming.policies || {});
  if (Array.isArray(incoming.software) && incoming.software.length) merged.software = incoming.software;
  if (Array.isArray(incoming.plans) && incoming.plans.length) merged.plans = incoming.plans;
  merged.leads = Array.isArray(keepLeads) ? keepLeads : (Array.isArray(incoming.leads) ? incoming.leads : []);
  delete merged.pin; // Never store plaintext PIN in state
  return merged;
}

function saveLocalCache() {
  try {
    const toStore = {
      lang: state.lang,
      billing: state.billing,
      filter: state.filter,
      company: state.company,
      software: state.software,
      plans: state.plans,
      leadership: state.leadership,
      policies: state.policies
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
  } catch (e) {}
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
  if (!raw) return '#contact';
  if (raw.startsWith('#') || raw.startsWith('/')) return raw;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (allowDataImage && /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(raw)) return raw;
  return '#contact';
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
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; }, 2800);
  setTimeout(() => el.remove(), 3200);
}

/* ---------- CLOUD SYNC API ---------- */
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
      const keepFilter = state.filter;
      const keepLeads = state.leads;
      state = mergeProfileState(data.profile, keepLeads);
      state.lang = keepLang;
      state.billing = keepBilling;
      state.filter = keepFilter;
      cloudSyncStatus = 'synced';
      saveLocalCache();
      renderAll();
      updateSyncBadge();
    }
  } catch (err) {
    cloudSyncStatus = 'error';
    updateSyncBadge();
  }
}

async function pushProfileToCloud() {
  saveLocalCache();
  const gsUrl = getCompanyGsUrl();
  if (!gsUrl || !sessionPasscodeHash) return { status: 'local' };
  cloudSyncStatus = 'saving';
  updateSyncBadge();
  try {
    const payload = {
      action: 'saveCompanyProfile',
      passcodeHash: sessionPasscodeHash,
      profile: {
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

/* ---------- LANGUAGE ---------- */
function applyLang() {
  const dict = I18N[state.lang] || I18N.hi;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });
  const hiBtn = document.getElementById('langHi');
  const enBtn = document.getElementById('langEn');
  if (hiBtn) hiBtn.classList.toggle('active', state.lang === 'hi');
  if (enBtn) enBtn.classList.toggle('active', state.lang === 'en');
}

function setLang(lang) {
  state.lang = lang;
  saveLocalCache();
  applyLang();
  renderAll();
}

function toggleMobileMenu(open) {
  const drawer = document.getElementById('mobileDrawer');
  if (drawer) drawer.classList.toggle('open', open);
}

/* ---------- HERO PREVIEW TABS ---------- */
function setPreviewTab(tab, btn) {
  document.querySelectorAll('.ptab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const body = document.getElementById('previewBody');
  if (!body) return;
  if (tab === 'erp') {
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="font-size:12.5px;">Today's Dairy Summary</strong>
        <span class="status-pill st-ok">● Live Sync</span>
      </div>
      <div class="mini-grid">
        <div class="mini-stat"><div class="l">Milk Collected</div><div class="v tabular">1,420 L</div></div>
        <div class="mini-stat"><div class="l">Avg FAT / SNF</div><div class="v tabular" style="color:var(--blue);">4.6 / 8.5</div></div>
        <div class="mini-stat"><div class="l">Daily Sales</div><div class="v tabular" style="color:var(--green);">₹86,400</div></div>
      </div>
      <div class="mini-rows">
        <div class="mini-row"><span><strong>Shift: Morning</strong> • 64 Farmers</span><span class="status-pill st-ok">Payout Ready</span></div>
        <div class="mini-row"><span><strong>Monthly Khata</strong> • Auto GST Ledger</span><span class="tabular" style="font-weight:700;color:var(--blue);">100% Synced</span></div>
        <div class="mini-row"><span><strong>Stock:</strong> Cow Milk, Ghee, Paneer</span><span style="color:var(--muted);">Updated Live</span></div>
      </div>`;
  } else if (tab === 'shop') {
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="font-size:12.5px;">fastgrow.online/shop/</strong>
        <span class="status-pill st-ok">● Store Open</span>
      </div>
      <div class="mini-grid">
        <div class="mini-stat"><div class="l">Active Subs</div><div class="v tabular">312</div></div>
        <div class="mini-stat"><div class="l">Today Orders</div><div class="v tabular" style="color:var(--blue);">184</div></div>
        <div class="mini-stat"><div class="l">UPI / Wallet</div><div class="v tabular" style="color:var(--green);">₹42,950</div></div>
      </div>
      <div class="mini-rows">
        <div class="mini-row"><span><strong>A2 Gir Cow Milk (1L)</strong> • Daily Sub</span><span class="tabular" style="font-weight:700;">₹75 / day</span></div>
        <div class="mini-row"><span><strong>Desi Bilona Ghee (500ml)</strong></span><span class="status-pill st-ok">UPI Paid</span></div>
        <div class="mini-row"><span><strong>Fresh Malai Paneer (250g)</strong></span><span style="color:var(--muted);">Morning Slot</span></div>
      </div>`;
  } else {
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="font-size:12.5px;">Morning Delivery Routes</strong>
        <span class="status-pill st-warn">● 6 Riders Active</span>
      </div>
      <div class="mini-grid">
        <div class="mini-stat"><div class="l">Delivered</div><div class="v tabular" style="color:var(--green);">168 / 184</div></div>
        <div class="mini-stat"><div class="l">Pending</div><div class="v tabular">16</div></div>
        <div class="mini-stat"><div class="l">COD Collected</div><div class="v tabular" style="color:var(--blue);">₹11,240</div></div>
      </div>
      <div class="mini-rows">
        <div class="mini-row"><span><strong>Route A — Central Zone</strong></span><span class="status-pill st-ok">96% Done</span></div>
        <div class="mini-row"><span><strong>Route B — North Sector</strong></span><span class="status-pill st-warn">In Transit</span></div>
        <div class="mini-row"><span><strong>Admin Cash Handover</strong></span><span style="color:var(--muted);">Evening Tally</span></div>
      </div>`;
  }
}

/* ---------- RENDER ALL ---------- */
function renderAll() {
  const ticker = document.getElementById('tickerBar');
  if (ticker) ticker.textContent = state.company.ticker;
  const fMeta = document.getElementById('footerMeta');
  if (fMeta) fMeta.textContent = `${state.company.name} • ${state.company.email} • ${state.company.phone}`;

  const waUrl = `https://wa.me/${cleanDigits(state.company.whatsapp)}?text=${encodeURIComponent('Hi Fastgrow team, I want a free demo of Dairy Mitra ERP & Buyer Shop.')}`;
  const waBtn = document.getElementById('waDirectBtn');
  if (waBtn) waBtn.href = waUrl;

  const cPhone = document.getElementById('contactPhone');
  const cEmail = document.getElementById('contactEmail');
  const cAddr = document.getElementById('contactAddress');
  if (cPhone) cPhone.textContent = state.company.phone;
  if (cEmail) cEmail.textContent = state.company.email;
  if (cAddr) cAddr.textContent = state.company.address;

  const mSw = document.getElementById('metricSoftwareCount');
  if (mSw) mSw.textContent = state.software.length;

  renderProducts();
  renderPlans();
  renderLeadership();
  updatePlanDropdown();
  updateLeadBadge();
  applyLang();
}

/* ---------- PRODUCTS ---------- */
function setProdFilter(f, btn) {
  state.filter = f;
  document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const items = state.software.filter(s => {
    if (state.filter === 'live') return s.status === 'Live';
    if (state.filter === 'soon') return s.status !== 'Live';
    return true;
  });

  let html = items.map(sw => {
    const isLive = sw.status === 'Live';
    const badgeClass = isLive ? 'b-live' : 'b-soon';
    const safeUrl = safeHttpUrl(sw.url, false);
    const isExternal = safeUrl.startsWith('http');
    const safePhoto = sw.photo ? safeHttpUrl(sw.photo, true) : '';
    const thumb = (safePhoto && safePhoto !== '#contact')
      ? `<img src="${escHtml(safePhoto)}" alt="${escHtml(sw.name)}" />`
      : `<div class="thumb-placeholder">
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3M7 9h4M7 13h10"/></svg>
           <span>${escHtml(sw.category)}</span>
         </div>`;

    const feats = (sw.features || []).slice(0, 3).map(f => `<li>${escHtml(f)}</li>`).join('');
    return `
      <article class="card">
        <div class="card-thumb">
          ${thumb}
          <div class="badge-row">
            <span class="badge ${badgeClass}">${escHtml(sw.status)}</span>
            ${sw.featured ? '<span class="badge b-feat">Featured</span>' : ''}
          </div>
        </div>
        <div class="card-body">
          <div class="card-cat">${escHtml(sw.category)}</div>
          <h3 class="card-title">${escHtml(sw.name)}</h3>
          <p class="card-desc">${escHtml(sw.summary)}</p>
          <ul class="feat-list">${feats}</ul>
          <div class="card-foot">
            <a class="btn btn-sm ${isLive ? 'btn-blue' : 'btn-outline'}" href="${escHtml(safeUrl)}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}>
              ${isLive ? 'Open Portal ↗' : 'Early Access'}
            </a>
            <button type="button" class="btn btn-sm btn-outline" onclick="openSoftwareDetails('${escHtml(sw.id)}')">View Details</button>
          </div>
        </div>
      </article>`;
  }).join('');

  // Security & UX Hygiene: Show "+ Add Future Software" card ONLY when Profile Admin is unlocked
  if (adminUnlocked) {
    html += `
      <div class="add-slot" onclick="openAdminModal('software')">
        <div class="plus">+</div>
        <strong>Add Future Software</strong>
        <span style="font-size:12px;">Profile Admin unlocked — click to add a new portal or module</span>
      </div>`;
  }
  grid.innerHTML = html;
}

function openSoftwareDetails(id) {
  const sw = state.software.find(s => s.id === id);
  if (!sw) return;
  const safeUrl = safeHttpUrl(sw.url, false);
  const isExternal = safeUrl.startsWith('http');
  const safePhoto = sw.photo ? safeHttpUrl(sw.photo, true) : '';
  document.getElementById('infoModalTitle').textContent = sw.name;
  document.getElementById('infoModalBody').innerHTML = `
    ${(safePhoto && safePhoto !== '#contact') ? `<img src="${escHtml(safePhoto)}" alt="${escHtml(sw.name)}" style="width:100%;max-height:220px;object-fit:cover;border-radius:10px;margin-bottom:12px;border:1px solid var(--line);" />` : ''}
    <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
      <span class="badge ${sw.status === 'Live' ? 'b-live' : 'b-soon'}">${escHtml(sw.status)}</span>
      <span class="badge" style="background:#f1f5f9;color:var(--ink);">${escHtml(sw.category)}</span>
    </div>
    <p style="font-size:13.5px;color:var(--muted);margin-bottom:12px;">${escHtml(sw.summary)}</p>
    <strong style="font-size:12.5px;display:block;margin-bottom:6px;">Key Capabilities:</strong>
    <ul class="feat-list" style="margin-bottom:16px;">${(sw.features || []).map(f => `<li>${escHtml(f)}</li>`).join('')}</ul>
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <a class="btn btn-blue" href="${escHtml(safeUrl)}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''} onclick="closeModal('infoModal')">Open ${escHtml(sw.urlLabel || 'Portal')} ↗</a>
      <button type="button" class="btn btn-outline" onclick="closeModal('infoModal');selectPlanForContact('${escHtml(sw.name)}');">Request Demo</button>
    </div>`;
  openModal('infoModal');
}

/* ---------- PRICING PLANS ---------- */
function setBilling(mode) {
  state.billing = mode;
  document.getElementById('billMonthly').classList.toggle('active', mode === 'monthly');
  document.getElementById('billYearly').classList.toggle('active', mode === 'yearly');
  renderPlans();
}

function renderPlans() {
  const grid = document.getElementById('planGrid');
  if (!grid) return;
  const isYearly = state.billing === 'yearly';
  grid.innerHTML = state.plans.map(p => {
    const price = isYearly ? p.yearly : p.monthly;
    return `
      <div class="plan-card ${p.popular ? 'popular' : ''}">
        <div class="plan-tag">${escHtml(p.tag)}</div>
        <div class="plan-name">${escHtml(p.name)}</div>
        <div class="plan-price tabular">₹${Number(price || 0).toLocaleString('en-IN')}<span>/month${isYearly ? ' (billed yearly)' : ''}</span></div>
        <ul class="feat-list" style="margin-bottom:18px;">
          ${(p.features || []).map(f => `<li>${escHtml(f)}</li>`).join('')}
        </ul>
        <button type="button" class="btn ${p.popular ? 'btn-blue' : 'btn-outline'}" style="width:100%;" onclick="selectPlanForContact('${escHtml(p.name)}')">
          Request Demo
        </button>
      </div>`;
  }).join('');
}

function updatePlanDropdown() {
  const sel = document.getElementById('leadPlan');
  if (!sel) return;
  sel.innerHTML = state.plans.map(p => `<option value="${escHtml(p.name)}">${escHtml(p.name)}</option>`).join('') +
    '<option value="Custom / Multi-Branch">Custom / Multi-Branch</option>';
}

function selectPlanForContact(planName) {
  const sel = document.getElementById('leadPlan');
  if (sel) {
    let found = false;
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === planName) { sel.selectedIndex = i; found = true; break; }
    }
    if (!found) {
      const opt = document.createElement('option');
      opt.value = planName; opt.textContent = planName;
      sel.appendChild(opt);
      sel.value = planName;
    }
  }
  const el = document.getElementById('contact');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
  const nm = document.getElementById('leadName');
  if (nm) nm.focus();
}

/* ---------- LEADERSHIP ---------- */
function silhouetteSvg(color1, color2) {
  return `<svg viewBox="0 0 80 80" width="80" height="80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="80" height="80" rx="40" fill="${color1}"/>
    <circle cx="40" cy="31" r="13" fill="${color2}"/>
    <path d="M18 68C20.5 54 29 48 40 48C51 48 59.5 54 62 68" fill="${color2}"/>
  </svg>`;
}

function renderLeadership() {
  const grid = document.getElementById('teamGrid');
  if (!grid) return;
  const people = [
    { key: 'ceo', data: state.leadership.ceo, c1: '#e0ecfa', c2: '#1864b8' },
    { key: 'manager', data: state.leadership.manager, c1: '#e0f7ed', c2: '#19b376' }
  ];
  grid.innerHTML = people.map(item => {
    const p = item.data;
    const safePhoto = p.photo ? safeHttpUrl(p.photo, true) : '';
    const avatar = (safePhoto && safePhoto !== '#contact')
      ? `<img src="${escHtml(safePhoto)}" alt="${escHtml(p.name)}" />`
      : silhouetteSvg(item.c1, item.c2);
    const waLink = `https://wa.me/${cleanDigits(p.phone)}?text=${encodeURIComponent('Hello ' + p.name + ', reaching out from Fastgrow.online.')}`;
    return `
      <div class="team-card">
        <div class="avatar">${avatar}</div>
        <div>
          <div class="team-role">${escHtml(p.role)}</div>
          <div class="team-name">${escHtml(p.name)}</div>
          <p class="team-bio">${escHtml(p.bio)}</p>
          <div class="team-links">
            <a class="chip-link" href="tel:${escHtml(p.phone)}">📞 ${escHtml(p.phone)}</a>
            <a class="chip-link" href="mailto:${escHtml(p.email)}">✉️ ${escHtml(p.email)}</a>
            <a class="chip-link" href="${escHtml(waLink)}" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
          </div>
          <div class="lock-note">
            🔒 <span data-i18n="lock_note">${(I18N[state.lang] || I18N.hi).lock_note}</span>
          </div>
        </div>
      </div>`;
  }).join('');
}

/* ---------- CONTACT / LEAD CAPTURE ---------- */
async function submitLead(e) {
  e.preventDefault();
  const name = document.getElementById('leadName').value.trim();
  const phone = cleanDigits(document.getElementById('leadPhone').value);
  const biz = document.getElementById('leadBiz').value.trim();
  const plan = document.getElementById('leadPlan').value;
  const msg = document.getElementById('leadMsg').value.trim();

  if (!name || phone.length < 10) {
    toast('Kripya sahi naam aur 10-digit phone number daalein.');
    return;
  }
  const lead = {
    id: 'LD-' + Date.now(),
    date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    name, phone, biz: biz || '—', plan, msg: msg || '—', status: 'New'
  };

  const gsUrl = getCompanyGsUrl();
  if (gsUrl) {
    try {
      const res = await fetch(gsUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'submitCompanyLead', lead })
      });
      const data = await res.json();
      if (data && data.status === 'success') {
        toast('Dhanyavaad! Aapki inquiry safely submit ho gayi hai.');
      } else {
        toast('Inquiry submitted! Hamari team jald contact karegi.');
      }
    } catch (err) {
      toast('Inquiry noted! Network slow hone par WhatsApp par bhi ping kar sakte hain.');
    }
  } else {
    toast('Dhanyavaad! Aapki inquiry save ho gayi hai.');
  }

  state.leads.unshift(lead);
  updateLeadBadge();
  document.getElementById('leadForm').reset();
  updatePlanDropdown();
}

function updateLeadBadge() {
  const badge = document.getElementById('leadCountBadge');
  if (!badge) return;
  const newCount = (state.leads || []).filter(l => l.status === 'New').length;
  badge.textContent = newCount || (state.leads || []).length;
}

/* ---------- FOOTER INFO / LEGAL MODALS ---------- */
function openInfoModal(title) {
  document.getElementById('infoModalTitle').textContent = title;
  const policyText = (state.policies && state.policies[title]) || DEFAULT_POLICIES[title] || 'Details managed via Fastgrow Profile Admin.';
  document.getElementById('infoModalBody').innerHTML = `
    <p style="font-size:13.5px;color:var(--ink);line-height:1.7;margin-bottom:14px;white-space:pre-line;">${escHtml(policyText)}</p>
    <div style="font-size:12px;color:var(--muted);padding-top:10px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      <span><strong>Fastgrow.online</strong> • ${escHtml(state.company.email)} • ${escHtml(state.company.phone)}</span>
      ${adminUnlocked ? `<button type="button" class="btn btn-xs btn-outline" onclick="closeModal('infoModal');openAdminModal('policies');">Edit in Profile Admin</button>` : ''}
    </div>`;
  openModal('infoModal');
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal('infoModal');
    closeModal('adminModal');
    toggleMobileMenu(false);
  }
});

/* ---------- PROFILE ADMIN (SERVER SHA-256 VERIFIED) ---------- */
function openAdminModal(targetTab) {
  if (targetTab) activeAdminTab = targetTab;
  openModal('adminModal');
  if (adminUnlocked) {
    document.getElementById('pinBox').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    updateSyncBadge();
    switchAdminTab(activeAdminTab);
  } else {
    document.getElementById('pinBox').style.display = 'block';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('pinError').style.display = 'none';
    const inp = document.getElementById('pinInput');
    inp.value = '';
    setTimeout(() => inp.focus(), 60);
  }
}

async function verifyPin() {
  const inp = document.getElementById('pinInput');
  const errEl = document.getElementById('pinError');
  const btn = document.getElementById('pinSubmitBtn');
  const val = (inp.value || '').trim();
  if (!val) {
    errEl.textContent = 'Kripya apna Admin ERP Passcode daalein.';
    errEl.style.display = 'block';
    return;
  }
  const gsUrl = getCompanyGsUrl();
  if (!gsUrl) {
    errEl.textContent = 'Google Apps Script URL configured nahi hai.';
    errEl.style.display = 'block';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Verifying...';
  errEl.style.display = 'none';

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
      sessionAdminInfo = data.admin || { name: 'Admin', role: 'Owner' };
      if (data.profile && typeof data.profile === 'object') {
        state = mergeProfileState(data.profile, Array.isArray(data.leads) ? data.leads : state.leads);
      } else if (Array.isArray(data.leads)) {
        state.leads = data.leads;
      }
      cloudSyncStatus = 'synced';
      saveLocalCache();
      document.getElementById('pinBox').style.display = 'none';
      document.getElementById('adminPanel').style.display = 'block';
      renderAll();
      updateSyncBadge();
      switchAdminTab(activeAdminTab || 'software');
      toast('Profile Admin unlocked (' + (sessionAdminInfo.name || 'Admin') + ')');
    } else {
      errEl.textContent = (data && data.message) || 'Galat Passcode! Kripya sahi Admin ERP passcode daalein.';
      errEl.style.display = 'block';
      inp.value = '';
      inp.focus();
    }
  } catch (err) {
    errEl.textContent = 'Server se connect nahi ho paya. Internet ya Apps Script URL check karein.';
    errEl.style.display = 'block';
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
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.toggle('active', t.getAttribute('data-tab') === tab));
  const body = document.getElementById('adminTabBody');
  if (tab === 'software') renderAdminSoftware(body);
  else if (tab === 'leadership') renderAdminLeadership(body);
  else if (tab === 'company') renderAdminCompany(body);
  else if (tab === 'policies') renderAdminPolicies(body);
  else if (tab === 'leads') renderAdminLeads(body);
  else if (tab === 'security') renderAdminSecurity(body);
}

/* Image compression helper */
function compressImageFile(file, callback) {
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const maxDim = 680;
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
        else { w = Math.round(w * maxDim / h); h = maxDim; }
      }
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      callback(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

/* TAB 1: SOFTWARE & PHOTOS */
function renderAdminSoftware(body) {
  const sw = editingSoftwareId ? state.software.find(s => s.id === editingSoftwareId) : null;
  body.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr;gap:14px;">
      <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
          <strong style="font-size:13.5px;">${sw ? 'Edit Software: ' + escHtml(sw.name) : '+ Add New Software / Future Portal'}</strong>
          ${sw ? '<button type="button" class="btn btn-xs btn-outline" onclick="editingSoftwareId=null;switchAdminTab(\'software\');">Cancel Edit</button>' : ''}
        </div>
        <form id="swForm" onsubmit="saveSoftwareForm(event)">
          <div class="form-row">
            <div class="field"><label>Software Name *</label><input class="input" name="name" required value="${sw ? escHtml(sw.name) : ''}" placeholder="e.g. Dairy Mitra ERP" /></div>
            <div class="field"><label>Category</label><input class="input" name="category" value="${sw ? escHtml(sw.category) : 'Dairy Software'}" placeholder="Dairy ERP / E-Commerce / Logistics" /></div>
          </div>
          <div class="form-row">
            <div class="field"><label>Portal URL</label><input class="input" name="url" value="${sw ? escHtml(sw.url) : 'https://fastgrow.online/'}" placeholder="https://fastgrow.online/erp/" /></div>
            <div class="field"><label>URL Label (display)</label><input class="input" name="urlLabel" value="${sw ? escHtml(sw.urlLabel) : ''}" placeholder="fastgrow.online/erp/" /></div>
          </div>
          <div class="form-row">
            <div class="field">
              <label>Status</label>
              <select class="select" name="status">
                <option value="Live" ${!sw || sw.status === 'Live' ? 'selected' : ''}>Live</option>
                <option value="Coming Soon" ${sw && sw.status === 'Coming Soon' ? 'selected' : ''}>Coming Soon</option>
                <option value="Beta" ${sw && sw.status === 'Beta' ? 'selected' : ''}>Beta</option>
              </select>
            </div>
            <div class="field">
              <label>Featured Badge</label>
              <select class="select" name="featured">
                <option value="false" ${!sw || !sw.featured ? 'selected' : ''}>No</option>
                <option value="true" ${sw && sw.featured ? 'selected' : ''}>Yes (Featured)</option>
              </select>
            </div>
          </div>
          <div class="field"><label>Short Summary *</label><input class="input" name="summary" required value="${sw ? escHtml(sw.summary) : ''}" placeholder="1-2 line description" /></div>
          <div class="field"><label>Key Features (1 per line)</label><textarea class="textarea" name="features" placeholder="Feature 1&#10;Feature 2&#10;Feature 3">${sw ? escHtml((sw.features || []).join('\n')) : ''}</textarea></div>
          <div class="field">
            <label>Software Screenshot / Photo (Upload or Image URL)</label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <input type="file" accept="image/*" onchange="handleSwPhotoUpload(this)" style="font-size:12px;" />
              <input class="input" id="swPhotoUrl" name="photo" value="${sw ? escHtml(sw.photo || '') : ''}" placeholder="Or paste image URL (https://...)" style="flex:1;min-width:180px;" />
            </div>
          </div>
          <button type="submit" class="btn btn-blue btn-sm">${sw ? 'Update &amp; Sync to Sheet' : 'Add Software &amp; Sync'}</button>
        </form>
      </div>

      <div>
        <strong style="font-size:13px;display:block;margin-bottom:8px;">All Software Modules (${state.software.length})</strong>
        ${state.software.map(item => `
          <div class="admin-list-item">
            <div style="min-width:0;">
              <strong style="font-size:13px;">${escHtml(item.name)}</strong>
              <span class="badge ${item.status === 'Live' ? 'b-live' : 'b-soon'}" style="margin-left:6px;">${escHtml(item.status)}</span>
              <div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${escHtml(item.url)} • ${item.photo ? '📷 Photo set' : 'Default icon'}</div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <button type="button" class="btn btn-xs btn-outline" onclick="editingSoftwareId='${escHtml(item.id)}';switchAdminTab('software');">Edit</button>
              <button type="button" class="btn btn-xs btn-danger" onclick="deleteSoftware('${escHtml(item.id)}')">Delete</button>
            </div>
          </div>`).join('')}
      </div>
    </div>`;
}

function handleSwPhotoUpload(input) {
  if (!input.files || !input.files[0]) return;
  compressImageFile(input.files[0], dataUrl => {
    document.getElementById('swPhotoUrl').value = dataUrl;
    toast('Photo uploaded & compressed! Click Save to publish.');
  });
}

async function saveSoftwareForm(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const feats = String(fd.get('features') || '').split('\n').map(s => s.trim()).filter(Boolean);
  const obj = {
    id: editingSoftwareId || ('sw-' + Date.now()),
    name: String(fd.get('name') || '').trim(),
    category: String(fd.get('category') || 'Dairy Software').trim(),
    url: safeHttpUrl(String(fd.get('url') || '#contact').trim(), false),
    urlLabel: String(fd.get('urlLabel') || fd.get('url') || 'Portal').trim(),
    status: String(fd.get('status') || 'Live'),
    featured: fd.get('featured') === 'true',
    summary: String(fd.get('summary') || '').trim(),
    features: feats.length ? feats : ['Cloud synced dairy workflow'],
    photo: String(fd.get('photo') || '').trim()
  };
  if (editingSoftwareId) {
    const idx = state.software.findIndex(s => s.id === editingSoftwareId);
    if (idx >= 0) state.software[idx] = obj;
    editingSoftwareId = null;
  } else {
    state.software.push(obj);
  }
  renderAll();
  switchAdminTab('software');
  await pushProfileToCloud();
  toast('Software saved & synced to Google Sheet!');
}

async function deleteSoftware(id) {
  if (state.software.length <= 1) { toast('Kam se kam 1 software item rakhna zaroori hai.'); return; }
  state.software = state.software.filter(s => s.id !== id);
  if (editingSoftwareId === id) editingSoftwareId = null;
  renderAll();
  switchAdminTab('software');
  await pushProfileToCloud();
  toast('Software removed & synced.');
}

/* TAB 2: LEADERSHIP */
function renderAdminLeadership(body) {
  const c = state.leadership.ceo;
  const m = state.leadership.manager;
  body.innerHTML = `
    <form onsubmit="saveLeadershipForm(event)" style="display:grid;gap:14px;">
      <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;">
        <strong style="font-size:13.5px;display:block;margin-bottom:10px;color:var(--blue);">CEO Details</strong>
        <div class="form-row">
          <div class="field"><label>Name</label><input class="input" name="ceo_name" value="${escHtml(c.name)}" required /></div>
          <div class="field"><label>Title / Role</label><input class="input" name="ceo_role" value="${escHtml(c.role)}" required /></div>
        </div>
        <div class="form-row">
          <div class="field"><label>Phone</label><input class="input" name="ceo_phone" value="${escHtml(c.phone)}" /></div>
          <div class="field"><label>Email</label><input class="input" name="ceo_email" value="${escHtml(c.email)}" /></div>
        </div>
        <div class="field"><label>Bio</label><textarea class="textarea" name="ceo_bio">${escHtml(c.bio)}</textarea></div>
        <div class="field">
          <label>CEO Photo</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input type="file" accept="image/*" onchange="handleLeaderPhoto(this,'ceo')" style="font-size:12px;" />
            <input class="input" id="ceoPhotoInput" name="ceo_photo" value="${escHtml(c.photo || '')}" placeholder="Image URL or upload" style="flex:1;min-width:180px;" />
          </div>
        </div>
      </div>

      <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;">
        <strong style="font-size:13.5px;display:block;margin-bottom:10px;color:var(--green);">Operations Manager Details</strong>
        <div class="form-row">
          <div class="field"><label>Name</label><input class="input" name="mgr_name" value="${escHtml(m.name)}" required /></div>
          <div class="field"><label>Title / Role</label><input class="input" name="mgr_role" value="${escHtml(m.role)}" required /></div>
        </div>
        <div class="form-row">
          <div class="field"><label>Phone</label><input class="input" name="mgr_phone" value="${escHtml(m.phone)}" /></div>
          <div class="field"><label>Email</label><input class="input" name="mgr_email" value="${escHtml(m.email)}" /></div>
        </div>
        <div class="field"><label>Bio</label><textarea class="textarea" name="mgr_bio">${escHtml(m.bio)}</textarea></div>
        <div class="field">
          <label>Manager Photo</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input type="file" accept="image/*" onchange="handleLeaderPhoto(this,'mgr')" style="font-size:12px;" />
            <input class="input" id="mgrPhotoInput" name="mgr_photo" value="${escHtml(m.photo || '')}" placeholder="Image URL or upload" style="flex:1;min-width:180px;" />
          </div>
        </div>
      </div>
      <button type="submit" class="btn btn-blue">Save Leadership &amp; Sync to Sheet</button>
    </form>`;
}

function handleLeaderPhoto(input, key) {
  if (!input.files || !input.files[0]) return;
  compressImageFile(input.files[0], dataUrl => {
    document.getElementById(key === 'ceo' ? 'ceoPhotoInput' : 'mgrPhotoInput').value = dataUrl;
    toast('Leader photo ready! Click Save Leadership.');
  });
}

async function saveLeadershipForm(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  state.leadership.ceo = {
    name: String(fd.get('ceo_name') || '').trim(),
    role: String(fd.get('ceo_role') || '').trim(),
    phone: String(fd.get('ceo_phone') || '').trim(),
    email: String(fd.get('ceo_email') || '').trim(),
    bio: String(fd.get('ceo_bio') || '').trim(),
    photo: String(fd.get('ceo_photo') || '').trim()
  };
  state.leadership.manager = {
    name: String(fd.get('mgr_name') || '').trim(),
    role: String(fd.get('mgr_role') || '').trim(),
    phone: String(fd.get('mgr_phone') || '').trim(),
    email: String(fd.get('mgr_email') || '').trim(),
    bio: String(fd.get('mgr_bio') || '').trim(),
    photo: String(fd.get('mgr_photo') || '').trim()
  };
  renderAll();
  await pushProfileToCloud();
  toast('Leadership details saved & synced!');
}

/* TAB 3: COMPANY & PLANS */
function renderAdminCompany(body) {
  const co = state.company;
  body.innerHTML = `
    <form onsubmit="saveCompanyForm(event)" style="display:grid;gap:14px;">
      <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;">
        <strong style="font-size:13.5px;display:block;margin-bottom:10px;">Company Contact &amp; Top Ticker</strong>
        <div class="field"><label>Top Announcement Ticker</label><input class="input" name="ticker" value="${escHtml(co.ticker)}" /></div>
        <div class="form-row">
          <div class="field"><label>Support Phone</label><input class="input" name="phone" value="${escHtml(co.phone)}" /></div>
          <div class="field"><label>Support Email</label><input class="input" name="email" value="${escHtml(co.email)}" /></div>
        </div>
        <div class="form-row">
          <div class="field"><label>WhatsApp Number (with 91)</label><input class="input tabular" name="whatsapp" value="${escHtml(co.whatsapp)}" /></div>
          <div class="field"><label>Location / Address</label><input class="input" name="address" value="${escHtml(co.address)}" /></div>
        </div>
      </div>

      <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;">
        <strong style="font-size:13.5px;display:block;margin-bottom:10px;">Pricing Plans (₹ / month)</strong>
        ${state.plans.map((p, idx) => `
          <div style="border-bottom:1px solid var(--line);padding-bottom:10px;margin-bottom:10px;">
            <div class="form-row">
              <div class="field"><label>Plan ${idx + 1} Name</label><input class="input" name="p_name_${idx}" value="${escHtml(p.name)}" /></div>
              <div class="field"><label>Tagline</label><input class="input" name="p_tag_${idx}" value="${escHtml(p.tag)}" /></div>
            </div>
            <div class="form-row">
              <div class="field"><label>Monthly Price (₹)</label><input type="number" class="input tabular" name="p_mo_${idx}" value="${Number(p.monthly || 0)}" /></div>
              <div class="field"><label>Yearly Price (₹/mo)</label><input type="number" class="input tabular" name="p_yr_${idx}" value="${Number(p.yearly || 0)}" /></div>
            </div>
          </div>`).join('')}
      </div>
      <button type="submit" class="btn btn-blue">Save Company &amp; Plans</button>
    </form>`;
}

async function saveCompanyForm(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  state.company.ticker = String(fd.get('ticker') || '').trim();
  state.company.phone = String(fd.get('phone') || '').trim();
  state.company.email = String(fd.get('email') || '').trim();
  state.company.whatsapp = cleanDigits(fd.get('whatsapp')) || '919876543210';
  state.company.address = String(fd.get('address') || '').trim();

  state.plans.forEach((p, idx) => {
    p.name = String(fd.get('p_name_' + idx) || p.name).trim();
    p.tag = String(fd.get('p_tag_' + idx) || p.tag).trim();
    p.monthly = Number(fd.get('p_mo_' + idx)) || p.monthly;
    p.yearly = Number(fd.get('p_yr_' + idx)) || p.yearly;
  });
  renderAll();
  await pushProfileToCloud();
  toast('Company info & plans saved & synced!');
}

/* TAB 4: POLICIES & LEGAL (NEW IN V31.25.0) */
function renderAdminPolicies(body) {
  const keys = Object.keys(DEFAULT_POLICIES);
  body.innerHTML = `
    <form onsubmit="savePoliciesForm(event)">
      <div style="margin-bottom:10px;font-size:12.5px;color:var(--muted);">
        Yahan se Privacy Statement, Terms &amp; Conditions, About Us, Cookie Policy aur saare footer legal pages live update karein — changes seedha Google Sheet me sync honge.
      </div>
      ${keys.map((k, idx) => `
        <div class="policy-editor-card">
          <label for="pol_${idx}">${escHtml(k)}</label>
          <textarea class="textarea" id="pol_${idx}" name="pol_${idx}">${escHtml((state.policies && state.policies[k]) || DEFAULT_POLICIES[k])}</textarea>
        </div>
      `).join('')}
      <button type="submit" class="btn btn-blue" style="margin-top:6px;">Save All Policies &amp; Sync to Sheet</button>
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
  if (!state.leads.length) {
    body.innerHTML = `<div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:28px;text-align:center;color:var(--muted);font-size:13px;">
      Abhi koi demo inquiry nahi aayi hai. Website par Contact Form submit hote hi yahan (aur Google Sheet <strong>Company_Leads</strong> tab me) dikhengi.
    </div>`;
    return;
  }
  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
      <strong style="font-size:13px;">Total Inquiries: ${state.leads.length}</strong>
      <button type="button" class="btn btn-xs btn-outline" onclick="exportLeadsCsv()">⬇ Export Leads CSV</button>
    </div>
    ${state.leads.map(l => `
      <div class="admin-list-item" style="align-items:flex-start;">
        <div style="min-width:0;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong style="font-size:13px;">${escHtml(l.name)}</strong>
            <span class="status-pill ${l.status === 'New' ? 'st-warn' : 'st-ok'}">${escHtml(l.status)}</span>
            <span style="font-size:11px;color:var(--muted);">${escHtml(l.date)}</span>
          </div>
          <div style="font-size:12px;color:var(--ink);margin-top:3px;">📞 <span class="tabular">${escHtml(l.phone)}</span> • 🏢 ${escHtml(l.biz)} • 📦 ${escHtml(l.plan)}</div>
          <div style="font-size:12px;color:var(--muted);margin-top:2px;">${escHtml(l.msg)}</div>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;flex-wrap:wrap;">
          <button type="button" class="btn btn-xs btn-outline" onclick="toggleLeadStatus('${escHtml(l.id)}')">${l.status === 'New' ? 'Mark Contacted' : 'Mark New'}</button>
          <button type="button" class="btn btn-xs btn-danger" onclick="deleteLead('${escHtml(l.id)}')">Delete</button>
        </div>
      </div>`).join('')}`;
}

async function toggleLeadStatus(id) {
  const l = state.leads.find(x => x.id === id);
  if (!l) return;
  l.status = l.status === 'New' ? 'Contacted' : 'New';
  updateLeadBadge();
  switchAdminTab('leads');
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
  switchAdminTab('leads');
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
  const rows = [['Date', 'Name', 'Phone', 'Business', 'Plan', 'Status', 'Message']];
  state.leads.forEach(l => rows.push([l.date, l.name, l.phone, l.biz, l.plan, l.status, l.msg]));
  const csv = rows.map(r => r.map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fastgrow-leads.csv';
  a.click();
}

/* TAB 6: SECURITY & DATA */
function renderAdminSecurity(body) {
  body.innerHTML = `
    <div style="display:grid;gap:14px;">
      <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;">
        <strong style="font-size:13.5px;display:block;margin-bottom:6px;">🔐 Centralized Passcode Security</strong>
        <p style="font-size:12.5px;color:var(--muted);line-height:1.6;margin-bottom:10px;">
          Profile Admin uses your <strong>Admin ERP SHA-256 Passcode</strong> verified directly on Google Apps Script (with 5-attempt / 15-minute lockout and Security Audit Log). No PIN is ever stored in the browser.
        </p>
        <a class="btn btn-xs btn-blue" href="erp/" target="_blank" rel="noopener noreferrer">Manage Passcodes in Admin ERP (/erp/) ↗</a>
      </div>

      <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;">
        <strong style="font-size:13.5px;display:block;margin-bottom:8px;">☁️ Cloud Sync &amp; Backup</strong>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm btn-blue" onclick="pushProfileToCloud().then(()=>toast('Synced to Google Sheet!'))">☁️ Force Sync Now</button>
          <button type="button" class="btn btn-sm btn-outline" onclick="exportBackupJson()">⬇ Export Backup JSON</button>
          <label class="btn btn-sm btn-outline" style="cursor:pointer;">
            ⬆ Import Backup JSON
            <input type="file" accept="application/json" style="display:none;" onchange="importBackupJson(this)" />
          </label>
          <button type="button" class="btn btn-sm btn-danger" onclick="resetDemoData()">Reset Defaults</button>
        </div>
      </div>
    </div>`;
}

function exportBackupJson() {
  const backup = {
    company: state.company,
    software: state.software,
    plans: state.plans,
    leadership: state.leadership,
    policies: state.policies
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fastgrow-company-profile-backup.json';
  a.click();
}

function importBackupJson(input) {
  if (!input.files || !input.files[0]) return;
  const reader = new FileReader();
  reader.onload = async e => {
    try {
      const parsed = JSON.parse(e.target.result);
      state = mergeProfileState(parsed, state.leads);
      renderAll();
      await pushProfileToCloud();
      toast('Backup imported & synced to Google Sheet!');
    } catch (err) {
      toast('Invalid JSON file.');
    }
  };
  reader.readAsText(input.files[0]);
}

async function resetDemoData() {
  state = mergeProfileState(DEFAULT_DATA, state.leads);
  renderAll();
  await pushProfileToCloud();
  switchAdminTab('software');
  toast('Company Profile defaults restored & synced.');
}

/* INIT */
setPreviewTab('erp');
renderAll();
syncPublicProfileFromCloud();

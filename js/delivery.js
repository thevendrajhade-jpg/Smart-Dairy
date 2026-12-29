// ============================================================================
// DAIRY MITRA DELIVERY BOY PORTAL (V30.0)
// Separate Phone + PIN Login • Active/Silent Mode • COD Deposit • Smart Map
// ============================================================================

const RIDER_SESSION_KEY = "dairy_rider_session_v30";
let riderSession = null;   // { phone, pin }
let riderProfile = null;   // { id, name, phone, role, routeName, riderStatus }
let riderStore = { dairyName: "Dairy Mitra Fresh", contactPhone: "", storeAddress: "" };
let riderOrders = [];
let riderDeposits = [];
let riderServiceLocations = [];
let filterOrderType = "ALL";
let filterDatePreset = "all";
let currentDueCodOrders = [];
let currentDueCodAmount = 0;

function safeGetStore(k) {
  try { return localStorage.getItem(k); } catch (e) { return null; }
}
function safeSetStore(k, v) {
  try { localStorage.setItem(k, v); } catch (e) {}
}
function safeDelStore(k) {
  try { localStorage.removeItem(k); } catch (e) {}
}

function getApiUrl() {
  try {
    if (typeof getSyncConfig === "function") {
      const cfg = getSyncConfig();
      if (cfg && cfg.url) return cfg.url;
    }
  } catch (e) {}
  return typeof DEFAULT_GS_URL !== "undefined" ? DEFAULT_GS_URL : "";
}

function escHtml(s) {
  return String(s === undefined || s === null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showRiderToast(msg) {
  const el = document.getElementById("riderToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window._riderToastTimer);
  window._riderToastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

function isCodOrder(o) {
  const pm = String((o && o.paymentMode) || "").toLowerCase();
  return pm.includes("cod") || pm.includes("cash");
}

function getSmartMapUrl(o) {
  const gps = String((o && o.gpsLink) || "").trim();
  if (gps && (gps.startsWith("http://") || gps.startsWith("https://"))) return gps;
  const addr = String((o && o.address) || "").trim();
  if (addr) return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(addr);
  return "";
}

function parseOrderItems(o) {
  try {
    const arr = typeof o.itemsJson === "string" ? JSON.parse(o.itemsJson || "[]") : (o.itemsJson || []);
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function getDepositStatusMap() {
  const map = {};
  riderDeposits.forEach(d => {
    map[String(d.id)] = String(d.status || "Pending");
  });
  return map;
}

async function fetchRiderData(phone, pin) {
  const apiUrl = getApiUrl();
  if (!apiUrl) throw new Error("Google Sheet Web App URL is not configured in config.js.");
  const url = `${apiUrl}?action=getRiderData&phone=${encodeURIComponent(phone)}&pin=${encodeURIComponent(pin)}&_t=${Date.now()}`;
  const res = await fetch(url, { cache: "no-store" });
  const json = await res.json();
  if (json.status !== "success") {
    throw new Error(json.message || "Login failed.");
  }
  return json;
}

async function postRiderAction(payload) {
  const apiUrl = getApiUrl();
  if (!apiUrl) throw new Error("Google Sheet Web App URL is not configured.");
  const offlineSafeActions = ["updateDeliveryStage", "setRiderMode"];
  const canQueueOffline = offlineSafeActions.includes(String(payload && payload.action || ""));
  const opId = (payload && payload.orderId && payload.deliveryStage)
    ? ("deliv_" + String(payload.orderId) + "_" + String(payload.deliveryStage).replace(/\s+/g, "_"))
    : ("deliv_" + String((payload && payload.action) || "act") + "_" + Date.now());
  const enrichedPayload = Object.assign({}, payload, { opId });

  if (canQueueOffline && typeof navigator !== "undefined" && navigator.onLine === false && window.FastgrowOfflineVault && window.FastgrowOfflineVault.isUnlocked("delivery")) {
    await window.FastgrowOfflineVault.enqueue("delivery", enrichedPayload.action, enrichedPayload, opId);
    showRiderToast("🟠 Offline: Saved encrypted — auto-sync when 4G returns!");
    return { status: "success", queuedOffline: true };
  }
  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      body: JSON.stringify(enrichedPayload)
    });
    const json = await res.json();
    if (json.status !== "success") {
      throw new Error(json.message || "Action failed.");
    }
    return json;
  } catch (err) {
    if (canQueueOffline && window.FastgrowOfflineVault && window.FastgrowOfflineVault.isUnlocked("delivery")) {
      await window.FastgrowOfflineVault.enqueue("delivery", enrichedPayload.action, enrichedPayload, opId);
      showRiderToast("🟠 Network slow/offline: Saved encrypted in Vault (auto-sync on reconnect)!");
      return { status: "success", queuedOffline: true };
    }
    throw err;
  }
}

async function handleRiderLogin(e) {
  e.preventDefault();
  const phone = (document.getElementById("loginPhone")?.value || "").replace(/\D/g, "").slice(-10);
  const pin = (document.getElementById("loginPin")?.value || "").trim();
  const errEl = document.getElementById("loginError");
  const btn = document.getElementById("loginSubmitBtn");
  if (errEl) { errEl.style.display = "none"; errEl.textContent = ""; }
  if (!/^\d{10}$/.test(phone) || !/^\d{4}$/.test(pin)) {
    if (errEl) { errEl.textContent = "Enter valid 10-digit mobile number & 4-digit PIN."; errEl.style.display = "block"; }
    return;
  }
  if (btn) { btn.disabled = true; btn.textContent = "⏳ Logging in..."; }
  try {
    const data = await fetchRiderData(phone, pin);
    riderSession = { phone, pin };
    safeSetStore(RIDER_SESSION_KEY, JSON.stringify(riderSession));
    applyRiderPayload(data);
    showPortalScreen();
    showRiderToast("Welcome, " + (riderProfile.name || "Rider") + "!");
  } catch (err) {
    if (errEl) { errEl.textContent = err.message || "Unable to login."; errEl.style.display = "block"; }
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = "🔐 Login to Route"; }
  }
}

function normalizeRiderRouteLabel(val) {
  const s = String(val || "").trim();
  if (!s || s.toLowerCase() === "all" || s.toLowerCase() === "all areas") return "All Areas";
  return s;
}

function applyRiderPayload(data) {
  riderProfile = data.rider || {};
  riderStore = data.store || riderStore;
  riderOrders = Array.isArray(data.orders) ? data.orders : [];
  riderDeposits = Array.isArray(data.deposits) ? data.deposits : [];
  riderServiceLocations = Array.isArray(data.serviceLocations) ? data.serviceLocations : [];
  populateRouteFilter();
  updateHeaderUi();
  renderRiderDashboard();
  if (window.FastgrowOfflineVault && riderSession && riderSession.phone && riderSession.pin) {
    window.FastgrowOfflineVault.unlock(riderSession.phone + ":" + riderSession.pin, "delivery").then(function(ok) {
      if (ok) {
        window.FastgrowOfflineVault.saveEncryptedCache("rider_snapshot", data, "delivery");
        window.FastgrowOfflineVault.flushQueue("delivery");
      }
    });
  }
}

function showPortalScreen() {
  const login = document.getElementById("riderLoginScreen");
  const app = document.getElementById("riderAppScreen");
  if (login) login.style.display = "none";
  if (app) app.style.display = "block";
}

function handleRiderLogout() {
  riderSession = null;
  riderProfile = null;
  riderOrders = [];
  riderDeposits = [];
  riderServiceLocations = [];
  safeDelStore(RIDER_SESSION_KEY);
  if (window.FastgrowOfflineVault) {
    window.FastgrowOfflineVault.clearEncryptedCache("rider_snapshot", "delivery");
    window.FastgrowOfflineVault.lock("delivery");
  }
  const login = document.getElementById("riderLoginScreen");
  const app = document.getElementById("riderAppScreen");
  if (app) app.style.display = "none";
  if (login) login.style.display = "flex";
}

async function refreshRiderData(toastIt) {
  if (!riderSession) return;
  try {
    const data = await fetchRiderData(riderSession.phone, riderSession.pin);
    applyRiderPayload(data);
    if (toastIt) showRiderToast("Orders synced!");
  } catch (err) {
    showRiderToast("Sync failed: " + err.message);
  }
}

function updateHeaderUi() {
  const storeEl = document.getElementById("storeNameEl");
  const metaEl = document.getElementById("riderMetaEl");
  const activeBtn = document.getElementById("riderModeActiveBtn");
  const silentBtn = document.getElementById("riderModeSilentBtn");
  if (storeEl) storeEl.textContent = riderStore.dairyName || "Dairy Mitra Fresh";
  if (metaEl && riderProfile) {
    metaEl.textContent = `${riderProfile.name || "Rider"} (${riderProfile.phone || ""})`;
  }
  const isSilent = String((riderProfile && riderProfile.riderStatus) || "Active") === "Silent";
  if (activeBtn) {
    activeBtn.classList.toggle("is-active", !isSilent);
    activeBtn.setAttribute("aria-pressed", String(!isSilent));
  }
  if (silentBtn) {
    silentBtn.classList.toggle("is-active", isSilent);
    silentBtn.setAttribute("aria-pressed", String(isSilent));
  }
}

async function setRiderModeDirect(targetMode) {
  if (!riderSession || !riderProfile) return;
  const next = targetMode === "Silent" ? "Silent" : "Active";
  const current = String(riderProfile.riderStatus || "Active");
  if (current === next) return;
  const activeBtn = document.getElementById("riderModeActiveBtn");
  const silentBtn = document.getElementById("riderModeSilentBtn");
  if (activeBtn) activeBtn.disabled = true;
  if (silentBtn) silentBtn.disabled = true;
  try {
    await postRiderAction({
      action: "setRiderMode",
      phone: riderSession.phone,
      pin: riderSession.pin,
      riderStatus: next
    });
    riderProfile.riderStatus = next;
    updateHeaderUi();
    showRiderToast(next === "Active" ? "🛵 Active Mode ON" : "🔕 Silent Mode ON (Break)");
  } catch (err) {
    showRiderToast("Mode update failed: " + err.message);
  } finally {
    if (activeBtn) activeBtn.disabled = false;
    if (silentBtn) silentBtn.disabled = false;
  }
}

async function toggleRiderMode() {
  if (!riderSession || !riderProfile) return;
  const current = String(riderProfile.riderStatus || "Active");
  return setRiderModeDirect(current === "Active" ? "Silent" : "Active");
}

function populateRouteFilter() {
  const sel = document.getElementById("filterRoute");
  if (!sel) return;
  const prev = sel.value || "ALL";
  const riderHub = String((riderProfile && riderProfile.hubName) || "").trim().toLowerCase();
  const primaryAreas = [];
  const otherAreas = [];
  (Array.isArray(riderServiceLocations) ? riderServiceLocations : []).forEach(l => {
    let arr = [];
    try { arr = JSON.parse(l.areasJson || "[]"); } catch (e) { arr = []; }
    const isRiderHub = riderHub && (String(l.hubName || "").trim().toLowerCase() === riderHub || String(l.city || "").trim().toLowerCase() === riderHub);
    arr.forEach(a => {
      const clean = String(a || "").trim();
      if (!clean) return;
      if (isRiderHub) {
        if (!primaryAreas.includes(clean)) primaryAreas.push(clean);
      } else {
        if (!otherAreas.includes(clean)) otherAreas.push(clean);
      }
    });
  });
  const routes = ["All Areas"];
  primaryAreas.forEach(a => { if (!routes.includes(a)) routes.push(a); });
  otherAreas.forEach(a => { if (!routes.includes(a)) routes.push(a); });
  riderOrders.forEach(o => {
    const r = normalizeRiderRouteLabel(o.routeName);
    if (r && !routes.includes(r)) routes.push(r);
  });
  sel.innerHTML = `<option value="ALL">All Routes (${routes.length})</option>` +
    routes.map(r => `<option value="${escHtml(r)}">${escHtml(r)}</option>`).join("");
  if (prev && (prev === "ALL" || routes.includes(prev))) sel.value = prev;
}

function setOrderTypeFilter(type) {
  filterOrderType = type;
  document.querySelectorAll("[data-type]").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-type") === type);
  });
  renderRiderDashboard();
}

function normalizeRiderOrderIsoDate(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const dmy = s.match(/^(\d{2})-(\d{2})-(\d{4})/);
  if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
  return "";
}

function getIstIsoOffset(daysOffset) {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(now);
  const m = {};
  parts.forEach(p => { m[p.type] = p.value; });
  const d = new Date(parseInt(m.year, 10), parseInt(m.month, 10) - 1, parseInt(m.day, 10));
  d.setDate(d.getDate() + (daysOffset || 0));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function setDatePreset(preset) {
  filterDatePreset = preset;
  const fromEl = document.getElementById("filterFrom");
  const toEl = document.getElementById("filterTo");
  if (preset === "today") {
    const today = getIstIsoOffset(0);
    if (fromEl) fromEl.value = today;
    if (toEl) toEl.value = today;
  } else if (preset === "tomorrow") {
    const tom = getIstIsoOffset(1);
    if (fromEl) fromEl.value = tom;
    if (toEl) toEl.value = tom;
  } else {
    if (fromEl) fromEl.value = "";
    if (toEl) toEl.value = "";
  }
  document.getElementById("btnToday")?.classList.toggle("active", preset === "today");
  document.getElementById("btnTomorrow")?.classList.toggle("active", preset === "tomorrow");
  document.getElementById("btnAllDates")?.classList.toggle("active", preset === "all");
  renderRiderDashboard();
}

function onCustomDateChange() {
  filterDatePreset = "custom";
  document.getElementById("btnToday")?.classList.remove("active");
  document.getElementById("btnTomorrow")?.classList.remove("active");
  document.getElementById("btnAllDates")?.classList.remove("active");
  renderRiderDashboard();
}

function getFilteredOrders() {
  const routeVal = document.getElementById("filterRoute")?.value || "ALL";
  const stageVal = document.getElementById("filterStage")?.value || "ALL";
  const fromVal = document.getElementById("filterFrom")?.value || "";
  const toVal = document.getElementById("filterTo")?.value || "";

  const filtered = riderOrders.filter(o => {
    if (String(o.status || "") === "Cancelled") return false;
    if (routeVal !== "ALL") {
      const ordRoute = normalizeRiderRouteLabel(o.routeName);
      if (ordRoute !== routeVal) return false;
    }
    const cod = isCodOrder(o);
    if (filterOrderType === "COD" && !cod) return false;
    if (filterOrderType === "UPI" && cod) return false;

    const d = normalizeRiderOrderIsoDate(o.deliveryDate) || normalizeRiderOrderIsoDate(o.date);
    if (fromVal && d && d < fromVal) return false;
    if (toVal && d && d > toVal) return false;

    const st = String(o.deliveryStage || (o.status === "Delivered" ? "Delivered" : "Pending"));
    if (stageVal === "ACTIVE" && o.status === "Delivered") return false;
    if (stageVal !== "ALL" && stageVal !== "ACTIVE" && st !== stageVal) return false;
    return true;
  });
  return (typeof sortOrdersNewestFirst === "function") ? sortOrdersNewestFirst(filtered) : filtered.slice().reverse();
}

function renderRiderDashboard() {
  const filtered = getFilteredOrders();
  const depMap = getDepositStatusMap();

  // Compute KPIs across filtered orders
  let dueCash = 0;
  let inTransitCod = 0;
  let totalCod = 0;
  let codCount = 0;
  let onlineTotal = 0;
  let onlineCount = 0;
  let dueOrders = [];

  filtered.forEach(o => {
    const amt = parseFloat(o.total || 0) || 0;
    if (isCodOrder(o)) {
      codCount++;
      totalCod += amt;
      const delivered = String(o.status || "") === "Delivered";
      const depStatus = o.depositId ? (depMap[String(o.depositId)] || "Pending") : "";
      if (delivered && !o.depositId) {
        dueCash += amt;
        dueOrders.push(o);
      } else if (!delivered) {
        inTransitCod += amt;
      } else if (depStatus === "Pending") {
        // tracked via riderDeposits below
      }
    } else {
      onlineCount++;
      onlineTotal += amt;
    }
  });

  currentDueCodOrders = dueOrders;
  currentDueCodAmount = dueCash;

  let pendingVerifyAmt = 0;
  let verifiedAmt = 0;
  riderDeposits.forEach(d => {
    const a = parseFloat(d.amount || 0) || 0;
    if (String(d.status || "") === "Verified") verifiedAmt += a;
    else pendingVerifyAmt += a;
  });

  document.getElementById("kpiCashPayable").textContent = "₹" + dueCash.toFixed(2);
  document.getElementById("kpiCashSub").textContent = `Collected Due Now • In-Transit COD: ₹${inTransitCod.toFixed(0)}`;
  const depBtn = document.getElementById("depositCashBtn");
  if (depBtn) depBtn.disabled = dueCash <= 0;

  document.getElementById("kpiPendingVerify").textContent = "Pending Verify: ₹" + pendingVerifyAmt.toFixed(2);
  document.getElementById("kpiVerifiedSub").textContent = `✅ Verified by Admin: ₹${verifiedAmt.toFixed(2)} • Total COD: ₹${totalCod.toFixed(0)}`;
  document.getElementById("kpiCodCountBadge").textContent = `COD Orders: ${codCount}`;

  document.getElementById("kpiOnlineTotal").textContent = "₹" + onlineTotal.toFixed(2);
  document.getElementById("kpiOnlineSub").textContent = `${onlineCount} prepaid order(s) (₹0 cash payable)`;

  document.getElementById("kpiTotalCount").textContent = String(filtered.length);
  document.getElementById("kpiCountBreakdown").textContent = `COD: ${codCount} • Online: ${onlineCount}`;
  document.getElementById("ordersShowingCount").textContent = String(filtered.length);

  renderOrdersList(filtered, depMap);
  renderDepositHistory();
}

let _riderLastFilteredOrders = [];
let _riderLastDepMap = {};
const _riderOrdersPageState = { page: 1, pageSize: 6 };
const _riderDepositsPageState = { page: 1, pageSize: 3 };

function renderOrdersList(list, depMap) {
  _riderLastFilteredOrders = Array.isArray(list) ? list : [];
  _riderLastDepMap = depMap || {};
  const container = document.getElementById("ordersContainer");
  const pgBar = document.getElementById("riderOrdersPaginationBar");
  if (!container) return;
  if (_riderLastFilteredOrders.length === 0) {
    container.innerHTML = `<div class="empty-state">No assigned deliveries match the selected filters.</div>`;
    if (pgBar) { pgBar.style.display = "none"; pgBar.innerHTML = ""; }
    return;
  }

  const pageSize = Math.max(1, parseInt(_riderOrdersPageState.pageSize, 10) || 6);
  const totalRows = _riderLastFilteredOrders.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  if (_riderOrdersPageState.page > totalPages) _riderOrdersPageState.page = totalPages;
  if (_riderOrdersPageState.page < 1) _riderOrdersPageState.page = 1;
  const startIdx = (_riderOrdersPageState.page - 1) * pageSize;
  const pagedList = _riderLastFilteredOrders.slice(startIdx, startIdx + pageSize);

  const stageSteps = ["Near by Pickup", "Pickup Done", "On the Way", "Near by Location"];
  container.innerHTML = pagedList.map(o => {
    const cod = isCodOrder(o);
    const delivered = String(o.status || "") === "Delivered";
    const stage = String(o.deliveryStage || (delivered ? "Delivered" : "Assigned"));
    const isNr = stage === "Not Received";
    const items = parseOrderItems(o);
    const itemSummary = items.map(it => `${escHtml(it.name || "Item")} x${it.qty || 1}`).join(", ") || "Order items";
    const mapUrl = getSmartMapUrl(o);
    const phoneDigits = String(o.buyerPhone || "").replace(/\D/g, "");
    const depStatus = o.depositId ? (depMap[String(o.depositId)] || "Pending") : "";
    const amt = parseFloat(o.total || 0) || 0;

    let stageClass = "";
    if (delivered) stageClass = "done";
    else if (isNr) stageClass = "fail";

    const codTag = delivered && cod
      ? (o.depositId ? (depStatus === "Verified" ? "✅ Cash Verified" : "⏳ Deposit Pending") : "💵 Cash Collected (Due)")
      : "";

    return `
      <article class="order-card ${delivered ? "delivered" : ""} ${isNr ? "not-received" : ""}">
        <div class="order-top">
          <div>
            <div class="order-id">${escHtml(o.id)}${o.deliveryDate ? ` <span class="mini-badge" style="background:#e0f2fe;color:#0369a1;margin-left:4px;">📅 Del: ${escHtml(String(o.deliveryDate).slice(0, 10))}</span>` : ""}</div>
            <div class="order-meta">${escHtml(typeof formatOrderDateTimeIST === "function" ? formatOrderDateTimeIST(o.date, o.time) : (o.date || ""))} • ${escHtml(o.slot || "Any Slot")}${o.routeName ? " • " + escHtml(o.routeName) : ""}</div>
          </div>
          <span class="pay-badge ${cod ? "pay-cod" : "pay-paid"}">${cod ? "COD ₹" + amt.toFixed(0) : "PAID ₹" + amt.toFixed(0)}</span>
        </div>

        <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
          <span class="stage-pill ${stageClass}">${escHtml(stage)}</span>
          ${codTag ? `<span class="mini-badge">${codTag}</span>` : ""}
        </div>

        <div class="buyer-box">
          <strong>${escHtml(o.buyerName || "Customer")}</strong> (${escHtml(o.buyerPhone || "-")})
          <div class="addr">${escHtml(o.address || "No address provided")}</div>
          ${o.notReceivedReason ? `<div class="order-meta" style="color:#b91c1c;margin-top:3px;">Reason: ${escHtml(o.notReceivedReason)}</div>` : ""}
          ${o.deliveryNote ? `<div class="order-meta" style="margin-top:2px;">Note: ${escHtml(o.deliveryNote)}</div>` : ""}
        </div>

        <div class="items-box">
          <div>${itemSummary}</div>
          <div class="items-total">Total: ₹${amt.toFixed(2)}</div>
        </div>

        <div class="quick-actions">
          ${phoneDigits ? `<a href="tel:${phoneDigits}" class="btn btn-outline btn-sm" style="flex:1;">📞 Call</a>` : ""}
          ${mapUrl ? `<a href="${escHtml(mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="flex:1;">📍 Map${o.gpsLink ? " (GPS)" : ""}</a>` : ""}
        </div>

        ${(!delivered && String(o.status || "") !== "Cancelled") ? `
          <div class="stage-btns">
            ${stageSteps.map(s => `
              <button type="button" class="stage-btn ${stage === s ? "active" : ""}" onclick="setOrderStage('${escHtml(o.id)}', '${s}')">${s}</button>
            `).join("")}
          </div>
          <div class="quick-actions">
            <button type="button" class="stage-btn warn" style="flex:1;" onclick="openNotReceivedModal('${escHtml(o.id)}')">⚠️ Not Received?</button>
            <button type="button" class="btn btn-emerald btn-sm" style="flex:1.4;" onclick="completeOrderDelivery('${escHtml(o.id)}', ${cod})">
              ${cod ? "💵 Cash Collected & Delivered" : "✅ Mark Delivered"}
            </button>
          </div>
        ` : (String(o.status || "") === "Cancelled" ? `<div class="order-meta" style="color:#b91c1c;font-weight:700;">❌ Cancelled ${o.notReceivedReason ? "(" + escHtml(o.notReceivedReason) + ")" : ""}</div>` : `<div class="order-meta" style="color:#059669;font-weight:700;">✅ Delivered ${o.deliveredAt ? "at " + escHtml(o.deliveredAt) : ""}</div>`)}
      </article>
    `;
  }).join("");
  renderRiderPaginationBar(
    "riderOrdersPaginationBar",
    totalRows,
    _riderOrdersPageState,
    [6, 10, 20, 50],
    () => {
      renderOrdersList(_riderLastFilteredOrders, _riderLastDepMap);
      try { container.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
    }
  );
}

async function setOrderStage(orderId, stage) {
  if (!riderSession) return;
  try {
    await postRiderAction({
      action: "updateDeliveryStage",
      phone: riderSession.phone,
      pin: riderSession.pin,
      orderId,
      deliveryStage: stage
    });
    const ord = riderOrders.find(x => String(x.id) === String(orderId));
    if (ord) {
      ord.deliveryStage = stage;
      if (stage === "Near by Pickup" || stage === "Pickup Done" || stage === "On the Way" || stage === "Near by Location") {
        ord.status = "Out for Delivery";
      }
    }
    renderRiderDashboard();
    showDeliveryOkPopup(`${orderId} → ${stage}`);
  } catch (err) {
    showRiderToast("Update failed: " + err.message);
  }
}

async function completeOrderDelivery(orderId, isCod) {
  if (!riderSession) return;
  const ordPreview = riderOrders.find(x => String(x.id) === String(orderId));
  const amtPreview = parseFloat((ordPreview && ordPreview.total) || 0) || 0;
  const confirmMsg = isCod
    ? `Confirm Delivered? Verify ₹${amtPreview.toFixed(2)} COD Cash buyer se collect ho gaya.`
    : `Confirm Mark Delivered? Order ₹${amtPreview.toFixed(2)} buyer ko deliver ho gaya.`;
  const confirmed = await showDeliveryConfirmModal({
    title: isCod ? "💵 Confirm Cash Collected & Delivered" : "✓ Confirm Mark Delivered",
    message: confirmMsg,
    confirmText: "✓ Confirm Delivered",
    confirmClass: "btn-emerald"
  });
  if (!confirmed) return;
  try {
    const res = await postRiderAction({
      action: "updateDeliveryStage",
      phone: riderSession.phone,
      pin: riderSession.pin,
      orderId,
      deliveryStage: "Delivered",
      codCollected: isCod ? true : false
    });
    const ord = riderOrders.find(x => String(x.id) === String(orderId));
    if (ord) {
      ord.deliveryStage = "Delivered";
      ord.status = "Delivered";
      if (isCod) ord.codCollected = "true";
      ord.notReceivedReason = "";
      ord.deliveredAt = new Date().toISOString().slice(0, 16).replace("T", " ");
    }
    renderRiderDashboard();
    showDeliveryOkPopup(res.mailSent ? `Order ${orderId} Delivered + PDF Receipt emailed!` : `Order ${orderId} marked Delivered!`);
  } catch (err) {
    showRiderToast("Error: " + err.message);
  }
}

function openNotReceivedModal(orderId) {
  document.getElementById("nrOrderId").value = orderId;
  document.getElementById("nrNote").value = "";
  document.getElementById("notReceivedModal").classList.add("open");
}
function closeNotReceivedModal() {
  document.getElementById("notReceivedModal").classList.remove("open");
}
async function submitNotReceived() {
  const orderId = document.getElementById("nrOrderId").value;
  const reason = document.getElementById("nrReason").value;
  const note = document.getElementById("nrNote").value.trim();
  if (!riderSession || !orderId) return;
  try {
    await postRiderAction({
      action: "updateDeliveryStage",
      phone: riderSession.phone,
      pin: riderSession.pin,
      orderId,
      deliveryStage: "Not Received",
      notReceivedReason: reason,
      deliveryNote: note
    });
    const ord = riderOrders.find(x => String(x.id) === String(orderId));
    if (ord) {
      ord.status = "Cancelled";
      ord.deliveryStage = "Not Received";
      ord.closingBalance = 0;
      ord.notReceivedReason = reason;
      ord.deliveryNote = note;
    }
    closeNotReceivedModal();
    renderRiderDashboard();
    showDeliveryOkPopup(`Order ${orderId} Cancelled (${reason}).`);
  } catch (err) {
    showRiderToast("Failed: " + err.message);
  }
}

function openCashDepositModal() {
  if (currentDueCodAmount <= 0 || currentDueCodOrders.length === 0) {
    showRiderToast("No collected COD cash due right now.");
    return;
  }
  document.getElementById("depModalAmount").textContent = "₹" + currentDueCodAmount.toFixed(2);
  document.getElementById("depModalCount").textContent = String(currentDueCodOrders.length);
  const listEl = document.getElementById("depModalOrderList");
  if (listEl) {
    listEl.innerHTML = currentDueCodOrders.map(o => `<div style="display:flex;justify-content:space-between;padding:2px 0;"><strong>${escHtml(String(o.id || ""))}</strong><span>₹${(parseFloat(o.total || 0) || 0).toFixed(2)}</span></div>`).join("");
  }
  document.getElementById("depNote").value = "";
  document.getElementById("cashDepositModal").classList.add("open");
}
function closeCashDepositModal() {
  document.getElementById("cashDepositModal").classList.remove("open");
}
async function submitCashDepositRequest() {
  if (!riderSession || currentDueCodOrders.length === 0) return;
  const okDep = await showDeliveryConfirmModal({
    title: "💵 Cash Deposited at Counter",
    message: `Confirm "Cash Deposited at Counter" for ₹${currentDueCodAmount.toFixed(2)} across ${currentDueCodOrders.length} COD order(s)?`,
    confirmText: "✓ Confirm Deposit",
    confirmClass: "btn-emerald"
  });
  if (!okDep) return;
  const btn = document.getElementById("depSubmitBtn");
  if (btn) { btn.disabled = true; btn.textContent = "Submitting..."; }
  try {
    const orderIds = currentDueCodOrders.map(o => String(o.id));
    const note = (document.getElementById("depNote")?.value || "").trim();
    const res = await postRiderAction({
      action: "requestCashDeposit",
      phone: riderSession.phone,
      pin: riderSession.pin,
      amount: currentDueCodAmount,
      orderIds,
      note
    });
    if (res.deposit) {
      riderDeposits.unshift(res.deposit);
      orderIds.forEach(oid => {
        const o = riderOrders.find(x => String(x.id) === oid);
        if (o) o.depositId = res.deposit.id;
      });
    }
    closeCashDepositModal();
    renderRiderDashboard();
    showDeliveryOkPopup(`Deposit ₹${currentDueCodAmount.toFixed(2)} sent for Admin Verification!`);
  } catch (err) {
    showRiderToast("Deposit error: " + err.message);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = "Submit Deposit Request"; }
  }
}

function toggleDepositHistory() {
  const card = document.getElementById("depositHistoryCard");
  if (!card) return;
  card.style.display = card.style.display === "none" ? "block" : "none";
}

function renderDepositHistory() {
  const body = document.getElementById("depositHistoryBody");
  const pgBar = document.getElementById("riderDepositsPaginationBar");
  if (!body) return;
  if (riderDeposits.length === 0) {
    body.innerHTML = `<div class="muted">No cash deposits submitted yet.</div>`;
    if (pgBar) { pgBar.style.display = "none"; pgBar.innerHTML = ""; }
    return;
  }
  const pageSize = Math.max(1, parseInt(_riderDepositsPageState.pageSize, 10) || 3);
  const totalRows = riderDeposits.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  if (_riderDepositsPageState.page > totalPages) _riderDepositsPageState.page = totalPages;
  if (_riderDepositsPageState.page < 1) _riderDepositsPageState.page = 1;
  const startIdx = (_riderDepositsPageState.page - 1) * pageSize;
  const pagedDeposits = riderDeposits.slice(startIdx, startIdx + pageSize);

  body.innerHTML = pagedDeposits.map(d => {
    const verified = String(d.status || "") === "Verified";
    const dtLabel = formatCleanDepositDateTime(d.date, d.time);
    return `
      <div class="dep-row">
        <div>
          <strong>${escHtml(d.id)}</strong> • ₹${(parseFloat(d.amount || 0) || 0).toFixed(2)}
          <div class="order-meta">${escHtml(dtLabel)}${d.note ? " • " + escHtml(d.note) : ""}</div>
        </div>
        <span class="dep-status ${verified ? "dep-verified" : "dep-pending"}">${verified ? "✅ Verified" : "⏳ Pending"}</span>
      </div>
    `;
  }).join("");

  renderRiderPaginationBar(
    "riderDepositsPaginationBar",
    totalRows,
    _riderDepositsPageState,
    [3, 5, 10, 25],
    () => {
      renderDepositHistory();
      try { body.scrollTop = 0; } catch (e) {}
    }
  );
}

function openRoutePrintModal() {
  const orders = getFilteredOrders();
  const routeVal = document.getElementById("filterRoute")?.value || "ALL";
  const area = document.getElementById("routePrintArea");
  if (!area) return;

  let codSum = 0;
  orders.forEach(o => { if (isCodOrder(o)) codSum += parseFloat(o.total || 0) || 0; });

  const rowsHtml = orders.map((o, idx) => {
    const items = parseOrderItems(o).map(it => `${escHtml(it.name || "Item")} x${it.qty || 1}`).join(", ");
    const cod = isCodOrder(o);
    const amt = parseFloat(o.total || 0) || 0;
    return `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${escHtml(o.id)}</strong><br><small>${escHtml(o.slot || "")}</small></td>
        <td><strong>${escHtml(o.buyerName || "-")}</strong><br>${escHtml(o.buyerPhone || "-")}</td>
        <td>${escHtml(o.address || "-")}${o.gpsLink ? "<br><small>GPS Pin Saved</small>" : ""}</td>
        <td>${items}</td>
        <td><strong>${cod ? "COD ₹" + amt.toFixed(0) : "PAID"}</strong></td>
        <td><div class="sig-box"></div></td>
      </tr>
    `;
  }).join("");

  area.innerHTML = `
    <div class="rs-header">
      <div>
        <h2 style="margin:0;">${escHtml(riderStore.dairyName || "Dairy Mitra Fresh")} — Delivery Route Sheet</h2>
        <div style="font-size:12px;margin-top:4px;">
          <strong>Rider:</strong> ${escHtml((riderProfile && riderProfile.name) || "-")} (${escHtml((riderProfile && riderProfile.phone) || "")}) &nbsp;|&nbsp;
          <strong>Route:</strong> ${escHtml(routeVal === "ALL" ? "All Routes" : routeVal)}
        </div>
      </div>
      <div style="text-align:right;font-size:12px;">
        <div><strong>Date:</strong> ${new Date().toISOString().slice(0, 10)}</div>
        <div><strong>Total Orders:</strong> ${orders.length} &nbsp;|&nbsp; <strong>COD Total:</strong> ₹${codSum.toFixed(2)}</div>
      </div>
    </div>
    <table class="rs-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Order ID</th>
          <th>Buyer &amp; Phone</th>
          <th>Address / GPS</th>
          <th>Items</th>
          <th>Payment</th>
          <th>Buyer Signature</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml || '<tr><td colspan="7" style="text-align:center;">No orders to print.</td></tr>'}
      </tbody>
    </table>
    <div style="display:flex;justify-content:space-between;margin-top:28px;font-size:12px;">
      <div>Rider Signature: ______________________</div>
      <div>Admin Cash Verified Signature: ______________________</div>
    </div>
  `;
  document.getElementById("routePrintModal").classList.add("open");
}

function closeRoutePrintModal() {
  document.getElementById("routePrintModal").classList.remove("open");
}

window.addEventListener("DOMContentLoaded", async () => {
  const saved = safeGetStore(RIDER_SESSION_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.phone && parsed.pin) {
        riderSession = parsed;
        try {
          const data = await fetchRiderData(parsed.phone, parsed.pin);
          applyRiderPayload(data);
          showPortalScreen();
          return;
        } catch (netErr) {
          if (window.FastgrowOfflineVault) {
            const ok = await window.FastgrowOfflineVault.unlock(parsed.phone + ":" + parsed.pin, "delivery");
            if (ok) {
              const cached = await window.FastgrowOfflineVault.loadEncryptedCache("rider_snapshot", "delivery");
              if (cached) {
                applyRiderPayload(cached);
                showPortalScreen();
                showRiderToast("🟠 Offline Mode: Loaded encrypted route snapshot!");
                return;
              }
            }
          }
          throw netErr;
        }
      }
    } catch (e) {
      safeDelStore(RIDER_SESSION_KEY);
    }
  }
});

// V31.05: Custom Confirmation & Universal OK Popup (ZERO browser alert/confirm/prompt)
let _delOkTimer = null;
function showDeliveryOkPopup(msg) {
  const modal = document.getElementById("deliveryOkModal");
  const msgEl = document.getElementById("delOkMessage");
  if (!modal || !msgEl) { showRiderToast("✓ OK, Successfully — " + msg); return; }
  msgEl.textContent = msg;
  modal.classList.add("open");
  if (_delOkTimer) clearTimeout(_delOkTimer);
  _delOkTimer = setTimeout(() => { modal.classList.remove("open"); }, 2400);
}
function closeDeliveryOkPopup() {
  if (_delOkTimer) clearTimeout(_delOkTimer);
  document.getElementById("deliveryOkModal")?.classList.remove("open");
}
function showDeliveryConfirmModal(opts) {
  return new Promise(resolve => {
    const modal = document.getElementById("deliveryConfirmModal");
    const titleEl = document.getElementById("delConfirmTitle");
    const msgEl = document.getElementById("delConfirmMessage");
    const okBtn = document.getElementById("delConfirmOkBtn");
    const cancelBtn = document.getElementById("delConfirmCancelBtn");
    const closeBtn = document.getElementById("delConfirmCloseBtn");
    if (!modal || !okBtn) { resolve(true); return; }

    titleEl.textContent = opts.title || "Confirm Action";
    msgEl.textContent = opts.message || "Are you sure?";
    okBtn.textContent = opts.confirmText || "✓ Confirm";
    okBtn.className = "btn " + (opts.confirmClass || "btn-emerald");

    const done = (val) => {
      modal.classList.remove("open");
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      closeBtn.onclick = null;
      resolve(val);
    };
    okBtn.onclick = () => done(true);
    cancelBtn.onclick = () => done(false);
    closeBtn.onclick = () => done(false);
    modal.classList.add("open");
  });
}


// ============================================================================
// V31.14: DELIVERY PAGINATION, CLEAN DATE/TIME & QUICK SCROLL HELPERS
// ============================================================================
function formatCleanDepositDateTime(dateVal, timeVal) {
  function cleanD(val) {
    if (val === null || val === undefined) return "";
    const s = String(val).trim();
    if (!s) return "";
    let m = s.match(/^(\d{2})-(\d{2})-(\d{4})$/);
    if (m) return `${m[1]}-${m[2]}-${m[3]}`;
    m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (m) return `${String(m[1]).padStart(2, "0")}-${String(m[2]).padStart(2, "0")}-${m[3]}`;
    m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) return `${m[3]}-${m[2]}-${m[1]}`;
    const monMap = { jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06", jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12" };
    m = s.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})\s+(\d{4})\b/i);
    if (m) return `${String(m[2]).padStart(2, "0")}-${monMap[m[1].toLowerCase()] || "01"}-${m[3]}`;
    if (/^\d{4}-\d{2}-\d{2}T/.test(s)) {
      const dt = new Date(s);
      if (!isNaN(dt.getTime())) {
        const ist = new Date(dt.getTime() + 19800000);
        return `${String(ist.getUTCDate()).padStart(2, "0")}-${String(ist.getUTCMonth() + 1).padStart(2, "0")}-${ist.getUTCFullYear()}`;
      }
    }
    return s;
  }
  function cleanT(val) {
    if (val === null || val === undefined) return "";
    const s = String(val).trim();
    if (!s) return "";
    let m = s.match(/^(\d{1,2}):(\d{2})(?::\d{2})?(?:\s*(AM|PM))?$/i);
    if (m) {
      let hh = parseInt(m[1], 10);
      const ap = m[3] ? m[3].toUpperCase() : "";
      if (ap === "PM" && hh < 12) hh += 12;
      if (ap === "AM" && hh === 12) hh = 0;
      return `${String(hh).padStart(2, "0")}:${m[2]}`;
    }
    if (/^\d{4}-\d{2}-\d{2}T/.test(s)) {
      const dt = new Date(s);
      if (!isNaN(dt.getTime())) {
        const ist = new Date(dt.getTime() + 19800000);
        return `${String(ist.getUTCHours()).padStart(2, "0")}:${String(ist.getUTCMinutes()).padStart(2, "0")}`;
      }
    }
    m = s.match(/\b(\d{1,2}):(\d{2})(?::\d{2})?\b/);
    if (m) return `${String(parseInt(m[1], 10)).padStart(2, "0")}:${m[2]}`;
    return s;
  }
  const dStr = cleanD(dateVal);
  const tStr = cleanT(timeVal);
  return [dStr, tStr].filter(Boolean).join(" ") || "-";
}

function buildRiderPageList(currentPage, totalPages) {
  const tp = Math.max(1, parseInt(totalPages, 10) || 1);
  const cp = Math.min(tp, Math.max(1, parseInt(currentPage, 10) || 1));
  if (tp <= 7) {
    const out = [];
    for (let p = 1; p <= tp; p++) out.push(p);
    return out;
  }
  const pages = [1];
  const left = Math.max(2, cp - 1);
  const right = Math.min(tp - 1, cp + 1);
  if (left > 2) pages.push("...");
  for (let p = left; p <= right; p++) pages.push(p);
  if (right < tp - 1) pages.push("...");
  pages.push(tp);
  return pages;
}

function renderRiderPaginationBar(barId, totalRows, state, sizeOptions, onChange) {
  const bar = document.getElementById(barId);
  if (!bar) return;
  if (!totalRows || totalRows <= 0) {
    bar.style.display = "none";
    bar.innerHTML = "";
    return;
  }
  const pageSize = Math.max(1, parseInt(state.pageSize, 10) || sizeOptions[0]);
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  if (state.page > totalPages) state.page = totalPages;
  if (state.page < 1) state.page = 1;
  const startIdx = (state.page - 1) * pageSize;
  const endIdx = Math.min(totalRows, startIdx + pageSize);

  const tokens = buildRiderPageList(state.page, totalPages);
  const btnsHtml = tokens.map(tok => {
    if (tok === "...") return `<span class="rider-pg-ellipsis">...</span>`;
    return `<button type="button" class="rider-pg-btn ${tok === state.page ? "active" : ""}" data-pg-action="goto" data-pg-num="${tok}">${tok}</button>`;
  }).join("");

  const optsHtml = sizeOptions.map(opt => `<option value="${opt}" ${opt === pageSize ? "selected" : ""}>${opt}</option>`).join("");

  bar.style.display = "flex";
  bar.innerHTML = `
    <div class="rider-pg-info">Showing <strong>${startIdx + 1}–${endIdx}</strong> of <strong>${totalRows}</strong></div>
    <div class="rider-pg-controls">
      <button type="button" class="rider-pg-btn" data-pg-action="first" ${state.page <= 1 ? "disabled" : ""}>« First</button>
      <button type="button" class="rider-pg-btn" data-pg-action="prev" ${state.page <= 1 ? "disabled" : ""}>‹ Prev</button>
      ${btnsHtml}
      <button type="button" class="rider-pg-btn" data-pg-action="next" ${state.page >= totalPages ? "disabled" : ""}>Next ›</button>
      <button type="button" class="rider-pg-btn" data-pg-action="last" ${state.page >= totalPages ? "disabled" : ""}>Last »</button>
    </div>
    <label class="rider-pg-size-wrap">
      <span>Show:</span>
      <select class="rider-pg-size-select">${optsHtml}</select>
    </label>
  `;

  bar.onclick = function (ev) {
    const btn = ev.target.closest("button[data-pg-action]");
    if (!btn || btn.disabled) return;
    const act = btn.getAttribute("data-pg-action");
    if (act === "first") state.page = 1;
    else if (act === "prev") state.page = Math.max(1, state.page - 1);
    else if (act === "next") state.page = Math.min(totalPages, state.page + 1);
    else if (act === "last") state.page = totalPages;
    else if (act === "goto") state.page = parseInt(btn.getAttribute("data-pg-num") || "1", 10) || 1;
    if (typeof onChange === "function") onChange();
  };

  const sel = bar.querySelector(".rider-pg-size-select");
  if (sel) {
    sel.onchange = function () {
      state.pageSize = parseInt(sel.value, 10) || sizeOptions[0];
      state.page = 1;
      if (typeof onChange === "function") onChange();
    };
  }
}

function scrollDeliveryPage(direction) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  window.scrollTo({
    top: direction === "bottom" ? document.documentElement.scrollHeight : 0,
    behavior: "smooth"
  });
}

if (typeof window !== "undefined") {
  window.formatCleanDepositDateTime = formatCleanDepositDateTime;
  window.buildRiderPageList = buildRiderPageList;
  window.scrollDeliveryPage = scrollDeliveryPage;
}


// ============================================================================
// V31.26.0: LIVE 8-SECOND SMART SEQUENTIAL AUTO-SYNC FOR DELIVERY PORTAL
// ============================================================================
let _riderPollTimer = null;
let _riderLastVersion = "";
let _riderLastFullSyncAt = Date.now();
let _isRiderPolling = false;

function isRiderModalOpen() {
  const ids = ["notReceivedModal", "deliveryConfirmModal", "cashDepositModal", "routePrintModal"];
  return ids.some(id => document.getElementById(id)?.classList.contains("open"));
}

async function checkRiderVersionAndSync() {
  if (!riderSession || _isRiderPolling || document.hidden || isRiderModalOpen()) return;
  _isRiderPolling = true;
  try {
    const apiUrl = getApiUrl();
    if (!apiUrl) return;
    const sep = apiUrl.includes("?") ? "&" : "?";
    const res = await fetch(`${apiUrl}${sep}action=getVersion&_t=${Date.now()}`, { cache: "no-store" });
    const json = await res.json();
    const now = Date.now();
    const periodicDue = (now - _riderLastFullSyncAt) >= 45000;
    if (json && json.status === "success" && json.version) {
      const srvVer = String(json.version);
      if (!_riderLastVersion) {
        _riderLastVersion = srvVer;
        return;
      }
      if (srvVer !== _riderLastVersion || periodicDue) {
        const prevCount = riderOrders.length;
        _riderLastVersion = srvVer;
        _riderLastFullSyncAt = now;
        const fresh = await fetchRiderData(riderSession.phone, riderSession.pin);
        applyRiderPayload(fresh);
        if (riderOrders.length > prevCount) {
          showRiderToast(`🆕 ${riderOrders.length - prevCount} new delivery order(s) assigned!`);
        }
      }
    }
  } catch (e) {} finally {
    _isRiderPolling = false;
  }
}

function scheduleRiderNextPoll() {
  if (_riderPollTimer) clearTimeout(_riderPollTimer);
  _riderPollTimer = setTimeout(async () => {
    await checkRiderVersionAndSync();
    scheduleRiderNextPoll();
  }, 8000);
}

window.addEventListener("focus", checkRiderVersionAndSync);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) checkRiderVersionAndSync();
});
window.addEventListener("DOMContentLoaded", scheduleRiderNextPoll);


// ============================================================================
// V31.26.0: ENCRYPTED OFFLINE VAULT MOUNT (DELIVERY PORTAL)
// ============================================================================
window.addEventListener("DOMContentLoaded", function () {
  if (window.FastgrowOfflineVault) {
    window.FastgrowOfflineVault.mountStatusPill("delivery", function (syncedCount) {
      showRiderToast("☁️ " + syncedCount + " offline delivery update(s) synced!");
      refreshRiderData(false);
    });
  }
});

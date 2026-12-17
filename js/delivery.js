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
  const res = await fetch(apiUrl, {
    method: "POST",
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  if (json.status !== "success") {
    throw new Error(json.message || "Action failed.");
  }
  return json;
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

function applyRiderPayload(data) {
  riderProfile = data.rider || {};
  riderStore = data.store || riderStore;
  riderOrders = Array.isArray(data.orders) ? data.orders : [];
  riderDeposits = Array.isArray(data.deposits) ? data.deposits : [];
  populateRouteFilter();
  updateHeaderUi();
  renderRiderDashboard();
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
  safeDelStore(RIDER_SESSION_KEY);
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
  const routes = [...new Set(riderOrders.map(o => String(o.routeName || "").trim()).filter(Boolean))];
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

function setDatePreset(preset) {
  filterDatePreset = preset;
  const today = new Date().toISOString().slice(0, 10);
  const fromEl = document.getElementById("filterFrom");
  const toEl = document.getElementById("filterTo");
  if (preset === "today") {
    if (fromEl) fromEl.value = today;
    if (toEl) toEl.value = today;
  } else {
    if (fromEl) fromEl.value = "";
    if (toEl) toEl.value = "";
  }
  document.getElementById("btnToday")?.classList.toggle("active", preset === "today");
  document.getElementById("btnAllDates")?.classList.toggle("active", preset === "all");
  renderRiderDashboard();
}

function onCustomDateChange() {
  filterDatePreset = "custom";
  document.getElementById("btnToday")?.classList.remove("active");
  document.getElementById("btnAllDates")?.classList.remove("active");
  renderRiderDashboard();
}

function getFilteredOrders() {
  const routeVal = document.getElementById("filterRoute")?.value || "ALL";
  const stageVal = document.getElementById("filterStage")?.value || "ALL";
  const fromVal = document.getElementById("filterFrom")?.value || "";
  const toVal = document.getElementById("filterTo")?.value || "";

  return riderOrders.filter(o => {
    if (String(o.status || "") === "Cancelled") return false;
    if (routeVal !== "ALL" && String(o.routeName || "").trim() !== routeVal) return false;
    const cod = isCodOrder(o);
    if (filterOrderType === "COD" && !cod) return false;
    if (filterOrderType === "UPI" && cod) return false;

    const d = String(o.date || "").slice(0, 10);
    if (fromVal && d && d < fromVal) return false;
    if (toVal && d && d > toVal) return false;

    const st = String(o.deliveryStage || (o.status === "Delivered" ? "Delivered" : "Pending"));
    if (stageVal === "ACTIVE" && o.status === "Delivered") return false;
    if (stageVal !== "ALL" && stageVal !== "ACTIVE" && st !== stageVal) return false;
    return true;
  });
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

function renderOrdersList(list, depMap) {
  const container = document.getElementById("ordersContainer");
  if (!container) return;
  if (list.length === 0) {
    container.innerHTML = `<div class="empty-state">No assigned deliveries match the selected filters.</div>`;
    return;
  }

  const stageSteps = ["Near by Pickup", "Pickup Done", "On the Way", "Near by Location"];
  container.innerHTML = list.map(o => {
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
            <div class="order-id">${escHtml(o.id)}</div>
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
    listEl.innerHTML = currentDueCodOrders.map(o => `<div style="display:flex;justify-content:space-between;padding:2px 0;"><strong>${escapeHtml(String(o.id || ""))}</strong><span>₹${(parseFloat(o.total || 0) || 0).toFixed(2)}</span></div>`).join("");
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
  if (!body) return;
  if (riderDeposits.length === 0) {
    body.innerHTML = `<div class="muted">No cash deposits submitted yet.</div>`;
    return;
  }
  body.innerHTML = riderDeposits.map(d => {
    const verified = String(d.status || "") === "Verified";
    return `
      <div class="dep-row">
        <div>
          <strong>${escHtml(d.id)}</strong> • ₹${(parseFloat(d.amount || 0) || 0).toFixed(2)}
          <div class="order-meta">${escHtml(d.date || "")} ${escHtml(d.time || "")}${d.note ? " • " + escHtml(d.note) : ""}</div>
        </div>
        <span class="dep-status ${verified ? "dep-verified" : "dep-pending"}">${verified ? "✅ Verified" : "⏳ Pending"}</span>
      </div>
    `;
  }).join("");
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
        const data = await fetchRiderData(parsed.phone, parsed.pin);
        applyRiderPayload(data);
        showPortalScreen();
        return;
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

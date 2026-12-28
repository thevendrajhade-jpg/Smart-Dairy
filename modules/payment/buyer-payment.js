// ============================================================================
// DAIRY MITRA V28 — BUYER CASHFREE PAYMENT GATEWAY & KHATA PAY MODULE
// ============================================================================

storeSettings.enableCashfree = storeSettings.enableCashfree || "true";
storeSettings.cashfreeMode = storeSettings.cashfreeMode || "sandbox";

function generateUniqueCashfreeOrderId(prefix) {
  const now = Date.now().toString().slice(-6);
  const rand = Math.floor(100 + Math.random() * 900);
  return `${prefix}-${now}-${rand}`;
}

const _v28BaseRenderCartDrawer = renderCartDrawer;
renderCartDrawer = function() {
  _v28BaseRenderCartDrawer();
  const buyer = getCurrentBuyer();
  const hasSubInCart = cart.some(c => c.isSubscription);
  const paySel = document.getElementById("checkoutPayment");
  if (!paySel) return;

  const useCashfree = String(storeSettings.enableCashfree) !== "false";
  let payOpts = "";
  if (useCashfree) {
    payOpts += '<option value="Cashfree Online">💳 Pay Online (UPI / Card via Cashfree)</option>';
  } else if (String(storeSettings.enableUpiQr) !== "false" && storeSettings.upiId) {
    payOpts += '<option value="UPI Online">💳 UPI Online (QR / App - Pre-Paid)</option>';
  } else {
    payOpts += '<option value="UPI Online">💳 UPI Online (Pre-Paid)</option>';
  }
  if (!hasSubInCart && String(storeSettings.enableCod || "false").toLowerCase() === "true") {
    payOpts += '<option value="Cash on Delivery (COD)">💵 Cash on Delivery (COD)</option>';
  }
  if (!hasSubInCart && String(storeSettings.enableKhata) !== "false" && buyer && String(buyer.allowKhata || "").toLowerCase() === "true") {
    payOpts += '<option value="Monthly Khata">📒 Monthly Khata (Credit)</option>';
  }
  paySel.innerHTML = payOpts;
  if (hasSubInCart && useCashfree) paySel.value = "Cashfree Online";
  onPaymentMethodChange();
};

const _v28BaseOnPaymentMethodChange = onPaymentMethodChange;
onPaymentMethodChange = function() {
  const mode = document.getElementById("checkoutPayment")?.value || "";
  if (mode === "Cashfree Online") {
    const box = document.getElementById("upiQrBox");
    if (box) box.style.display = "none";
    return;
  }
  _v28BaseOnPaymentMethodChange();
};

function finalizeVerifiedOrder(order, placedCart, buyer) {
  allOrders.unshift(order);
  syncOrderToLocalErp(order);
  postToSheet({ action: "placeOrder", order });

  placedCart.filter(c => c.isSubscription && c.subMeta).forEach((c, idx) => {
    const sm = c.subMeta;
    const subObj = {
      id: "SUB-" + (Date.now() + idx).toString().slice(-5),
      buyerId: buyer.id,
      buyerName: buyer.name,
      buyerPhone: buyer.phone,
      productId: sm.productId,
      productName: sm.productName,
      unit: sm.unit,
      qty: sm.qty,
      rate: sm.rate,
      frequency: `${sm.freq} • Pre-Paid ${sm.days}D: ₹${sm.finalAmt.toFixed(0)} (${sm.discPct}% Off, ${order.paymentMode}${order.utrNote ? " " + order.utrNote : ""})`,
      slot: sm.slot || order.slot,
      address: order.address || "GPS Pin Only",
      gpsLink: order.gpsLink || "",
      pausedDatesJson: "[]",
      status: "Active",
      billingType: "Pre-Paid",
      planDays: sm.days,
      discountPct: sm.discPct,
      prepaidTotal: sm.finalAmt.toFixed(2),
      paymentMode: order.paymentMode,
      utrNote: order.utrNote || "",
      createdAt: new Date().toISOString()
    };
    allSubs.unshift(subObj);
    syncSubToLocalErp(subObj);
    postToSheet({ action: "upsertSubscription", subscription: subObj });
  });

  const waMsg = encodeURIComponent(`New Order ${order.id}\nName: ${buyer.name} (${buyer.phone})\nItems: ${placedCart.map(c=>c.name+' x'+c.qty).join(', ')}\nTotal: ₹${order.total}\nSlot: ${order.slot}\nPayment: ${order.paymentMode} (${order.status})\nAddress: ${order.address}\n${order.gpsLink ? 'Map: '+order.gpsLink : ''}`);
  const summaryEl = document.getElementById("successOrderSummary");
  if (summaryEl) summaryEl.innerText = `Order ${order.id} for ₹${order.total} (${order.slot}) placed successfully!`;
  const waBtn = document.getElementById("successWaBtn");
  if (waBtn) {
    if (String(storeSettings.enableWhatsapp) !== "false" && storeSettings.whatsapp) {
      waBtn.style.display = "inline-flex";
      waBtn.href = `https://wa.me/${String(storeSettings.whatsapp).replace(/\D/g,"")}?text=${waMsg}`;
    } else {
      waBtn.style.display = "none";
    }
  }

  cart = [];
  appliedCoupon = null;
  safeSet("dairy_shop_cart", "[]");
  try { localStorage.removeItem("dairy_pending_cf_order"); } catch (e) {}
  updateCartBadge();
  closeCartDrawer();
  document.getElementById("orderSuccessModal")?.classList.add("open");
  renderMyOrders();
  switchShopView("orders");
}

const _v28BasePlaceOnlineOrder = placeOnlineOrder;
placeOnlineOrder = async function() {
  const paymentMode = document.getElementById("checkoutPayment")?.value || "";
  if (paymentMode !== "Cashfree Online" && paymentMode !== "Online (Cashfree UPI/Card)") {
    _v28BasePlaceOnlineOrder();
    if (cart.length === 0) switchShopView("orders");
    return;
  }

  if (cart.length === 0) { showToast("Cart is empty!"); return; }
  const buyer = getCurrentBuyer();
  if (!buyer) { openAuthModal(); showToast("Please login with your phone number first."); return; }

  const subtotal = cart.reduce((s, c) => s + (c.rate * c.qty), 0);
  const minOrder = parseFloat(storeSettings.minOrder) || 0;
  if (subtotal < minOrder) { showToast(`Minimum order is ₹${minOrder}`); return; }

  const address = (document.getElementById("checkoutManualAddr").value || document.getElementById("checkoutAddressSelect").value || "").trim();
  if (!address && !capturedGpsLink) { showToast("Please enter delivery address or capture GPS."); return; }

  if (typeof Cashfree !== "function") {
    showToast("Cashfree SDK loading failed. Check internet.");
    return;
  }

  const disc = appliedCoupon ? (subtotal * appliedCoupon.pct / 100) : 0;
  const freeLimit = parseFloat(storeSettings.freeDeliveryAbove) || 300;
  const onlySubs = cart.length > 0 && cart.every(c => c.isSubscription);
  const fee = onlySubs ? 0 : (subtotal >= freeLimit ? 0 : (parseFloat(storeSettings.deliveryFee) || 0));
  const total = Math.max(0, subtotal - disc + fee);
  const slot = document.getElementById("checkoutSlot").value;

  const now = new Date();
  const order = {
    id: generateUniqueCashfreeOrderId("ORD"),
    date: now.toISOString().slice(0, 10),
    time: now.toTimeString().slice(0, 5),
    buyerId: buyer.id,
    buyerName: buyer.name,
    buyerPhone: buyer.phone,
    itemsJson: JSON.stringify(cart),
    subtotal: subtotal.toFixed(2),
    discount: disc.toFixed(2),
    deliveryFee: fee.toFixed(2),
    total: total.toFixed(2),
    couponCode: appliedCoupon ? appliedCoupon.code : "",
    slot,
    paymentMode: "UPI / Online (Cashfree)",
    utrNote: "",
    address: address || "GPS Pin Only",
    gpsLink: capturedGpsLink,
    status: "Confirmed",
    createdAt: now.toISOString()
  };

  const btn = document.getElementById("placeOrderBtn");
  if (btn) { btn.disabled = true; btn.innerText = "⏳ Starting Cashfree..."; }

  try {
    const gsUrl = getSyncConfig().url || DEFAULT_GS_URL;
    const sep = gsUrl.includes("?") ? "&" : "?";
    const cfMode = storeSettings.cashfreeMode || "sandbox";
    const basePage = window.location.href.split("?")[0];
    const retUrl = `${basePage}?cf_order_id=${encodeURIComponent(order.id)}&cf_mode=${encodeURIComponent(cfMode)}`;
    const qs = new URLSearchParams({
      action: "createCashfreeOrder",
      orderId: order.id,
      amount: total.toFixed(2),
      buyerId: buyer.id,
      buyerName: buyer.name,
      buyerPhone: buyer.phone,
      returnUrl: retUrl,
      mode: cfMode
    });
    const res = await fetch(`${gsUrl}${sep}${qs.toString()}`, { cache: "no-store" });
    const cfJson = await res.json();
    if (!cfJson || cfJson.status !== "success" || !cfJson.payment_session_id) {
      showToast(cfJson?.message || "Could not start Cashfree payment.");
      return;
    }

    const activeMode = cfJson.mode || cfMode;
    safeSet("dairy_pending_cf_order", JSON.stringify({ order, placedCart: [...cart], buyer, cfMode: activeMode }));
    const cashfree = Cashfree({ mode: activeMode });
    const result = await cashfree.checkout({
      paymentSessionId: cfJson.payment_session_id,
      returnUrl: retUrl,
      redirectTarget: "_modal"
    });

    if (result && result.error) {
      showToast(result.error.message || "Payment cancelled or failed.");
      return;
    }

    const vRes = await fetch(
      `${gsUrl}${sep}action=verifyCashfreeOrder&orderId=${encodeURIComponent(order.id)}&mode=${encodeURIComponent(activeMode)}&_t=${Date.now()}`,
      { cache: "no-store" }
    );
    const vJson = await vRes.json();
    if (vJson && vJson.paid) {
      order.utrNote = "CF:" + (vJson.cf_payment_id || "PAID");
      finalizeVerifiedOrder(order, [...cart], buyer);
    } else {
      showToast("Payment not completed. Please try again.");
    }
  } catch (err) {
    showToast("Payment error. Please try again.");
  } finally {
    if (btn) { btn.disabled = false; btn.innerText = "✅ Place Order"; }
  }
};

// ============================================================================
// BUYER KHATA / CREDIT DUE PAYMENT VIA CASHFREE
// ============================================================================
function computeBuyerOwnKhataSummary(buyer) {
  if (!buyer) return { inhouseCredit: 0, onlineKhata: 0, totalCredit: 0, paid: 0, due: 0 };
  const bid = String(buyer.id || "");
  const sales = typeof allProductSales !== "undefined" && Array.isArray(allProductSales) ? allProductSales : [];
  const inhouseCredit = sales
    .filter(s => {
      const pm = String(s.payment || "").toLowerCase();
      const isCredit = pm.includes("credit") || pm.includes("उधार") || pm.includes("khata");
      if (!isCredit) return false;
      if (s.buyerId && String(s.buyerId) === bid) return true;
      return bid && String(s.customer || "").includes(bid);
    })
    .reduce((sum, s) => sum + (parseFloat(s.total) || 0), 0);

  const onlineKhata = (Array.isArray(allOrders) ? allOrders : [])
    .filter(o => String(o.buyerId) === bid && (String(o.paymentMode || "").toLowerCase().includes("khata") || String(o.paymentMode || "").toLowerCase().includes("postpaid")) && o.status !== "Cancelled")
    .reduce((sum, o) => sum + (parseFloat(o.total) || 0), 0);

  const totalCredit = inhouseCredit + onlineKhata;
  const paid = parseFloat(buyer.khataPaid) || 0;
  const due = Math.max(0, Number((totalCredit - paid).toFixed(2)));
  return { inhouseCredit, onlineKhata, totalCredit, paid, due };
}

function renderBuyerKhataPayBox() {
  const buyer = getCurrentBuyer();
  const prof = document.getElementById("profileBody");
  if (!buyer || !prof) return;

  const existing = document.getElementById("buyerKhataPayBox");
  if (existing) existing.remove();

  const summary = computeBuyerOwnKhataSummary(buyer);
  const canKhata = String(buyer.allowKhata || "").toLowerCase() === "true" || summary.totalCredit > 0 || summary.paid > 0;
  if (!canKhata) return;

  const useCashfree = String(storeSettings.enableCashfree) !== "false";
  const box = document.createElement("div");
  box.id = "buyerKhataPayBox";
  box.className = "pay-khata-card";
  box.innerHTML = `
    <div class="pay-khata-header">
      <div class="pay-khata-title">📒 Monthly Khata / Credit Balance</div>
      <span class="pay-khata-badge ${summary.due > 0 ? "due" : "clear"}">
        ${summary.due > 0 ? `Due: ₹${summary.due.toFixed(2)}` : "✅ All Clear"}
      </span>
    </div>
    <div class="pay-khata-stats">
      <div class="pay-khata-stat">
        <div class="pay-khata-stat-label">Total Khata</div>
        <div class="pay-khata-stat-val">₹${summary.totalCredit.toFixed(2)}</div>
      </div>
      <div class="pay-khata-stat">
        <div class="pay-khata-stat-label">Paid So Far</div>
        <div class="pay-khata-stat-val" style="color:#059669;">₹${summary.paid.toFixed(2)}</div>
      </div>
      <div class="pay-khata-stat">
        <div class="pay-khata-stat-label">Net Due</div>
        <div class="pay-khata-stat-val" style="color:${summary.due > 0 ? "#dc2626" : "#059669"};">₹${summary.due.toFixed(2)}</div>
      </div>
    </div>
    ${summary.due > 0 && useCashfree ? `
      <div class="pay-khata-actions">
        <input type="number" id="buyerKhataPayAmt" class="form-control" min="1" step="0.01" max="${summary.due.toFixed(2)}" value="${summary.due.toFixed(2)}" placeholder="Amount ₹">
        <button type="button" id="buyerKhataPayBtn" class="btn btn-primary" onclick="payBuyerKhataViaCashfree()">💳 Pay Due via Cashfree</button>
      </div>
    ` : (summary.due > 0 ? `<p style="font-size:0.82rem;color:#64748b;">Online payment is currently disabled by store admin.</p>` : "")}
  `;
  prof.appendChild(box);
}

const _v28BaseRenderAccountView = renderAccountView;
renderAccountView = function() {
  _v28BaseRenderAccountView();
  renderBuyerKhataPayBox();
};

async function finalizeVerifiedKhataPayment(buyerId, buyerName, amount, cfOrderId, cfPaymentId) {
  const amt = parseFloat(amount) || 0;
  if (amt <= 0) return;
  const buyer = getCurrentBuyer();
  if (buyer && String(buyer.id) === String(buyerId)) {
    buyer.khataPaid = Number(((parseFloat(buyer.khataPaid) || 0) + amt).toFixed(2));
    setCurrentBuyer(buyer);
  }
  if (Array.isArray(allBuyers)) {
    const idx = allBuyers.findIndex(b => String(b.id) === String(buyerId));
    if (idx !== -1) {
      allBuyers[idx].khataPaid = Number(((parseFloat(allBuyers[idx].khataPaid) || 0) + amt).toFixed(2));
    }
  }
  try { localStorage.removeItem("dairy_pending_cf_khata"); } catch (e) {}

  await postToSheet({
    action: "recordCashfreeKhataPayment",
    buyerId,
    buyerName,
    amount: amt,
    cfOrderId,
    cfPaymentId,
    date: new Date().toISOString().slice(0, 10)
  });

  renderAccountView();
  showToast(`✅ Khata payment of ₹${amt.toFixed(2)} received!`);
}

async function payBuyerKhataViaCashfree() {
  const buyer = getCurrentBuyer();
  if (!buyer) { openAuthModal(); return; }
  if (typeof Cashfree !== "function") {
    showToast("Cashfree SDK loading failed. Check internet.");
    return;
  }
  const summary = computeBuyerOwnKhataSummary(buyer);
  const amtInput = document.getElementById("buyerKhataPayAmt");
  const amt = parseFloat(amtInput ? amtInput.value : summary.due) || 0;
  if (amt <= 0) { showToast("Enter a valid payment amount."); return; }
  if (amt > summary.due + 0.01) { showToast(`Amount cannot exceed due ₹${summary.due.toFixed(2)}`); return; }

  const btn = document.getElementById("buyerKhataPayBtn");
  if (btn) { btn.disabled = true; btn.textContent = "⏳ Starting Cashfree..."; }

  try {
    const gsUrl = getSyncConfig().url || DEFAULT_GS_URL;
    const sep = gsUrl.includes("?") ? "&" : "?";
    const cfMode = storeSettings.cashfreeMode || "sandbox";
    const khataOrderId = generateUniqueCashfreeOrderId("KHATA");
    const basePage = window.location.href.split("?")[0];
    const retUrl = `${basePage}?cf_khata_id=${encodeURIComponent(khataOrderId)}&cf_mode=${encodeURIComponent(cfMode)}`;

    const qs = new URLSearchParams({
      action: "createCashfreeOrder",
      orderId: khataOrderId,
      amount: amt.toFixed(2),
      buyerId: buyer.id,
      buyerName: buyer.name,
      buyerPhone: buyer.phone,
      returnUrl: retUrl,
      mode: cfMode
    });
    const res = await fetch(`${gsUrl}${sep}${qs.toString()}`, { cache: "no-store" });
    const cfJson = await res.json();
    if (!cfJson || cfJson.status !== "success" || !cfJson.payment_session_id) {
      showToast(cfJson?.message || "Could not start Cashfree payment.");
      return;
    }

    const activeMode = cfJson.mode || cfMode;
    safeSet("dairy_pending_cf_khata", JSON.stringify({
      khataOrderId,
      buyerId: buyer.id,
      buyerName: buyer.name,
      amount: amt,
      cfMode: activeMode
    }));

    const cashfree = Cashfree({ mode: activeMode });
    const result = await cashfree.checkout({
      paymentSessionId: cfJson.payment_session_id,
      returnUrl: retUrl,
      redirectTarget: "_modal"
    });

    if (result && result.error) {
      showToast(result.error.message || "Payment cancelled or failed.");
      return;
    }

    const vRes = await fetch(
      `${gsUrl}${sep}action=verifyCashfreeOrder&orderId=${encodeURIComponent(khataOrderId)}&mode=${encodeURIComponent(activeMode)}&_t=${Date.now()}`,
      { cache: "no-store" }
    );
    const vJson = await vRes.json();
    if (vJson && vJson.paid) {
      await finalizeVerifiedKhataPayment(buyer.id, buyer.name, amt, khataOrderId, vJson.cf_payment_id || "PAID");
    } else {
      showToast("Payment not completed. Please try again.");
    }
  } catch (err) {
    showToast("Payment error. Please try again.");
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = "💳 Pay Due via Cashfree"; }
  }
}

async function handleCashfreeReturnRedirect() {
  try {
    const params = new URLSearchParams(window.location.search);
    const cfOrderId = params.get("cf_order_id");
    const cfKhataId = params.get("cf_khata_id");
    if (!cfOrderId && !cfKhataId) return;

    const gsUrl = getSyncConfig().url || DEFAULT_GS_URL;
    const sep = gsUrl.includes("?") ? "&" : "?";

    if (cfOrderId) {
      const rawPending = safeGet("dairy_pending_cf_order");
      const pending = rawPending ? JSON.parse(rawPending) : null;
      const cfMode = (pending && pending.cfMode) || params.get("cf_mode") || storeSettings.cashfreeMode || "sandbox";
      const vRes = await fetch(
        `${gsUrl}${sep}action=verifyCashfreeOrder&orderId=${encodeURIComponent(cfOrderId)}&mode=${encodeURIComponent(cfMode)}&_t=${Date.now()}`,
        { cache: "no-store" }
      );
      const vJson = await vRes.json();
      if (vJson && vJson.paid && pending && pending.order && pending.order.id === cfOrderId) {
        pending.order.utrNote = "CF:" + (vJson.cf_payment_id || "PAID");
        finalizeVerifiedOrder(pending.order, pending.placedCart || [], pending.buyer || getCurrentBuyer());
      } else if (vJson && !vJson.paid) {
        showToast("Payment was not completed.");
      }
    } else if (cfKhataId) {
      const rawKhata = safeGet("dairy_pending_cf_khata");
      const pending = rawKhata ? JSON.parse(rawKhata) : null;
      const cfMode = (pending && pending.cfMode) || params.get("cf_mode") || storeSettings.cashfreeMode || "sandbox";
      const vRes = await fetch(
        `${gsUrl}${sep}action=verifyCashfreeOrder&orderId=${encodeURIComponent(cfKhataId)}&mode=${encodeURIComponent(cfMode)}&_t=${Date.now()}`,
        { cache: "no-store" }
      );
      const vJson = await vRes.json();
      if (vJson && vJson.paid && pending && pending.khataOrderId === cfKhataId) {
        await finalizeVerifiedKhataPayment(
          pending.buyerId,
          pending.buyerName,
          pending.amount,
          cfKhataId,
          vJson.cf_payment_id || "PAID"
        );
        switchShopView("account");
      } else if (vJson && !vJson.paid) {
        showToast("Khata payment was not completed.");
      }
    }

    window.history.replaceState({}, document.title, window.location.pathname);
  } catch (e) {}
}

window.addEventListener("DOMContentLoaded", handleCashfreeReturnRedirect);

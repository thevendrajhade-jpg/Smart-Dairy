// ============================================================================
// DAIRY MITRA V28 — ADMIN CASHFREE PAYMENT GATEWAY MODULE
// ============================================================================

(function() {
  const _origLoadStorefrontForm = typeof loadStorefrontSettingsForm === "function" ? loadStorefrontSettingsForm : null;
  if (_origLoadStorefrontForm) {
    loadStorefrontSettingsForm = function() {
      _origLoadStorefrontForm();
      const sf = getStoreSettings();
      const modeEl = document.getElementById("sfCashfreeMode");
      if (modeEl) modeEl.value = sf.cashfreeMode || "sandbox";
      const togEl = document.getElementById("sfToggleCashfree");
      if (togEl) togEl.checked = String(sf.enableCashfree) !== "false";
    };
  }

  const _origSaveStorefrontSettings = typeof saveStorefrontSettings === "function" ? saveStorefrontSettings : null;
  if (_origSaveStorefrontSettings) {
    saveStorefrontSettings = function() {
      _origSaveStorefrontSettings();
      const sf = getStoreSettings();
      sf.cashfreeMode = document.getElementById("sfCashfreeMode")?.value || "sandbox";
      sf.enableCashfree = document.getElementById("sfToggleCashfree")?.checked ? "true" : "false";
      safeSetStorage("dairy_erp_store_settings", JSON.stringify(sf));
      triggerAutoSync(getAppData());
    };
  }
})();

async function testAdminCashfreeConnection() {
  const btn = document.getElementById("cfTestConnBtn");
  const statusEl = document.getElementById("cfTestConnStatus");
  const mode = document.getElementById("sfCashfreeMode")?.value || getStoreSettings().cashfreeMode || "sandbox";
  const cfg = typeof getSyncConfig === "function" ? getSyncConfig() : { url: "" };
  const gsUrl = (cfg && cfg.url) ? cfg.url : (typeof DEFAULT_GS_URL !== "undefined" ? DEFAULT_GS_URL : "");

  if (!gsUrl) {
    if (statusEl) {
      statusEl.className = "pay-status-pill pay-status-err";
      statusEl.textContent = "Google Script URL is not configured.";
    }
    if (typeof showToast === "function") showToast("Google Script URL missing.");
    return;
  }

  if (btn) {
    btn.disabled = true;
    btn.textContent = "Testing...";
  }
  if (statusEl) {
    statusEl.className = "pay-status-pill pay-status-idle";
    statusEl.textContent = "Checking Cashfree " + mode.toUpperCase() + " credentials...";
  }

  try {
    const sep = gsUrl.includes("?") ? "&" : "?";
    const res = await fetch(
      `${gsUrl}${sep}action=testCashfreeConnection&mode=${encodeURIComponent(mode)}&_t=${Date.now()}`,
      { cache: "no-store" }
    );
    const json = await res.json();
    if (json && json.status === "success") {
      if (statusEl) {
        statusEl.className = "pay-status-pill pay-status-ok";
        statusEl.textContent = "✅ " + (json.message || ("Cashfree " + mode.toUpperCase() + " connected!"));
      }
      if (typeof showToast === "function") showToast(json.message || "Cashfree connection verified!");
    } else {
      const msg = (json && json.message) ? json.message : "Cashfree connection failed.";
      if (statusEl) {
        statusEl.className = "pay-status-pill pay-status-err";
        statusEl.textContent = "❌ " + msg;
      }
      if (typeof showToast === "function") showToast(msg);
    }
  } catch (err) {
    if (statusEl) {
      statusEl.className = "pay-status-pill pay-status-err";
      statusEl.textContent = "❌ Network error while checking Cashfree.";
    }
    if (typeof showToast === "function") showToast("Network error while testing Cashfree.");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "🔌 Test Cashfree Connection";
    }
  }
}

// ============================================================================
// FASTGROW MASTER GATE (V31.26.2)
// Connects /, /erp/, /shop/, /delivery/ to Master_Code_gs_v31.26.2.txt:
//  1) Real-time Platform Maintenance Kill-Switch
//  2) Multi-Client FG-xxxx License & Module Gate + Auto Client Sheet Routing
//  3) 7-Day Offline Grace Cache (works seamlessly with AES-256 Offline Vault)
//  4) Zero-Downtime Owner Bypass (when Master URL is empty or no ?client= param)
//  5) Live Website Inquiry Push & Official Pricing Sync
// ============================================================================
(function (global) {
  "use strict";

  const STATUS_CACHE_KEY = "fastgrow_master_public_status_v1";
  const LICENSE_CACHE_KEY = "fastgrow_client_license_v1";
  const GRACE_MS = 7 * 24 * 60 * 60 * 1000; // 7-day offline grace window

  function safeGet(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }

  function getMasterUrl() {
    if (typeof global.getMasterGsUrl === "function") return global.getMasterGsUrl();
    const s = safeGet("fastgrow_master_gs_url");
    if (s && s.trim()) return s.trim();
    return (typeof global.DEFAULT_MASTER_GS_URL === "string" ? global.DEFAULT_MASTER_GS_URL.trim() : "");
  }

  function getPortalFromScript() {
    try {
      const cur = document.currentScript || document.querySelector("script[data-fg-portal]");
      return (cur && cur.getAttribute("data-fg-portal")) || "main";
    } catch (e) {
      return "main";
    }
  }

  function getQueryParam(name) {
    try {
      return new URLSearchParams(global.location.search).get(name) || "";
    } catch (e) {
      return "";
    }
  }

  function renderFullOverlay(opts) {
    if (typeof document === "undefined") return;
    let el = document.getElementById("fgMasterGateOverlay");
    if (!el) {
      el = document.createElement("div");
      el.id = "fgMasterGateOverlay";
      el.style.cssText = [
        "position:fixed", "inset:0", "z-index:99999",
        "background:rgba(15,23,42,0.94)", "backdrop-filter:blur(8px)",
        "display:flex", "align-items:center", "justify-content:center", "padding:18px",
        "font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif"
      ].join(";");
      document.body.appendChild(el);
    }
    const waDigits = String(opts.supportWhatsapp || "919876543210").replace(/\D/g, "");
    const waUrl = "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(opts.waText || "Hello Fastgrow team, please help with my software access.");
    el.innerHTML =
      '<div style="max-width:420px;width:100%;background:#ffffff;color:#0f172a;border-radius:18px;padding:24px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.4);">' +
        '<div style="font-size:40px;margin-bottom:8px;">' + (opts.icon || "🛠️") + '</div>' +
        '<h2 style="margin:0 0 8px;font-size:20px;font-weight:800;">' + (opts.title || "Portal Notice") + '</h2>' +
        '<p style="margin:0 0 16px;font-size:14px;color:#475569;line-height:1.5;">' + (opts.message || "") + '</p>' +
        (opts.showLoginForm ? (
          '<form id="fgLicenseGateForm" style="display:flex;flex-direction:column;gap:10px;text-align:left;margin-bottom:14px;">' +
            '<input id="fgLicIdInput" type="text" required placeholder="License ID (e.g. FG-2041)" value="' + (opts.prefillId || "") + '" style="padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;text-transform:uppercase;">' +
            '<input id="fgLicPassInput" type="password" required placeholder="License Password" style="padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;">' +
            '<div id="fgLicErr" style="color:#dc2626;font-size:12px;font-weight:600;min-height:16px;"></div>' +
            '<button type="submit" style="padding:11px 16px;border:none;border-radius:10px;background:#1d4ed8;color:#fff;font-weight:700;font-size:14px;cursor:pointer;">🔓 Verify &amp; Activate License</button>' +
          '</form>'
        ) : "") +
        '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">' +
          '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;padding:10px 16px;border-radius:10px;background:#16a34a;color:#fff;font-weight:700;font-size:13px;text-decoration:none;">💬 WhatsApp Support</a>' +
          '<button type="button" onclick="location.reload()" style="padding:10px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-weight:700;font-size:13px;cursor:pointer;">🔄 Retry</button>' +
        '</div>' +
      '</div>';

    if (opts.showLoginForm && typeof opts.onSubmit === "function") {
      const form = document.getElementById("fgLicenseGateForm");
      if (form) {
        form.addEventListener("submit", function (ev) {
          ev.preventDefault();
          const cid = (document.getElementById("fgLicIdInput").value || "").trim().toUpperCase();
          const pass = (document.getElementById("fgLicPassInput").value || "").trim();
          opts.onSubmit(cid, pass, document.getElementById("fgLicErr"));
        });
      }
    }
  }

  function removeOverlay() {
    const el = document.getElementById("fgMasterGateOverlay");
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function applyClientSheetRouting(gsUrl) {
    if (!gsUrl || typeof gsUrl !== "string" || !gsUrl.trim()) return;
    try {
      const raw = safeGet("dairy_erp_sync_config");
      const cfg = raw ? JSON.parse(raw) : { autoSync: true };
      if (cfg.url !== gsUrl.trim()) {
        cfg.url = gsUrl.trim();
        cfg.autoSync = true;
        safeSet("dairy_erp_sync_config", JSON.stringify(cfg));
      }
    } catch (e) {}
  }

  async function fetchPublicStatus() {
    const url = getMasterUrl();
    if (!url) return null;
    try {
      const res = await fetch(url + "?action=getPublicMasterStatus", { method: "GET" });
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data.status === "success") {
        safeSet(STATUS_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: data }));
        return data;
      }
    } catch (e) {}
    try {
      const cached = JSON.parse(safeGet(STATUS_CACHE_KEY) || "null");
      return cached ? cached.data : null;
    } catch (e2) {
      return null;
    }
  }

  async function verifyLicenseOnline(memberId, password, portal, requirePassword) {
    const url = getMasterUrl();
    if (!url) return { status: "skipped", valid: true };
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "verifyClientLicense",
        memberId: memberId,
        password: password || "",
        portal: portal,
        requirePassword: requirePassword !== false
      })
    });
    return await res.json();
  }

  async function submitInquiry(lead) {
    const url = getMasterUrl();
    if (!url) return { status: "skipped" };
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "submitPublicInquiry",
          inquiry: {
            id: lead.id || ("inq_" + Date.now()),
            name: lead.name || "",
            businessName: lead.business || lead.businessName || "",
            phone: lead.phone || "",
            modules: lead.modules || { erp: true, shop: true, delivery: false },
            source: "fastgrow.online",
            message: lead.message || ""
          }
        })
      });
      return await res.json();
    } catch (e) {
      return { status: "error", message: String(e) };
    }
  }

  async function runGate(portal) {
    const url = getMasterUrl();
    if (!url) return { status: "owner_bypass" };

    // 1. Check platform maintenance switch
    const pub = await fetchPublicStatus();
    if (pub && Array.isArray(pub.platforms)) {
      const plat = pub.platforms.find(function (p) { return p.id === portal; });
      if (plat && plat.active === false) {
        renderFullOverlay({
          icon: "🛠️",
          title: plat.name + " Under Maintenance",
          message: "We are upgrading " + plat.url + " for a faster experience. Please check back shortly.",
          supportWhatsapp: pub.supportWhatsapp,
          waText: "Hello Fastgrow team, " + plat.name + " is showing maintenance screen."
        });
        return { status: "maintenance" };
      }
    }

    // 2. Main website does not require client license
    if (portal === "main") return { status: "ok", publicStatus: pub };

    // 3. Multi-client license gate (activates on ?client=FG-xxxx or existing client session or forced mode)
    const paramClient = getQueryParam("client").trim().toUpperCase();
    const forceLic = safeGet("fastgrow_require_client_license") === "1";
    let cachedLic = null;
    try { cachedLic = JSON.parse(safeGet(LICENSE_CACHE_KEY) || "null"); } catch (e) {}

    const activeClientId = paramClient || (cachedLic && cachedLic.memberId) || "";
    if (!activeClientId && !forceLic) {
      // Zero-Downtime Owner Bypass: direct fastgrow.online/erp/ without ?client= keeps owner dairy working smoothly
      return { status: "owner_bypass", publicStatus: pub };
    }

    const promptLogin = function (prefill, errText) {
      renderFullOverlay({
        icon: "🔐",
        title: "Fastgrow Client License Login",
        message: "Enter your Fastgrow License ID & Password to unlock " + portal.toUpperCase() + ".",
        supportWhatsapp: pub && pub.supportWhatsapp,
        showLoginForm: true,
        prefillId: prefill || activeClientId,
        onSubmit: async function (cid, pass, errEl) {
          if (errEl) errEl.textContent = "Verifying license...";
          try {
            const ver = await verifyLicenseOnline(cid, pass, portal, true);
            if (ver && ver.valid) {
              safeSet(LICENSE_CACHE_KEY, JSON.stringify({
                memberId: ver.memberId,
                businessName: ver.businessName,
                expiryDate: ver.expiryDate,
                modules: ver.modules,
                gsUrl: ver.gsUrl || "",
                verifiedAt: Date.now()
              }));
              applyClientSheetRouting(ver.gsUrl);
              removeOverlay();
              if (ver.gsUrl) global.location.reload();
            } else {
              if (errEl) errEl.textContent = (ver && ver.message) || "Invalid license credentials.";
            }
          } catch (e) {
            if (errEl) errEl.textContent = "Network error. Please check internet connection.";
          }
        }
      });
      if (errText) {
        const errEl = document.getElementById("fgLicErr");
        if (errEl) errEl.textContent = errText;
      }
    };

    if (!activeClientId) {
      promptLogin("", "");
      return { status: "login_required" };
    }

    // Online re-verification with 7-day offline grace fallback
    try {
      const online = typeof navigator === "undefined" ? true : navigator.onLine !== false;
      if (online) {
        const ver = await verifyLicenseOnline(activeClientId, "", portal, false);
        if (ver && ver.valid) {
          safeSet(LICENSE_CACHE_KEY, JSON.stringify({
            memberId: ver.memberId,
            businessName: ver.businessName,
            expiryDate: ver.expiryDate,
            modules: ver.modules,
            gsUrl: ver.gsUrl || "",
            verifiedAt: Date.now()
          }));
          applyClientSheetRouting(ver.gsUrl);
          return { status: "licensed", license: ver };
        }
        if (ver && ver.valid === false) {
          if (ver.reason === "not_found") {
            promptLogin(activeClientId, "License ID not found. Please check your FG-ID.");
          } else {
            renderFullOverlay({
              icon: ver.reason === "module_disabled" ? "🔒" : "⏳",
              title: ver.reason === "module_disabled" ? "Module Not Included" : "License Renewal Required",
              message: (ver.businessName ? ver.businessName + " — " : "") + (ver.message || "Your Fastgrow license is inactive."),
              supportWhatsapp: ver.supportWhatsapp || (pub && pub.supportWhatsapp),
              waText: "Hello Fastgrow team, please renew/activate license " + activeClientId + " for " + portal.toUpperCase() + "."
            });
          }
          return { status: "blocked", reason: ver.reason };
        }
      }
    } catch (e) {}

    // Offline 7-day grace window
    if (cachedLic && cachedLic.memberId === activeClientId && cachedLic.verifiedAt && (Date.now() - cachedLic.verifiedAt) <= GRACE_MS) {
      if (cachedLic.modules && cachedLic.modules[portal] !== false) {
        applyClientSheetRouting(cachedLic.gsUrl);
        return { status: "offline_grace", license: cachedLic };
      }
    }

    promptLogin(activeClientId, "Please verify your Fastgrow license while online.");
    return { status: "login_required" };
  }

  const portalName = getPortalFromScript();
  global.FastgrowMasterGate = {
    version: "31.26.2",
    portal: portalName,
    getMasterUrl: getMasterUrl,
    fetchPublicStatus: fetchPublicStatus,
    submitInquiry: submitInquiry,
    runGate: runGate
  };

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      runGate(portalName);
    });
  }
})(typeof window !== "undefined" ? window : globalThis);

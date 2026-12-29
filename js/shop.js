// ============================================================================
// DAIRY MITRA FRESH - BUYER PORTAL CONTROLLER (js/shop.js)
// ============================================================================

function safeGet(k, fb = null) { try { return localStorage.getItem(k) || fb; } catch (e) { return fb; } }
    function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

    function showToast(msg) {
      const t = document.getElementById("shopToast");
      t.innerText = msg;
      t.classList.add("show");
      setTimeout(() => t.classList.remove("show"), 3000);
    }

    // --- STATE ---
    let storeSettings = {
      dairyName: "Dairy Mitra Fresh",
      headerTagline: "100% Pure Farm Fresh Dairy",
      logoUrl: "",
      announcement: "Fresh Farm Milk & Pure Dairy Delivered Daily!",
      heroTitle: "Pure Farm-Fresh A2 Milk",
      heroSubtitle: "From free-grazing Gir cows straight to your glass every morning.",
      heroImg1: "",
      heroImg2: "",
      heroImg3: "",
      enableHeroTheme: "true",
      footerText: "© 2026 Dairy Mitra Fresh. All rights reserved.",
      aboutText: "Farm-fresh pure cow & buffalo milk, desi ghee, and paneer delivered daily to your doorstep.",
      contactPhone: "+91 98765 43210",
      contactEmail: "support@dairymitra.in",
      storeAddress: "Main Dairy Road, Near Bus Stand",
      mapUrl: "https://maps.google.com/?q=Jaipur,India",
      fssaiNo: "12224026000123",
      gstNo: "08ABCDE1234F1Z5",
      returnPolicy: "Perishable dairy products can be reported within 4 hours of delivery with a photo for an instant replacement or full refund to your wallet/UPI.",
      termsConditions: "1. Morning orders must be placed before 9:00 PM the previous night.\n2. Subscription pauses must be marked before 9:00 PM.\n3. Monthly Khata bills are settled by the 5th of every month.",
      privacyPolicy: "We collect your name, mobile number, and delivery address solely to deliver your dairy orders and send order updates. We never share your data with third parties.",
      whatsapp: "919876543210",
      upiId: "dairy@okaxis",
      morningSlot: "Morning (6:00 AM - 9:00 AM)",
      eveningSlot: "Evening (5:00 PM - 8:00 PM)",
      minOrder: "50",
      deliveryFee: "20",
      freeDeliveryAbove: "300",
      coupons: "MILK10:10, FRESH5:5",
      subDailyDays: "30",
      subDailyDisc: "10",
      subAltDays: "15",
      subAltDisc: "5",
      subWeekendDays: "8",
      subWeekendDisc: "5",
      enableSubPrepaid: "true",
      enableSubscriptions: "true",
      enableUpiQr: "true",
      enableKhata: "true",
      enableCoupons: "true",
      enableWhatsapp: "true",
      enableLottieLoader: "true",
      lottieDriveUrl: "",
      loaderText: "Pure Farm Milk Loading...",
      themePreset: "royal-blue",
      themePrimary: "#1e40af",
      themeSecondary: "#059669",
      themeBg: "#f8fafc",
      themeHeaderBg: "#ffffff"
    };

    let catalogItems = [
      { id: "P-1", category: "Milk", name: "Fresh Cow Milk", unit: "Ltr", rate: 55, description: "Farm fresh pure cow milk", imageUrl: "", inStock: true, icon: "🥛" },
      { id: "P-2", category: "Milk", name: "Fresh Buffalo Milk", unit: "Ltr", rate: 70, description: "Rich creamy buffalo milk", imageUrl: "", inStock: true, icon: "🥛" },
      { id: "P-3", category: "Ghee", name: "Desi Cow Ghee", unit: "Kg", rate: 650, description: "Traditional bilona desi ghee", imageUrl: "", inStock: true, icon: "🧈" },
      { id: "P-4", category: "Paneer", name: "Fresh Paneer", unit: "Kg", rate: 360, description: "Soft homemade malai paneer", imageUrl: "", inStock: true, icon: "🧀" },
      { id: "P-5", category: "Curd", name: "Sweet / Plain Curd", unit: "Kg", rate: 70, description: "Thick fresh dahi", imageUrl: "", inStock: true, icon: "🥣" }
    ];

    let allBuyers = [];
    let allOrders = [];
    let allProductSales = [];
    let allSubs = [];
    let allSupportTickets = [];
    let buyerSupportPhotoData = "";
    let cart = [];
    let activeCategory = "All";
    let appliedCoupon = null;
    let capturedGpsLink = "";

    function loadLocalFallback() {
      try {
        const erpRaw = safeGet("dairy_erp_data");
        if (erpRaw) {
          const erp = JSON.parse(erpRaw);
          if (Array.isArray(erp.products) && erp.products.length > 0) catalogItems = erp.products;
          if (Array.isArray(erp.buyers)) allBuyers = erp.buyers;
          if (Array.isArray(erp.onlineOrders)) allOrders = erp.onlineOrders;
          if (Array.isArray(erp.productSales)) allProductSales = erp.productSales;
          if (Array.isArray(erp.subscriptions)) allSubs = erp.subscriptions;
          if (Array.isArray(erp.supportTickets)) allSupportTickets = erp.supportTickets;
        }
        const sfRaw = safeGet("dairy_erp_store_settings");
        if (sfRaw) storeSettings = { ...storeSettings, ...JSON.parse(sfRaw) };
        const cartRaw = safeGet("dairy_shop_cart");
        if (cartRaw) cart = JSON.parse(cartRaw);
      } catch (e) {}
    }

    function getCurrentBuyer() {
      try {
        const id = safeGet("dairy_shop_buyer_id");
        if (!id) return null;
        return allBuyers.find(b => String(b.id) === String(id)) || JSON.parse(safeGet("dairy_shop_buyer_obj") || "null");
      } catch (e) { return null; }
    }

    function setCurrentBuyer(buyer) {
      if (buyer) {
        safeSet("dairy_shop_buyer_id", buyer.id);
        safeSet("dairy_shop_buyer_obj", JSON.stringify(buyer));
      } else {
        try { localStorage.removeItem("dairy_shop_buyer_id"); localStorage.removeItem("dairy_shop_buyer_obj"); } catch (e) {}
      }
      renderHeaderBuyer();
    }

    async function syncShopData(silent = true) {
      try {
        const res = await fetch((getSyncConfig().url || DEFAULT_GS_URL) + "?action=getAll&_t=" + Date.now());
        const json = await res.json();
        if (json && json.status === "success" && json.data) {
          if (json.data.storeSettings && Object.keys(json.data.storeSettings).length > 0) {
            const prevLottieUrl = String(storeSettings.lottieDriveUrl || "").trim();
            storeSettings = { ...storeSettings, ...json.data.storeSettings };
            safeSet("dairy_erp_store_settings", JSON.stringify(storeSettings));
            const nextLottieUrl = String(storeSettings.lottieDriveUrl || "").trim();
            if (nextLottieUrl !== prevLottieUrl && String(storeSettings.enableLottieLoader) !== "false") {
              fetchAndCacheShopLottie(nextLottieUrl).catch(() => {});
            }
          }
          if (Array.isArray(json.data.salesItems) && json.data.salesItems.length > 0) {
            catalogItems = json.data.salesItems.filter(it => it.productName || it.name).map((it, i) => ({
              id: String(it.id || ("SI-" + (i + 1))),
              category: String(it.Catagory || it.category || "General"),
              name: String(it.productName || it.name),
              unit: String(it.Unit_KG_ML || it.unit || "Unit"),
              rate: parseFloat(it.Sale_rate !== undefined ? it.Sale_rate : it.rate) || 0,
              description: String(it.Description || ""),
              imageUrl: String(it.Image_URL || ""),
              inStock: String(it.In_Stock || "true").toLowerCase() !== "false",
              icon: "🥛"
            }));
          }
          if (Array.isArray(json.data.buyers)) allBuyers = json.data.buyers;
          if (Array.isArray(json.data.onlineOrders)) allOrders = json.data.onlineOrders;
      if (Array.isArray(json.data.productSales)) allProductSales = json.data.productSales;
          if (Array.isArray(json.data.subscriptions)) {
            const serverIds = new Set(json.data.subscriptions.map(s => String(s.id)));
            const localOnly = allSubs.filter(s => !serverIds.has(String(s.id)));
            allSubs = [...localOnly, ...json.data.subscriptions];
          }
          if (Array.isArray(json.data.supportTickets)) {
            const localMap = new Map(allSupportTickets.map(t => [String(t.id), t]));
            const merged = json.data.supportTickets.map(st => {
              const loc = localMap.get(String(st.id));
              if (!loc) return st;
              let locMsgs = [], srvMsgs = [];
              try { locMsgs = typeof loc.messagesJson === "string" ? JSON.parse(loc.messagesJson) : (loc.messagesJson || []); } catch (e) {}
              try { srvMsgs = typeof st.messagesJson === "string" ? JSON.parse(st.messagesJson) : (st.messagesJson || []); } catch (e) {}
              const locTime = new Date(loc.updatedAt || 0).getTime() || 0;
              const srvTime = new Date(st.updatedAt || 0).getTime() || 0;
              if (srvMsgs.length > locMsgs.length || srvTime >= locTime) {
                return st;
              }
              return loc;
            });
            const srvIds = new Set(json.data.supportTickets.map(t => String(t.id)));
            const localOnlyT = allSupportTickets.filter(t => !srvIds.has(String(t.id)));
            allSupportTickets = [...localOnlyT, ...merged];
            if (typeof persistBuyerSupportTickets === 'function') persistBuyerSupportTickets();
          }
          applyStoreBranding();
          renderAllShopViews();
          if (!silent) showToast("Store updated from server!");
        }
      } catch (e) {
        if (!silent) showToast("Using offline/local store data.");
      }
    }

    async function postToSheet(payload) {
      try {
        await fetch((getSyncConfig().url || DEFAULT_GS_URL), {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
      } catch (e) {}
    }

    // ============================================================================
    // V31.17: DYNAMIC BUYER THEME COLOR ENGINE (0ms CSS VARIABLES) + LOTTIE LOADER
    // ============================================================================
    const SHOP_LOTTIE_CACHE_KEY = "dairy_shop_lottie_cache_v1";
    let _shopLottieAnim = null;
    let _shopLottieShownAt = 0;
    let _shopLottieHidden = false;
    let _shopLottieSafetyTimer = null;

    function normalizeHexColor(val, fallback) {
      const s = String(val || "").trim();
      return /^#[0-9a-fA-F]{6}$/.test(s) ? s.toLowerCase() : fallback;
    }

    function darkenHexColor(hex, factor = 0.82) {
      const h = normalizeHexColor(hex, "#1e40af").slice(1);
      const r = Math.max(0, Math.min(255, Math.round(parseInt(h.slice(0, 2), 16) * factor)));
      const g = Math.max(0, Math.min(255, Math.round(parseInt(h.slice(2, 4), 16) * factor)));
      const b = Math.max(0, Math.min(255, Math.round(parseInt(h.slice(4, 6), 16) * factor)));
      return "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("");
    }

    function getContrastTextColor(hex) {
      const h = normalizeHexColor(hex, "#1e40af").slice(1);
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
      return yiq >= 155 ? "#0f172a" : "#ffffff";
    }

    function applyBuyerThemeColors(sf) {
      const cfg = sf || storeSettings || {};
      const primary = normalizeHexColor(cfg.themePrimary, "#1e40af");
      const primaryDark = darkenHexColor(primary, 0.82);
      const secondary = normalizeHexColor(cfg.themeSecondary, "#059669");
      const bg = normalizeHexColor(cfg.themeBg, "#f8fafc");
      const headerBg = normalizeHexColor(cfg.themeHeaderBg, "#ffffff");
      const primaryContrast = getContrastTextColor(primary);
      const headerText = getContrastTextColor(headerBg);

      if (typeof document !== "undefined" && document.documentElement && document.documentElement.style) {
        const rootStyle = document.documentElement.style;
        rootStyle.setProperty("--primary", primary);
        rootStyle.setProperty("--primary-dark", primaryDark);
        rootStyle.setProperty("--secondary", secondary);
        rootStyle.setProperty("--bg", bg);
        rootStyle.setProperty("--header-bg", headerBg);
        rootStyle.setProperty("--primary-contrast", primaryContrast);
        rootStyle.setProperty("--header-text", headerText);
      }
      return { primary, primaryDark, secondary, bg, headerBg, primaryContrast, headerText };
    }

    function _renderShopLottieData(animData) {
      const stage = document.getElementById("shopLottieStage");
      if (!stage || !animData || typeof lottie === "undefined" || !lottie.loadAnimation) return false;
      try {
        if (_shopLottieAnim) {
          _shopLottieAnim.destroy();
          _shopLottieAnim = null;
        }
        stage.innerHTML = "";
        _shopLottieAnim = lottie.loadAnimation({
          container: stage,
          renderer: "svg",
          loop: true,
          autoplay: true,
          animationData: animData
        });
        return true;
      } catch (e) {
        return false;
      }
    }

    async function fetchAndCacheShopLottie(rawUrl) {
      const target = String(rawUrl || "").trim();
      let animData = null;
      if (!target) {
        const r = await fetch("../assets/cow-drink-milk.json");
        if (!r.ok) return null;
        animData = await r.json();
      } else if (/drive\.google\.com|^[A-Za-z0-9_-]{20,}$/i.test(target)) {
        const gsUrl = (typeof getSyncConfig === "function" && getSyncConfig().url) ? getSyncConfig().url : DEFAULT_GS_URL;
        const r = await fetch(gsUrl + "?action=getDriveJson&url=" + encodeURIComponent(target));
        const j = await r.json();
        if (j && j.status === "success" && j.data) animData = j.data;
      } else {
        const r = await fetch(target);
        if (r.ok) animData = await r.json();
      }
      if (animData && typeof animData === "object") {
        try {
          safeSet(SHOP_LOTTIE_CACHE_KEY, JSON.stringify({ url: target, data: animData, ts: Date.now() }));
        } catch (e) {}
      }
      return animData;
    }

    function initShopLottieLoader() {
      const overlay = document.getElementById("shopLottieOverlay");
      if (!overlay) return;
      if (String(storeSettings.enableLottieLoader) === "false") {
        overlay.classList.add("hidden");
        _shopLottieHidden = true;
        return;
      }
      _shopLottieShownAt = Date.now();
      _shopLottieHidden = false;
      const txtEl = document.getElementById("shopLottieText");
      if (txtEl) txtEl.innerText = storeSettings.loaderText || "Pure Farm Milk Loading...";

      const desiredUrl = String(storeSettings.lottieDriveUrl || "").trim();
      let renderedFromCache = false;
      try {
        const cachedRaw = safeGet(SHOP_LOTTIE_CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (cached && cached.data && String(cached.url || "") === desiredUrl) {
            renderedFromCache = _renderShopLottieData(cached.data);
          }
        }
      } catch (e) {}

      if (!renderedFromCache) {
        fetchAndCacheShopLottie(desiredUrl).then(data => {
          if (data && !_shopLottieHidden) _renderShopLottieData(data);
        }).catch(() => {
          if (desiredUrl) {
            fetchAndCacheShopLottie("").then(fb => {
              if (fb && !_shopLottieHidden) _renderShopLottieData(fb);
            }).catch(() => {});
          }
        });
      }

      if (_shopLottieSafetyTimer) clearTimeout(_shopLottieSafetyTimer);
      _shopLottieSafetyTimer = setTimeout(() => hideShopLottieLoader(true), 3500);
    }

    function hideShopLottieLoader(force = false) {
      if (_shopLottieHidden) return;
      const elapsed = Date.now() - _shopLottieShownAt;
      const delay = force ? 0 : Math.max(0, 700 - elapsed);
      setTimeout(() => {
        if (_shopLottieHidden) return;
        _shopLottieHidden = true;
        const overlay = document.getElementById("shopLottieOverlay");
        if (overlay) overlay.classList.add("hidden");
        if (_shopLottieSafetyTimer) {
          clearTimeout(_shopLottieSafetyTimer);
          _shopLottieSafetyTimer = null;
        }
        setTimeout(() => {
          if (_shopLottieAnim) {
            try { _shopLottieAnim.destroy(); } catch (e) {}
            _shopLottieAnim = null;
          }
        }, 380);
      }, delay);
    }

    function applyStoreBranding() {
      applyBuyerThemeColors(storeSettings);
      if (typeof updateFloatingWaHelpBtn === "function") updateFloatingWaHelpBtn();
      const sName = storeSettings.dairyName || "Dairy Mitra Fresh";
      document.title = sName + " - Online Store";
      document.getElementById("brandTitleText").innerText = sName;
      const tagEl = document.getElementById("headerTaglineText");
      if (tagEl) {
        tagEl.innerText = storeSettings.headerTagline || "";
        tagEl.style.display = storeSettings.headerTagline ? "block" : "none";
      }
      document.getElementById("announceBar").innerText = storeSettings.announcement || "";
      document.getElementById("announceBar").style.display = storeSettings.announcement ? "block" : "none";
      document.getElementById("footerTextDisplay").innerText = storeSettings.footerText || ("© 2026 " + sName);

      const callLink = document.getElementById("headerCallLink");
      if (callLink) {
        if (storeSettings.contactPhone) {
          callLink.href = "tel:" + String(storeSettings.contactPhone).replace(/\s+/g, "");
          callLink.innerText = "📞 " + storeSettings.contactPhone;
          callLink.style.display = "inline-flex";
        } else {
          callLink.style.display = "none";
        }
      }
      const mapLink = document.getElementById("headerMapLink");
      if (mapLink) {
        if (storeSettings.mapUrl) {
          mapLink.href = storeSettings.mapUrl;
          mapLink.style.display = "inline-flex";
        } else {
          mapLink.style.display = "none";
        }
      }

      const logoBox = document.getElementById("brandLogoBox");
      if (storeSettings.logoUrl) {
        logoBox.innerHTML = `<img src="${storeSettings.logoUrl}" alt="Logo">`;
      } else {
        logoBox.innerHTML = "🥛";
      }

      // Footer Branding & Licenses (FSSAI / GST)
      const fbTitle = document.getElementById("footerBrandTitle");
      if (fbTitle) fbTitle.innerText = "🥛 " + sName;
      const fAbout = document.getElementById("footerAboutText");
      if (fAbout) fAbout.innerText = storeSettings.aboutText || "";
      const badgesEl = document.getElementById("footerLegalBadges");
      if (badgesEl) {
        let bHtml = "";
        if (storeSettings.fssaiNo) bHtml += `<span class="footer-badge-item">✅ FSSAI Lic No: <strong>${storeSettings.fssaiNo}</strong></span>`;
        if (storeSettings.gstNo) bHtml += `<span class="footer-badge-item">🧾 GSTIN: <strong>${storeSettings.gstNo}</strong></span>`;
        badgesEl.innerHTML = bHtml;
      }

      // Footer Contact & Map
      const fContact = document.getElementById("footerContactDetails");
      if (fContact) {
        let cHtml = "";
        if (storeSettings.storeAddress) cHtml += `<div>📍 ${storeSettings.storeAddress}</div>`;
        if (storeSettings.contactPhone) cHtml += `<div>📞 <a href="tel:${String(storeSettings.contactPhone).replace(/\s+/g,"")}">${storeSettings.contactPhone}</a></div>`;
        if (storeSettings.contactEmail) cHtml += `<div>✉️ <a href="mailto:${storeSettings.contactEmail}">${storeSettings.contactEmail}</a></div>`;
        fContact.innerHTML = cHtml;
      }

      const waWrap = document.getElementById("footerWaWrap");
      if (waWrap) {
        let btns = "";
        if (String(storeSettings.enableWhatsapp) !== "false" && storeSettings.whatsapp) {
          btns += `<a href="https://wa.me/${String(storeSettings.whatsapp).replace(/\D/g,"")}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">💬 WhatsApp Support</a>`;
        }
        if (storeSettings.mapUrl) {
          btns += `<a href="${storeSettings.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="background:#1e293b;color:#fff;border-color:#334155;">🗺️ Open Map</a>`;
        }
        waWrap.innerHTML = btns;
      }

      document.getElementById("navSubsBtn").style.display = String(storeSettings.enableSubscriptions) !== "false" ? "inline-flex" : "none";
      document.getElementById("couponSection").style.display = String(storeSettings.enableCoupons) !== "false" ? "flex" : "none";

      const showTheme = String(storeSettings.enableHeroTheme) !== "false";
      const heroEl = document.getElementById("heroShowcase");
      const trustEl = document.getElementById("farmTrustStrip");
      const storyEl = document.getElementById("farmStorySection");
      const sunsetEl = document.getElementById("eveningSunsetBanner");
      if (heroEl) heroEl.style.display = showTheme ? "block" : "none";
      if (trustEl) trustEl.style.display = showTheme ? "grid" : "none";
      if (storyEl) storyEl.style.display = showTheme ? "block" : "none";
      if (sunsetEl) sunsetEl.style.display = showTheme ? "block" : "none";

      if (showTheme) {
        const img1 = storeSettings.heroImg1 || "../images/hero-milk-pour.jpg";
        const img2 = storeSettings.heroImg2 || "../images/gir-cows-grazing.jpg";
        const img3 = storeSettings.heroImg3 || "../images/evening-cows-return.jpg";
        const setBg = (id, url) => { const el = document.getElementById(id); if (el) el.style.backgroundImage = `url('${url}')`; };
        setBg("heroSlide0", img1);
        setBg("heroSlide1", img2);
        setBg("heroSlide2", img3);
        setBg("storyImg0", img1);
        setBg("storyImg1", img2);
        setBg("storyImg2", img3);
        setBg("eveningSunsetBanner", img3);
        const hTitle = document.getElementById("heroTitleDisplay");
        const hSub = document.getElementById("heroSubtitleDisplay");
        if (hTitle) hTitle.innerText = storeSettings.heroTitle || "Pure Farm-Fresh A2 Milk";
        if (hSub) hSub.innerText = storeSettings.heroSubtitle || "From free-grazing Gir cows straight to your glass every morning.";
        startHeroAutoplay();
      }
    }
    let heroIdx = 0;
    let heroTimer = null;
    function goHeroSlide(idx) {
      const slides = document.querySelectorAll("#heroSlidesWrap .hero-slide");
      const dots = document.querySelectorAll("#heroDotsWrap .hero-dot");
      if (!slides.length) return;
      heroIdx = ((idx % slides.length) + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === heroIdx));
      dots.forEach((d, i) => d.classList.toggle("active", i === heroIdx));
    }
    function stepHeroSlide(delta) {
      goHeroSlide(heroIdx + delta);
      startHeroAutoplay();
    }
    function startHeroAutoplay() {
      clearInterval(heroTimer);
      heroTimer = setInterval(() => goHeroSlide(heroIdx + 1), 5000);
    }


    function openPolicyModal(type) {
      const titleEl = document.getElementById("policyModalTitle");
      const bodyEl = document.getElementById("policyModalBody");
      const escHtml = s => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n/g,"<br>");
      if (type === "contact") {
        titleEl.innerText = "📞 Contact Us & Store Details";
        bodyEl.innerHTML = `
          <p><strong>${storeSettings.dairyName || "Dairy Mitra Fresh"}</strong></p>
          ${storeSettings.storeAddress ? `<p style="margin-top:8px;">📍 <strong>Address:</strong> ${escHtml(storeSettings.storeAddress)}</p>` : ""}
          ${storeSettings.contactPhone ? `<p style="margin-top:8px;">📞 <strong>Phone:</strong> <a href="tel:${String(storeSettings.contactPhone).replace(/\s+/g,"")}">${escHtml(storeSettings.contactPhone)}</a></p>` : ""}
          ${storeSettings.contactEmail ? `<p style="margin-top:8px;">✉️ <strong>Email:</strong> <a href="mailto:${escHtml(storeSettings.contactEmail)}">${escHtml(storeSettings.contactEmail)}</a></p>` : ""}
          ${storeSettings.fssaiNo ? `<p style="margin-top:8px;">✅ <strong>FSSAI No:</strong> ${escHtml(storeSettings.fssaiNo)}</p>` : ""}
          ${storeSettings.gstNo ? `<p style="margin-top:8px;">🧾 <strong>GSTIN:</strong> ${escHtml(storeSettings.gstNo)}</p>` : ""}
          <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
            ${storeSettings.mapUrl ? `<a href="${storeSettings.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">🗺️ View on Google Maps</a>` : ""}
            ${storeSettings.whatsapp ? `<a href="https://wa.me/${String(storeSettings.whatsapp).replace(/\D/g,"")}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">💬 Chat on WhatsApp</a>` : ""}
          </div>
        `;
      } else if (type === "return") {
        titleEl.innerText = "↩️ Return & Refund Policy";
        bodyEl.innerHTML = `<p>${escHtml(storeSettings.returnPolicy || "Please contact support within 4 hours of delivery for any quality issue.")}</p>`;
      } else if (type === "terms") {
        titleEl.innerText = "📜 Terms & Conditions";
        bodyEl.innerHTML = `<p>${escHtml(storeSettings.termsConditions || "Standard dairy delivery terms apply.")}</p>`;
      } else {
        titleEl.innerText = "🔒 Privacy Policy";
        bodyEl.innerHTML = `<p>${escHtml(storeSettings.privacyPolicy || "Your personal details are kept private and used only for order delivery.")}</p>`;
      }
      document.getElementById("policyModal").classList.add("open");
    }

    function closePolicyModal() {
      document.getElementById("policyModal").classList.remove("open");
    }

    function switchShopView(viewId) {
      const targetPane = document.getElementById("view-" + viewId);
      if (!targetPane) return;
      document.querySelectorAll(".view-pane").forEach(v => v.classList.remove("active"));
      targetPane.classList.add("active");
      const map = { catalog: 0, orders: 1, subscriptions: 2, account: 3 };
      document.querySelectorAll(".nav-pill").forEach((p, idx) => p.classList.toggle("active", idx === map[viewId]));
      document.querySelectorAll("#mobileBottomNav .mob-nav-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-mob-view") === viewId);
      });
      if (typeof closeCategoriesSheet === "function") closeCategoriesSheet();
      renderAllShopViews();
      try {
        if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } catch (e) {}
    }

    function renderHeaderBuyer() {
      const b = getCurrentBuyer();
      const greetEl = document.getElementById("buyerGreetingText");
      if (greetEl) greetEl.innerText = b ? `${b.name} (${b.phone})` : (typeof tShop === "function" ? tShop("Guest Buyer", "गेस्ट ग्राहक") : "Guest Buyer");
      const authBtn = document.getElementById("authBtn");
      if (authBtn) {
        const lbl = authBtn.querySelector(".hdr-label");
        const dot = document.getElementById("authOnlineDot");
        const accTxt = typeof tShop === "function" ? tShop("Account", "खाता") : "Account";
        const loginTxt = typeof tShop === "function" ? tShop("Login / Signup", "लॉगिन / साइनअप") : "Login / Signup";
        if (lbl) lbl.textContent = b ? accTxt : loginTxt;
        else authBtn.innerText = b ? ("👤 " + accTxt) : ("👤 " + loginTxt);
        if (dot) dot.style.display = b ? "inline-block" : "none";
        authBtn.classList.toggle("is-logged-in", !!b);
        authBtn.title = b ? `${b.name} (${b.phone})` : loginTxt;
        authBtn.onclick = b ? () => switchShopView("account") : () => openAuthModal("login");
      }
      const logoutBtn = document.getElementById("logoutBtn");
      if (logoutBtn) logoutBtn.style.display = b ? "inline-flex" : "none";
    }

    function renderCatalog() {
      const cats = ["All", ...new Set(catalogItems.map(i => i.category || "General"))];
      document.getElementById("categoryPills").innerHTML = cats.map(c =>
        `<button type="button" class="cat-pill ${activeCategory===c?'active':''}" onclick="activeCategory='${c}';renderCatalog()">${c}</button>`
      ).join("");

      const searchEl = document.getElementById("shopSearchInput");
      const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
      const clearBtn = document.getElementById("shopSearchClearBtn");
      if (clearBtn) clearBtn.style.display = q.length > 0 ? "inline-flex" : "none";

      const grid = document.getElementById("shopProductGrid");
      if (!grid) return;
      if (!Array.isArray(catalogItems) || catalogItems.length === 0) {
        if (typeof renderCatalogSkeleton === "function") renderCatalogSkeleton();
        return;
      }

      if (typeof renderSortFilterBar === "function") renderSortFilterBar();
      const wishList = (typeof getShopWishlist === "function") ? getShopWishlist() : [];
      let filtered = catalogItems.filter(it =>
        (activeCategory === "All" || (it.category || "General") === activeCategory) &&
        ((it.name || "").toLowerCase().includes(q) || (it.description || "").toLowerCase().includes(q))
      );
      if (typeof shopInStockOnly !== "undefined" && shopInStockOnly) {
        filtered = filtered.filter(it => it.inStock !== false);
      }
      if (typeof shopWishlistOnly !== "undefined" && shopWishlistOnly) {
        filtered = filtered.filter(it => wishList.includes(String(it.id)));
      }
      if (typeof shopSortMode !== "undefined" && shopSortMode === "price_asc") {
        filtered = [...filtered].sort((a, b) => (parseFloat(a.rate) || 0) - (parseFloat(b.rate) || 0));
      } else if (typeof shopSortMode !== "undefined" && shopSortMode === "price_desc") {
        filtered = [...filtered].sort((a, b) => (parseFloat(b.rate) || 0) - (parseFloat(a.rate) || 0));
      }

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="empty-catalog-msg">🔍 No matching products found. <button type="button" class="btn btn-outline btn-sm" style="margin-left:8px;" onclick="clearShopSearch()">Reset Filter</button></div>`;
        return;
      }

      grid.innerHTML = filtered.map(it => {
        const inStk = it.inStock !== false;
        const imgHtml = it.imageUrl ? `<img src="${it.imageUrl}" alt="${it.name}" loading="lazy" decoding="async">` : (it.icon || "🥛");
        const cartEntry = cart.find(c => String(c.id) === String(it.id));
        const cartQty = cartEntry ? (Number(cartEntry.qty) || 0) : 0;
        const rateNum = parseFloat(it.rate || 0);
        const mrpNum = parseFloat(it.mrp || 0);
        const hasMrpOffer = mrpNum > rateNum && rateNum > 0;
        const offPct = hasMrpOffer ? Math.round(((mrpNum - rateNum) / mrpNum) * 100) : 0;
        const badgeText = (typeof getProductTrustBadge === "function") ? getProductTrustBadge(it) : "";
        const badgeHtml = badgeText ? `<span class="prod-trust-badge">${badgeText}</span>` : "";
        const offBadgeHtml = (hasMrpOffer && offPct > 0) ? `<span class="prod-off-pill">${offPct}% OFF</span>` : "";
        const addLabel = (typeof tShop === "function") ? tShop("🛒 Add to Cart", "🛒 कार्ट में जोड़ें") : "🛒 Add to Cart";
        const unavailLabel = (typeof tShop === "function") ? tShop("Unavailable", "स्टॉक में नहीं") : "Unavailable";
        const inStockLabel = (typeof tShop === "function") ? tShop("In Stock", "उपलब्ध") : "In Stock";
        const outStockLabel = (typeof tShop === "function") ? tShop("Out of Stock", "खत्म") : "Out of Stock";
        const primaryActionHtml = (inStk && cartQty > 0)
          ? `<div class="inline-qty-stepper" data-qty-id="${it.id}">
              <button type="button" class="stepper-btn" onclick="changeCartQty('${it.id}', -1)" aria-label="Decrease ${it.name} quantity">−</button>
              <span class="stepper-val">${cartQty}</span>
              <button type="button" class="stepper-btn" onclick="changeCartQty('${it.id}', 1)" aria-label="Increase ${it.name} quantity">+</button>
            </div>`
          : `<button type="button" class="btn btn-primary btn-sm" style="flex:1;" ${inStk?'':'disabled'} onclick="addToCart('${it.id}')">
              ${inStk ? addLabel : unavailLabel}
            </button>`;
        const isWished = wishList.includes(String(it.id));
        return `
          <div class="prod-card" data-product-id="${it.id}">
            <div class="prod-img-wrap">
              <div class="prod-img-box" style="cursor:pointer;" onclick="openProductDetailModal('${it.id}')" title="View product details">${imgHtml}</div>
              ${badgeHtml}
              ${offBadgeHtml}
              <button type="button" class="prod-wish-btn ${isWished ? 'active' : ''}" onclick="toggleWishlist('${it.id}', event)" title="${isWished ? 'Remove from Favourites' : 'Save to Favourites'}" aria-label="${isWished ? 'Remove from Favourites' : 'Save to Favourites'}">${isWished ? '❤️' : '🤍'}</button>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                <small style="color:var(--muted);">${it.category || "Dairy"}</small>
                <span class="stock-badge ${inStk?'in-stock':'out-stock'}">${inStk?inStockLabel:outStockLabel}</span>
              </div>
              <div class="prod-title" style="cursor:pointer;" onclick="openProductDetailModal('${it.id}')">${it.name}</div>
              <div class="prod-desc">${it.description || ""}</div>
            </div>
            <div>
              <div class="prod-price-row">
                <span class="prod-price">₹${rateNum.toFixed(2)}</span>
                ${hasMrpOffer ? `<span class="prod-mrp">₹${mrpNum.toFixed(0)}</span>` : ""}
                <small style="color:var(--muted);">/ ${it.unit || "Unit"}</small>
              </div>
              <div class="prod-card-actions">
                ${primaryActionHtml}
                <button type="button" class="btn btn-outline btn-sm prod-share-btn" onclick="shareProductLink('${it.id}')" title="Share product link" aria-label="Share ${it.name}">🔗</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    function addToCart(itemId) {
      const prod = catalogItems.find(p => String(p.id) === String(itemId));
      if (!prod || prod.inStock === false) return;
      const existing = cart.find(c => String(c.id) === String(itemId));
      if (existing) existing.qty += 1;
      else cart.push({ id: prod.id, name: prod.name, unit: prod.unit, rate: parseFloat(prod.rate)||0, qty: 1 });
      safeSet("dairy_shop_cart", JSON.stringify(cart));
      updateCartBadge();
      if (typeof triggerCartBounce === "function") triggerCartBounce();
      renderCatalog();
      if (typeof renderOrderAgainStrip === "function") renderOrderAgainStrip();
      if (typeof renderRecentlyViewedStrip === "function") renderRecentlyViewedStrip();
      showToast(`${prod.name} added to cart!`);
    }

    function updateCartBadge() {
      const count = cart.reduce((s, c) => s + (Number(c.qty) || 0), 0);
      const badge = document.getElementById("cartCountBadge");
      if (badge) badge.innerText = count;
      if (typeof updateFloatingCartBar === "function") updateFloatingCartBar();
    }

    function openCartDrawer() {
      renderCartDrawer();
      const bd = document.getElementById("cartBackdrop");
      if (bd) bd.classList.add("open");
      if (document.body) document.body.classList.add("cart-open");
      if (typeof updateFloatingCartBar === "function") updateFloatingCartBar();
    }
    function closeCartDrawer() {
      const bd = document.getElementById("cartBackdrop");
      if (bd) bd.classList.remove("open");
      if (document.body) document.body.classList.remove("cart-open");
      if (typeof updateFloatingCartBar === "function") updateFloatingCartBar();
    }

    function changeCartQty(itemId, delta) {
      const idx = cart.findIndex(c => String(c.id) === String(itemId));
      if (idx === -1) return;
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      safeSet("dairy_shop_cart", JSON.stringify(cart));
      updateCartBadge();
      renderCartDrawer();
      renderCatalog();
      if (typeof renderOrderAgainStrip === "function") renderOrderAgainStrip();
    }

    function applyCoupon() {
      const code = (document.getElementById("couponInput").value || "").trim().toUpperCase();
      const pairs = (storeSettings.coupons || "").split(",").map(s => s.trim()).filter(Boolean);
      let foundPct = 0;
      pairs.forEach(p => {
        const [k, v] = p.split(":");
        if (k && k.trim().toUpperCase() === code) foundPct = parseFloat(v) || 0;
      });
      if (foundPct > 0) {
        appliedCoupon = { code, pct: foundPct };
        showToast(`Coupon ${code} applied (${foundPct}% OFF)!`);
      } else {
        appliedCoupon = null;
        showToast("Invalid coupon code.");
      }
      renderCartDrawer();
    }

    function renderCartDrawer() {
      const listEl = document.getElementById("cartItemsList");
      if (cart.length === 0) {
        listEl.innerHTML = '<p style="text-align:center;color:var(--muted);padding:20px;">Your cart is empty.</p>';
      } else {
        listEl.innerHTML = cart.map(c => `
          <div class="cart-item">
            <div>
              <strong>${c.name}</strong><br>
              <small style="color:var(--muted);">₹${c.rate} / ${c.unit}</small>
            </div>
            <div class="qty-box">
              <button type="button" onclick="changeCartQty('${c.id}', -1)">-</button>
              <span>${c.qty}</span>
              <button type="button" onclick="changeCartQty('${c.id}', 1)">+</button>
            </div>
            <strong>₹${(c.rate * c.qty).toFixed(2)}</strong>
          </div>
        `).join("");
      }

      // Slots & Payments (V31.26.0: preserve selected slot + render thumb-friendly chips)
      const slotSel = document.getElementById("checkoutSlot");
      const prevSlot = slotSel ? slotSel.value : "";
      if (slotSel) {
        slotSel.innerHTML = `
          <option value="${storeSettings.morningSlot}">${storeSettings.morningSlot}</option>
          <option value="${storeSettings.eveningSlot}">${storeSettings.eveningSlot}</option>
        `;
        if (prevSlot && (prevSlot === storeSettings.morningSlot || prevSlot === storeSettings.eveningSlot)) {
          slotSel.value = prevSlot;
        }
      }
      if (typeof renderCheckoutSlotChips === "function") renderCheckoutSlotChips();

      const buyer = getCurrentBuyer();
      const hasSubInCart = cart.some(c => c.isSubscription);
      const paySel = document.getElementById("checkoutPayment");
      let payOpts = "";
      if (!hasSubInCart) {
        payOpts += '<option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>';
      }
      if (String(storeSettings.enableUpiQr) !== "false" && storeSettings.upiId) {
        payOpts += '<option value="UPI Online">UPI Online (QR / App - Pre-Paid)</option>';
      } else if (hasSubInCart) {
        payOpts += '<option value="UPI Online">UPI Online (Pre-Paid)</option>';
      }
      if (!hasSubInCart && String(storeSettings.enableKhata) !== "false" && buyer && String(buyer.allowKhata || "").toLowerCase() === "true") {
        payOpts += '<option value="Monthly Khata">Monthly Khata (Credit)</option>';
      }
      paySel.innerHTML = payOpts;
      onPaymentMethodChange();

      // Saved Addresses
      const addrSel = document.getElementById("checkoutAddressSelect");
      let addrs = [];
      if (buyer) {
        try { addrs = typeof buyer.addressesJson === "string" ? JSON.parse(buyer.addressesJson) : (buyer.addressesJson || []); } catch (e) {}
      }
      addrSel.innerHTML = '<option value="">-- Enter Address Below --</option>' +
        addrs.map(a => `<option value="${a.full}">${a.label}: ${a.full}</option>`).join("");

      const subtotal = cart.reduce((s, c) => s + (c.rate * c.qty), 0);
      const disc = appliedCoupon ? (subtotal * appliedCoupon.pct / 100) : 0;
      const freeLimit = parseFloat(storeSettings.freeDeliveryAbove) || 300;
      const onlySubs = cart.length > 0 && cart.every(c => c.isSubscription);
      const fee = (subtotal === 0 || onlySubs) ? 0 : (subtotal >= freeLimit ? 0 : (parseFloat(storeSettings.deliveryFee) || 0));
      const total = Math.max(0, subtotal - disc + fee);

      document.getElementById("cartSubtotal").innerText = `₹${subtotal.toFixed(2)}`;
      document.getElementById("cartDeliveryFee").innerText = fee === 0 && subtotal > 0 ? "FREE" : `₹${fee.toFixed(2)}`;
      document.getElementById("cartDiscountRow").style.display = disc > 0 ? "flex" : "none";
      document.getElementById("cartDiscountAmt").innerText = `-₹${disc.toFixed(2)}`;
      document.getElementById("cartGrandTotal").innerText = `₹${total.toFixed(2)}`;
      if (typeof updateFreeDeliveryBar === "function") updateFreeDeliveryBar(subtotal, freeLimit, onlySubs);
      if (typeof renderCartUpsellStrip === "function") renderCartUpsellStrip();
    }

    function onCheckoutAddrChange() {
      const sel = document.getElementById("checkoutAddressSelect");
      const v = sel ? sel.value : "";
      if (v) document.getElementById("checkoutManualAddr").value = v;
      const statusEl = document.getElementById("gpsStatusText");
      const gpsBtn = document.getElementById("checkoutGpsBtn");
      const buyer = getCurrentBuyer();
      let matchedGps = "";
      if (buyer && v) {
        let addrs = [];
        try { addrs = typeof buyer.addressesJson === "string" ? JSON.parse(buyer.addressesJson) : (buyer.addressesJson || []); } catch (err) {}
        const found = addrs.find(a => a && String(a.full || "").trim() === String(v).trim());
        if (found && found.gpsLink) matchedGps = String(found.gpsLink).trim();
      }
      if (matchedGps) {
        capturedGpsLink = matchedGps;
        if (statusEl) {
          statusEl.innerHTML = `✅ Saved Map Pin Attached! <a href="${matchedGps}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);text-decoration:underline;margin-left:6px;">📍 View Pin on Map</a>`;
        }
        if (gpsBtn) gpsBtn.innerText = "📍 Update Pin (Optional)";
      } else {
        if (gpsBtn) gpsBtn.innerText = "📍 Use Current GPS Location (Optional)";
        if (statusEl && statusEl.innerText.includes("Saved Map Pin Attached")) {
          statusEl.innerHTML = "";
        }
      }
    }

    function onPaymentMethodChange() {
      const mode = document.getElementById("checkoutPayment").value;
      const box = document.getElementById("upiQrBox");
      if (mode === "UPI Online") {
        box.style.display = "block";
        const upi = storeSettings.upiId || "dairy@okaxis";
        const total = document.getElementById("cartGrandTotal").innerText.replace("₹", "");
        document.getElementById("upiIdDisplay").innerText = "UPI ID: " + upi;
        document.getElementById("upiDeepLink").href = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(storeSettings.dairyName||"Dairy")}&am=${total}&cu=INR`;
      } else {
        box.style.display = "none";
      }
    }

    async function captureGpsLocation() {
      const statusEl = document.getElementById("gpsStatusText");
      const addrInput = document.getElementById("checkoutManualAddr");
      const addrSel = document.getElementById("checkoutAddressSelect");
      if (!navigator.geolocation) {
        showToast("GPS not supported on this device.");
        return;
      }
      if (statusEl) statusEl.innerText = "⏳ Fetching GPS location...";

      const handleSuccess = async pos => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        capturedGpsLink = `https://maps.google.com/?q=${lat},${lng}`;
        if (statusEl) {
          statusEl.innerHTML = `📍 GPS Pin Captured! Fetching address... <a href="${capturedGpsLink}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);text-decoration:underline;margin-left:6px;">View Map</a>`;
        }
        let resolvedAddress = "";
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&addressdetails=1`, {
            headers: { "Accept": "application/json" }
          });
          if (res.ok) {
            const geo = await res.json();
            if (geo && geo.address) {
              const a = geo.address;
              const parts = [
                a.house_number || a.building || "",
                a.road || a.pedestrian || a.residential || "",
                a.neighbourhood || a.suburb || a.locality || a.village || a.town || "",
                a.city || a.state_district || a.county || "",
                a.state || "",
                a.postcode || ""
              ].map(x => String(x || "").trim()).filter(Boolean);
              const uniqueParts = [...new Set(parts)];
              resolvedAddress = uniqueParts.join(", ");
            }
            if (!resolvedAddress && geo && geo.display_name) {
              resolvedAddress = String(geo.display_name).trim();
            }
          }
        } catch (err) {}

        if (addrSel) addrSel.value = "";
        if (addrInput) {
          addrInput.value = resolvedAddress || `GPS Pin: ${lat}, ${lng}`;
        }
        if (statusEl) {
          const label = resolvedAddress ? "✅ GPS Pin & Address Captured!" : "✅ GPS Pin Captured (Coordinates filled)!";
          statusEl.innerHTML = `${label} <a href="${capturedGpsLink}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);text-decoration:underline;margin-left:6px;">📍 View Pin on Map</a>`;
        }
        showToast(resolvedAddress ? "GPS address auto-filled!" : "GPS coordinates filled!");
      };

      const handleError = err => {
        if (!statusEl) return;
        if (err && err.code === 1) statusEl.innerText = "⚠️ Location permission denied. Please allow location access.";
        else if (err && err.code === 3) statusEl.innerText = "⚠️ Location timeout. Please turn ON phone GPS/Location and try again.";
        else statusEl.innerText = "⚠️ Unable to fetch GPS location. Please turn ON phone Location.";
      };

      navigator.geolocation.getCurrentPosition(
        handleSuccess,
        err => {
          if (err && err.code === 1) {
            handleError(err);
            return;
          }
          if (statusEl) statusEl.innerText = "⏳ Trying network/Wi-Fi location...";
          navigator.geolocation.getCurrentPosition(
            handleSuccess,
            handleError,
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
          );
        },
        { enableHighAccuracy: true, timeout: 6000, maximumAge: 30000 }
      );
    }

    function placeOnlineOrder() {
      if (cart.length === 0) { showToast("Cart is empty!"); return; }
      const buyer = getCurrentBuyer();
      if (!buyer) { openAuthModal(); showToast("Please login with your phone number first."); return; }

      const subtotal = cart.reduce((s, c) => s + (c.rate * c.qty), 0);
      const minOrder = parseFloat(storeSettings.minOrder) || 0;
      if (subtotal < minOrder) { showToast(`Minimum order is ₹${minOrder}`); return; }

      const address = (document.getElementById("checkoutManualAddr").value || document.getElementById("checkoutAddressSelect").value || "").trim();
      if (!address && !capturedGpsLink) { showToast("Please enter delivery address or capture GPS."); return; }

      const disc = appliedCoupon ? (subtotal * appliedCoupon.pct / 100) : 0;
      const freeLimit = parseFloat(storeSettings.freeDeliveryAbove) || 300;
      const onlySubs = cart.length > 0 && cart.every(c => c.isSubscription);
      const fee = onlySubs ? 0 : (subtotal >= freeLimit ? 0 : (parseFloat(storeSettings.deliveryFee) || 0));
      const total = Math.max(0, subtotal - disc + fee);
      const slot = document.getElementById("checkoutSlot").value;
      const paymentMode = document.getElementById("checkoutPayment").value;
      const utrNote = (document.getElementById("checkoutUtr").value || "").trim();

      const now = new Date();
      const order = {
        id: "ORD-" + now.getTime().toString().slice(-5),
        date: now.toISOString().slice(0, 10),
        time: now.toTimeString().slice(0, 5),
        buyerId: buyer.id,
        buyerName: buyer.name,
        buyerPhone: buyer.phone,
        buyerEmail: buyer.email || "",
        itemsJson: JSON.stringify(cart),
        subtotal: subtotal.toFixed(2),
        discount: disc.toFixed(2),
        deliveryFee: fee.toFixed(2),
        total: total.toFixed(2),
        couponCode: appliedCoupon ? appliedCoupon.code : "",
        slot,
        paymentMode,
        utrNote,
        address: address || "GPS Pin Only",
        gpsLink: capturedGpsLink,
        status: "Pending",
        createdAt: now.toISOString()
      };

      const placedCart = [...cart];
      allOrders.unshift(order);
      syncOrderToLocalErp(order);
      postToSheet({ action: "placeOrder", order });

      placedCart.filter(c => c.isSubscription && c.subMeta).forEach((c, idx) => {
        const sm = c.subMeta;
        const subObj = {
          id: "SUB-" + (now.getTime() + idx).toString().slice(-5),
          buyerId: buyer.id,
          buyerName: buyer.name,
          buyerPhone: buyer.phone,
          productId: sm.productId,
          productName: sm.productName,
          unit: sm.unit,
          qty: sm.qty,
          rate: sm.rate,
          frequency: `${sm.freq} • Pre-Paid ${sm.days}D: ₹${sm.finalAmt.toFixed(0)} (${sm.discPct}% Off, ${paymentMode}${utrNote ? " UTR:" + utrNote : ""})`,
          slot: sm.slot || slot,
          address: address || "GPS Pin Only",
          gpsLink: capturedGpsLink,
          pausedDatesJson: "[]",
          status: "Active",
          billingType: "Pre-Paid",
          planDays: sm.days,
          discountPct: sm.discPct,
          prepaidTotal: sm.finalAmt.toFixed(2),
          paymentMode: paymentMode,
          utrNote: utrNote,
          createdAt: now.toISOString()
        };
        allSubs.unshift(subObj);
        syncSubToLocalErp(subObj);
        postToSheet({ action: "upsertSubscription", subscription: subObj });
      });

      const waMsg = encodeURIComponent(`New Order ${order.id}\nName: ${buyer.name} (${buyer.phone})\nItems: ${cart.map(c=>c.name+' x'+c.qty).join(', ')}\nTotal: ₹${order.total}\nSlot: ${slot}\nAddress: ${order.address}\n${capturedGpsLink ? 'Map: '+capturedGpsLink : ''}`);
      document.getElementById("successOrderSummary").innerText = `Order ${order.id} for ₹${order.total} (${slot}) has been placed!`;
      const etaEl = document.getElementById("successOrderEta");
      if (etaEl && typeof computeNextDeliveryEta === "function") {
        etaEl.textContent = "🚚 Expected Delivery: " + computeNextDeliveryEta(slot);
        etaEl.style.display = "inline-flex";
      }
      if (typeof launchOrderConfetti === "function") launchOrderConfetti();
      const waBtn = document.getElementById("successWaBtn");
      if (String(storeSettings.enableWhatsapp) !== "false" && storeSettings.whatsapp) {
        waBtn.style.display = "inline-flex";
        waBtn.href = `https://wa.me/${String(storeSettings.whatsapp).replace(/\D/g,"")}?text=${waMsg}`;
      } else {
        waBtn.style.display = "none";
      }

      cart = [];
      appliedCoupon = null;
      safeSet("dairy_shop_cart", "[]");
      updateCartBadge();
      closeCartDrawer();
      document.getElementById("orderSuccessModal").classList.add("open");
      renderMyOrders();
    }

    function syncOrderToLocalErp(order) {
      try {
        const erp = JSON.parse(safeGet("dairy_erp_data") || "{}");
        if (!Array.isArray(erp.onlineOrders)) erp.onlineOrders = [];
        erp.onlineOrders.unshift(order);
        safeSet("dairy_erp_data", JSON.stringify(erp));
      } catch (e) {}
    }

    function syncSubToLocalErp(sub) {
      try {
        const erp = JSON.parse(safeGet("dairy_erp_data") || "{}");
        if (!Array.isArray(erp.subscriptions)) erp.subscriptions = [];
        const idx = erp.subscriptions.findIndex(x => String(x.id) === String(sub.id));
        if (idx !== -1) erp.subscriptions[idx] = sub;
        else erp.subscriptions.unshift(sub);
        safeSet("dairy_erp_data", JSON.stringify(erp));
      } catch (e) {}
    }

    function closeSuccessModal() {
      document.getElementById("orderSuccessModal").classList.remove("open");
      switchShopView("orders");
    }

    function openAuthModal(mode) {
      toggleForgotPinMode(false);
      if (typeof switchAuthMode === "function") switchAuthMode(mode === "signup" ? "signup" : "login");
      document.getElementById("authModal").classList.add("open");
    }
    function closeAuthModal() { document.getElementById("authModal").classList.remove("open"); }

    function setOtpStatus(msg, type) {
      const box = document.getElementById("otpStatusBox");
      if (!box) return;
      if (!msg) {
        box.className = "otp-status-box";
        box.textContent = "";
        return;
      }
      box.className = "otp-status-box " + (type || "info");
      box.textContent = msg;
    }

    function toggleForgotPinMode(show) {
      const form = document.getElementById("buyerAuthForm");
      const panel = document.getElementById("forgotPinPanel");
      const title = document.getElementById("authModalTitle");
      if (!form || !panel) return;
      const segTabs = document.getElementById("authModeTabs");
      if (show) {
        form.style.display = "none";
        panel.style.display = "block";
        if (segTabs) segTabs.style.display = "none";
        if (title) title.textContent = "🔑 Reset PIN via Gmail OTP";
        if (typeof updateOtpStepIndicator === "function") updateOtpStepIndicator(1);
        const typedPhone = (document.getElementById("authPhone")?.value || "").trim();
        if (typedPhone && document.getElementById("resetPhone")) {
          document.getElementById("resetPhone").value = typedPhone;
        }
        const typedEmail = (document.getElementById("authEmail")?.value || "").trim();
        if (typedEmail && document.getElementById("resetEmail")) {
          document.getElementById("resetEmail").value = typedEmail;
        }
        resetOtpStepBack();
      } else {
        form.style.display = "block";
        panel.style.display = "none";
        if (segTabs) segTabs.style.display = "grid";
        if (title) title.textContent = _authMode === "signup" ? "✨ Create Buyer Account" : "🔐 Buyer Login";
        setOtpStatus("", "");
      }
    }

    function resetOtpStepBack() {
      const s1 = document.getElementById("otpStep1");
      const s2 = document.getElementById("otpStep2");
      if (s1) s1.style.display = "block";
      if (s2) s2.style.display = "none";
      if (typeof updateOtpStepIndicator === "function") updateOtpStepIndicator(1);
      setOtpStatus("", "");
    }

    async function sendBuyerOtpCode() {
      const phone = (document.getElementById("resetPhone")?.value || "").replace(/\D/g, "");
      const email = (document.getElementById("resetEmail")?.value || "").trim().toLowerCase();
      if (!/^\d{10}$/.test(phone)) {
        setOtpStatus("Please enter a valid 10-digit mobile number.", "error");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setOtpStatus("Please enter a valid Gmail address.", "error");
        return;
      }
      const btn = document.getElementById("sendOtpBtn");
      const origText = btn ? btn.textContent : "📧 Send Gmail OTP";
      if (btn) { btn.disabled = true; btn.textContent = "⏳ Sending OTP..."; }
      setOtpStatus("Sending 6-digit OTP to your Gmail...", "info");
      try {
        const base = getSyncConfig().url || DEFAULT_GS_URL;
        const url = `${base}?action=sendBuyerResetOtp&phone=${encodeURIComponent(phone)}&email=${encodeURIComponent(email)}&_t=${Date.now()}`;
        const res = await fetch(url);
        const json = await res.json();
        if (json && json.status === "success") {
          setOtpStatus(json.message || "OTP sent to your Gmail!", "success");
          const s1 = document.getElementById("otpStep1");
          const s2 = document.getElementById("otpStep2");
          if (s1) s1.style.display = "none";
          if (s2) s2.style.display = "block";
          if (typeof updateOtpStepIndicator === "function") updateOtpStepIndicator(2);
          if (typeof startOtpResendCountdown === "function") startOtpResendCountdown(30);
        } else {
          setOtpStatus((json && json.message) || "Could not send OTP.", "error");
        }
      } catch (err) {
        setOtpStatus("Network error while sending OTP. Please try again.", "error");
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = origText; }
      }
    }

    async function verifyAndResetBuyerPin() {
      const phone = (document.getElementById("resetPhone")?.value || "").replace(/\D/g, "");
      const otp = (document.getElementById("resetOtpCode")?.value || "").trim();
      const newPin = (document.getElementById("resetNewPin")?.value || "").trim();
      if (!/^\d{6}$/.test(otp)) {
        setOtpStatus("Please enter the 6-digit OTP from your Gmail.", "error");
        return;
      }
      if (!/^\d{4}$/.test(newPin)) {
        setOtpStatus("New PIN must be strictly 4 digits.", "error");
        return;
      }
      const btn = document.getElementById("verifyOtpBtn");
      const origText = btn ? btn.textContent : "✅ Verify OTP & Reset PIN";
      if (btn) { btn.disabled = true; btn.textContent = "⏳ Verifying..."; }
      setOtpStatus("Verifying OTP and updating PIN...", "info");
      try {
        const base = getSyncConfig().url || DEFAULT_GS_URL;
        const url = `${base}?action=verifyBuyerResetOtp&phone=${encodeURIComponent(phone)}&otp=${encodeURIComponent(otp)}&newPin=${encodeURIComponent(newPin)}&_t=${Date.now()}`;
        const res = await fetch(url);
        const json = await res.json();
        if (json && json.status === "success") {
          const localBuyer = allBuyers.find(b => String(b.phone || "").replace(/\D/g, "") === phone);
          if (localBuyer) {
            localBuyer.pin = newPin;
            try {
              const erp = JSON.parse(safeGet("dairy_erp_data") || "{}");
              if (Array.isArray(erp.buyers)) {
                const eb = erp.buyers.find(b => String(b.phone || "").replace(/\D/g, "") === phone);
                if (eb) eb.pin = newPin;
                safeSet("dairy_erp_data", JSON.stringify(erp));
              }
            } catch (err) {}
          }
          if (document.getElementById("authPhone")) document.getElementById("authPhone").value = phone;
          if (document.getElementById("authPin")) document.getElementById("authPin").value = newPin;
          toggleForgotPinMode(false);
          showToast(json.message || "PIN reset successful! Please click Continue.");
        } else {
          setOtpStatus((json && json.message) || "OTP verification failed.", "error");
        }
      } catch (err) {
        setOtpStatus("Network error while verifying OTP. Please try again.", "error");
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = origText; }
      }
    }

    function handleBuyerAuth(e) {
      e.preventDefault();
      const phone = document.getElementById("authPhone").value.trim();
      const pin = document.getElementById("authPin").value.trim();
      const name = document.getElementById("authName").value.trim();
      const email = (document.getElementById("authEmail")?.value || "").trim().toLowerCase();

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid Gmail address.");
        return;
      }

      let buyer = allBuyers.find(b => String(b.phone) === phone);
      if (buyer) {
        if (String(buyer.pin) !== pin) { showToast("Incorrect PIN!"); return; }
        if (email && String(buyer.email || "").trim().toLowerCase() !== email) {
          buyer.email = email;
          try {
            const erp = JSON.parse(safeGet("dairy_erp_data") || "{}");
            if (Array.isArray(erp.buyers)) {
              const eb = erp.buyers.find(b => String(b.id) === String(buyer.id));
              if (eb) eb.email = email;
              safeSet("dairy_erp_data", JSON.stringify(erp));
            }
          } catch (err) {}
          postToSheet({ action: "upsertBuyer", buyer });
        }
      } else {
        if (!name) { showToast("Please enter your Full Name to register."); return; }
        buyer = {
          id: "BUY-" + Date.now().toString().slice(-5),
          name,
          phone,
          email: email || "",
          pin,
          addressesJson: "[]",
          allowKhata: "false",
          khataPaid: 0,
          createdAt: new Date().toISOString()
        };
        allBuyers.push(buyer);
        try {
          const erp = JSON.parse(safeGet("dairy_erp_data") || "{}");
          if (!Array.isArray(erp.buyers)) erp.buyers = [];
          erp.buyers.push(buyer);
          safeSet("dairy_erp_data", JSON.stringify(erp));
        } catch (err) {}
        postToSheet({ action: "upsertBuyer", buyer });
      }
      setCurrentBuyer(buyer);
      closeAuthModal();
      renderAllShopViews();
      showToast(`Welcome, ${buyer.name}!`);
    }

    function logoutBuyer() {
      setCurrentBuyer(null);
      renderAllShopViews();
      showToast("Logged out.");
    }

    function renderMyOrders() {
      const box = document.getElementById("myOrdersContainer");
      const buyer = getCurrentBuyer();
      if (!buyer) { box.innerHTML = '<p style="color:var(--muted);">Please login to view your orders.</p>'; return; }
      const mineRaw = allOrders.filter(o => String(o.buyerId) === String(buyer.id) || String(o.buyerPhone) === String(buyer.phone));
      const mine = (typeof sortOrdersNewestFirst === "function") ? sortOrdersNewestFirst(mineRaw) : mineRaw.slice().reverse();
      if (mine.length === 0) { box.innerHTML = '<p style="color:var(--muted);">No orders placed yet.</p>'; return; }

      box.innerHTML = mine.map(o => {
        let items = [];
        try { items = typeof o.itemsJson === "string" ? JSON.parse(o.itemsJson) : (o.itemsJson || []); } catch (e) {}
        const liveStatus = (typeof getLiveDisplayStatus === "function") ? getLiveDisplayStatus(o) : (o.status || "Pending");
        const stCls = (typeof getLiveStatusPillClass === "function")
          ? getLiveStatusPillClass(liveStatus)
          : ("st-" + String(liveStatus).split(" ")[0]);
        const formattedDt = (typeof formatOrderDateTimeIST === "function")
          ? formatOrderDateTimeIST(o.date, o.time)
          : `${o.date || ""} ${o.time || ""}`.trim();
        const cancelReasonHtml = (liveStatus === "Cancelled" && o.notReceivedReason)
          ? `<div style="font-size:0.78rem;color:#b91c1c;margin-bottom:6px;"><strong>Reason:</strong> ${o.notReceivedReason}</div>`
          : "";
        return `
          <div style="border:1px solid var(--border);border-radius:10px;padding:14px;margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <div><strong>${o.id}</strong> • <small style="color:var(--muted);">${formattedDt}</small></div>
              <span class="st-pill ${stCls}">${liveStatus}</span>
            </div>${cancelReasonHtml}${(typeof buildOrderProgressTracker === "function") ? buildOrderProgressTracker(liveStatus) : ""}
            <div style="font-size:0.88rem;margin-bottom:6px;">${items.map(i => `${i.name} x ${i.qty}`).join(", ")}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <strong style="color:var(--secondary);">Total: ₹${parseFloat(o.total||0).toFixed(2)} (${o.paymentMode})</strong>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" onclick="openHelpForOrder('${o.id}')">🎧 Need Help?</button>
                <button type="button" class="btn btn-outline btn-sm" onclick="reorderItems('${o.id}')">🔄 1-Tap Reorder</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    function reorderItems(orderId) {
      const o = allOrders.find(x => String(x.id) === String(orderId));
      if (!o) return;
      let items = [];
      try { items = typeof o.itemsJson === "string" ? JSON.parse(o.itemsJson) : (o.itemsJson || []); } catch (e) {}
      items.forEach(it => {
        const ex = cart.find(c => String(c.id) === String(it.id));
        if (ex) ex.qty += it.qty;
        else cart.push({ ...it });
      });
      safeSet("dairy_shop_cart", JSON.stringify(cart));
      updateCartBadge();
      openCartDrawer();
    }

    function getFreqRule(freq) {
      if (freq === "Alternate Days") {
        return {
          days: parseInt(storeSettings.subAltDays || "15", 10) || 15,
          discPct: parseFloat(storeSettings.subAltDisc !== undefined ? storeSettings.subAltDisc : "5") || 0
        };
      }
      if (freq === "Weekends") {
        return {
          days: parseInt(storeSettings.subWeekendDays || "8", 10) || 8,
          discPct: parseFloat(storeSettings.subWeekendDisc !== undefined ? storeSettings.subWeekendDisc : "5") || 0
        };
      }
      return {
        days: parseInt(storeSettings.subDailyDays || "30", 10) || 30,
        discPct: parseFloat(storeSettings.subDailyDisc !== undefined ? storeSettings.subDailyDisc : "10") || 0
      };
    }

    function onSubFreqChange() {
      const freq = document.getElementById("subFreq")?.value || "Daily";
      const rule = getFreqRule(freq);
      const daysEl = document.getElementById("subDays");
      if (daysEl) daysEl.value = rule.days;
      updateSubPricePreview();
    }

    function getSubPricingCalc() {
      const pid = document.getElementById("subProduct")?.value;
      const prod = catalogItems.find(p => String(p.id) === String(pid)) || catalogItems[0];
      const qty = parseFloat(document.getElementById("subQty")?.value || "1") || 1;
      const freq = document.getElementById("subFreq")?.value || "Daily";
      const rule = getFreqRule(freq);
      const days = parseInt(document.getElementById("subDays")?.value || rule.days, 10) || rule.days;
      const rate = parseFloat(prod?.rate || 0) || 0;

      const gross = days * qty * rate;
      const discPct = rule.discPct;
      const discAmt = (gross * discPct) / 100;
      const finalAmt = Math.max(0, gross - discAmt);

      return { prod, qty, freq, days, rate, gross, discPct, discAmt, finalAmt };
    }

    function updateSubPricePreview() {
      const calc = getSubPricingCalc();
      const submitBtn = document.getElementById("subSubmitBtn");
      if (submitBtn) submitBtn.innerText = `🛒 Add Pre-Paid Subscription to Cart (₹${calc.finalAmt.toFixed(0)})`;

      document.getElementById("subCalcFormulaText").innerText = `${calc.days} Days (${calc.freq}) × ${calc.qty} × ₹${calc.rate.toFixed(2)}`;
      document.getElementById("subGrossTotal").innerText = `₹${calc.gross.toFixed(2)}`;
      const discRow = document.getElementById("subDiscRow");
      if (discRow) discRow.style.display = calc.discPct > 0 ? "flex" : "none";
      document.getElementById("subDiscLabel").innerText = `Subscription Discount (${calc.discPct}% OFF)`;
      document.getElementById("subDiscAmount").innerText = `-₹${calc.discAmt.toFixed(2)}`;
      document.getElementById("subFinalPayable").innerText = `₹${calc.finalAmt.toFixed(2)}`;
    }

    function renderSubscriptionsView() {
      const prodSel = document.getElementById("subProduct");
      const prevPid = prodSel.value;
      prodSel.innerHTML = catalogItems.filter(i => i.inStock !== false).map(i => `<option value="${i.id}">${i.name} (₹${i.rate}/${i.unit})</option>`).join("");
      if (prevPid && catalogItems.some(i => String(i.id) === String(prevPid))) prodSel.value = prevPid;
      document.getElementById("subSlot").innerHTML = `<option value="${storeSettings.morningSlot}">${storeSettings.morningSlot}</option><option value="${storeSettings.eveningSlot}">${storeSettings.eveningSlot}</option>`;

      onSubFreqChange();

      const buyer = getCurrentBuyer();
      const box = document.getElementById("mySubsContainer");
      if (!buyer) {
        const calCard = document.getElementById("milkCalendarCard");
        if (calCard) calCard.style.display = "none";
        box.innerHTML = '<p style="color:var(--muted);">Please login to manage subscriptions.</p>';
        return;
      }
      const mine = allSubs.filter(s => String(s.buyerId) === String(buyer.id) || String(s.buyerPhone) === String(buyer.phone));
      if (typeof renderMilkCalendar === "function") renderMilkCalendar(mine);
      if (mine.length === 0) { box.innerHTML = '<p style="color:var(--muted);">No active subscriptions yet.</p>'; return; }

      const today = new Date().toISOString().slice(0, 10);
      box.innerHTML = mine.map(s => {
        let paused = [];
        try { paused = typeof s.pausedDatesJson === "string" ? JSON.parse(s.pausedDatesJson) : (s.pausedDatesJson || []); } catch (e) {}
        const isPausedToday = paused.includes(today);
        return `
          <div style="border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <strong>${s.productName} x ${s.qty} ${s.unit}</strong> <span style="color:var(--secondary);font-size:0.84rem;font-weight:700;">(${s.frequency})</span><br>
              <small style="color:var(--muted);">${s.slot} • ₹${s.rate}/${s.unit}</small>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" onclick="openHelpForOrder('${s.id}')">🎧 Need Help?</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="togglePauseToday('${s.id}')">
                ${isPausedToday ? '▶️ Resume Today' : '⏸️ Pause Today'}
              </button>
            </div>
          </div>
        `;
      }).join("");
    }

    function handleCreateSubscription(e) {
      e.preventDefault();
      const buyer = getCurrentBuyer();
      if (!buyer) { openAuthModal(); showToast("Please login first to start a subscription."); return; }
      const calc = getSubPricingCalc();
      const prod = calc.prod;
      if (!prod) return;
      const slot = document.getElementById("subSlot").value;

      // Connect directly to Cart & Pre-Paid Checkout (no Cash/COD)
      const subItemId = `SUBPLAN-${prod.id}-${calc.freq.replace(/\s+/g,"")}-${calc.days}`;
      const existingIdx = cart.findIndex(c => c.id === subItemId);
      const cartItem = {
        id: subItemId,
        name: `📅 ${prod.name} (${calc.freq} • ${calc.days} Days Pre-Paid, ${calc.discPct}% Off)`,
        unit: `${calc.days}D Plan`,
        rate: parseFloat(calc.finalAmt.toFixed(2)),
        qty: 1,
        isSubscription: true,
        subMeta: {
          productId: prod.id,
          productName: prod.name,
          unit: prod.unit,
          qty: calc.qty,
          rate: calc.rate,
          freq: calc.freq,
          days: calc.days,
          slot: slot,
          discPct: calc.discPct,
          finalAmt: calc.finalAmt
        }
      };
      if (existingIdx !== -1) cart[existingIdx] = cartItem;
      else cart.push(cartItem);

      safeSet("dairy_shop_cart", JSON.stringify(cart));
      updateCartBadge();
      openCartDrawer();
      showToast(`Added ${calc.days}-Day Pre-Paid Plan (₹${calc.finalAmt.toFixed(0)}) to Cart!`);
    }

    function togglePauseToday(subId) {
      const sub = allSubs.find(s => String(s.id) === String(subId));
      if (!sub) return;
      const today = new Date().toISOString().slice(0, 10);
      let paused = [];
      try { paused = typeof sub.pausedDatesJson === "string" ? JSON.parse(sub.pausedDatesJson) : (sub.pausedDatesJson || []); } catch (e) {}
      if (paused.includes(today)) paused = paused.filter(d => d !== today);
      else paused.push(today);
      sub.pausedDatesJson = JSON.stringify(paused);
      syncSubToLocalErp(sub);
      postToSheet({ action: "upsertSubscription", subscription: sub });
      renderSubscriptionsView();
      showBuyerOkPopup("Subscription updated for today!");
    }

    function renderAccountView() {
      const buyer = getCurrentBuyer();
      const prof = document.getElementById("profileBody");
      const addrBox = document.getElementById("savedAddressesList");
      if (!buyer) {
        prof.innerHTML = `
          <div class="profile-guest-card">
            <div class="profile-guest-icon">🥛</div>
            <h4>Welcome to ${storeSettings.dairyName || "Dairy Mitra Fresh"}</h4>
            <p>Login or create your free buyer account to track live orders, manage your daily milk calendar, and save delivery addresses.</p>
            <div class="profile-guest-perks">
              <span>⚡ 1-Tap Repeat Orders</span>
              <span>🗓️ Daily Milk Calendar</span>
              <span>🧾 PDF Bills &amp; Offers</span>
            </div>
            <div class="profile-guest-actions">
              <button type="button" class="btn btn-primary" onclick="openAuthModal('login')">🔐 Login</button>
              <button type="button" class="btn btn-outline" onclick="openAuthModal('signup')">✨ Sign Up</button>
            </div>
          </div>
        `;
        addrBox.innerHTML = "";
        return;
      }
      prof.innerHTML = `
        <form onsubmit="updateBuyerProfile(event)" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
          <div class="form-group"><label>Full Name</label><input type="text" id="profName" class="form-control" value="${buyer.name}" required></div>
          <div class="form-group"><label>Phone Number</label><input type="text" class="form-control" value="${buyer.phone}" disabled></div>
          <div class="form-group"><label>Gmail Address (OTP &amp; Receipts)</label><input type="email" id="profEmail" class="form-control" value="${buyer.email || ""}" placeholder="name@gmail.com"></div>
          <div style="display:flex;align-items:flex-end;margin-bottom:12px;"><button type="submit" class="btn btn-primary">💾 Update Profile</button></div>
        </form>
      `;
      let addrs = [];
      try { addrs = typeof buyer.addressesJson === "string" ? JSON.parse(buyer.addressesJson) : (buyer.addressesJson || []); } catch (e) {}
      addrBox.innerHTML = addrs.length === 0 ? '<p style="color:var(--muted);">No saved addresses yet.</p>' : addrs.map((a, idx) => `
        <div style="border:1px solid var(--border);border-radius:8px;padding:10px 14px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;">
          <div><strong>${a.label}</strong>: ${a.full}</div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn btn-outline btn-sm" onclick="editAddress(${idx})">✏️ Edit</button>
            <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);" onclick="deleteAddress(${idx})">🗑️</button>
          </div>
        </div>
      `).join("");
    }

    function updateBuyerProfile(e) {
      e.preventDefault();
      const buyer = getCurrentBuyer();
      if (!buyer) return;
      const email = (document.getElementById("profEmail")?.value || "").trim().toLowerCase();
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid Gmail address.");
        return;
      }
      buyer.name = document.getElementById("profName").value.trim();
      buyer.email = email;
      try {
        const erp = JSON.parse(safeGet("dairy_erp_data") || "{}");
        if (Array.isArray(erp.buyers)) {
          const eb = erp.buyers.find(b => String(b.id) === String(buyer.id));
          if (eb) { eb.name = buyer.name; eb.email = buyer.email; }
          safeSet("dairy_erp_data", JSON.stringify(erp));
        }
      } catch (err) {}
      setCurrentBuyer(buyer);
      postToSheet({ action: "upsertBuyer", buyer });
      showBuyerOkPopup("Profile updated successfully!");
    }

    function handleAddAddress(e) {
      e.preventDefault();
      const buyer = getCurrentBuyer();
      if (!buyer) { openAuthModal(); return; }
      let addrs = [];
      try { addrs = typeof buyer.addressesJson === "string" ? JSON.parse(buyer.addressesJson) : (buyer.addressesJson || []); } catch (err) {}
      const editIdx = document.getElementById("editAddrIndex").value;
      const gpsVal = (document.getElementById("addrGpsLink")?.value || "").trim();
      const item = { label: document.getElementById("addrLabel").value.trim(), full: document.getElementById("addrFull").value.trim(), gpsLink: gpsVal };
      if (editIdx !== "" && addrs[parseInt(editIdx)]) {
        addrs[parseInt(editIdx)] = item;
        showBuyerOkPopup("Address updated successfully!");
      } else {
        addrs.push(item);
        showBuyerOkPopup("Address saved successfully!");
      }
      buyer.addressesJson = JSON.stringify(addrs);
      setCurrentBuyer(buyer);
      postToSheet({ action: "upsertBuyer", buyer });
      cancelAddressEdit();
      renderAccountView();
    }

    function editAddress(idx) {
      const buyer = getCurrentBuyer();
      if (!buyer) return;
      let addrs = [];
      try { addrs = typeof buyer.addressesJson === "string" ? JSON.parse(buyer.addressesJson) : (buyer.addressesJson || []); } catch (err) {}
      const a = addrs[idx];
      if (!a) return;
      document.getElementById("editAddrIndex").value = String(idx);
      document.getElementById("addrLabel").value = a.label || "";
      document.getElementById("addrFull").value = a.full || "";
      const gpsInp = document.getElementById("addrGpsLink");
      const gpsStat = document.getElementById("addrGpsStatus");
      const gpsBtn = document.getElementById("addrGpsBtn");
      if (gpsInp) gpsInp.value = a.gpsLink || "";
      if (gpsStat) gpsStat.innerHTML = a.gpsLink ? `✅ Pin saved <a href="${a.gpsLink}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);text-decoration:underline;">View</a>` : "";
      if (gpsBtn) gpsBtn.innerText = a.gpsLink ? "📍 Update GPS Pin (Optional)" : "📍 Save GPS Pin (Optional)";
      document.getElementById("saveAddrBtn").innerText = "💾 Update Address";
      document.getElementById("cancelAddrEditBtn").style.display = "inline-flex";
    }

    function cancelAddressEdit() {
      document.getElementById("addressForm").reset();
      document.getElementById("editAddrIndex").value = "";
      const gpsInp = document.getElementById("addrGpsLink");
      const gpsStat = document.getElementById("addrGpsStatus");
      const gpsBtn = document.getElementById("addrGpsBtn");
      if (gpsInp) gpsInp.value = "";
      if (gpsStat) gpsStat.innerHTML = "";
      if (gpsBtn) gpsBtn.innerText = "📍 Save GPS Pin (Optional)";
      document.getElementById("saveAddrBtn").innerText = "+ Save Address";
      document.getElementById("cancelAddrEditBtn").style.display = "none";
    }

    async function captureSavedAddressGps() {
      const gpsInp = document.getElementById("addrGpsLink");
      const statusEl = document.getElementById("addrGpsStatus");
      const fullInp = document.getElementById("addrFull");
      if (!navigator.geolocation) {
        showToast("GPS not supported on this device.");
        return;
      }
      if (statusEl) statusEl.innerText = "⏳ Fetching GPS pin...";
      const onOk = async pos => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const link = `https://maps.google.com/?q=${lat},${lng}`;
        if (gpsInp) gpsInp.value = link;
        if (statusEl) statusEl.innerHTML = `✅ Pin saved! <a href="${link}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);text-decoration:underline;">View Map</a>`;
        if (fullInp && !fullInp.value.trim()) {
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&addressdetails=1`, { headers: { "Accept": "application/json" } });
            if (res.ok) {
              const geo = await res.json();
              if (geo && geo.display_name) fullInp.value = String(geo.display_name).trim();
            }
          } catch (e) {}
        }
        showToast("GPS pin attached to address!");
      };
      const onErr = err => {
        if (!statusEl) return;
        if (err && err.code === 1) statusEl.innerText = "⚠️ Location permission denied.";
        else statusEl.innerText = "⚠️ GPS unavailable right now (optional).";
      };
      navigator.geolocation.getCurrentPosition(
        onOk,
        err => {
          if (err && err.code === 1) { onErr(err); return; }
          navigator.geolocation.getCurrentPosition(onOk, onErr, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
        },
        { enableHighAccuracy: true, timeout: 6000, maximumAge: 30000 }
      );
    }

    function deleteAddress(idx) {
      const buyer = getCurrentBuyer();
      if (!buyer) return;
      let addrs = [];
      try { addrs = typeof buyer.addressesJson === "string" ? JSON.parse(buyer.addressesJson) : (buyer.addressesJson || []); } catch (err) {}
      addrs.splice(idx, 1);
      buyer.addressesJson = JSON.stringify(addrs);
      setCurrentBuyer(buyer);
      postToSheet({ action: "upsertBuyer", buyer });
      renderAccountView();
    }

    function renderAllShopViews() {
      renderHeaderBuyer();
      renderCatalog();
      renderMyOrders();
      if (typeof renderOfferCarousel === "function") renderOfferCarousel();
      if (typeof renderOrderAgainStrip === "function") renderOrderAgainStrip();
      if (typeof renderOffersStrip === "function") renderOffersStrip();
      renderSubscriptionsView();
      renderAccountView();
      if (typeof renderBuyerSupportTickets === 'function') renderBuyerSupportTickets();
      updateCartBadge();
    }

    window.addEventListener("DOMContentLoaded", () => {
      loadLocalFallback();
      applyBuyerThemeColors(storeSettings);
      initShopLottieLoader();
      applyStoreBranding();
      if (typeof applyShopLang === "function") applyShopLang(getShopLang(), true);
      renderAllShopViews();
      if (typeof initShopPwa === "function") initShopPwa();
      checkDeepLinkProduct();
      Promise.resolve(syncShopData(true)).finally(() => {
        hideShopLottieLoader(false);
        checkDeepLinkProduct();
      });
    });


// ============================================================================
// V16 UPGRADE: AUTO-POLLING (20s) + TAB FOCUS SYNC + onEdit VERSION CHECK
// ============================================================================
let lastKnownShopSheetVersion = "";
let shopPollTimer = null;
let isShopPulling = false;

function isShopUserBusy() {
  const el = document.activeElement;
  if (el) {
    const id = String(el.id || "");
    const tag = (el.tagName || "").toUpperCase();
    if (!id.startsWith("buyerReplyInp-") && (tag === "TEXTAREA" || (tag === "INPUT" && el.type !== "button" && el.type !== "submit"))) {
      return true;
    }
  }
  const openDrawers = ["cartBackdrop", "authModal", "policyModal", "orderSuccessModal", "productDetailModal", "mobileCategoriesSheet"];
  return openDrawers.some(id => document.getElementById(id)?.classList.contains("open"));
}

let _shopLastFullSyncAt = Date.now();
let _isShopVersionChecking = false;

async function checkShopSheetVersionAndSync() {
  if (isShopPulling || _isShopVersionChecking || document.hidden || isShopUserBusy()) return;
  _isShopVersionChecking = true;
  try {
    const baseUrl = (getSyncConfig().url || DEFAULT_GS_URL);
    const sep = baseUrl.includes("?") ? "&" : "?";
    const res = await fetch(`${baseUrl}${sep}action=getVersion&_t=${Date.now()}`, { cache: "no-store" });
    const json = await res.json();
    const now = Date.now();
    const periodicDue = (now - _shopLastFullSyncAt) >= 60000;
    if (json && json.status === "success" && json.version) {
      const srvVer = String(json.version);
      if (!lastKnownShopSheetVersion) {
        lastKnownShopSheetVersion = srvVer;
        return;
      }
      if (srvVer !== lastKnownShopSheetVersion || periodicDue) {
        const changed = srvVer !== lastKnownShopSheetVersion;
        lastKnownShopSheetVersion = srvVer;
        _shopLastFullSyncAt = now;
        await syncShopData(true);
        if (changed) showToast("Store & support updates synced!");
      }
    }
  } catch (e) {} finally {
    _isShopVersionChecking = false;
  }
}

function scheduleShopNextPoll() {
  if (shopPollTimer) clearTimeout(shopPollTimer);
  const ms = typeof getShopSyncIntervalMs === "function" ? getShopSyncIntervalMs() : 10000;
  shopPollTimer = setTimeout(async () => {
    await checkShopSheetVersionAndSync();
    scheduleShopNextPoll();
  }, ms);
}

function startShopAutoPolling() {
  scheduleShopNextPoll();
}

window.addEventListener("focus", checkShopSheetVersionAndSync);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) checkShopSheetVersionAndSync();
});
window.addEventListener("DOMContentLoaded", startShopAutoPolling);


// Cashfree Payment Gateway & Khata Pay moved to modules/payment/buyer-payment.js

// ============================================================================
// V19 UPGRADE: 4-SECOND SMART AUTO-SYNC (WITH TAB VISIBILITY AUTO-PAUSE)
// ============================================================================
function getShopSyncIntervalMs() {
  const val = parseInt(storeSettings.syncIntervalMs || "10000", 10);
  return [5000, 8000, 10000, 15000, 20000].includes(val) ? Math.max(8000, val) : 10000;
}

let activeShopPollMs = 10000;
startShopAutoPolling = function() {
  activeShopPollMs = getShopSyncIntervalMs();
  scheduleShopNextPoll();
};

const _v18ApplyStoreBranding = applyStoreBranding;
applyStoreBranding = function() {
  _v18ApplyStoreBranding();
  const desired = getShopSyncIntervalMs();
  if (desired !== activeShopPollMs) {
    startShopAutoPolling();
  }
};


// ============================================================================
// V20 UPGRADE: BUYER MY ORDERS RECEIPT PRINT & DIRECT PDF DOWNLOAD
// ============================================================================
const _v19RenderMyOrders = renderMyOrders;
renderMyOrders = function() {
  _v19RenderMyOrders();
  const box = document.getElementById("myOrdersContainer");
  if (!box) return;
  box.querySelectorAll("button[onclick^='reorderItems']").forEach(reBtn => {
    const m = reBtn.getAttribute("onclick").match(/reorderItems\('([^']+)'\)/);
    if (!m) return;
    const oid = m[1];
    const parent = reBtn.parentNode;
    if (parent.querySelector(".buyer-receipt-actions")) return;

    const wrap = document.createElement("div");
    wrap.className = "buyer-receipt-actions";
    wrap.style.cssText = "display:flex; gap:6px; flex-wrap:wrap; align-items:center;";

    const printBtn = document.createElement("button");
    printBtn.type = "button";
    printBtn.className = "btn btn-outline btn-sm";
    printBtn.innerText = "🖨️ Receipt / Print";
    printBtn.onclick = () => openBuyerOrderReceipt(oid);

    const pdfBtn = document.createElement("button");
    pdfBtn.type = "button";
    pdfBtn.className = "btn btn-secondary btn-sm";
    pdfBtn.innerText = "📥 Download PDF";
    pdfBtn.onclick = () => downloadBuyerOrderPdf(oid);

    parent.insertBefore(wrap, reBtn);
    wrap.appendChild(printBtn);
    wrap.appendChild(pdfBtn);
    wrap.appendChild(reBtn);
  });
};

function getOrderBreakup(o) {
  let items = [];
  try { items = typeof o.itemsJson === "string" ? JSON.parse(o.itemsJson) : (o.itemsJson || []); } catch (e) {}
  const calcSub = items.reduce((s, it) => s + ((parseFloat(it.rate) || 0) * (parseFloat(it.qty) || 0)), 0);
  const subtotal = (o.subtotal !== undefined && o.subtotal !== "") ? (parseFloat(o.subtotal) || calcSub) : calcSub;
  const discount = parseFloat(o.discount || "0") || 0;
  const deliveryFee = parseFloat(o.deliveryFee || "0") || 0;
  const total = (o.total !== undefined && o.total !== "") ? (parseFloat(o.total) || Math.max(0, subtotal - discount + deliveryFee)) : Math.max(0, subtotal - discount + deliveryFee);
  return { items, subtotal, discount, deliveryFee, total };
}

function escReceiptHtml(s) {
  return String(s === undefined || s === null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildBuyerReceiptHtml(o) {
  const b = getOrderBreakup(o);
  const sName = storeSettings.dairyName || "Dairy Mitra Fresh";
  const rowsHtml = b.items.map((it, idx) => {
    const rate = parseFloat(it.rate) || 0;
    const qty = parseFloat(it.qty) || 0;
    const amt = rate * qty;
    return `
      <tr>
        <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0;">${idx + 1}. ${escReceiptHtml(it.name)}</td>
        <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0; text-align:center;">${escReceiptHtml(it.unit || "-")}</td>
        <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0; text-align:center;">${qty}</td>
        <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0; text-align:right;">₹${rate.toFixed(2)}</td>
        <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:700;">₹${amt.toFixed(2)}</td>
      </tr>`;
  }).join("");

  return `
    <div style="border-bottom:2px solid #1e3a8a; padding-bottom:10px; margin-bottom:12px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <div>
        <div style="font-size:1.15rem; font-weight:800; color:#1e3a8a;">🥛 ${escReceiptHtml(sName)}</div>
        ${storeSettings.storeAddress ? `<div style="font-size:0.78rem; color:#475569;">📍 ${escReceiptHtml(storeSettings.storeAddress)}</div>` : ""}
        ${storeSettings.contactPhone ? `<div style="font-size:0.78rem; color:#475569;">📞 ${escReceiptHtml(storeSettings.contactPhone)}</div>` : ""}
        <div style="font-size:0.74rem; color:#64748b;">
          ${storeSettings.fssaiNo ? `FSSAI: ${escReceiptHtml(storeSettings.fssaiNo)}` : ""}
          ${storeSettings.fssaiNo && storeSettings.gstNo ? " • " : ""}
          ${storeSettings.gstNo ? `GSTIN: ${escReceiptHtml(storeSettings.gstNo)}` : ""}
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:0.95rem; font-weight:800; color:#0f172a;">ORDER RECEIPT</div>
        <div style="font-size:0.82rem; font-weight:700; color:#1e40af;">${escReceiptHtml(o.id)}</div>
        <div style="font-size:0.76rem; color:#64748b;">${escReceiptHtml(o.date || "")} ${escReceiptHtml(o.time || "")}</div>
        <div style="font-size:0.76rem; font-weight:700; color:#059669;">Status: ${escReceiptHtml(typeof getLiveDisplayStatus === "function" ? getLiveDisplayStatus(o) : (o.status || "Pending"))}</div>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; margin-bottom:12px; font-size:0.82rem;">
      <div>
        <div style="color:#64748b; font-weight:700; font-size:0.72rem;">BUYER DETAILS</div>
        <div><strong>${escReceiptHtml(o.buyerName || "-")}</strong> (${escReceiptHtml(o.buyerId || "-")})</div>
        <div>📞 ${escReceiptHtml(o.buyerPhone || "-")}</div>
        <div>📍 ${escReceiptHtml(o.address || "-")}</div>
      </div>
      <div>
        <div style="color:#64748b; font-weight:700; font-size:0.72rem;">PAYMENT &amp; DELIVERY</div>
        <div><strong>Mode:</strong> ${escReceiptHtml(o.paymentMode || "COD")}</div>
        ${o.utrNote ? `<div><strong>Ref / UTR:</strong> ${escReceiptHtml(o.utrNote)}</div>` : ""}
        <div><strong>Slot:</strong> ${escReceiptHtml(o.slot || "-")}</div>
      </div>
    </div>

    <table style="width:100%; border-collapse:collapse; font-size:0.82rem; margin-bottom:12px;">
      <thead>
        <tr style="background:#f1f5f9; color:#334155;">
          <th style="padding:7px 6px; text-align:left;">Item</th>
          <th style="padding:7px 6px; text-align:center;">Unit</th>
          <th style="padding:7px 6px; text-align:center;">Qty</th>
          <th style="padding:7px 6px; text-align:right;">Rate</th>
          <th style="padding:7px 6px; text-align:right;">Amount</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>

    <div style="border-top:1px dashed #cbd5e1; padding-top:10px; font-size:0.86rem;">
      <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
        <span>Subtotal:</span><strong>₹${b.subtotal.toFixed(2)}</strong>
      </div>
      ${b.discount > 0 ? `<div style="display:flex; justify-content:space-between; margin-bottom:4px; color:#059669;"><span>Discount ${o.couponCode ? `(${escReceiptHtml(o.couponCode)})` : ""}:</span><strong>-₹${b.discount.toFixed(2)}</strong></div>` : ""}
      <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
        <span>Delivery Charge:</span><strong>${b.deliveryFee === 0 ? "FREE" : `₹${b.deliveryFee.toFixed(2)}`}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; border-top:2px solid #0f172a; padding-top:8px; font-size:1.05rem; font-weight:800; color:#059669;">
        <span>Grand Total:</span><span>₹${b.total.toFixed(2)}</span>
      </div>
    </div>

    <div style="text-align:center; margin-top:14px; font-size:0.76rem; color:#64748b;">
      Thank you for ordering from ${escReceiptHtml(sName)}! 🙏
    </div>
  `;
}

function openBuyerOrderReceipt(orderId) {
  const o = allOrders.find(x => String(x.id) === String(orderId));
  if (!o) return;
  const html = buildBuyerReceiptHtml(o);
  document.getElementById("buyerReceiptContent").innerHTML = html;
  document.getElementById("buyerReceiptPrintArea").innerHTML = html;
  const pdfBtn = document.getElementById("buyerReceiptPdfBtn");
  if (pdfBtn) pdfBtn.onclick = () => downloadBuyerOrderPdf(orderId);
  document.getElementById("buyerReceiptModal").classList.add("open");
}

function closeBuyerReceiptModal() {
  document.getElementById("buyerReceiptModal").classList.remove("open");
}

function printBuyerOrderReceiptNow() {
  document.body.classList.add("printing-buyer-receipt");
  window.print();
  setTimeout(() => document.body.classList.remove("printing-buyer-receipt"), 400);
}

function downloadBuyerOrderPdf(orderId) {
  const o = allOrders.find(x => String(x.id) === String(orderId));
  if (!o) return;
  const b = getOrderBreakup(o);
  const sName = storeSettings.dairyName || "Dairy Mitra Fresh";

  const canvas = document.createElement("canvas");
  const W = 1240;
  const rowH = 44;
  const headerH = 420;
  const footerH = 260;
  const H = Math.max(1754, headerH + (b.items.length + 2) * rowH + footerH);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Header Banner
  ctx.fillStyle = "#1e3a8a";
  ctx.fillRect(40, 40, W - 80, 140);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 34px Arial, sans-serif";
  ctx.fillText(sName, 70, 95);
  ctx.font = "18px Arial, sans-serif";
  ctx.fillStyle = "#dbeafe";
  const subLine = [storeSettings.storeAddress, storeSettings.contactPhone].filter(Boolean).join(" • ");
  ctx.fillText(subLine || "100% Pure Farm Fresh Dairy", 70, 130);
  const legLine = [storeSettings.fssaiNo ? "FSSAI: " + storeSettings.fssaiNo : "", storeSettings.gstNo ? "GSTIN: " + storeSettings.gstNo : ""].filter(Boolean).join("   |   ");
  if (legLine) ctx.fillText(legLine, 70, 160);

  ctx.textAlign = "right";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 24px Arial, sans-serif";
  ctx.fillText("ORDER RECEIPT", W - 70, 92);
  ctx.font = "bold 20px Arial, sans-serif";
  ctx.fillText(String(o.id || "-"), W - 70, 126);
  ctx.font = "17px Arial, sans-serif";
  ctx.fillText(`${typeof formatOrderDateTimeIST === "function" ? formatOrderDateTimeIST(o.date, o.time) : ((o.date || "") + " " + (o.time || ""))}  |  ${typeof getLiveDisplayStatus === "function" ? getLiveDisplayStatus(o) : (o.status || "Pending")}`, W - 70, 158);
  ctx.textAlign = "left";

  // Buyer & Payment Box
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(40, 195, W - 80, 170);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 195, W - 80, 170);

  ctx.fillStyle = "#64748b";
  ctx.font = "bold 15px Arial, sans-serif";
  ctx.fillText("BUYER DETAILS", 65, 228);
  ctx.fillText("PAYMENT & DELIVERY DETAILS", 640, 228);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 20px Arial, sans-serif";
  ctx.fillText(`${o.buyerName || "-"}  (${o.buyerId || "-"})`, 65, 260);
  ctx.fillText(`Payment Mode: ${o.paymentMode || "COD"}`, 640, 260);

  ctx.font = "18px Arial, sans-serif";
  ctx.fillStyle = "#334155";
  ctx.fillText(`Phone: ${o.buyerPhone || "-"}`, 65, 294);
  ctx.fillText(`Address: ${String(o.address || "-").slice(0, 48)}`, 65, 326);
  ctx.fillText(`Delivery Slot: ${o.slot || "-"}`, 640, 294);
  ctx.fillText(`Ref / UTR: ${o.utrNote || "-"}`, 640, 326);

  // Items Table Header
  let y = 395;
  const cols = [
    { label: "ITEM NAME", x: 55 },
    { label: "UNIT", x: 580 },
    { label: "QTY", x: 740 },
    { label: "RATE (₹)", x: 890 },
    { label: "AMOUNT (₹)", x: 1060 }
  ];
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(40, y, W - 80, rowH);
  ctx.fillStyle = "#334155";
  ctx.font = "bold 16px Arial, sans-serif";
  cols.forEach(c => ctx.fillText(c.label, c.x, y + 28));
  y += rowH;

  b.items.forEach((it, idx) => {
    const rate = parseFloat(it.rate) || 0;
    const qty = parseFloat(it.qty) || 0;
    const amt = rate * qty;
    ctx.fillStyle = idx % 2 === 0 ? "#ffffff" : "#f8fafc";
    ctx.fillRect(40, y, W - 80, rowH);
    ctx.strokeStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(40, y + rowH);
    ctx.lineTo(W - 40, y + rowH);
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "17px Arial, sans-serif";
    ctx.fillText(`${idx + 1}. ${String(it.name || "-").slice(0, 42)}`, cols[0].x, y + 28);
    ctx.fillText(String(it.unit || "-"), cols[1].x, y + 28);
    ctx.fillText(String(qty), cols[2].x, y + 28);
    ctx.fillText("₹" + rate.toFixed(2), cols[3].x, y + 28);
    ctx.font = "bold 17px Arial, sans-serif";
    ctx.fillText("₹" + amt.toFixed(2), cols[4].x, y + 28);
    y += rowH;
  });

  // Totals Breakup Box
  y += 24;
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(720, y, W - 760, 165);
  ctx.strokeStyle = "#cbd5e1";
  ctx.strokeRect(720, y, W - 760, 165);

  const drawTotalRow = (lbl, val, ry, color = "#0f172a", bold = false) => {
    ctx.fillStyle = color;
    ctx.font = (bold ? "bold 22px" : "18px") + " Arial, sans-serif";
    ctx.fillText(lbl, 745, ry);
    ctx.textAlign = "right";
    ctx.fillText(val, W - 65, ry);
    ctx.textAlign = "left";
  };

  drawTotalRow("Subtotal:", "₹" + b.subtotal.toFixed(2), y + 36);
  drawTotalRow("Discount" + (o.couponCode ? ` (${o.couponCode})` : "") + ":", "-₹" + b.discount.toFixed(2), y + 68, "#059669");
  drawTotalRow("Delivery Charge:", b.deliveryFee === 0 ? "FREE" : ("₹" + b.deliveryFee.toFixed(2)), y + 100);
  ctx.strokeStyle = "#0f172a";
  ctx.beginPath();
  ctx.moveTo(740, y + 114);
  ctx.lineTo(W - 60, y + 114);
  ctx.stroke();
  drawTotalRow("Grand Total:", "₹" + b.total.toFixed(2), y + 146, "#059669", true);

  // Footer
  ctx.fillStyle = "#64748b";
  ctx.font = "16px Arial, sans-serif";
  ctx.fillText(`Thank you for shopping with ${sName}! This is a computer-generated receipt.`, 45, y + 220);

  // Build PDF-1.4 from JPEG Canvas
  const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
  const binStr = atob(dataUrl.split(",")[1]);
  const jpgBytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) jpgBytes[i] = binStr.charCodeAt(i);

  const pageW = 595.28;
  const pageH = parseFloat((pageW * (H / W)).toFixed(2));
  const enc = new TextEncoder();
  const chunks = [];
  const offsets = [];
  let len = 0;
  const pushStr = s => { const b = enc.encode(s); chunks.push(b); len += b.length; };
  const pushBytes = b => { chunks.push(b); len += b.length; };

  pushStr("%PDF-1.4\n");
  offsets.push(len);
  pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  offsets.push(len);
  pushStr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  offsets.push(len);
  pushStr(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`);
  offsets.push(len);
  pushStr(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpgBytes.length} >>\nstream\n`);
  pushBytes(jpgBytes);
  pushStr("\nendstream\nendobj\n");
  const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
  offsets.push(len);
  pushStr(`5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

  const xrefStart = len;
  pushStr("xref\n0 6\n0000000000 65535 f \n");
  offsets.forEach(off => pushStr(String(off).padStart(10, "0") + " 00000 n \n"));
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

  const pdfBytes = new Uint8Array(len);
  let pos = 0;
  chunks.forEach(c => { pdfBytes.set(c, pos); pos += c.length; });

  const blob = new Blob([pdfBytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Order_Receipt_${o.id}.pdf`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Receipt PDF downloaded for ${o.id}!`);
}


// ============================================================================
// V23 UPGRADE: FORCE FRESH REFRESH BUTTON + LOADING FEEDBACK + NO CACHE
// ============================================================================
syncShopData = async function(silent = true) {
  const isManual = !silent;
  if (isShopPulling && !isManual) return;

  const refreshBtn = document.getElementById("shopRefreshBtn");
  const ordersBtn = document.getElementById("ordersRefreshBtn");
  if (isManual) {
    if (refreshBtn) { refreshBtn.disabled = true; refreshBtn.innerText = "⏳ Syncing..."; }
    if (ordersBtn) { ordersBtn.disabled = true; ordersBtn.innerText = "⏳ Checking..."; }
  }

  isShopPulling = true;
  try {
    const baseUrl = (getSyncConfig().url || DEFAULT_GS_URL);
    const sep = baseUrl.includes("?") ? "&" : "?";
    const res = await fetch(`${baseUrl}${sep}action=getAll&_t=${Date.now()}`, { cache: "no-store" });
    const json = await res.json();
    if (json && json.status === "success" && json.data) {
      if (json.data.storeSettings && Object.keys(json.data.storeSettings).length > 0) {
        storeSettings = { ...storeSettings, ...json.data.storeSettings };
        safeSet("dairy_erp_store_settings", JSON.stringify(storeSettings));
      }
      if (Array.isArray(json.data.salesItems) && json.data.salesItems.length > 0) {
        catalogItems = json.data.salesItems.filter(it => it.productName || it.name).map((it, i) => ({
          id: String(it.id || ("SI-" + (i + 1))),
          category: String(it.Catagory || it.category || "General"),
          name: String(it.productName || it.name),
          unit: String(it.Unit_KG_ML || it.unit || "Unit"),
          rate: parseFloat(it.Sale_rate !== undefined ? it.Sale_rate : it.rate) || 0,
          description: String(it.Description || ""),
          imageUrl: String(it.Image_URL || ""),
          inStock: String(it.In_Stock || "true").toLowerCase() !== "false",
          icon: "🥛"
        }));
      }
      if (Array.isArray(json.data.buyers)) allBuyers = json.data.buyers;
      if (Array.isArray(json.data.onlineOrders)) allOrders = json.data.onlineOrders;
      if (Array.isArray(json.data.productSales)) allProductSales = json.data.productSales;
      if (Array.isArray(json.data.subscriptions)) {
        const serverIds = new Set(json.data.subscriptions.map(s => String(s.id)));
        const localOnly = allSubs.filter(s => !serverIds.has(String(s.id)));
        allSubs = [...localOnly, ...json.data.subscriptions];
      }
      if (Array.isArray(json.data.supportTickets)) {
        const localMap = new Map(allSupportTickets.map(t => [String(t.id), t]));
        const merged = json.data.supportTickets.map(st => {
          const loc = localMap.get(String(st.id));
          if (!loc) return st;
          let locMsgs = [], srvMsgs = [];
          try { locMsgs = typeof loc.messagesJson === "string" ? JSON.parse(loc.messagesJson) : (loc.messagesJson || []); } catch (e) {}
          try { srvMsgs = typeof st.messagesJson === "string" ? JSON.parse(st.messagesJson) : (st.messagesJson || []); } catch (e) {}
          const locTime = new Date(loc.updatedAt || 0).getTime() || 0;
          const srvTime = new Date(st.updatedAt || 0).getTime() || 0;
          if (srvMsgs.length > locMsgs.length || srvTime >= locTime) {
            return st;
          }
          return loc;
        });
        const srvIds = new Set(json.data.supportTickets.map(t => String(t.id)));
        const localOnlyT = allSupportTickets.filter(t => !srvIds.has(String(t.id)));
        allSupportTickets = [...localOnlyT, ...merged];
        if (typeof persistBuyerSupportTickets === 'function') persistBuyerSupportTickets();
      }
      const srvVer = json.version || json.data.version;
      if (srvVer) lastKnownShopSheetVersion = String(srvVer);

      applyStoreBranding();
      renderAllShopViews();
      if (isManual) showToast("✅ Store, Prices & Orders Refreshed!");
    } else if (isManual) {
      showToast("⚠️ Could not refresh from server.");
    }
  } catch (e) {
    if (isManual) showToast("⚠️ Refresh failed. Check internet connection.");
  } finally {
    isShopPulling = false;
    if (refreshBtn) { refreshBtn.disabled = false; refreshBtn.innerText = "🔄 Refresh"; }
    if (ordersBtn) { ordersBtn.disabled = false; ordersBtn.innerText = "🔄 Check Status"; }
  }
};


// ============================================================================
// V24 UPGRADE: GOOGLE DRIVE / PHOTOS FIT-TO-SCREEN IMAGES IN BUYER PORTAL
// ============================================================================
function buildShopFitImg(rawUrl, fallbackEmoji = "🥛") {
  const norm = normalizeCloudImageUrl(rawUrl);
  const fb = getGoogleDriveFallbackUrl(rawUrl);
  const safeNorm = norm.replace(/"/g, "&quot;");
  const safeFb = fb.replace(/"/g, "&quot;");
  const safeEmoji = String(fallbackEmoji || "🥛").replace(/'/g, "");
  return `<img src="${safeNorm}" data-fb="${safeFb}" alt="Product" loading="lazy" decoding="async" onerror="if(this.dataset.fb && !this.dataset.tried){this.dataset.tried='1';this.src=this.dataset.fb;}else{this.parentNode.innerHTML='${safeEmoji}';}">`;
}

const _v23ApplyStoreBranding = applyStoreBranding;
applyStoreBranding = function() {
  _v23ApplyStoreBranding();
  const logoBox = document.getElementById("brandLogoBox");
  if (logoBox && storeSettings.logoUrl) {
    logoBox.innerHTML = buildShopFitImg(storeSettings.logoUrl, "🥛");
  }
};

const _v23RenderCatalog = renderCatalog;
renderCatalog = function() {
  _v23RenderCatalog();
  const grid = document.getElementById("shopProductGrid");
  if (!grid) return;
  const cards = grid.querySelectorAll(".prod-card");
  cards.forEach((card) => {
    const pid = card.getAttribute("data-product-id");
    const it = catalogItems.find(x => String(x.id) === String(pid));
    const box = card.querySelector(".prod-img-box");
    if (it && box && it.imageUrl) {
      box.innerHTML = buildShopFitImg(it.imageUrl, it.icon || "🥛");
    }
  });
};

// V31.07: Universal OK, Successfully Popup (Buyer Portal)
let _buyerOkTimer = null;
function showBuyerOkPopup(message) {
  const modal = document.getElementById("buyerOkModal");
  const msgEl = document.getElementById("buyerOkModalMsg");
  if (!modal || !msgEl) {
    if (typeof showToast === "function") showToast(message || "OK, Successfully!");
    return;
  }
  msgEl.textContent = String(message || "Action completed successfully!");
  modal.classList.add("open");
  if (_buyerOkTimer) clearTimeout(_buyerOkTimer);
  _buyerOkTimer = setTimeout(() => { closeBuyerOkPopup(); }, 2600);
}
function closeBuyerOkPopup() {
  if (_buyerOkTimer) { clearTimeout(_buyerOkTimer); _buyerOkTimer = null; }
  const modal = document.getElementById("buyerOkModal");
  if (modal) modal.classList.remove("open");
}


// ============================================================================
// V31.26.0 UPGRADE: DIRECT PRODUCT SHARE LINK (?product=ID) & QUICK-VIEW MODAL
// ============================================================================
let _deepLinkHandledForId = "";

function buildProductShareUrl(itemId) {
  const encoded = encodeURIComponent(String(itemId || "").trim());
  try {
    const loc = window.location;
    if (loc && loc.hostname && loc.hostname.toLowerCase().includes("fastgrow.online")) {
      return `https://fastgrow.online/shop?product=${encoded}`;
    }
    if (loc && loc.origin && loc.origin !== "null" && loc.protocol && loc.protocol.startsWith("http")) {
      const cleanPath = (loc.pathname || "/shop").replace(/\/$|$/, "");
      return `${loc.origin}${cleanPath}?product=${encoded}`;
    }
  } catch (e) {}
  return `https://fastgrow.online/shop?product=${encoded}`;
}

function buildProductShareText(prod) {
  const icon = prod.icon || "🥛";
  const unit = prod.unit || "Unit";
  const rate = parseFloat(prod.rate || 0).toFixed(2);
  const url = buildProductShareUrl(prod.id);
  return `${icon} ${prod.name} (${unit}) — ₹${rate} | Order karein: ${url}`;
}

async function copyShopTextToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    return true;
  } catch (e) {
    return false;
  }
}

async function shareProductLink(itemId) {
  const prod = catalogItems.find(p => String(p.id) === String(itemId));
  if (!prod) return;
  const url = buildProductShareUrl(prod.id);
  const text = buildProductShareText(prod);

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: prod.name,
        text: text,
        url: url
      });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  const ok = await copyShopTextToClipboard(url);
  showToast(ok ? "📋 Product link copied! Share on WhatsApp." : url);
}

function shareProductOnWhatsApp(itemId) {
  const prod = catalogItems.find(p => String(p.id) === String(itemId));
  if (!prod) return;
  const text = buildProductShareText(prod);
  const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(waUrl, "_blank", "noopener");
}

async function copyProductDirectLink(itemId) {
  const prod = catalogItems.find(p => String(p.id) === String(itemId));
  if (!prod) return;
  const url = buildProductShareUrl(prod.id);
  const ok = await copyShopTextToClipboard(url);
  showToast(ok ? "📋 Product link copied!" : url);
}

function openProductDetailModal(itemId) {
  const prod = catalogItems.find(p => String(p.id).toLowerCase() === String(itemId || "").toLowerCase());
  const modal = document.getElementById("productDetailModal");
  if (!prod || !modal) return false;
  if (typeof trackRecentlyViewed === "function") trackRecentlyViewed(prod.id);

  const inStk = prod.inStock !== false;
  const imgBox = document.getElementById("pdImgBox");
  if (imgBox) {
    if (prod.imageUrl) {
      imgBox.innerHTML = typeof buildShopFitImg === "function"
        ? buildShopFitImg(prod.imageUrl, prod.icon || "🥛")
        : `<img src="${prod.imageUrl}" alt="${prod.name}">`;
    } else {
      imgBox.innerHTML = `<span style="font-size:3.5rem;">${prod.icon || "🥛"}</span>`;
    }
  }
  const catEl = document.getElementById("pdCategory");
  if (catEl) catEl.textContent = prod.category || "Dairy";
  const stkEl = document.getElementById("pdStockBadge");
  if (stkEl) {
    stkEl.className = `stock-badge ${inStk ? "in-stock" : "out-stock"}`;
    stkEl.textContent = inStk ? "In Stock" : "Out of Stock";
  }
  const titleEl = document.getElementById("pdTitle");
  if (titleEl) titleEl.textContent = prod.name || "";
  const descEl = document.getElementById("pdDesc");
  if (descEl) descEl.textContent = prod.description || "";
  const priceEl = document.getElementById("pdPrice");
  if (priceEl) priceEl.textContent = `₹${parseFloat(prod.rate || 0).toFixed(2)}`;
  const unitEl = document.getElementById("pdUnit");
  if (unitEl) unitEl.textContent = `/ ${prod.unit || "Unit"}`;

  const addBtn = document.getElementById("pdAddCartBtn");
  if (addBtn) {
    addBtn.disabled = !inStk;
    addBtn.textContent = inStk ? "🛒 Add to Cart" : "Unavailable";
    addBtn.onclick = () => {
      addToCart(prod.id);
      closeProductDetailModal();
    };
  }
  const waBtn = document.getElementById("pdWhatsappBtn");
  if (waBtn) waBtn.onclick = () => shareProductOnWhatsApp(prod.id);
  const copyBtn = document.getElementById("pdCopyLinkBtn");
  if (copyBtn) copyBtn.onclick = () => copyProductDirectLink(prod.id);

  modal.classList.add("open");
  if (document.body) document.body.classList.add("modal-scroll-lock");
  return true;
}

function closeProductDetailModal() {
  const modal = document.getElementById("productDetailModal");
  if (modal) modal.classList.remove("open");
  if (document.body) document.body.classList.remove("modal-scroll-lock");
}

function checkDeepLinkProduct(searchOverride) {
  let rawSearch = typeof searchOverride === "string" ? searchOverride : "";
  if (!rawSearch) {
    try { rawSearch = window.location ? (window.location.search || "") : ""; } catch (e) {}
  }
  if (!rawSearch) return null;
  const params = new URLSearchParams(rawSearch);
  const pid = (params.get("product") || params.get("pid") || "").trim();
  if (!pid) return null;
  if (_deepLinkHandledForId && _deepLinkHandledForId.toLowerCase() === pid.toLowerCase()) {
    return null;
  }
  const matched = catalogItems.find(p => String(p.id).toLowerCase() === pid.toLowerCase());
  if (!matched) return null;

  _deepLinkHandledForId = String(matched.id);
  openProductDetailModal(matched.id);

  try {
    const cards = document.querySelectorAll(".prod-card");
    cards.forEach(card => {
      if (String(card.getAttribute("data-product-id") || "").toLowerCase() === String(matched.id).toLowerCase()) {
        card.classList.add("prod-card-highlight");
        if (typeof card.scrollIntoView === "function") {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        setTimeout(() => card.classList.remove("prod-card-highlight"), 4500);
      }
    });
  } catch (e) {}
  return matched;
}


// ============================================================================
// V31.26.0 UPGRADE: MOBILE APP-LIKE EXPERIENCE (BOTTOM NAV, FLOATING CART,
// STICKY SEARCH CLEAR, CATEGORIES SHEET, OFFERS STRIP & SKELETON LOADER)
// ============================================================================
function updateFloatingCartBar() {
  const bar = document.getElementById("floatingCartBar");
  const meta = document.getElementById("floatingCartMeta");
  const drawerOpen = document.getElementById("cartBackdrop")?.classList.contains("open");
  const count = cart.reduce((s, c) => s + (Number(c.qty) || 0), 0);
  const subtotal = cart.reduce((s, c) => s + (Number(c.rate) || 0) * (Number(c.qty) || 0), 0);
  const shouldShow = count > 0 && !drawerOpen;

  if (meta) {
    meta.textContent = `🛒 ${count} ${count === 1 ? "Item" : "Items"} • ₹${subtotal.toFixed(2)}`;
  }
  if (bar) {
    bar.style.display = shouldShow ? "flex" : "none";
  }
  if (document.body && document.body.classList) {
    document.body.classList.toggle("has-floating-cart", shouldShow);
  }
  return { count, subtotal, visible: shouldShow };
}

function clearShopSearch() {
  const inp = document.getElementById("shopSearchInput");
  if (inp) inp.value = "";
  activeCategory = "All";
  const clearBtn = document.getElementById("shopSearchClearBtn");
  if (clearBtn) clearBtn.style.display = "none";
  renderCatalog();
}

function renderCatalogSkeleton() {
  const grid = document.getElementById("shopProductGrid");
  if (!grid) return;
  grid.innerHTML = Array.from({ length: 4 }).map(() => `
    <div class="prod-skeleton-card" aria-hidden="true">
      <div class="skel-box skel-img"></div>
      <div class="skel-box skel-line-sm"></div>
      <div class="skel-box skel-line-lg"></div>
      <div class="skel-box skel-btn"></div>
    </div>
  `).join("");
}

function openCategoriesSheet() {
  const sheet = document.getElementById("mobileCategoriesSheet");
  const listEl = document.getElementById("mobileCategoriesList");
  if (!sheet || !listEl) return;

  const counts = {};
  (catalogItems || []).forEach(it => {
    const c = it.category || "General";
    counts[c] = (counts[c] || 0) + 1;
  });
  const cats = ["All", ...Object.keys(counts)];
  const iconMap = { All: "🛒", Milk: "🥛", Ghee: "🧈", Paneer: "🧀", Curd: "🥣", Sweets: "🍮", Butter: "🧈" };

  listEl.innerHTML = cats.map(c => {
    const cnt = c === "All" ? (catalogItems || []).length : (counts[c] || 0);
    const ico = iconMap[c] || "🥛";
    const safeCat = String(c).replace(/'/g, "\\'");
    return `
      <button type="button" class="mob-cat-tile ${activeCategory === c ? "active" : ""}" onclick="selectMobileCategory('${safeCat}')">
        <span class="mob-cat-ico">${ico}</span>
        <span class="mob-cat-name">${typeof escHtml === "function" ? escHtml(c) : c}</span>
        <span class="mob-cat-cnt">${cnt} items</span>
      </button>
    `;
  }).join("");

  sheet.classList.add("open");
}

function closeCategoriesSheet() {
  const sheet = document.getElementById("mobileCategoriesSheet");
  if (sheet) sheet.classList.remove("open");
}

function selectMobileCategory(cat) {
  activeCategory = cat || "All";
  closeCategoriesSheet();
  switchShopView("catalog");
  renderCatalog();
  try {
    const anchor = document.getElementById("shopCatalogAnchor");
    if (anchor && typeof anchor.scrollIntoView === "function") {
      anchor.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  } catch (e) {}
}

function parseActiveStoreCoupons() {
  const raw = String((storeSettings && storeSettings.coupons) || "");
  return raw.split(",").map(s => s.trim()).filter(Boolean).map(pair => {
    const parts = pair.split(":");
    const code = (parts[0] || "").trim().toUpperCase();
    const pct = parseFloat(parts[1]) || 0;
    return code && pct > 0 ? { code, pct } : null;
  }).filter(Boolean);
}

function renderOffersStrip() {
  const grid = document.getElementById("shopOffersGrid");
  const card = document.getElementById("shopOffersCard");
  if (!grid) return;

  const couponsEnabled = String(storeSettings && storeSettings.enableCoupons) !== "false";
  const coupons = couponsEnabled ? parseActiveStoreCoupons() : [];
  const subDailyDisc = parseFloat(storeSettings && storeSettings.subDailyDisc) || 0;
  const subDailyDays = parseInt(storeSettings && storeSettings.subDailyDays, 10) || 30;

  const tiles = coupons.map(c => {
    const safeCode = c.code.replace(/'/g, "");
    return `
      <div class="offer-tile">
        <div class="offer-tile-top">
          <span class="offer-code-pill">🏷️ ${c.code}</span>
          <strong class="offer-pct">${c.pct}% OFF</strong>
        </div>
        <p class="offer-desc">Instant ${c.pct}% discount on your dairy cart checkout.</p>
        <button type="button" class="btn btn-primary btn-sm" onclick="applyOfferCouponAndShop('${safeCode}')">Apply &amp; Shop</button>
      </div>
    `;
  });

  if (subDailyDisc > 0) {
    tiles.push(`
      <div class="offer-tile offer-tile-plan">
        <div class="offer-tile-top">
          <span class="offer-code-pill">📅 DAILY PLAN</span>
          <strong class="offer-pct">${subDailyDisc}% OFF</strong>
        </div>
        <p class="offer-desc">Save ${subDailyDisc}% automatically on ${subDailyDays}-day pre-paid daily milk plans below.</p>
      </div>
    `);
  }

  if (tiles.length === 0) {
    if (card) card.style.display = "none";
    grid.innerHTML = "";
    return;
  }
  if (card) card.style.display = "";
  grid.innerHTML = tiles.join("");
}

function applyOfferCouponAndShop(code) {
  const inp = document.getElementById("couponInput");
  if (inp) inp.value = code;
  applyCoupon();
  if (cart.length > 0) {
    openCartDrawer();
  } else {
    switchShopView("catalog");
  }
}


// ============================================================================
// V31.26.0: SMART PRODUCT CARDS, OFFER CAROUSEL, ORDER AGAIN, FREE DELIVERY BAR,
//         TAPPABLE SLOT CHIPS, 4-STEP ORDER TRACKER, PWA & HINDI/ENGLISH TOGGLE
// ============================================================================

const SHOP_LANG_KEY = "dairy_shop_lang";
let _deferredPwaPrompt = null;

function getShopLang() {
  const saved = safeGet(SHOP_LANG_KEY, "en");
  return saved === "hi" ? "hi" : "en";
}

function tShop(enText, hiText) {
  return getShopLang() === "hi" ? hiText : enText;
}

function toggleShopLang() {
  const next = getShopLang() === "hi" ? "en" : "hi";
  setShopLang(next);
}

function setShopLang(lang) {
  const normalized = lang === "hi" ? "hi" : "en";
  safeSet(SHOP_LANG_KEY, normalized);
  applyShopLang(normalized, false);
}

function applyShopLang(lang, silent = false) {
  const isHi = (lang === "hi");
  const btn = document.getElementById("shopLangToggle");
  if (btn) {
    btn.innerText = isHi ? "EN" : "हिं";
    btn.title = isHi ? "Switch to English" : "हिंदी में देखें";
  }

  const searchInput = document.getElementById("shopSearchInput");
  if (searchInput) {
    searchInput.placeholder = isHi ? "दूध, घी, पनीर, दही खोजें..." : "Search milk, ghee, paneer...";
  }

  const navMap = {
    catalog: isHi ? "🛍️ उत्पाद खरीदें" : "🛍️ Shop Products",
    orders: isHi ? "📦 मेरे ऑर्डर" : "📦 My Orders",
    subscriptions: isHi ? "🥛 डेली प्लान" : "🥛 Subscriptions",
    account: isHi ? "👤 मेरा खाता" : "👤 My Account & Addresses",
  };
  document.querySelectorAll(".nav-strip .nav-pill").forEach(pill => {
    const oc = pill.getAttribute("onclick") || "";
    if (oc.includes("'catalog'")) pill.innerText = navMap.catalog;
    else if (oc.includes("'orders'")) pill.innerText = navMap.orders;
    else if (oc.includes("'subscriptions'")) pill.innerText = navMap.subscriptions;
    else if (oc.includes("'account'")) pill.innerText = navMap.account;
  });

  const refreshBtn = document.getElementById("shopRefreshBtn");
  if (refreshBtn) refreshBtn.innerText = isHi ? "🔄 रिफ्रेश" : "🔄 Refresh";

  const mobLabels = {
    catalog: isHi ? "होम" : "Home",
    categories: isHi ? "श्रेणियाँ" : "Categories",
    orders: isHi ? "ऑर्डर" : "Orders",
    subscriptions: isHi ? "ऑफ़र" : "Offers",
    account: isHi ? "प्रोफ़ाइल" : "Profile",
  };
  document.querySelectorAll("#mobileBottomNav .mob-nav-btn").forEach(b => {
    const k = b.getAttribute("data-mob-view");
    const lbl = b.querySelector(".mob-nav-label");
    if (lbl && mobLabels[k]) lbl.innerText = mobLabels[k];
  });

  const oaHead = document.getElementById("orderAgainHeading");
  const oaSub = document.getElementById("orderAgainSub");
  if (oaHead) oaHead.innerText = isHi ? "🔁 फिर से ऑर्डर करें" : "🔁 Order Again";
  if (oaSub) oaSub.innerText = isHi ? "आपके पसंदीदा उत्पाद — 1 टैप में जोड़ें" : "Your recent favourites — 1 tap to add";

  const placeBtn = document.getElementById("placeOrderBtn");
  if (placeBtn && !placeBtn.disabled) {
    placeBtn.innerText = isHi ? "✅ ऑर्डर कन्फ़र्म करें" : "✅ Place Order";
  }

  const pwaTitle = document.getElementById("pwaInstallTitle");
  const pwaSub = document.getElementById("pwaInstallSub");
  const pwaBtn = document.getElementById("pwaInstallBtn");
  if (pwaTitle) pwaTitle.innerText = isHi ? "Dairy Mitra ऐप इंस्टॉल करें" : "Install Dairy Mitra App";
  if (pwaSub) pwaSub.innerText = isHi ? "होम स्क्रीन से 1 टैप में ताज़ा दूध ऑर्डर करें" : "1-tap home screen access for faster daily milk orders";
  if (pwaBtn) pwaBtn.innerText = isHi ? "इंस्टॉल करें" : "Install";

  if (!silent) {
    renderCatalog();
    renderOfferCarousel();
    renderOrderAgainStrip();
    renderMyOrders();
    renderCartDrawer();
    showToast(isHi ? "भाषा हिंदी में बदल गई है" : "Language switched to English");
  }
}

function getProductTrustBadge(it) {
  if (!it) return "";
  const txt = `${it.category || ""} ${it.name || ""}`.toLowerCase();
  if (txt.includes("milk") || txt.includes("दूध")) {
    return tShop("🌅 Morning Fresh", "🌅 ताज़ा सुबह का");
  }
  if (txt.includes("ghee") || txt.includes("paneer") || txt.includes("घी") || txt.includes("पनीर")) {
    return tShop("🔥 Bestseller", "🔥 बेस्टसेलर");
  }
  return tShop("❄️ Fresh Batch", "❄️ ताज़ा बैच");
}

function renderOfferCarousel() {
  const wrap = document.getElementById("shopOfferCarousel");
  if (!wrap) return;
  const coupons = (typeof parseActiveStoreCoupons === "function") ? parseActiveStoreCoupons() : [];
  const topCoupon = coupons.length > 0 ? coupons[0] : null;
  const freeLimit = parseFloat(storeSettings.freeDeliveryAbove) || 300;
  const subDisc = parseFloat(storeSettings.subMonthlyDisc || storeSettings.monthlyDiscount || 10) || 10;

  const cards = [
    {
      cls: "offer-card-blue",
      eyebrow: tShop("DAILY MILK PLAN", "डेली दूध प्लान"),
      title: tShop(`Save up to ${subDisc}% on Daily Milk`, `डेली दूध पर ${subDisc}% तक बचत`),
      sub: tShop("Auto-delivered every morning before 8 AM", "हर सुबह 8 बजे से पहले घर पर डिलीवरी"),
      cta: tShop("Start Plan →", "प्लान शुरू करें →"),
      onclick: "switchShopView('subscriptions')",
    },
    topCoupon
      ? {
          cls: "offer-card-green",
          eyebrow: tShop("INSTANT COUPON", "तुरंत कूपन"),
          title: tShop(`Flat ${topCoupon.pct}% OFF • ${topCoupon.code}`, `${topCoupon.pct}% छूट • ${topCoupon.code}`),
          sub: tShop("Tap to apply coupon automatically at checkout", "चेकआउट पर ऑटो-अप्लाई करने के लिए टैप करें"),
          cta: tShop(`Apply ${topCoupon.code} →`, `${topCoupon.code} लगाएं →`),
          onclick: `applyOfferCouponAndShop('${topCoupon.code}')`,
        }
      : {
          cls: "offer-card-green",
          eyebrow: tShop("100% PURE FARM DAIRY", "100% शुद्ध फ़ार्म डेयरी"),
          title: tShop("Fresh Bilona Ghee & Paneer", "ताज़ा बिलोना घी और पनीर"),
          sub: tShop("Lab-tested daily for purity, zero preservatives", "रोज़ाना लैब-टेस्टेड शुद्धता, कोई मिलावट नहीं"),
          cta: tShop("Explore Now →", "अभी देखें →"),
          onclick: "document.getElementById('shopCatalogAnchor').scrollIntoView({behavior:'smooth'})",
        },
    {
      cls: "offer-card-amber",
      eyebrow: tShop("FREE DOORSTEP DELIVERY", "फ़्री होम डिलीवरी"),
      title: tShop(`FREE Delivery above ₹${freeLimit}`, `₹${freeLimit} से ऊपर फ़्री डिलीवरी`),
      sub: tShop("Chilled at 4°C • Morning & Evening slots", "4°C पर ठंडा • सुबह और शाम दोनों स्लॉट"),
      cta: tShop("Shop Now →", "ऑर्डर करें →"),
      onclick: "document.getElementById('shopCatalogAnchor').scrollIntoView({behavior:'smooth'})",
    },
  ];

  wrap.innerHTML = cards.map(c => `
    <div class="offer-banner-card ${c.cls}" role="button" tabindex="0" onclick="${c.onclick}">
      <div class="offer-banner-eyebrow">${c.eyebrow}</div>
      <div class="offer-banner-title">${c.title}</div>
      <div class="offer-banner-sub">${c.sub}</div>
      <span class="offer-banner-cta">${c.cta}</span>
    </div>
  `).join("");
}

function renderOrderAgainStrip() {
  const sec = document.getElementById("orderAgainSection");
  const strip = document.getElementById("orderAgainStrip");
  if (!sec || !strip) return;
  const buyer = getCurrentBuyer();
  if (!buyer || !Array.isArray(allOrders) || allOrders.length === 0) {
    sec.style.display = "none";
    return;
  }
  const mine = allOrders.filter(o =>
    String(o.buyerId) === String(buyer.id) || String(o.buyerPhone) === String(buyer.phone)
  );
  if (mine.length === 0) {
    sec.style.display = "none";
    return;
  }

  const seen = new Set();
  const recentProds = [];
  for (const o of mine) {
    let items = [];
    try { items = typeof o.itemsJson === "string" ? JSON.parse(o.itemsJson) : (o.itemsJson || []); } catch (e) {}
    for (const it of items) {
      const key = String(it.id || "");
      if (!key || seen.has(key)) continue;
      const liveProd = catalogItems.find(p => String(p.id) === key && p.inStock !== false);
      if (liveProd) {
        seen.add(key);
        recentProds.push(liveProd);
        if (recentProds.length >= 6) break;
      }
    }
    if (recentProds.length >= 6) break;
  }

  if (recentProds.length === 0) {
    sec.style.display = "none";
    return;
  }

  sec.style.display = "block";
  strip.innerHTML = recentProds.map(p => {
    const cartEntry = cart.find(c => String(c.id) === String(p.id));
    const qty = cartEntry ? (Number(cartEntry.qty) || 0) : 0;
    const actionHtml = qty > 0
      ? `<div class="inline-qty-stepper compact" data-qty-id="${p.id}">
           <button type="button" class="stepper-btn" onclick="changeCartQty('${p.id}', -1)" aria-label="Decrease">−</button>
           <span class="stepper-val">${qty}</span>
           <button type="button" class="stepper-btn" onclick="changeCartQty('${p.id}', 1)" aria-label="Increase">+</button>
         </div>`
      : `<button type="button" class="btn btn-primary btn-sm oa-add-btn" onclick="addToCart('${p.id}')">${tShop("+ Add", "+ जोड़ें")}</button>`;
    return `
      <div class="order-again-card">
        <div class="oa-title" onclick="openProductDetailModal('${p.id}')">${p.icon || "🥛"} ${p.name}</div>
        <div class="oa-meta">₹${parseFloat(p.rate || 0).toFixed(0)} / ${p.unit || "Unit"}</div>
        ${actionHtml}
      </div>
    `;
  }).join("");
}

function updateFreeDeliveryBar(subtotal, freeLimit, onlySubs) {
  const bar = document.getElementById("freeDeliveryBar");
  if (!bar) return;
  const sub = Number(subtotal) || 0;
  const limit = Number(freeLimit) || 300;
  if (sub <= 0 || onlySubs || limit <= 0) {
    bar.style.display = "none";
    return;
  }
  bar.style.display = "block";
  const pct = Math.min(100, Math.round((sub / limit) * 100));
  const rem = Math.max(0, limit - sub);
  if (rem > 0) {
    bar.classList.remove("unlocked");
    bar.innerHTML = `
      <div class="free-delivery-text">
        🚚 ${tShop(`Add <strong>₹${rem.toFixed(0)}</strong> more for <strong>FREE delivery</strong>!`, `<strong>FREE डिलीवरी</strong> के लिए <strong>₹${rem.toFixed(0)}</strong> और जोड़ें!`)}
      </div>
      <div class="free-delivery-track"><div class="free-delivery-fill" style="width:${pct}%;"></div></div>
    `;
  } else {
    bar.classList.add("unlocked");
    bar.innerHTML = `
      <div class="free-delivery-text">
        🎉 ${tShop("Yay! <strong>FREE delivery</strong> unlocked!", "बधाई! आपकी <strong>FREE डिलीवरी</strong> अनलॉक हो गई!")}
      </div>
      <div class="free-delivery-track"><div class="free-delivery-fill" style="width:100%;"></div></div>
    `;
  }
}

function renderCheckoutSlotChips() {
  const box = document.getElementById("checkoutSlotChips");
  const sel = document.getElementById("checkoutSlot");
  if (!box || !sel) return;
  const mSlot = storeSettings.morningSlot || "Morning (6:00 AM - 8:00 AM)";
  const eSlot = storeSettings.eveningSlot || "Evening (5:00 PM - 7:00 PM)";
  const current = sel.value || mSlot;
  const escAttr = (s) => String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  box.innerHTML = `
    <button type="button" class="slot-chip ${current === mSlot ? "active" : ""}" onclick="selectCheckoutSlotChip('${escAttr(mSlot)}')">
      🌅 ${mSlot}
    </button>
    <button type="button" class="slot-chip ${current === eSlot ? "active" : ""}" onclick="selectCheckoutSlotChip('${escAttr(eSlot)}')">
      🌇 ${eSlot}
    </button>
  `;
}

function selectCheckoutSlotChip(slotValue) {
  const sel = document.getElementById("checkoutSlot");
  if (sel) sel.value = slotValue;
  renderCheckoutSlotChips();
}

function buildOrderProgressTracker(liveStatus) {
  const s = String(liveStatus || "Pending").toLowerCase();
  if (s.includes("cancel") || s.includes("not received") || s.includes("fail")) {
    return `<div class="order-tracker-cancelled">❌ ${tShop("Order Cancelled / Closed", "ऑर्डर रद्द किया गया")}</div>`;
  }
  let stepIdx = 0; // 0=Placed, 1=Confirmed, 2=Out for Delivery, 3=Delivered
  if (s.includes("deliver") && !s.includes("out")) stepIdx = 3;
  else if (s.includes("out") || s.includes("dispatch") || s.includes("transit")) stepIdx = 2;
  else if (s.includes("confirm") || s.includes("pack") || s.includes("accept") || s.includes("assign")) stepIdx = 1;

  const steps = [
    { icon: "📝", label: tShop("Placed", "ऑर्डर हुआ") },
    { icon: "📦", label: tShop("Packed", "पैक हुआ") },
    { icon: "🚚", label: tShop("On Way", "रास्ते में") },
    { icon: "✅", label: tShop("Delivered", "पहुँच गया") },
  ];

  return `
    <div class="order-tracker" aria-label="Order progress">
      ${steps.map((st, idx) => {
        const cls = idx < stepIdx ? "done" : (idx === stepIdx ? "active" : "");
        return `
          <div class="tracker-step ${cls}">
            <div class="tracker-dot">${idx <= stepIdx ? st.icon : (idx + 1)}</div>
            <div class="tracker-lbl">${st.label}</div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function initShopPwa() {
  if ("serviceWorker" in navigator) {
    try {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
    } catch (e) {}
  }
  if (safeGet("dairy_pwa_dismissed") === "1") return;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    _deferredPwaPrompt = e;
    const banner = document.getElementById("pwaInstallBanner");
    if (banner) banner.style.display = "flex";
  });
  window.addEventListener("appinstalled", () => {
    _deferredPwaPrompt = null;
    const banner = document.getElementById("pwaInstallBanner");
    if (banner) banner.style.display = "none";
    showToast(tShop("Dairy Mitra App installed!", "Dairy Mitra ऐप इंस्टॉल हो गया!"));
  });
}

async function promptPwaInstall() {
  if (!_deferredPwaPrompt) {
    showToast(tShop("Use browser menu → Add to Home Screen", "ब्राउज़र मेन्यू → Add to Home Screen चुनें"));
    return;
  }
  _deferredPwaPrompt.prompt();
  try { await _deferredPwaPrompt.userChoice; } catch (e) {}
  _deferredPwaPrompt = null;
  const banner = document.getElementById("pwaInstallBanner");
  if (banner) banner.style.display = "none";
}

function dismissPwaInstallBanner() {
  safeSet("dairy_pwa_dismissed", "1");
  const banner = document.getElementById("pwaInstallBanner");
  if (banner) banner.style.display = "none";
}


/* ============================================================================
 * V31.26.0 BUYER PORTAL UI/UX ENGINE
 * Compact Mobile Header, 2-Tab Auth & 2-Step Forgot PIN, Sort/Filter/Wishlist,
 * Recently Viewed, Visual Monthly Milk Calendar & Vacation Pause, Dark Mode,
 * Floating WhatsApp Help, Cart Bounce, Cart Upsell, Order Confetti & Back-to-Top
 * ============================================================================ */

let _authMode = "login";
let _otpCountdownTimer = null;
let shopSortMode = "default";
let shopInStockOnly = false;
let shopWishlistOnly = false;
let _milkCalYear = new Date().getFullYear();
let _milkCalMonth = new Date().getMonth();

// --- 1. MODERN 2-TAB AUTH, PIN EYE TOGGLE & OTP RESEND TIMER ---
function switchAuthMode(mode) {
  _authMode = mode === "signup" ? "signup" : "login";
  const tabLogin = document.getElementById("authTabLogin");
  const tabSignup = document.getElementById("authTabSignup");
  const nameGrp = document.getElementById("authNameGroup");
  const emailGrp = document.getElementById("authEmailGroup");
  const nameInp = document.getElementById("authName");
  const submitBtn = document.getElementById("authSubmitBtn");
  const forgotRow = document.getElementById("authForgotRow");
  const title = document.getElementById("authModalTitle");

  const isSignup = _authMode === "signup";
  if (tabLogin) {
    tabLogin.classList.toggle("active", !isSignup);
    tabLogin.setAttribute("aria-selected", String(!isSignup));
  }
  if (tabSignup) {
    tabSignup.classList.toggle("active", isSignup);
    tabSignup.setAttribute("aria-selected", String(isSignup));
  }
  if (nameGrp) nameGrp.style.display = isSignup ? "block" : "none";
  if (emailGrp) emailGrp.style.display = isSignup ? "block" : "none";
  if (nameInp) nameInp.required = isSignup;
  if (forgotRow) forgotRow.style.display = isSignup ? "none" : "flex";
  if (submitBtn) {
    submitBtn.textContent = isSignup
      ? (typeof tShop === "function" ? tShop("✨ Create Account", "✨ नया खाता बनाएं") : "✨ Create Account")
      : (typeof tShop === "function" ? tShop("🔐 Login to Shop", "🔐 लॉगिन करें") : "🔐 Login to Shop");
  }
  if (title) {
    title.textContent = isSignup ? "✨ Create Buyer Account" : "🔐 Buyer Login";
  }
}

function togglePinVisibility(inputId, btnEl) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const isPwd = inp.type === "password";
  inp.type = isPwd ? "text" : "password";
  if (btnEl) btnEl.textContent = isPwd ? "🙈" : "👁️";
}

function updateOtpStepIndicator(step) {
  const p1 = document.getElementById("otpStepPill1");
  const p2 = document.getElementById("otpStepPill2");
  if (p1) {
    p1.classList.toggle("active", step === 1);
    p1.classList.toggle("done", step === 2);
  }
  if (p2) {
    p2.classList.toggle("active", step === 2);
  }
}

function startOtpResendCountdown(seconds) {
  if (_otpCountdownTimer) clearInterval(_otpCountdownTimer);
  let left = Number(seconds) || 30;
  const timerEl = document.getElementById("otpResendTimer");
  const btn = document.getElementById("resendOtpBtn");
  if (btn) btn.disabled = true;
  if (timerEl) timerEl.textContent = `Resend in ${left}s`;
  _otpCountdownTimer = setInterval(() => {
    left -= 1;
    if (left <= 0) {
      clearInterval(_otpCountdownTimer);
      _otpCountdownTimer = null;
      if (timerEl) timerEl.textContent = "";
      if (btn) btn.disabled = false;
    } else if (timerEl) {
      timerEl.textContent = `Resend in ${left}s`;
    }
  }, 1000);
}

// --- 2. SMART SORT, FILTER, WISHLIST & RECENTLY VIEWED ---
function getShopWishlist() {
  try {
    const raw = JSON.parse(safeGet("dairy_shop_wishlist") || "[]");
    return Array.isArray(raw) ? raw.map(String) : [];
  } catch (e) {
    return [];
  }
}

function toggleWishlist(itemId, evt) {
  if (evt && typeof evt.stopPropagation === "function") evt.stopPropagation();
  const idStr = String(itemId);
  const list = getShopWishlist();
  const idx = list.indexOf(idStr);
  let added = false;
  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    list.unshift(idStr);
    added = true;
  }
  safeSet("dairy_shop_wishlist", JSON.stringify(list));
  renderCatalog();
  showToast(added
    ? (typeof tShop === "function" ? tShop("❤️ Saved to Favourites", "❤️ पसंदीदा में जोड़ा गया") : "❤️ Saved to Favourites")
    : (typeof tShop === "function" ? tShop("Removed from Favourites", "पसंदीदा से हटाया गया") : "Removed from Favourites"));
}

function setShopSortMode(mode) {
  shopSortMode = mode || "default";
  renderCatalog();
}

function toggleInStockFilter() {
  shopInStockOnly = !shopInStockOnly;
  renderCatalog();
}

function toggleWishlistFilter() {
  shopWishlistOnly = !shopWishlistOnly;
  renderCatalog();
}

function renderSortFilterBar() {
  const bar = document.getElementById("catalogSortFilterBar");
  if (!bar) return;
  const wishCount = getShopWishlist().length;
  const chips = [
    { key: "default", label: typeof tShop === "function" ? tShop("✨ Default", "✨ डिफ़ॉल्ट") : "✨ Default", active: shopSortMode === "default" && !shopInStockOnly && !shopWishlistOnly, onclick: "shopSortMode='default';shopInStockOnly=false;shopWishlistOnly=false;renderCatalog()" },
    { key: "price_asc", label: typeof tShop === "function" ? tShop("⬆️ Price: Low→High", "⬆️ दाम: कम→ज्यादा") : "⬆️ Price: Low→High", active: shopSortMode === "price_asc", onclick: "setShopSortMode('price_asc')" },
    { key: "price_desc", label: typeof tShop === "function" ? tShop("⬇️ Price: High→Low", "⬇️ दाम: ज्यादा→कम") : "⬇️ Price: High→Low", active: shopSortMode === "price_desc", onclick: "setShopSortMode('price_desc')" },
    { key: "instock", label: typeof tShop === "function" ? tShop("✅ In Stock", "✅ उपलब्ध") : "✅ In Stock", active: shopInStockOnly, onclick: "toggleInStockFilter()" },
    { key: "wishlist", label: `${typeof tShop === "function" ? tShop("❤️ Saved", "❤️ पसंदीदा") : "❤️ Saved"} (${wishCount})`, active: shopWishlistOnly, onclick: "toggleWishlistFilter()" },
  ];
  bar.innerHTML = chips.map(c =>
    `<button type="button" class="sf-chip ${c.active ? 'active' : ''}" onclick="${c.onclick}">${c.label}</button>`
  ).join("");
}

const _v3122OrigClearSearch = typeof clearShopSearch === "function" ? clearShopSearch : null;
clearShopSearch = function() {
  shopSortMode = "default";
  shopInStockOnly = false;
  shopWishlistOnly = false;
  if (_v3122OrigClearSearch) {
    _v3122OrigClearSearch();
  } else {
    const inp = document.getElementById("shopSearchInput");
    if (inp) inp.value = "";
    activeCategory = "All";
    renderCatalog();
  }
};

function trackRecentlyViewed(itemId) {
  if (!itemId) return;
  const idStr = String(itemId);
  let rec = [];
  try {
    rec = JSON.parse(safeGet("dairy_shop_recent") || "[]");
    if (!Array.isArray(rec)) rec = [];
  } catch (e) { rec = []; }
  rec = [idStr, ...rec.map(String).filter(x => x !== idStr)].slice(0, 6);
  safeSet("dairy_shop_recent", JSON.stringify(rec));
  renderRecentlyViewedStrip();
}

function renderRecentlyViewedStrip() {
  const sec = document.getElementById("recentlyViewedSection");
  const strip = document.getElementById("recentlyViewedStrip");
  if (!sec || !strip) return;
  let rec = [];
  try {
    rec = JSON.parse(safeGet("dairy_shop_recent") || "[]");
  } catch (e) { rec = []; }
  if (!Array.isArray(rec) || rec.length === 0 || !Array.isArray(catalogItems) || catalogItems.length === 0) {
    sec.style.display = "none";
    return;
  }
  const items = rec.map(id => catalogItems.find(p => String(p.id) === String(id))).filter(Boolean);
  if (items.length === 0) {
    sec.style.display = "none";
    return;
  }
  sec.style.display = "block";
  strip.innerHTML = items.map(it => {
    const imgHtml = it.imageUrl
      ? `<img src="${it.imageUrl}" alt="${it.name}" loading="lazy" decoding="async">`
      : `<span class="oa-emoji">${it.icon || "🥛"}</span>`;
    return `
      <div class="oa-card" onclick="openProductDetailModal('${it.id}')" style="cursor:pointer;">
        <div class="oa-img">${imgHtml}</div>
        <div class="oa-info">
          <div class="oa-name">${it.name}</div>
          <div class="oa-meta">₹${parseFloat(it.rate || 0).toFixed(0)} / ${it.unit}</div>
        </div>
        <button type="button" class="btn btn-outline btn-sm oa-add-btn" onclick="event.stopPropagation(); addToCart('${it.id}')">+ Add</button>
      </div>
    `;
  }).join("");
}

// --- 3. VISUAL MONTHLY MILK CALENDAR & QUICK VACATION PAUSE ---
function getBuyerActiveSubs() {
  const buyer = getCurrentBuyer();
  if (!buyer || !Array.isArray(allSubs)) return [];
  return allSubs.filter(s =>
    (String(s.buyerId) === String(buyer.id) || String(s.buyerPhone) === String(buyer.phone)) &&
    String(s.status || "Active").toLowerCase() !== "cancelled"
  );
}

function changeMilkCalendarMonth(delta) {
  _milkCalMonth += Number(delta) || 0;
  if (_milkCalMonth < 0) { _milkCalMonth = 11; _milkCalYear -= 1; }
  if (_milkCalMonth > 11) { _milkCalMonth = 0; _milkCalYear += 1; }
  renderMilkCalendar();
}

function renderMilkCalendar(subsOverride) {
  const card = document.getElementById("milkCalendarCard");
  const grid = document.getElementById("milkCalendarGrid");
  const monthLbl = document.getElementById("milkCalMonthLabel");
  const selWrap = document.getElementById("milkCalendarSubSelectWrap");
  const sel = document.getElementById("milkCalSubSelect");
  if (!card || !grid) return;

  const subs = Array.isArray(subsOverride) ? subsOverride : getBuyerActiveSubs();
  if (!subs || subs.length === 0) {
    card.style.display = "none";
    return;
  }
  card.style.display = "block";

  if (sel && selWrap) {
    if (subs.length > 1) {
      selWrap.style.display = "block";
      const prevVal = sel.value;
      sel.innerHTML = subs.map(s => `<option value="${s.id}">${s.productName} • ${s.qty} ${s.unit || ""} (${s.slot || ""})</option>`).join("");
      if (prevVal && subs.some(s => String(s.id) === String(prevVal))) sel.value = prevVal;
    } else {
      selWrap.style.display = "none";
      sel.innerHTML = `<option value="${subs[0].id}">${subs[0].productName}</option>`;
      sel.value = subs[0].id;
    }
  }

  const activeSub = (sel && sel.value)
    ? (subs.find(s => String(s.id) === String(sel.value)) || subs[0])
    : subs[0];

  let pausedDates = [];
  try {
    pausedDates = typeof activeSub.pausedDatesJson === "string"
      ? JSON.parse(activeSub.pausedDatesJson)
      : (activeSub.pausedDatesJson || []);
  } catch (e) { pausedDates = []; }
  const pausedSet = new Set(pausedDates.map(String));

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  if (monthLbl) monthLbl.textContent = `${monthNames[_milkCalMonth]} ${_milkCalYear}`;

  const firstDay = new Date(_milkCalYear, _milkCalMonth, 1).getDay();
  const daysInMonth = new Date(_milkCalYear, _milkCalMonth + 1, 0).getDate();
  const todayStr = new Date().toISOString().slice(0, 10);
  const startStr = (activeSub.startDate || (activeSub.createdAt || "").slice(0, 10) || todayStr).slice(0, 10);

  const dayHeaders = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
    .map(d => `<div class="cal-dow">${d}</div>`).join("");

  let cellsHtml = "";
  for (let b = 0; b < firstDay; b++) {
    cellsHtml += `<div class="cal-cell cal-empty"></div>`;
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const mm = String(_milkCalMonth + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    const iso = `${_milkCalYear}-${mm}-${dd}`;
    const isToday = iso === todayStr;
    const isPaused = pausedSet.has(iso);
    let statusClass = "";
    let dotHtml = "";
    if (iso >= startStr) {
      if (isPaused) {
        statusClass = "cal-paused";
        dotHtml = '<span class="cal-dot cal-dot-paused"></span>';
      } else if (iso < todayStr) {
        statusClass = "cal-delivered";
        dotHtml = '<span class="cal-dot cal-dot-delivered"></span>';
      } else {
        statusClass = "cal-upcoming";
        dotHtml = '<span class="cal-dot cal-dot-upcoming"></span>';
      }
    }
    const canToggle = iso >= todayStr;
    cellsHtml += `
      <button type="button" class="cal-cell ${statusClass} ${isToday ? 'cal-today' : ''}" ${canToggle ? `onclick="toggleCalendarPauseDate('${activeSub.id}','${iso}')"` : 'disabled'} title="${iso}${isPaused ? ' (Paused)' : ''}">
        <span class="cal-day-num">${d}</span>
        ${dotHtml}
      </button>
    `;
  }
  grid.innerHTML = dayHeaders + cellsHtml;
}

function toggleCalendarPauseDate(subId, isoDate) {
  const sub = allSubs.find(s => String(s.id) === String(subId));
  if (!sub || !isoDate) return;
  let paused = [];
  try {
    paused = typeof sub.pausedDatesJson === "string" ? JSON.parse(sub.pausedDatesJson) : (sub.pausedDatesJson || []);
  } catch (e) { paused = []; }
  const idx = paused.indexOf(isoDate);
  let msg = "";
  if (idx >= 0) {
    paused.splice(idx, 1);
    msg = `▶️ Resumed milk delivery for ${isoDate}`;
  } else {
    paused.push(isoDate);
    paused.sort();
    msg = `⏸️ Paused milk delivery for ${isoDate}`;
  }
  sub.pausedDatesJson = JSON.stringify(paused);
  if (typeof syncSubToLocalErp === "function") syncSubToLocalErp(sub);
  postToSheet({ action: "upsertSubscription", subscription: sub });
  renderMilkCalendar();
  if (typeof renderSubscriptionsView === "function") renderSubscriptionsView();
  showToast(msg);
}

function applyVacationPauseRange() {
  const subs = getBuyerActiveSubs();
  if (!subs.length) { showToast("No active subscription found."); return; }
  const sel = document.getElementById("milkCalSubSelect");
  const sub = (sel && sel.value) ? (subs.find(s => String(s.id) === String(sel.value)) || subs[0]) : subs[0];
  const startVal = (document.getElementById("vacPauseStart")?.value || "").trim();
  const endVal = (document.getElementById("vacPauseEnd")?.value || "").trim();
  if (!startVal || !endVal) { showToast("Please select both Start and End dates."); return; }
  if (endVal < startVal) { showToast("End date must be on or after Start date."); return; }

  const dates = [];
  const cur = new Date(startVal + "T00:00:00");
  const end = new Date(endVal + "T00:00:00");
  let guard = 0;
  while (cur <= end && guard < 90) {
    dates.push(cur.toISOString().slice(0, 10));
    cur.setDate(cur.getDate() + 1);
    guard += 1;
  }

  let paused = [];
  try {
    paused = typeof sub.pausedDatesJson === "string" ? JSON.parse(sub.pausedDatesJson) : (sub.pausedDatesJson || []);
  } catch (e) { paused = []; }
  const merged = Array.from(new Set([...paused, ...dates])).sort();
  sub.pausedDatesJson = JSON.stringify(merged);
  if (typeof syncSubToLocalErp === "function") syncSubToLocalErp(sub);
  postToSheet({ action: "upsertSubscription", subscription: sub });
  renderMilkCalendar();
  if (typeof renderSubscriptionsView === "function") renderSubscriptionsView();
  showToast(`✈️ Paused ${dates.length} day(s) (${startVal} → ${endVal})`);
}

// --- 4. DARK MODE TOGGLE ---
function initShopDarkMode() {
  const saved = safeGet("dairy_shop_dark_mode");
  const isDark = saved === "1";
  if (document.body) document.body.classList.toggle("dark-mode", isDark);
  const btn = document.getElementById("shopThemeToggle");
  if (btn) btn.textContent = isDark ? "☀️" : "🌙";
}

function toggleShopDarkMode() {
  if (!document.body) return;
  const isDark = !document.body.classList.contains("dark-mode");
  document.body.classList.toggle("dark-mode", isDark);
  safeSet("dairy_shop_dark_mode", isDark ? "1" : "0");
  const btn = document.getElementById("shopThemeToggle");
  if (btn) btn.textContent = isDark ? "☀️" : "🌙";
  showToast(isDark
    ? (typeof tShop === "function" ? tShop("🌙 Dark Mode On", "🌙 डार्क मोड चालू") : "🌙 Dark Mode On")
    : (typeof tShop === "function" ? tShop("☀️ Light Mode On", "☀️ लाइट मोड चालू") : "☀️ Light Mode On"));
}

// --- 5. FLOATING WHATSAPP HELP BUTTON ---
function updateFloatingWaHelpBtn() {
  const btn = document.getElementById("floatingWaHelpBtn");
  if (!btn) return;
  const rawPhone = (storeSettings && (storeSettings.whatsapp || storeSettings.contactPhone)) || "";
  const digits = String(rawPhone).replace(/\D/g, "");
  if (!digits || String(storeSettings.enableWhatsapp) === "false") {
    btn.style.display = "none";
    return;
  }
  const msg = encodeURIComponent(`Hi ${storeSettings.dairyName || "Dairy Mitra Fresh"}, I need help with my order.`);
  btn.href = `https://wa.me/${digits}?text=${msg}`;
  btn.style.display = "inline-flex";
  const cartBar = document.getElementById("floatingCartBar");
  const hasCartBar = cartBar && cartBar.style.display !== "none";
  btn.classList.toggle("cart-bar-visible", !!hasCartBar);
}

// Sync floating WA & Back-to-Top offset whenever floating cart bar updates
const _v3122OrigUpdateFloatingCart = typeof updateFloatingCartBar === "function" ? updateFloatingCartBar : null;
if (_v3122OrigUpdateFloatingCart) {
  updateFloatingCartBar = function() {
    _v3122OrigUpdateFloatingCart();
    const cartBar = document.getElementById("floatingCartBar");
    const hasCartBar = cartBar && cartBar.style.display !== "none";
    const waBtn = document.getElementById("floatingWaHelpBtn");
    const topBtn = document.getElementById("shopBackToTopBtn");
    if (waBtn) waBtn.classList.toggle("cart-bar-visible", !!hasCartBar);
    if (topBtn) topBtn.classList.toggle("cart-bar-visible", !!hasCartBar);
  };
}

// --- 6. CART BOUNCE, CART UPSELL, ORDER CONFETTI & BACK-TO-TOP ---
function triggerCartBounce() {
  ["floatingCartBar", "headerCartBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("cart-bounce");
    void el.offsetWidth;
    el.classList.add("cart-bounce");
  });
}

function renderCartUpsellStrip() {
  const sec = document.getElementById("cartUpsellSection");
  if (!sec) return;
  if (!Array.isArray(cart) || cart.length === 0 || !Array.isArray(catalogItems) || catalogItems.length === 0) {
    sec.style.display = "none";
    sec.innerHTML = "";
    return;
  }
  const inCartIds = new Set(cart.map(c => String(c.id)));
  const suggestions = catalogItems
    .filter(p => p.inStock !== false && !inCartIds.has(String(p.id)))
    .slice(0, 3);
  if (suggestions.length === 0) {
    sec.style.display = "none";
    sec.innerHTML = "";
    return;
  }
  sec.style.display = "block";
  const heading = typeof tShop === "function" ? tShop("✨ You Might Also Need", "✨ यह भी जोड़ें") : "✨ You Might Also Need";
  sec.innerHTML = `
    <div class="cart-upsell-head">${heading}</div>
    <div class="cart-upsell-row">
      ${suggestions.map(p => `
        <div class="cart-upsell-card">
          <div class="cart-upsell-name">${p.icon || "🥛"} ${p.name}</div>
          <div class="cart-upsell-meta">₹${parseFloat(p.rate || 0).toFixed(0)} / ${p.unit}</div>
          <button type="button" class="btn btn-outline btn-sm cart-upsell-btn" onclick="addToCart('${p.id}'); renderCartDrawer();">+ Add</button>
        </div>
      `).join("")}
    </div>
  `;
}

function computeNextDeliveryEta(slotText) {
  const s = String(slotText || "");
  const now = new Date();
  const hr = now.getHours();
  if (/morning|6|7|8|am/i.test(s)) {
    return (hr < 5 ? "Today" : "Tomorrow") + " • " + s;
  }
  if (/evening|5|6|7|pm/i.test(s)) {
    return (hr < 15 ? "Today" : "Tomorrow") + " • " + s;
  }
  return s || "Next Available Slot";
}

function launchOrderConfetti() {
  const layer = document.getElementById("orderConfettiLayer");
  if (!layer) return;
  const colors = ["#16a34a", "#0284c7", "#f59e0b", "#ec4899", "#8b5cf6", "#10b981"];
  let pieces = "";
  for (let i = 0; i < 24; i++) {
    const left = Math.round((i * 4.2 + (i % 3) * 2) % 98);
    const delay = ((i % 6) * 0.08).toFixed(2);
    const color = colors[i % colors.length];
    pieces += `<span class="confetti-piece" style="left:${left}%;background:${color};animation-delay:${delay}s;"></span>`;
  }
  layer.innerHTML = pieces;
  setTimeout(() => { if (layer) layer.innerHTML = ""; }, 2600);
}

function initShopBackToTop() {
  const btn = document.getElementById("shopBackToTopBtn");
  if (!btn || typeof window === "undefined") return;
  window.addEventListener("scroll", () => {
    const y = window.scrollY || window.pageYOffset || 0;
    btn.classList.toggle("visible", y > 320);
  }, { passive: true });
}

function scrollShopToTop() {
  if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initShopDarkMode();
  initShopBackToTop();
  renderSortFilterBar();
  renderRecentlyViewedStrip();
  updateFloatingWaHelpBtn();
});

// ============================================================================
// DAIRY MITRA BUYER PORTAL — V31.26.0 ENGINE
// Solid BookMyShow GPS + Manual Dropdown + 5 Odisha Cities + Paused City UX +
// Clean 2-Row Mobile Header + Vedaaz 7-Day Rolling Cart Chips + Holiday Lock +
// 9:00 PM IST Cutoff (No Same-Day) + Prepaid Wallet + Admin-Only Postpaid + delivery_calendar
// ============================================================================
(function () {
  "use strict";

  const ODISHA_COORDS = {
    Bhubaneswar: { lat: 20.2961, lng: 85.8245 },
    Cuttack:     { lat: 20.4625, lng: 85.8830 },
    Rourkela:    { lat: 22.2604, lng: 84.8536 },
    Sambalpur:   { lat: 21.4669, lng: 83.9812 },
    Puri:        { lat: 19.8135, lng: 85.8312 }
  };

  const DEFAULT_ODISHA_LOCATIONS = [
    { id: "LOC-BBSR", state: "Odisha", city: "Bhubaneswar", areasJson: JSON.stringify(["Patia", "Nayapalli", "Khandagiri", "Saheed Nagar", "Jaydev Vihar", "Chandrasekharpur"]), pincodesJson: JSON.stringify(["751024", "751012", "751030", "751007", "751013", "751016"]), hubName: "Bhubaneswar Central Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active" },
    { id: "LOC-CTC", state: "Odisha", city: "Cuttack", areasJson: JSON.stringify(["CDA Sector 6-11", "Badambadi", "Link Road", "Buxi Bazar", "College Square"]), pincodesJson: JSON.stringify(["753014", "753012", "753001", "753003"]), hubName: "Cuttack CDA Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active" },
    { id: "LOC-RKL", state: "Odisha", city: "Rourkela", areasJson: JSON.stringify(["Civil Township", "Chhend Colony", "Sector 19", "Udit Nagar", "Koel Nagar"]), pincodesJson: JSON.stringify(["769004", "769015", "769005", "769012", "769014"]), hubName: "Rourkela Steel Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active" },
    { id: "LOC-SBP", state: "Odisha", city: "Sambalpur", areasJson: JSON.stringify(["Ainthapali", "Budharaja", "Dhanupali", "Modipara", "Burla"]), pincodesJson: JSON.stringify(["768004", "768001", "768005", "768017"]), hubName: "Sambalpur Main Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active" },
    { id: "LOC-PURI", state: "Odisha", city: "Puri", areasJson: JSON.stringify(["Grand Road", "Chakratirtha Road", "Swargadwar", "Balighat", "Kumbharapada"]), pincodesJson: JSON.stringify(["752001", "752002"]), hubName: "Puri Coastal Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active" }
  ];

  window.v3124State = {
    serviceLocations: DEFAULT_ODISHA_LOCATIONS.slice(),
    deliveryCalendar: [],
    storeHolidays: [],
    walletTransactions: [],
    cutoffMeta: null,
    calMonth: null,
    selectedDeliveryDate: ""
  };

  function safeParseArr(v) {
    if (Array.isArray(v)) return v;
    try { const p = JSON.parse(v || "[]"); return Array.isArray(p) ? p : []; } catch (e) { return []; }
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const toRad = x => (x * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
  window._dairyHaversineKm = haversineKm;

  function getIstParts() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).formatToParts(now);
    const map = {};
    parts.forEach(p => { map[p.type] = p.value; });
    const h = map.hour === "24" ? "00" : map.hour;
    return {
      todayIso: `${map.year}-${map.month}-${map.day}`,
      hm: `${h}:${map.minute}`,
      hour: parseInt(h, 10),
      minute: parseInt(map.minute, 10)
    };
  }

  function addDaysIso(iso, days) {
    const p = String(iso).split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + (days || 0));
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function formatLongDate(iso) {
    if (!iso) return "";
    const p = String(iso).split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
  }

  function formatChipDate(iso) {
    if (!iso) return { dow: "", day: "", mon: "" };
    const p = String(iso).split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    return {
      dow: d.toLocaleDateString("en-IN", { weekday: "short" }),
      day: String(p[2]).padStart(2, "0"),
      mon: d.toLocaleDateString("en-IN", { month: "short" })
    };
  }

  function getAllLocations() {
    return (window.v3124State.serviceLocations && window.v3124State.serviceLocations.length)
      ? window.v3124State.serviceLocations : DEFAULT_ODISHA_LOCATIONS;
  }

  function isLocationActive(loc) {
    return Boolean(loc && String(loc.status || "Active").trim().toLowerCase() === "active");
  }

  function getActiveLocations() {
    return getAllLocations().filter(isLocationActive);
  }

  function isCityPaused(cityName) {
    if (!cityName) return false;
    const found = getAllLocations().find(l => String(l.city || "").trim().toLowerCase() === String(cityName).trim().toLowerCase());
    return Boolean(found && !isLocationActive(found));
  }
  window.isDairyCityPaused = isCityPaused;

  function getSelectedLocation() {
    try {
      const raw = localStorage.getItem("dairy_selected_location_v3124");
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }

  function setSelectedLocation(locObj) {
    try { localStorage.setItem("dairy_selected_location_v3124", JSON.stringify(locObj)); } catch (e) {}
    renderCutoffBanner();
    renderVedaazCartDateStrip();
  }

  function getHolidayMapForCity(cityName) {
    const map = {};
    const cUp = String(cityName || "").toUpperCase();
    (window.v3124State.storeHolidays || []).forEach(h => {
      if (String(h.status || "Active").toLowerCase() !== "active") return;
      const hc = String(h.city || "ALL").toUpperCase();
      if (hc === "ALL" || (cUp && hc === cUp)) {
        map[String(h.date || "").slice(0, 10)] = h.title || "Holiday";
      }
    });
    return map;
  }

  function getCutoffInfo() {
    const ist = getIstParts();
    const sel = getSelectedLocation();
    let cutoffTime = (typeof storeSettings !== "undefined" && storeSettings && storeSettings.orderCutoffTime)
      ? String(storeSettings.orderCutoffTime).trim() : "21:00";
    if (sel && sel.city) {
      const found = getAllLocations().find(l => String(l.city).toLowerCase() === String(sel.city).toLowerCase());
      if (found && found.cutoffTime) cutoffTime = String(found.cutoffTime).trim();
    }
    if (!/^\d{2}:\d{2}$/.test(cutoffTime)) cutoffTime = "21:00";
    const isPastCutoff = ist.hm >= cutoffTime;
    const earliestDeliveryDate = addDaysIso(ist.todayIso, isPastCutoff ? 2 : 1);
    const advDays = Math.min(30, Math.max(1, parseInt((typeof storeSettings !== "undefined" && storeSettings && storeSettings.advanceOrderDays) || "7", 10) || 7));
    const gpsRadiusEnabled = typeof storeSettings === "undefined" || String(storeSettings.gpsRadiusEnabled || "true").toLowerCase() !== "false";
    const gpsRadiusKm = [10, 20, 35].includes(parseInt(storeSettings && storeSettings.gpsRadiusKm, 10)) ? parseInt(storeSettings.gpsRadiusKm, 10) : 35;
    const [ch, cm] = cutoffTime.split(":").map(Number);
    const minsLeft = (ch * 60 + cm) - (ist.hour * 60 + ist.minute);
    const cutoffLabel = (ch > 12 ? (ch - 12) : (ch || 12)) + ":" + String(cm).padStart(2, "0") + (ch >= 12 ? " PM" : " AM");
    return {
      todayIso: ist.todayIso,
      cutoffTime,
      cutoffLabel,
      isPastCutoff,
      earliestDeliveryDate,
      advanceOrderDays: advDays,
      gpsRadiusEnabled,
      gpsRadiusKm,
      minsLeft: Math.max(0, minsLeft)
    };
  }
  window.getDairyCutoffInfo = getCutoffInfo;

  function getRollingAdvanceDates() {
    const info = getCutoffInfo();
    const sel = getSelectedLocation() || {};
    const holMap = getHolidayMapForCity(sel.city || "Bhubaneswar");
    const list = [];
    for (let i = 0; i < info.advanceOrderDays; i++) {
      const iso = addDaysIso(info.earliestDeliveryDate, i);
      list.push({
        iso,
        isHoliday: Boolean(holMap[iso]),
        holidayTitle: holMap[iso] || "",
        isFirst: i === 0
      });
    }
    return list;
  }

  function ensureSelectedDeliveryDate() {
    const dates = getRollingAdvanceDates();
    const cur = window.v3124State.selectedDeliveryDate;
    const validCur = dates.find(d => d.iso === cur && !d.isHoliday);
    if (validCur) return validCur.iso;
    const firstOpen = dates.find(d => !d.isHoliday) || dates[0];
    window.v3124State.selectedDeliveryDate = firstOpen ? firstOpen.iso : getCutoffInfo().earliestDeliveryDate;
    return window.v3124State.selectedDeliveryDate;
  }

  // 1. BOOKMYSHOW + VEDAAZ HYBRID LOCATION MODAL (SOLID WHITE CARD + PAUSED CITY UX)
  function openLocationGateModal(allowClose) {
    let modal = document.getElementById("v3124LocationModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "v3124LocationModal";
      modal.className = "modal-backdrop v3124-loc-backdrop";
      document.body.appendChild(modal);
    }
    const allLocs = getAllLocations();
    const activeLocs = getActiveLocations();
    const sel = getSelectedLocation() || {};
    const defaultActiveCity = (sel.city && !isCityPaused(sel.city))
      ? sel.city
      : (activeLocs[0] ? activeLocs[0].city : "");
    const info = getCutoffInfo();

    modal.innerHTML = `
      <div class="modal v3124-loc-modal" role="dialog" aria-modal="true" aria-label="Choose Your City">
        <div class="v3124-bms-head">
          <div>
            <span class="v3124-bms-eyebrow">📍 LOCATION &amp; HUB</span>
            <h3 style="margin:4px 0 2px;font-size:1.18rem;">Choose Your City</h3>
            <div style="font-size:0.78rem;color:#64748b;">Products, fresh morning slots &amp; hubs vary by city</div>
          </div>
          ${allowClose ? `<button type="button" class="btn btn-outline btn-sm" onclick="closeLocationGateModal()">✕</button>` : ""}
        </div>
        <div class="modal-body" style="padding:14px 18px 18px;">
          <button type="button" id="v3124GpsDetectBtn" class="v3124-gps-card" onclick="window._v3124DetectGpsCity()">
            <span class="v3124-gps-ico">🎯</span>
            <div style="text-align:left;flex:1;">
              <strong>Use my current location (GPS)</strong>
              <small style="display:block;color:#64748b;">Auto-detect nearest delivery hub${info.gpsRadiusEnabled ? " (" + info.gpsRadiusKm + " km radius)" : ""}</small>
            </div>
            <span style="font-size:1.1rem;color:#f97316;">›</span>
          </button>
          <div id="v3124GpsMsg" style="font-size:0.77rem;margin:6px 2px 10px;min-height:16px;color:#0369a1;"></div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
            <input type="text" id="v3124CitySearchInp" class="form-control" placeholder="🔍 Search city or PIN..." oninput="window._v3124FilterCities(this.value)">
            <select id="v3124CityDropdown" class="form-control" onchange="window._v3124PickCity(this.value)">
              ${allLocs.map(l => {
                const paused = !isLocationActive(l);
                return `<option value="${l.city}" ${paused ? "disabled" : ""} ${!paused && String(l.city) === String(defaultActiveCity) ? "selected" : ""}>${l.city}${paused ? " — ⏸️ Paused" : ""}</option>`;
              }).join("")}
            </select>
          </div>

          <div class="v3124-or-divider"><span>POPULAR CITIES</span></div>
          <div class="v3124-city-grid" id="v3124CityGrid">
            ${allLocs.map(l => {
              const paused = !isLocationActive(l);
              return `
                <button type="button" class="v3124-city-chip ${!paused && String(l.city) === String(defaultActiveCity) ? "active" : ""} ${paused ? "paused" : ""}" data-city="${l.city}" data-paused="${paused ? "1" : "0"}" data-pins="${safeParseArr(l.pincodesJson).join(",")}" ${paused ? "disabled title='Delivery temporarily paused in " + l.city + "'" : ""} onclick="window._v3124PickCity('${String(l.city).replace(/'/g, "\\'")}')">
                  <span class="v3124-city-dot"></span>
                  <strong>${l.city}</strong>
                  ${paused ? `<span class="v3124-paused-pill">⏸️ Paused</span>` : ""}
                </button>
              `;
            }).join("")}
          </div>

          <div style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div class="form-group" style="margin:0;">
              <label style="font-size:0.78rem;font-weight:600;">Select Area / Locality</label>
              <select id="v3124AreaSelect" class="form-control"></select>
            </div>
            <div class="form-group" style="margin:0;">
              <label style="font-size:0.78rem;font-weight:600;">PIN Code</label>
              <input type="text" id="v3124PinInput" class="form-control" maxlength="6" placeholder="e.g. 751024" value="${sel.pincode || ""}">
            </div>
          </div>

          <button type="button" id="v3124ConfirmLocBtn" class="v3124-confirm-cta" ${activeLocs.length === 0 ? "disabled" : ""} onclick="window._v3124ConfirmLocation()">
            ${activeLocs.length === 0 ? "⏸️ All Cities Temporarily Paused" : "📍 Confirm &amp; Continue"}
          </button>
        </div>
      </div>
    `;
    modal.style.display = "flex";
    if (document.body) document.body.classList.add("modal-scroll-lock");
    if (defaultActiveCity) window._v3124PickCity(defaultActiveCity, sel.area || "");
  }
  window.openLocationGateModal = openLocationGateModal;

  window.closeLocationGateModal = function () {
    const m = document.getElementById("v3124LocationModal");
    if (m) m.style.display = "none";
    if (document.body) document.body.classList.remove("modal-scroll-lock");
  };

  window._v3124FilterCities = function (q) {
    const s = String(q || "").trim().toLowerCase();
    document.querySelectorAll("#v3124CityGrid .v3124-city-chip").forEach(btn => {
      const c = (btn.getAttribute("data-city") || "").toLowerCase();
      const p = (btn.getAttribute("data-pins") || "").toLowerCase();
      btn.style.display = (!s || c.includes(s) || p.includes(s)) ? "flex" : "none";
    });
  };

  window._v3124DetectGpsCity = function () {
    const msgEl = document.getElementById("v3124GpsMsg");
    const info = getCutoffInfo();
    if (!navigator.geolocation) {
      if (msgEl) { msgEl.style.color = "#b45309"; msgEl.textContent = "GPS supported nahi hai — neeche se apna city select karein."; }
      return;
    }
    if (msgEl) { msgEl.style.color = "#0369a1"; msgEl.textContent = "⏳ Detecting your GPS location..."; }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const uLat = pos.coords.latitude;
        const uLng = pos.coords.longitude;
        const allLocs = getAllLocations();
        const activeLocs = getActiveLocations();
        let bestLoc = null;
        let bestDist = Infinity;
        allLocs.forEach(l => {
          const coord = ODISHA_COORDS[l.city];
          if (!coord) return;
          const d = haversineKm(uLat, uLng, coord.lat, coord.lng);
          if (d < bestDist) { bestDist = d; bestLoc = l; }
        });
        if (bestLoc && (!info.gpsRadiusEnabled || bestDist <= info.gpsRadiusKm)) {
          if (!isLocationActive(bestLoc)) {
            if (msgEl) {
              msgEl.style.color = "#c2410c";
              msgEl.textContent = `⏸️ ${bestLoc.city} me delivery abhi temporarily paused hai. Kripya koi active city chunein.`;
            }
            return;
          }
          window._v3124PickCity(bestLoc.city);
          if (msgEl) { msgEl.style.color = "#059669"; msgEl.textContent = `✅ Detected: ${bestLoc.city} (${bestDist.toFixed(1)} km from hub)`; }
        } else {
          if (msgEl) {
            msgEl.style.color = "#b45309";
            msgEl.textContent = `Abhi hum ${activeLocs.map(x => x.city).join(", ")} (${info.gpsRadiusKm} km radius) me deliver karte hain — neeche se city select karein.`;
          }
        }
      },
      () => {
        if (msgEl) { msgEl.style.color = "#b45309"; msgEl.textContent = "GPS off/denied hai — neeche se apna city manually select karein."; }
      },
      { enableHighAccuracy: false, timeout: 7000, maximumAge: 60000 }
    );
  };

  window._v3124PickCity = function (cityName, preArea) {
    const loc = getAllLocations().find(l => String(l.city) === String(cityName));
    if (!loc || !isLocationActive(loc)) return;
    document.querySelectorAll("#v3124CityGrid .v3124-city-chip").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-city") === loc.city);
    });
    const dd = document.getElementById("v3124CityDropdown");
    if (dd) dd.value = loc.city;
    const selEl = document.getElementById("v3124AreaSelect");
    const pinEl = document.getElementById("v3124PinInput");
    if (selEl) {
      const areas = safeParseArr(loc.areasJson);
      const pins = safeParseArr(loc.pincodesJson);
      selEl.innerHTML = `<option value="">-- Select Area --</option>` + areas.map(a => `<option value="${a}" ${preArea === a ? "selected" : ""}>${a}</option>`).join("");
      if (pinEl && !pinEl.value && pins[0]) pinEl.placeholder = "e.g. " + pins[0];
    }
  };

  window._v3124ConfirmLocation = function () {
    const activeBtn = document.querySelector("#v3124CityGrid .v3124-city-chip.active");
    const ddVal = document.getElementById("v3124CityDropdown")?.value;
    const city = (activeBtn ? activeBtn.getAttribute("data-city") : ddVal) || "";
    if (!city || isCityPaused(city)) {
      if (typeof showToast === "function") showToast("⏸️ Yeh city abhi paused hai — kripya koi active city chunein.");
      return;
    }
    const area = (document.getElementById("v3124AreaSelect")?.value || "").trim();
    const pincode = (document.getElementById("v3124PinInput")?.value || "").trim();
    setSelectedLocation({ state: "Odisha", city, area, pincode });
    window.closeLocationGateModal();
    if (typeof showToast === "function") showToast(`📍 Location confirmed: ${city}${area ? " (" + area + ")" : ""}`);
  };

  // 2. CLEAN 2-ROW MOBILE HEADER: CLICKABLE LOCATION PILL + LIVE 9 PM IST CUTOFF BAR
  function renderCutoffBanner() {
    // Ensure no legacy duplicate location pill remains inside Row 1 .header-actions
    const legacyPill = document.getElementById("v3124LocationPill");
    if (legacyPill) legacyPill.remove();

    let banner = document.getElementById("v3124CutoffBanner");
    const header = document.querySelector("header.header");
    if (!banner && header) {
      banner = document.createElement("div");
      banner.id = "v3124CutoffBanner";
      banner.className = "v3124-cutoff-banner";
      header.insertAdjacentElement("afterend", banner);
    }
    if (!banner) return;
    const info = getCutoffInfo();
    const sel = getSelectedLocation();
    const cityLabel = sel && sel.city ? `${sel.city}${sel.area ? " • " + sel.area : ""}` : "Set Location";
    const locBtnHtml = `<button type="button" id="v3124BannerLocBtn" class="v3124-banner-loc-btn" onclick="openLocationGateModal(true)">📍 <span>${cityLabel}</span> ▾</button>`;

    if (sel && sel.city && isCityPaused(sel.city)) {
      banner.className = "v3124-cutoff-banner paused-city";
      banner.innerHTML = `${locBtnHtml} <span>⚠️ Delivery in <strong>${sel.city}</strong> is temporarily paused. <button type="button" class="v3124-inline-switch-btn" onclick="openLocationGateModal(true)">Change City</button></span>`;
      return;
    }
    if (!info.isPastCutoff) {
      const hrs = Math.floor(info.minsLeft / 60);
      const mins = info.minsLeft % 60;
      banner.className = "v3124-cutoff-banner open";
      banner.innerHTML = `${locBtnHtml} <span>⏰ Order before <strong>${info.cutoffLabel} IST</strong> for <strong>${formatLongDate(info.earliestDeliveryDate)}</strong> <em>(${hrs}h ${mins}m left • No Same-Day)</em></span>`;
    } else {
      banner.className = "v3124-cutoff-banner locked";
      banner.innerHTML = `${locBtnHtml} <span>🔒 <strong>${info.cutoffLabel} Cutoff Passed</strong> — Orders open from <strong>${formatLongDate(info.earliestDeliveryDate)}</strong> (No Same-Day)</span>`;
    }
  }

  // 3. VEDAAZ-STYLE MY CART AUTO-DATE PILL + 7-DAY ROLLING CHIPS + PAUSED CITY CHECKOUT GUARD
  function renderVedaazCartDateStrip() {
    const cartList = document.getElementById("cartItemsList");
    if (!cartList) return;
    const sel = getSelectedLocation();
    const cityPaused = Boolean(sel && sel.city && isCityPaused(sel.city));
    const chosenIso = ensureSelectedDeliveryDate();
    const longLabel = formatLongDate(chosenIso);
    const dates = getRollingAdvanceDates();
    const info = getCutoffInfo();

    let wrap = document.getElementById("v3124VedaazDateWrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "v3124VedaazDateWrap";
      wrap.className = "v3124-cart-date-wrap";
      cartList.insertAdjacentElement("beforebegin", wrap);
    }

    if (cityPaused) {
      wrap.innerHTML = `
        <div class="v3124-paused-cart-alert">
          <div>⏸️ <strong>${sel.city}</strong> me delivery abhi temporarily paused hai. Order place karne ke liye active city chunein.</div>
          <button type="button" class="btn btn-primary btn-sm" style="margin-top:8px;" onclick="closeCartDrawer(); openLocationGateModal(true);">📍 Change City</button>
        </div>
      `;
    } else {
      wrap.innerHTML = `
        <div class="v3124-vedaaz-pill">
          <span>📅 Delivering on <strong>${longLabel}</strong></span>
          <small style="opacity:0.85;">(No Same-Day • ${info.advanceOrderDays}-Day Advance)</small>
        </div>
        <div class="v3124-date-chips-row" role="listbox" aria-label="Select Delivery Date">
          ${dates.map(d => {
            const p = formatChipDate(d.iso);
            const isSel = d.iso === chosenIso;
            return `
              <button type="button" class="v3124-date-chip ${isSel ? "active" : ""} ${d.isHoliday ? "holiday" : ""}" ${d.isHoliday ? "disabled title='" + d.holidayTitle + "'" : ""} onclick="window._v3124SelectCartDate('${d.iso}')">
                <span class="dc-dow">${p.dow}</span>
                <strong class="dc-day">${p.day} ${p.mon}</strong>
                ${d.isHoliday ? `<span class="dc-tag hol">Holiday</span>` : (d.isFirst ? `<span class="dc-tag">Earliest</span>` : "")}
              </button>
            `;
          }).join("")}
        </div>
      `;
    }

    const placeBtn = document.getElementById("placeOrderBtn");
    if (placeBtn) {
      if (cityPaused) {
        placeBtn.disabled = true;
        placeBtn.textContent = `⏸️ Delivery Paused in ${sel.city} — Change City`;
      } else {
        placeBtn.disabled = false;
        placeBtn.textContent = (typeof tShop === "function") ? tShop("✅ Place Order", "✅ ऑर्डर कन्फ़र्म करें") : "✅ Place Order";
      }
    }

    cartList.querySelectorAll(".cart-item").forEach(row => {
      let tag = row.querySelector(".v3124-item-del-date");
      if (!tag) {
        tag = document.createElement("div");
        tag.className = "v3124-item-del-date";
        const firstDiv = row.querySelector("div");
        if (firstDiv) firstDiv.appendChild(tag);
      }
      if (tag) tag.innerHTML = cityPaused ? `⏸️ Delivery paused in ${sel.city}` : `📅 Delivering on ${longLabel}`;
    });

    const paySel = document.getElementById("checkoutPayment") || document.getElementById("checkoutPaymentMode");
    if (paySel) enforceCheckoutPaymentOptions(paySel);
  }

  window._v3124SelectCartDate = function (iso) {
    window.v3124State.selectedDeliveryDate = iso;
    renderVedaazCartDateStrip();
  };

  function computeCurrentCartTotalV3124() {
    if (typeof cart === "undefined" || !Array.isArray(cart) || !cart.length) return 0;
    const subtotal = cart.reduce((s, c) => s + ((parseFloat(c.rate) || 0) * (parseFloat(c.qty) || 0)), 0);
    const disc = (typeof appliedCoupon !== "undefined" && appliedCoupon) ? (subtotal * (parseFloat(appliedCoupon.pct) || 0) / 100) : 0;
    const freeLimit = (typeof storeSettings !== "undefined" ? parseFloat(storeSettings.freeDeliveryAbove) : 300) || 300;
    const onlySubs = cart.every(c => c.isSubscription);
    const fee = onlySubs ? 0 : (subtotal >= freeLimit ? 0 : ((typeof storeSettings !== "undefined" ? parseFloat(storeSettings.deliveryFee) : 0) || 0));
    return Math.max(0, Number((subtotal - disc + fee).toFixed(2)));
  }

  function enforceCheckoutPaymentOptions(paySel) {
    if (!paySel) return;
    const buyer = typeof getCurrentBuyer === "function" ? getCurrentBuyer() : null;
    const walletBal = Math.max(0, parseFloat(buyer && buyer.walletBalance) || 0);
    const cartTotal = computeCurrentCartTotalV3124();
    const isWalletLow = walletBal <= 0 || (cartTotal > 0 && walletBal + 0.001 < cartTotal);
    const allowPostpaid = Boolean(buyer && String(buyer.allowKhata || "").toLowerCase() === "true");
    const allowCod = typeof storeSettings !== "undefined" && String(storeSettings.enableCod || "false").toLowerCase() === "true";
    const allowCashfree = typeof storeSettings === "undefined" || String(storeSettings.enableCashfree || "true").toLowerCase() !== "false";

    let html = "";
    if (allowCashfree) {
      html += `<option value="Cashfree Online">💳 Pay Online (UPI / Card via Cashfree)</option>`;
    } else {
      html += `<option value="UPI Online">💳 UPI Online (QR / App - Pre-Paid)</option>`;
    }
    html += `<option value="Prepaid Wallet">💰 Prepaid Milk Wallet (Bal: ₹${walletBal.toFixed(2)}${isWalletLow ? " — Low Balance" : ""})</option>`;
    if (allowPostpaid) {
      html += `<option value="Monthly Khata">📒 Monthly Postpaid / Khata (Admin Approved)</option>`;
    }
    if (allowCod) {
      html += `<option value="Cash on Delivery (COD)">💵 Cash on Delivery (COD)</option>`;
    }
    const prev = paySel.getAttribute("data-user-picked") === "1" ? paySel.value : "";
    paySel.innerHTML = html;
    if (!paySel._v31244PickListener) {
      paySel.addEventListener("change", function () { paySel.setAttribute("data-user-picked", "1"); });
      paySel._v31244PickListener = true;
    }
    if (prev && [...paySel.options].some(o => o.value === prev)) {
      paySel.value = prev;
    } else {
      paySel.selectedIndex = 0; // UPI By-Default
    }
  }

  // 4. PREPAID MILK WALLET CARD + ZERO-FLICKER POSTPAID CARD IN PROFILE
  function renderBuyerWalletBox() {
    const buyer = typeof getCurrentBuyer === "function" ? getCurrentBuyer() : null;
    const prof = document.getElementById("profileBody");
    if (!buyer || !prof) return;
    const existing = document.getElementById("v3124WalletCard");
    if (existing) existing.remove();

    const bal = Math.max(0, parseFloat(buyer.walletBalance) || 0);
    const myTx = (window.v3124State.walletTransactions || [])
      .filter(t => String(t.buyerId) === String(buyer.id))
      .slice(-4).reverse();

    const card = document.createElement("div");
    card.id = "v3124WalletCard";
    card.className = "v3124-wallet-card";
    card.innerHTML = `
      <div class="v3124-wallet-head">
        <div>
          <div style="font-weight:700;font-size:0.98rem;">💰 My Milk Wallet (Prepaid)</div>
          <div style="font-size:0.76rem;color:#64748b;">Auto-deducted ONLY when milk is marked Delivered • Zero dispute</div>
        </div>
        <div class="v3124-wallet-bal ${bal < 200 ? "low" : ""}">₹${bal.toFixed(2)}</div>
      </div>
      <div class="v3124-wallet-quick">
        <button type="button" class="btn btn-outline btn-sm" onclick="window.rechargeBuyerWallet(500)">+ ₹500</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="window.rechargeBuyerWallet(1000)">+ ₹1,000</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="window.rechargeBuyerWallet(2000)">+ ₹2,000</button>
        <input type="number" id="v3124CustomWalletAmt" class="form-control" min="50" step="50" placeholder="Custom ₹" style="width:110px;padding:4px 8px;">
        <button type="button" class="btn btn-primary btn-sm" onclick="window.rechargeBuyerWallet()">💳 Recharge</button>
      </div>
      ${myTx.length ? `
        <div class="v3124-wallet-tx">
          ${myTx.map(t => `<div class="v3124-tx-row"><span>${t.date || ""} • ${t.note || t.mode || ""}</span><strong style="color:${t.type === "CREDIT" ? "#059669" : "#dc2626"};">${t.type === "CREDIT" ? "+" : "-"}₹${(parseFloat(t.amount) || 0).toFixed(2)}</strong></div>`).join("")}
        </div>
      ` : ""}
    `;
    const khataBox = document.getElementById("buyerKhataPayBox");
    if (khataBox) prof.insertBefore(card, khataBox);
    else prof.appendChild(card);
  }

  window.rechargeBuyerWallet = async function (presetAmt) {
    const buyer = typeof getCurrentBuyer === "function" ? getCurrentBuyer() : null;
    if (!buyer) { if (typeof openAuthModal === "function") openAuthModal("login"); return; }
    const amt = parseFloat(presetAmt || document.getElementById("v3124CustomWalletAmt")?.value) || 0;
    if (amt < 50) { if (typeof showToast === "function") showToast("Minimum wallet recharge is ₹50"); return; }
    const gsUrl = (typeof getSyncConfig === "function" && getSyncConfig().url) ? getSyncConfig().url : (typeof DEFAULT_GS_URL !== "undefined" ? DEFAULT_GS_URL : "");
    if (!gsUrl) return;
    try {
      if (typeof showToast === "function") showToast("⏳ Processing wallet recharge...");
      const res = await fetch(gsUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "topupBuyerWallet", buyerId: buyer.id, amount: amt, mode: "Online Recharge", note: "Buyer Wallet Top-Up" })
      });
      const json = await res.json();
      if (json && json.status === "success") {
        buyer.walletBalance = json.balance;
        if (typeof setCurrentBuyer === "function") setCurrentBuyer(buyer);
        if (json.transaction) window.v3124State.walletTransactions.push(json.transaction);
        renderBuyerWalletBox();
        if (typeof showToast === "function") showToast(`✅ ₹${amt} added! New Balance: ₹${Number(json.balance).toFixed(2)}`);
      } else {
        if (typeof showToast === "function") showToast("⚠️ " + (json && json.message ? json.message : "Recharge failed"));
      }
    } catch (e) {
      if (typeof showToast === "function") showToast("⚠️ Network error during wallet recharge.");
    }
  };

  // 5. INTERACTIVE SMART DELIVERY_CALENDAR IN SUBSCRIPTIONS TAB
  function renderSmartDeliveryCalendar() {
    const subPane = document.getElementById("view-subscriptions") || document.getElementById("subscriptionsList")?.parentElement;
    if (!subPane) return;
    let wrap = document.getElementById("v3124DeliveryCalendarCard");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "v3124DeliveryCalendarCard";
      wrap.className = "card v3124-cal-card";
      subPane.insertBefore(wrap, subPane.firstChild);
    }
    const buyer = typeof getCurrentBuyer === "function" ? getCurrentBuyer() : null;
    const info = getCutoffInfo();
    if (!window.v3124State.calMonth) window.v3124State.calMonth = info.todayIso.slice(0, 7);
    const [yr, mo] = window.v3124State.calMonth.split("-").map(Number);
    const firstDay = new Date(yr, mo - 1, 1).getDay();
    const daysInMonth = new Date(yr, mo, 0).getDate();
    const monthLabel = new Date(yr, mo - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });

    const mySubs = (typeof allSubs !== "undefined" && Array.isArray(allSubs) && buyer)
      ? allSubs.filter(s => String(s.buyerId) === String(buyer.id) && String(s.status || "").toLowerCase() === "active") : [];
    const primarySub = mySubs[0] || null;
    const selLoc = getSelectedLocation();
    const buyerCity = (primarySub && primarySub.city) || (buyer && buyer.city) || (selLoc && selLoc.city) || "Bhubaneswar";

    const calMap = {};
    (window.v3124State.deliveryCalendar || []).forEach(c => {
      if (buyer && String(c.buyerId) === String(buyer.id)) calMap[String(c.date).slice(0, 10)] = c;
    });
    const holSet = getHolidayMapForCity(buyerCity);

    let cellsHtml = "";
    for (let b = 0; b < firstDay; b++) cellsHtml += `<div class="v3124-cal-cell empty"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${yr}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const isLocked = iso < info.earliestDeliveryDate;
      const cRow = calMap[iso];
      const holTitle = holSet[iso];
      let badge = "";
      let cls = "v3124-cal-cell";
      if (holTitle) { cls += " hol"; badge = "Holiday"; }
      else if (cRow) {
        const st = String(cRow.status || "").toLowerCase();
        if (st === "delivered") { cls += " del"; badge = `${cRow.effectiveQty}L ✓`; }
        else if (st === "paused") { cls += " paused"; badge = "Paused"; }
        else if (st.includes("low")) { cls += " low"; badge = "Low Bal"; }
        else { cls += " sched"; badge = `${cRow.effectiveQty}L`; }
      } else if (primarySub) {
        const dow = new Date(yr, mo - 1, d).getDay();
        const skipSun = String(primarySub.skipSundays || "").toLowerCase() === "true" || String(primarySub.frequency || "").toLowerCase().includes("mon-sat");
        if (skipSun && dow === 0) { cls += " off"; badge = "Sun Off"; }
        else { cls += " sched"; badge = `${primarySub.qty || 1}L`; }
      }
      if (isLocked) cls += " locked";
      cellsHtml += `
        <button type="button" class="${cls}" ${isLocked || !primarySub ? "disabled" : ""} onclick="window._v3124EditCalDay('${iso}')">
          <span class="v3124-cal-num">${d}</span>
          <span class="v3124-cal-badge">${badge || (isLocked ? "🔒" : "")}</span>
        </button>
      `;
    }

    wrap.innerHTML = `
      <div class="card-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <h3 style="margin:0;">📅 Smart Delivery Calendar (${buyerCity})</h3>
          <div style="font-size:0.76rem;color:#64748b;">Tap any future date (from ${formatLongDate(info.earliestDeliveryDate)}) to change milk qty or Pause (0L)</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="btn btn-outline btn-sm" onclick="window._v3124ShiftCalMonth(-1)">◀</button>
          <strong style="font-size:0.86rem;">${monthLabel}</strong>
          <button type="button" class="btn btn-outline btn-sm" onclick="window._v3124ShiftCalMonth(1)">▶</button>
        </div>
      </div>
      <div class="card-body">
        ${!buyer ? `<p style="color:#64748b;margin:0;">Login to manage your date-wise milk calendar.</p>` :
          !primarySub ? `<p style="color:#64748b;margin:0;">Start a daily milk subscription below — then tap any date here to adjust quantity or pause.</p>` : `
          <div class="v3124-cal-weekdays"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div>
          <div class="v3124-cal-grid">${cellsHtml}</div>
          <div class="v3124-cal-legend">
            <span><i class="dot sched"></i> Scheduled</span>
            <span><i class="dot del"></i> Delivered</span>
            <span><i class="dot paused"></i> Paused / 0L</span>
            <span><i class="dot hol"></i> Holiday</span>
            <span>🔒 Cutoff Locked</span>
          </div>
        `}
      </div>
    `;
  }

  window._v3124ShiftCalMonth = function (delta) {
    const info = getCutoffInfo();
    const cur = window.v3124State.calMonth || info.todayIso.slice(0, 7);
    const [y, m] = cur.split("-").map(Number);
    const d = new Date(y, m - 1 + delta, 1);
    window.v3124State.calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    renderSmartDeliveryCalendar();
  };

  window._v3124EditCalDay = function (isoDate) {
    const buyer = typeof getCurrentBuyer === "function" ? getCurrentBuyer() : null;
    const sub = (typeof allSubs !== "undefined" && Array.isArray(allSubs) && buyer)
      ? allSubs.find(s => String(s.buyerId) === String(buyer.id) && String(s.status || "").toLowerCase() === "active") : null;
    if (!buyer || !sub) return;
    let m = document.getElementById("v3124DayOverrideModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "v3124DayOverrideModal";
      m.className = "modal-backdrop";
      document.body.appendChild(m);
    }
    m.innerHTML = `
      <div class="modal" style="max-width:360px;">
        <div class="modal-header">
          <h4 style="margin:0;">📅 ${formatLongDate(isoDate)}</h4>
          <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('v3124DayOverrideModal').style.display='none'">✕</button>
        </div>
        <div class="modal-body" style="padding:14px 16px;">
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px;">
            <button type="button" class="btn btn-outline btn-sm" onclick="window._v3124SaveDayOverride('${isoDate}',0)">⏸️ 0L<br><small>Pause</small></button>
            <button type="button" class="btn btn-outline btn-sm" onclick="window._v3124SaveDayOverride('${isoDate}',1)">🥛 1L</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="window._v3124SaveDayOverride('${isoDate}',2)">🥛 2L</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="window._v3124SaveDayOverride('${isoDate}',3)">🥛 3L</button>
          </div>
          <div style="display:flex;gap:8px;">
            <input type="number" id="v3124CustomDayQty" class="form-control" min="0" step="0.5" placeholder="Custom Ltr">
            <button type="button" class="btn btn-primary btn-sm" onclick="window._v3124SaveDayOverride('${isoDate}', parseFloat(document.getElementById('v3124CustomDayQty').value))">Save</button>
          </div>
        </div>
      </div>
    `;
    m.style.display = "flex";
  };

  window._v3124SaveDayOverride = async function (isoDate, qtyVal) {
    if (isNaN(qtyVal) || qtyVal < 0) { if (typeof showToast === "function") showToast("Enter a valid quantity."); return; }
    const buyer = typeof getCurrentBuyer === "function" ? getCurrentBuyer() : null;
    const sub = (typeof allSubs !== "undefined" && Array.isArray(allSubs) && buyer)
      ? allSubs.find(s => String(s.buyerId) === String(buyer.id) && String(s.status || "").toLowerCase() === "active") : null;
    if (!buyer || !sub) return;
    const selLoc = getSelectedLocation() || {};
    const entry = {
      date: isoDate, subscriptionId: sub.id, buyerId: buyer.id, buyerName: buyer.name || "", buyerPhone: buyer.phone || "",
      city: sub.city || buyer.city || selLoc.city || "Bhubaneswar", area: sub.area || buyer.area || selLoc.area || "",
      productId: sub.productId || "", productName: sub.productName || "Milk", plannedQty: parseFloat(sub.qty) || 1,
      overrideQty: qtyVal, rate: parseFloat(sub.rate) || 0,
      paymentMode: String(buyer.allowKhata || "").toLowerCase() === "true" ? "Monthly Khata" : "Prepaid Wallet"
    };
    const gsUrl = (typeof getSyncConfig === "function" && getSyncConfig().url) ? getSyncConfig().url : (typeof DEFAULT_GS_URL !== "undefined" ? DEFAULT_GS_URL : "");
    try {
      const res = await fetch(gsUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "saveCalendarOverride", entry })
      });
      const json = await res.json();
      if (json && json.status === "success" && json.entry) {
        const idx = window.v3124State.deliveryCalendar.findIndex(c => String(c.id) === String(json.entry.id));
        if (idx >= 0) window.v3124State.deliveryCalendar[idx] = json.entry;
        else window.v3124State.deliveryCalendar.push(json.entry);
        const modal = document.getElementById("v3124DayOverrideModal");
        if (modal) modal.style.display = "none";
        renderSmartDeliveryCalendar();
        if (typeof showToast === "function") showToast(qtyVal === 0 ? `⏸️ Paused for ${formatLongDate(isoDate)}` : `✅ Updated to ${qtyVal}L for ${formatLongDate(isoDate)}`);
      } else {
        if (typeof showToast === "function") showToast("⚠️ " + (json && json.message ? json.message : "Could not update calendar."));
      }
    } catch (e) {
      if (typeof showToast === "function") showToast("⚠️ Network error saving calendar override.");
    }
  };

  function installHooks() {
    if (typeof placeOnlineOrder === "function" && !placeOnlineOrder._v31242Wrapped) {
      const basePlaceOrder = placeOnlineOrder;
      window.placeOnlineOrder = function () {
        const sel = getSelectedLocation();
        if (sel && sel.city && isCityPaused(sel.city)) {
          if (typeof showToast === "function") showToast(`⏸️ Delivery in ${sel.city} is temporarily paused. Please change city.`);
          openLocationGateModal(true);
          return;
        }
        const payMode = document.getElementById("checkoutPayment")?.value || "";
        if (payMode === "Prepaid Wallet") {
          const buyer = typeof getCurrentBuyer === "function" ? getCurrentBuyer() : null;
          if (!buyer) {
            if (typeof openAuthModal === "function") openAuthModal();
            if (typeof showToast === "function") showToast("Please login first.");
            return;
          }
          const walletBal = Math.max(0, parseFloat(buyer.walletBalance) || 0);
          const orderTotal = computeCurrentCartTotalV3124();
          if (walletBal <= 0 || walletBal + 0.001 < orderTotal) {
            if (typeof showToast === "function") {
              showToast(`⚠️ Prepaid Milk Wallet balance (₹${walletBal.toFixed(2)}) kam hai — kripya UPI se pay karein ya Wallet recharge karein.`);
            }
            return;
          }
        }
        return basePlaceOrder.apply(this, arguments);
      };
      window.placeOnlineOrder._v31242Wrapped = true;
    }
    if (typeof renderAccountView === "function" && !renderAccountView._v31242Wrapped) {
      const baseAcct = renderAccountView;
      window.renderAccountView = function () {
        baseAcct.apply(this, arguments);
        renderBuyerWalletBox();
      };
      window.renderAccountView._v31242Wrapped = true;
    }
    if (typeof renderSubscriptionsView === "function" && !renderSubscriptionsView._v31242Wrapped) {
      const baseSub = renderSubscriptionsView;
      window.renderSubscriptionsView = function () {
        baseSub.apply(this, arguments);
        renderSmartDeliveryCalendar();
      };
      window.renderSubscriptionsView._v31242Wrapped = true;
    }
    if (typeof renderCartDrawer === "function" && !renderCartDrawer._v31242Wrapped) {
      const baseCartRender = renderCartDrawer;
      window.renderCartDrawer = function () {
        baseCartRender.apply(this, arguments);
        renderVedaazCartDateStrip();
      };
      window.renderCartDrawer._v31242Wrapped = true;
    }
    if (typeof openCartDrawer === "function" && !openCartDrawer._v31242Wrapped) {
      const baseCartOpen = openCartDrawer;
      window.openCartDrawer = function () {
        baseCartOpen.apply(this, arguments);
        setTimeout(renderVedaazCartDateStrip, 25);
      };
      window.openCartDrawer._v31242Wrapped = true;
    }

    const origFetch = window.fetch;
    if (origFetch && !origFetch._v31242Wrapped) {
      window.fetch = async function (input, init) {
        try {
          if (init && typeof init.body === "string" && init.body.includes('"placeOrder"')) {
            const parsed = JSON.parse(init.body);
            if (parsed && parsed.action === "placeOrder" && parsed.order) {
              const sel = getSelectedLocation() || {};
              parsed.order.deliveryDate = ensureSelectedDeliveryDate();
              parsed.order.city = parsed.order.city || sel.city || "Bhubaneswar";
              parsed.order.area = parsed.order.area || sel.area || "";
              parsed.order.pincode = parsed.order.pincode || sel.pincode || "";
              init = Object.assign({}, init, { body: JSON.stringify(parsed) });
            }
          }
        } catch (e) {}
        const res = await origFetch.call(this, input, init);
        try {
          const urlStr = typeof input === "string" ? input : (input && input.url ? input.url : "");
          if (urlStr.includes("action=getAll")) {
            res.clone().json().then(json => {
              if (json && json.status === "success" && json.data) {
                if (Array.isArray(json.data.serviceLocations) && json.data.serviceLocations.length) {
                  window.v3124State.serviceLocations = json.data.serviceLocations;
                }
                if (Array.isArray(json.data.deliveryCalendar)) window.v3124State.deliveryCalendar = json.data.deliveryCalendar;
                if (Array.isArray(json.data.storeHolidays)) window.v3124State.storeHolidays = json.data.storeHolidays;
                if (Array.isArray(json.data.walletTransactions)) window.v3124State.walletTransactions = json.data.walletTransactions;
                if (json.data.cutoffMeta) window.v3124State.cutoffMeta = json.data.cutoffMeta;
                renderCutoffBanner();
                renderBuyerWalletBox();
                renderSmartDeliveryCalendar();
                renderVedaazCartDateStrip();
              }
            }).catch(() => {});
          }
        } catch (e) {}
        return res;
      };
      window.fetch._v31242Wrapped = true;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    installHooks();
    renderCutoffBanner();
    setInterval(renderCutoffBanner, 60000);
    if (!getSelectedLocation()) {
      setTimeout(() => openLocationGateModal(false), 350);
    }
    setTimeout(() => {
      renderBuyerWalletBox();
      renderSmartDeliveryCalendar();
    }, 500);
  });
})();


// ============================================================================
// V31.26.0: BUYER SHOP OFFLINE CATALOG CACHE + ONLINE-ONLY FINANCIAL GUARD
// ============================================================================
(function () {
  "use strict";

  function wrapOnlineOnlyFinancialGuards() {
    if (typeof window.placeOnlineOrder === "function" && !window.placeOnlineOrder._v3126OfflineGuarded) {
      const origPlace = window.placeOnlineOrder;
      window.placeOnlineOrder = function () {
        if (typeof navigator !== "undefined" && navigator.onLine === false) {
          if (typeof showToast === "function") {
            showToast("📶 Internet offline hai — catalog browse kar sakte hain, lekin Order / UPI / Wallet ke liye internet zaroori hai.");
          }
          return;
        }
        return origPlace.apply(this, arguments);
      };
      window.placeOnlineOrder._v3126OfflineGuarded = true;
    }

    if (typeof window.rechargeBuyerWallet === "function" && !window.rechargeBuyerWallet._v3126OfflineGuarded) {
      const origRech = window.rechargeBuyerWallet;
      window.rechargeBuyerWallet = function () {
        if (typeof navigator !== "undefined" && navigator.onLine === false) {
          if (typeof showToast === "function") {
            showToast("📶 Wallet recharge ke liye internet connection zaroori hai.");
          }
          return;
        }
        return origRech.apply(this, arguments);
      };
      window.rechargeBuyerWallet._v3126OfflineGuarded = true;
    }
  }

  window.addEventListener("DOMContentLoaded", function () {
    setTimeout(wrapOnlineOnlyFinancialGuards, 250);
    if (window.FastgrowOfflineVault) {
      window.FastgrowOfflineVault.mountStatusPill("shop");
      // Hydrate public catalog from IndexedDB if offline or fast startup
      window.FastgrowOfflineVault.loadPublicCache("catalog_snapshot").then(function (snap) {
        if (!snap) return;
        if (Array.isArray(snap.catalogItems) && snap.catalogItems.length && (!Array.isArray(catalogItems) || catalogItems.length <= 5)) {
          catalogItems = snap.catalogItems;
          if (snap.storeSettings) storeSettings = Object.assign({}, storeSettings, snap.storeSettings);
          if (typeof applyStoreBranding === "function") applyStoreBranding();
          if (typeof renderCatalog === "function") renderCatalog();
        }
      }).catch(function () {});

      // Save fresh public catalog snapshot to IndexedDB after sync
      if (typeof window.syncShopData === "function" && !window.syncShopData._v3126CacheHooked) {
        const origSync = window.syncShopData;
        window.syncShopData = async function () {
          const res = await origSync.apply(this, arguments);
          try {
            if (Array.isArray(catalogItems) && catalogItems.length > 0 && window.FastgrowOfflineVault) {
              window.FastgrowOfflineVault.savePublicCache("catalog_snapshot", {
                catalogItems: catalogItems,
                storeSettings: storeSettings
              });
            }
          } catch (e) {}
          return res;
        };
        window.syncShopData._v3126CacheHooked = true;
      }
    }
  });
})();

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
      enableWhatsapp: "true"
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
        const res = await fetch((getSyncConfig().url || DEFAULT_GS_URL) + "?action=getAll");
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
            persistBuyerSupportTickets();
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

    function applyStoreBranding() {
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
        const img1 = storeSettings.heroImg1 || "images/hero-milk-pour.jpg";
        const img2 = storeSettings.heroImg2 || "images/gir-cows-grazing.jpg";
        const img3 = storeSettings.heroImg3 || "images/evening-cows-return.jpg";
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
      document.querySelectorAll(".view-pane").forEach(v => v.classList.remove("active"));
      document.getElementById("view-" + viewId).classList.add("active");
      const map = { catalog: 0, orders: 1, subscriptions: 2, account: 3 };
      document.querySelectorAll(".nav-pill").forEach((p, idx) => p.classList.toggle("active", idx === map[viewId]));
      renderAllShopViews();
    }

    function renderHeaderBuyer() {
      const b = getCurrentBuyer();
      document.getElementById("buyerGreetingText").innerText = b ? `${b.name} (${b.phone})` : "Guest Buyer";
      document.getElementById("authBtn").innerText = b ? "👤 Account" : "👤 Login / Signup";
      document.getElementById("authBtn").onclick = b ? () => switchShopView("account") : openAuthModal;
      document.getElementById("logoutBtn").style.display = b ? "inline-flex" : "none";
    }

    function renderCatalog() {
      const cats = ["All", ...new Set(catalogItems.map(i => i.category || "General"))];
      document.getElementById("categoryPills").innerHTML = cats.map(c =>
        `<button type="button" class="cat-pill ${activeCategory===c?'active':''}" onclick="activeCategory='${c}';renderCatalog()">${c}</button>`
      ).join("");

      const q = (document.getElementById("shopSearchInput").value || "").toLowerCase();
      const filtered = catalogItems.filter(it =>
        (activeCategory === "All" || (it.category || "General") === activeCategory) &&
        ((it.name || "").toLowerCase().includes(q) || (it.description || "").toLowerCase().includes(q))
      );

      const grid = document.getElementById("shopProductGrid");
      grid.innerHTML = filtered.map(it => {
        const inStk = it.inStock !== false;
        const imgHtml = it.imageUrl ? `<img src="${it.imageUrl}" alt="${it.name}">` : (it.icon || "🥛");
        return `
          <div class="prod-card">
            <div class="prod-img-box">${imgHtml}</div>
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                <small style="color:var(--muted);">${it.category || "Dairy"}</small>
                <span class="stock-badge ${inStk?'in-stock':'out-stock'}">${inStk?'In Stock':'Out of Stock'}</span>
              </div>
              <div class="prod-title">${it.name}</div>
              <div class="prod-desc">${it.description || ""}</div>
            </div>
            <div>
              <div class="prod-price-row">
                <span class="prod-price">₹${parseFloat(it.rate||0).toFixed(2)}</span>
                <small style="color:var(--muted);">/ ${it.unit || "Unit"}</small>
              </div>
              <button type="button" class="btn btn-primary btn-sm" style="width:100%;margin-top:8px;" ${inStk?'':'disabled'} onclick="addToCart('${it.id}')">
                ${inStk ? '🛒 Add to Cart' : 'Unavailable'}
              </button>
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
      showToast(`${prod.name} added to cart!`);
    }

    function updateCartBadge() {
      const count = cart.reduce((s, c) => s + c.qty, 0);
      document.getElementById("cartCountBadge").innerText = count;
    }

    function openCartDrawer() {
      renderCartDrawer();
      document.getElementById("cartBackdrop").classList.add("open");
    }
    function closeCartDrawer() {
      document.getElementById("cartBackdrop").classList.remove("open");
    }

    function changeCartQty(itemId, delta) {
      const idx = cart.findIndex(c => String(c.id) === String(itemId));
      if (idx === -1) return;
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      safeSet("dairy_shop_cart", JSON.stringify(cart));
      updateCartBadge();
      renderCartDrawer();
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

      // Slots & Payments
      const slotSel = document.getElementById("checkoutSlot");
      slotSel.innerHTML = `
        <option value="${storeSettings.morningSlot}">${storeSettings.morningSlot}</option>
        <option value="${storeSettings.eveningSlot}">${storeSettings.eveningSlot}</option>
      `;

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
      if (!hasSubInCart && String(storeSettings.enableKhata) !== "false" && buyer && String(buyer.allowKhata) === "true") {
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
    }

    function onCheckoutAddrChange() {
      const v = document.getElementById("checkoutAddressSelect").value;
      if (v) document.getElementById("checkoutManualAddr").value = v;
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

    function captureGpsLocation() {
      if (!navigator.geolocation) {
        showToast("GPS not supported on this device.");
        return;
      }
      document.getElementById("gpsStatusText").innerText = "Fetching GPS...";
      navigator.geolocation.getCurrentPosition(pos => {
        capturedGpsLink = `https://maps.google.com/?q=${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`;
        document.getElementById("gpsStatusText").innerText = "✅ GPS Pin Captured!";
      }, () => {
        document.getElementById("gpsStatusText").innerText = "⚠️ GPS permission denied.";
      });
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

    function openAuthModal() { document.getElementById("authModal").classList.add("open"); }
    function closeAuthModal() { document.getElementById("authModal").classList.remove("open"); }

    function handleBuyerAuth(e) {
      e.preventDefault();
      const phone = document.getElementById("authPhone").value.trim();
      const pin = document.getElementById("authPin").value.trim();
      const name = document.getElementById("authName").value.trim();

      let buyer = allBuyers.find(b => String(b.phone) === phone);
      if (buyer) {
        if (String(buyer.pin) !== pin) { showToast("Incorrect PIN!"); return; }
      } else {
        if (!name) { showToast("Please enter your Full Name to register."); return; }
        buyer = {
          id: "BUY-" + Date.now().toString().slice(-5),
          name,
          phone,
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
      const mine = allOrders.filter(o => String(o.buyerId) === String(buyer.id) || String(o.buyerPhone) === String(buyer.phone));
      if (mine.length === 0) { box.innerHTML = '<p style="color:var(--muted);">No orders placed yet.</p>'; return; }

      box.innerHTML = mine.map(o => {
        let items = [];
        try { items = typeof o.itemsJson === "string" ? JSON.parse(o.itemsJson) : (o.itemsJson || []); } catch (e) {}
        const stCls = "st-" + String(o.status || "Pending").split(" ")[0];
        return `
          <div style="border:1px solid var(--border);border-radius:10px;padding:14px;margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <div><strong>${o.id}</strong> • <small style="color:var(--muted);">${o.date} ${o.time||""}</small></div>
              <span class="st-pill ${stCls}">${o.status || "Pending"}</span>
            </div>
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
      if (!buyer) { box.innerHTML = '<p style="color:var(--muted);">Please login to manage subscriptions.</p>'; return; }
      const mine = allSubs.filter(s => String(s.buyerId) === String(buyer.id) || String(s.buyerPhone) === String(buyer.phone));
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
      showToast("Subscription updated for today!");
    }

    function renderAccountView() {
      const buyer = getCurrentBuyer();
      const prof = document.getElementById("profileBody");
      const addrBox = document.getElementById("savedAddressesList");
      if (!buyer) {
        prof.innerHTML = '<button type="button" class="btn btn-primary" onclick="openAuthModal()">👤 Login / Signup with Phone</button>';
        addrBox.innerHTML = "";
        return;
      }
      prof.innerHTML = `
        <form onsubmit="updateBuyerProfile(event)" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
          <div class="form-group"><label>Full Name</label><input type="text" id="profName" class="form-control" value="${buyer.name}" required></div>
          <div class="form-group"><label>Phone Number</label><input type="text" class="form-control" value="${buyer.phone}" disabled></div>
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
      buyer.name = document.getElementById("profName").value.trim();
      setCurrentBuyer(buyer);
      postToSheet({ action: "upsertBuyer", buyer });
      showToast("Profile updated!");
    }

    function handleAddAddress(e) {
      e.preventDefault();
      const buyer = getCurrentBuyer();
      if (!buyer) { openAuthModal(); return; }
      let addrs = [];
      try { addrs = typeof buyer.addressesJson === "string" ? JSON.parse(buyer.addressesJson) : (buyer.addressesJson || []); } catch (err) {}
      const editIdx = document.getElementById("editAddrIndex").value;
      const item = { label: document.getElementById("addrLabel").value.trim(), full: document.getElementById("addrFull").value.trim() };
      if (editIdx !== "" && addrs[parseInt(editIdx)]) {
        addrs[parseInt(editIdx)] = item;
        showToast("Address updated!");
      } else {
        addrs.push(item);
        showToast("Address saved!");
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
      document.getElementById("saveAddrBtn").innerText = "💾 Update Address";
      document.getElementById("cancelAddrEditBtn").style.display = "inline-flex";
    }

    function cancelAddressEdit() {
      document.getElementById("addressForm").reset();
      document.getElementById("editAddrIndex").value = "";
      document.getElementById("saveAddrBtn").innerText = "+ Save Address";
      document.getElementById("cancelAddrEditBtn").style.display = "none";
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
      renderSubscriptionsView();
      renderAccountView();
      renderBuyerSupportTickets();
      updateCartBadge();
    }

    window.addEventListener("DOMContentLoaded", () => {
      loadLocalFallback();
      applyStoreBranding();
      renderAllShopViews();
      syncShopData(true);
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
    const tag = (el.tagName || "").toUpperCase();
    if (tag === "TEXTAREA" || (tag === "INPUT" && el.type !== "button" && el.type !== "submit")) return true;
  }
  const openDrawers = ["cartBackdrop", "authModal", "policyModal", "orderSuccessModal"];
  return openDrawers.some(id => document.getElementById(id)?.classList.contains("open"));
}

const _v15SyncShopData = syncShopData;
syncShopData = async function(silent = true) {
  if (isShopPulling) return;
  isShopPulling = true;
  try {
    await _v15SyncShopData(silent);
    try {
      const vRes = await fetch((getSyncConfig().url || DEFAULT_GS_URL) + "?action=getVersion");
      const vJson = await vRes.json();
      if (vJson && vJson.version) lastKnownShopSheetVersion = String(vJson.version);
    } catch (e) {}
  } finally {
    isShopPulling = false;
  }
};

async function checkShopSheetVersionAndSync() {
  if (isShopPulling || document.hidden || isShopUserBusy()) return;
  try {
    const res = await fetch((getSyncConfig().url || DEFAULT_GS_URL) + "?action=getVersion");
    const json = await res.json();
    if (json && json.status === "success" && json.version) {
      const srvVer = String(json.version);
      if (!lastKnownShopSheetVersion) {
        lastKnownShopSheetVersion = srvVer;
        return;
      }
      if (srvVer !== lastKnownShopSheetVersion) {
        lastKnownShopSheetVersion = srvVer;
        await syncShopData(true);
        showToast("Store prices & stock updated!");
      }
    }
  } catch (e) {}
}

function startShopAutoPolling() {
  if (shopPollTimer) clearInterval(shopPollTimer);
  shopPollTimer = setInterval(checkShopSheetVersionAndSync, 20000);
}

window.addEventListener("focus", checkShopSheetVersionAndSync);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) checkShopSheetVersionAndSync();
});
window.addEventListener("DOMContentLoaded", startShopAutoPolling);


// ============================================================================
// V17 UPGRADE: CASHFREE PAYMENT GATEWAY + AUTO VERIFY + ORDER HISTORY REDIRECT
// ============================================================================
storeSettings.enableCashfree = storeSettings.enableCashfree || "true";
storeSettings.cashfreeMode = storeSettings.cashfreeMode || "sandbox";

const _v16RenderCartDrawer = renderCartDrawer;
renderCartDrawer = function() {
  _v16RenderCartDrawer();
  const buyer = getCurrentBuyer();
  const hasSubInCart = cart.some(c => c.isSubscription);
  const paySel = document.getElementById("checkoutPayment");
  if (!paySel) return;

  const useCashfree = String(storeSettings.enableCashfree) !== "false";
  let payOpts = "";
  if (!hasSubInCart) {
    payOpts += '<option value="Cash on Delivery (COD)">💵 Cash on Delivery (COD)</option>';
  }
  if (useCashfree) {
    payOpts += '<option value="Cashfree Online">💳 UPI / Online (Cashfree)</option>';
  } else if (String(storeSettings.enableUpiQr) !== "false" && storeSettings.upiId) {
    payOpts += '<option value="UPI Online">UPI Online (QR / App - Pre-Paid)</option>';
  } else if (hasSubInCart) {
    payOpts += '<option value="UPI Online">UPI Online (Pre-Paid)</option>';
  }
  if (!hasSubInCart && String(storeSettings.enableKhata) !== "false" && buyer && String(buyer.allowKhata) === "true") {
    payOpts += '<option value="Monthly Khata">📒 Monthly Khata (Credit)</option>';
  }
  paySel.innerHTML = payOpts;
  if (hasSubInCart && useCashfree) paySel.value = "Cashfree Online";
  onPaymentMethodChange();
};

const _v16OnPaymentMethodChange = onPaymentMethodChange;
onPaymentMethodChange = function() {
  const mode = document.getElementById("checkoutPayment")?.value || "";
  if (mode === "Cashfree Online") {
    const box = document.getElementById("upiQrBox");
    if (box) box.style.display = "none";
    return;
  }
  _v16OnPaymentMethodChange();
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
  document.getElementById("successOrderSummary").innerText = `Order ${order.id} for ₹${order.total} (${order.slot}) placed successfully!`;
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
  try { localStorage.removeItem("dairy_pending_cf_order"); } catch (e) {}
  updateCartBadge();
  closeCartDrawer();
  document.getElementById("orderSuccessModal").classList.add("open");
  renderMyOrders();
  switchShopView("orders");
}

const _v16PlaceOnlineOrder = placeOnlineOrder;
placeOnlineOrder = async function() {
  const paymentMode = document.getElementById("checkoutPayment")?.value || "";
  if (paymentMode !== "Cashfree Online") {
    _v16PlaceOnlineOrder();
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
    id: "ORD-" + now.getTime().toString().slice(-6),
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
    const cfMode = storeSettings.cashfreeMode || "sandbox";
    const basePage = window.location.href.split("?")[0];
    const retUrl = `${basePage}?cf_order_id=${encodeURIComponent(order.id)}`;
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
    const res = await fetch(`${gsUrl}?${qs.toString()}`);
    const cfJson = await res.json();
    if (!cfJson || cfJson.status !== "success" || !cfJson.payment_session_id) {
      showToast(cfJson?.message || "Could not start Cashfree payment.");
      return;
    }

    safeSet("dairy_pending_cf_order", JSON.stringify({ order, placedCart: [...cart], buyer }));
    const cashfree = Cashfree({ mode: cfJson.mode || cfMode });
    const result = await cashfree.checkout({
      paymentSessionId: cfJson.payment_session_id,
      returnUrl: retUrl,
      redirectTarget: "_modal"
    });

    if (result && result.error) {
      showToast(result.error.message || "Payment cancelled or failed.");
      return;
    }

    // Verify payment status via Code.gs before confirming order
    const vRes = await fetch(`${gsUrl}?action=verifyCashfreeOrder&orderId=${encodeURIComponent(order.id)}&mode=${encodeURIComponent(cfJson.mode || cfMode)}`);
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

async function handleCashfreeReturnRedirect() {
  try {
    const params = new URLSearchParams(window.location.search);
    const cfOrderId = params.get("cf_order_id");
    if (!cfOrderId) return;
    const rawPending = safeGet("dairy_pending_cf_order");
    const gsUrl = getSyncConfig().url || DEFAULT_GS_URL;
    const cfMode = storeSettings.cashfreeMode || "sandbox";
    const vRes = await fetch(`${gsUrl}?action=verifyCashfreeOrder&orderId=${encodeURIComponent(cfOrderId)}&mode=${encodeURIComponent(cfMode)}`);
    const vJson = await vRes.json();
    if (vJson && vJson.paid && rawPending) {
      const pending = JSON.parse(rawPending);
      if (pending && pending.order && pending.order.id === cfOrderId) {
        pending.order.utrNote = "CF:" + (vJson.cf_payment_id || "PAID");
        finalizeVerifiedOrder(pending.order, pending.placedCart || [], pending.buyer || getCurrentBuyer());
      }
    } else if (vJson && !vJson.paid) {
      showToast("Payment was not completed.");
    }
    window.history.replaceState({}, document.title, window.location.pathname);
  } catch (e) {}
}

window.addEventListener("DOMContentLoaded", handleCashfreeReturnRedirect);


// ============================================================================
// V19 UPGRADE: 4-SECOND SMART AUTO-SYNC (WITH TAB VISIBILITY AUTO-PAUSE)
// ============================================================================
function getShopSyncIntervalMs() {
  const val = parseInt(storeSettings.syncIntervalMs || "4000", 10);
  return [4000, 10000, 20000].includes(val) ? val : 4000;
}

let activeShopPollMs = 4000;
startShopAutoPolling = function() {
  activeShopPollMs = getShopSyncIntervalMs();
  if (shopPollTimer) clearInterval(shopPollTimer);
  shopPollTimer = setInterval(checkShopSheetVersionAndSync, activeShopPollMs);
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
        <div style="font-size:0.76rem; font-weight:700; color:#059669;">Status: ${escReceiptHtml(o.status || "Pending")}</div>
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
  ctx.fillText(`${o.date || ""} ${o.time || ""}  |  ${o.status || "Pending"}`, W - 70, 158);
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
      if (Array.isArray(json.data.subscriptions)) {
        const serverIds = new Set(json.data.subscriptions.map(s => String(s.id)));
        const localOnly = allSubs.filter(s => !serverIds.has(String(s.id)));
        allSubs = [...localOnly, ...json.data.subscriptions];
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
  return `<img src="${safeNorm}" data-fb="${safeFb}" alt="Product" onerror="if(this.dataset.fb && !this.dataset.tried){this.dataset.tried='1';this.src=this.dataset.fb;}else{this.parentNode.innerHTML='${safeEmoji}';}">`;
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
  const q = (document.getElementById("shopSearchInput")?.value || "").toLowerCase();
  const filtered = catalogItems.filter(it =>
    (activeCategory === "All" || (it.category || "General") === activeCategory) &&
    ((it.name || "").toLowerCase().includes(q) || (it.description || "").toLowerCase().includes(q))
  );
  const cards = grid.querySelectorAll(".prod-card");
  cards.forEach((card, idx) => {
    const it = filtered[idx];
    const box = card.querySelector(".prod-img-box");
    if (it && box && it.imageUrl) {
      box.innerHTML = buildShopFitImg(it.imageUrl, it.icon || "🥛");
    }
  });
};

// ============================================================================
// BUYER SUPPORT & HELPDESK MODULE (V26)
// ============================================================================
const BUYER_SUPPORT_CLOSE_MS = 12 * 60 * 60 * 1000;

function escBuyerSup(s) {
  return String(s === undefined || s === null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function persistBuyerSupportTickets() {
  try {
    const raw = safeGet("dairy_erp_data");
    const erp = raw ? JSON.parse(raw) : {};
    erp.supportTickets = allSupportTickets;
    safeSet("dairy_erp_data", JSON.stringify(erp));
  } catch (e) {}
}

function sweepBuyerExpiredTickets() {
  let changed = false;
  const nowIso = new Date().toISOString();
  allSupportTickets.forEach(t => {
    if (t.status === "Replied" && t.adminRepliedAt) {
      const rem = (new Date(t.adminRepliedAt).getTime() + BUYER_SUPPORT_CLOSE_MS) - Date.now();
      if (rem <= 0) {
        t.status = "Closed";
        t.closedAt = t.closedAt || nowIso;
        t.updatedAt = nowIso;
        changed = true;
      }
    }
  });
  if (changed) persistBuyerSupportTickets();
}

function populateBuyerSupportOrderDropdown(preselectId = "") {
  const sel = document.getElementById("supOrderSelect");
  if (!sel) return;
  const buyer = getCurrentBuyer();
  let opts = `<option value="">General Inquiry / Other</option>`;
  if (buyer) {
    const myOrds = allOrders.filter(o => String(o.buyerId) === String(buyer.id) || String(o.buyerPhone) === String(buyer.phone));
    const mySubs = allSubs.filter(s => String(s.buyerId) === String(buyer.id) || String(s.buyerPhone) === String(buyer.phone));
    myOrds.slice(0, 15).forEach(o => {
      opts += `<option value="${escBuyerSup(o.id)}">Order ${escBuyerSup(o.id)} (₹${parseFloat(o.total || 0).toFixed(0)} • ${escBuyerSup(o.date || "")})</option>`;
    });
    mySubs.slice(0, 10).forEach(s => {
      opts += `<option value="${escBuyerSup(s.id)}">Sub ${escBuyerSup(s.id)} (${escBuyerSup(s.productName || "")})</option>`;
    });
  }
  sel.innerHTML = opts;
  if (preselectId) sel.value = preselectId;
}

function toggleRaiseTicketForm(forceState) {
  const buyer = getCurrentBuyer();
  if (!buyer && forceState !== false) {
    openAuthModal();
    showToast("Please login first to raise a support ticket.");
    return;
  }
  const wrap = document.getElementById("raiseTicketFormWrap");
  if (!wrap) return;
  const show = typeof forceState === "boolean" ? forceState : (wrap.style.display === "none");
  wrap.style.display = show ? "block" : "none";
  if (show) populateBuyerSupportOrderDropdown();
}

function openHelpForOrder(orderId) {
  const buyer = getCurrentBuyer();
  if (!buyer) {
    openAuthModal();
    showToast("Please login first to raise a support ticket.");
    return;
  }
  switchShopView("account");
  const wrap = document.getElementById("raiseTicketFormWrap");
  if (wrap) wrap.style.display = "block";
  populateBuyerSupportOrderDropdown(orderId);
  const card = document.getElementById("buyerSupportCard");
  if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function compressBuyerJpg(file) {
  return new Promise((resolve) => {
    if (!file) { resolve(""); return; }
    const reader = new FileReader();
    reader.onload = function(ev) {
      const img = new Image();
      img.onload = function() {
        const canvas = document.createElement("canvas");
        let w = img.width, h = img.height;
        const maxDim = 900;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
          else { w = Math.round(w * maxDim / h); h = maxDim; }
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        let q = 0.72;
        let out = canvas.toDataURL("image/jpeg", q);
        while (out.length > 26000 && q > 0.25) {
          q -= 0.12;
          out = canvas.toDataURL("image/jpeg", q);
        }
        resolve(out);
      };
      img.onerror = () => resolve("");
      img.src = ev.target.result;
    };
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

async function handleBuyerSupportPhoto(event) {
  const file = event.target.files && event.target.files[0];
  const prev = document.getElementById("supPhotoPreview");
  if (!file) {
    buyerSupportPhotoData = "";
    if (prev) prev.innerHTML = "";
    return;
  }
  buyerSupportPhotoData = await compressBuyerJpg(file);
  if (prev && buyerSupportPhotoData) {
    prev.innerHTML = `<img src="${buyerSupportPhotoData}" style="max-height:70px;border-radius:6px;border:1px solid #cbd5e1;margin-top:6px;"> <small style="color:#166534;">JPG ready</small>`;
  }
}

async function submitBuyerTicket(e) {
  e.preventDefault();
  const buyer = getCurrentBuyer();
  if (!buyer) { openAuthModal(); return; }

  const orderId = document.getElementById("supOrderSelect")?.value || "";
  const subject = document.getElementById("supSubjectSelect")?.value || "Other";
  const desc = (document.getElementById("supDescInput")?.value || "").trim();
  if (!desc) { showToast("Please describe your issue."); return; }

  const nowIso = new Date().toISOString();
  const ticket = {
    id: "TKT-" + String(Date.now()).slice(-6),
    buyerId: buyer.id || "",
    buyerName: buyer.name || "Buyer",
    buyerPhone: buyer.phone || "",
    orderId,
    subject,
    description: desc,
    attachmentJpg: buyerSupportPhotoData || "",
    messagesJson: JSON.stringify([]),
    status: "Open",
    lastReplyBy: "Buyer",
    adminRepliedAt: "",
    closedAt: "",
    reopenCount: 0,
    rating: "",
    creditIssued: 0,
    createdAt: nowIso,
    updatedAt: nowIso
  };

  allSupportTickets.unshift(ticket);
  persistBuyerSupportTickets();
  postToSheet({ action: "upsertSupportTicket", ticket });

  document.getElementById("supDescInput").value = "";
  const pInp = document.getElementById("supPhotoInput");
  if (pInp) pInp.value = "";
  const pPrev = document.getElementById("supPhotoPreview");
  if (pPrev) pPrev.innerHTML = "";
  buyerSupportPhotoData = "";
  toggleRaiseTicketForm(false);
  renderBuyerSupportTickets();
  showToast(`Ticket ${ticket.id} submitted! Our team will reply soon.`);
}

function openBuyerPhotoZoom(url, fallbackUrl) {
  const img = document.getElementById("buyerZoomImg");
  const modal = document.getElementById("buyerPhotoLightbox");
  if (!img || !modal) return;
  img.dataset.fb = "";
  img.onerror = function() {
    if (fallbackUrl && !img.dataset.fb) {
      img.dataset.fb = "1";
      img.src = fallbackUrl;
    }
  };
  img.src = url;
  modal.classList.add("open");
}

function closeBuyerPhotoZoom() {
  const modal = document.getElementById("buyerPhotoLightbox");
  if (modal) modal.classList.remove("open");
}

function renderBuyerImg(url) {
  const norm = typeof normalizeCloudImageUrl === "function" ? normalizeCloudImageUrl(url) : url;
  const fb = typeof getGoogleDriveFallbackUrl === "function" ? getGoogleDriveFallbackUrl(url) : "";
  const safeNorm = escBuyerSup(norm);
  const safeFb = escBuyerSup(fb);
  const onErr = safeFb ? `onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${safeFb}';}"` : "";
  return `<img src="${safeNorm}" ${onErr} class="sup-thumb" alt="Photo" onclick="openBuyerPhotoZoom('${safeNorm}','${safeFb}')">`;
}

function renderBuyerSupportTickets() {
  sweepBuyerExpiredTickets();
  const box = document.getElementById("mySupportTicketsContainer");
  if (!box) return;
  const draftReplies = {};
  box.querySelectorAll('input[id^="buyerReplyInp-"]').forEach(inp => {
    if (inp.value) draftReplies[inp.id] = inp.value;
  });
  const buyer = getCurrentBuyer();
  if (!buyer) {
    box.innerHTML = '<p style="color:var(--muted);">Please login to view or raise support tickets.</p>';
    return;
  }

  const mine = allSupportTickets
    .filter(t => String(t.buyerId) === String(buyer.id) || String(t.buyerPhone) === String(buyer.phone))
    .sort((a, b) => new Date(b.updatedAt || b.createdAt || 0).getTime() - new Date(a.updatedAt || a.createdAt || 0).getTime());

  if (mine.length === 0) {
    box.innerHTML = '<p style="color:var(--muted);">No support tickets yet. Click "+ Raise New Ticket" if you need help.</p>';
    return;
  }

  box.innerHTML = mine.map(t => {
    let pill = `<span class="sup-pill sup-pill-open">🟡 Open</span>`;
    let timerHtml = "";
    if (t.status === "Replied") {
      pill = `<span class="sup-pill sup-pill-replied">🟢 Admin Replied</span>`;
      const rem = (new Date(t.adminRepliedAt).getTime() + BUYER_SUPPORT_CLOSE_MS) - Date.now();
      const hrs = Math.max(0, Math.floor(rem / 3600000));
      const mins = Math.max(0, Math.ceil((rem % 3600000) / 60000));
      timerHtml = `<div class="sup-countdown">⏱️ Auto-closes in ${hrs}h ${mins}m if no reply</div>`;
    } else if (t.status === "Closed") {
      pill = `<span class="sup-pill sup-pill-closed">⚫ Closed</span>`;
    }

    let msgs = [];
    try { msgs = typeof t.messagesJson === "string" ? JSON.parse(t.messagesJson) : (t.messagesJson || []); } catch (e) {}
    if (!Array.isArray(msgs)) msgs = [];

    const chatHtml = `
      <div class="sup-chat-list">
        <div class="sup-chat-msg sup-chat-buyer">
          <div style="font-size:11px;color:#64748b;font-weight:600;">You • ${escBuyerSup((t.createdAt || "").slice(0, 16).replace("T", " "))}</div>
          <div>${escBuyerSup(t.description || "")}</div>
          ${t.attachmentJpg ? renderBuyerImg(t.attachmentJpg) : ""}
        </div>
        ${msgs.map(m => {
          const isAdm = String(m.sender).toLowerCase() === "admin";
          return `
            <div class="sup-chat-msg ${isAdm ? 'sup-chat-admin' : 'sup-chat-buyer'}">
              <div style="font-size:11px;color:#64748b;font-weight:600;">${isAdm ? '🛡️ Dairy Support' : 'You'} • ${escBuyerSup((m.time || "").slice(0, 16).replace("T", " "))}</div>
              <div>${escBuyerSup(m.text || "")}</div>
              ${m.photo ? renderBuyerImg(m.photo) : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;

    let footerHtml = "";
    if (t.status !== "Closed") {
      footerHtml = `
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-top:8px;">
          <input type="text" id="buyerReplyInp-${escBuyerSup(t.id)}" class="form-control" style="flex:1; min-width:180px;" placeholder="Write a follow-up reply...">
          <button type="button" class="btn btn-primary btn-sm" onclick="sendBuyerTicketReply('${escBuyerSup(t.id)}')">Send Reply</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="resolveBuyerTicket('${escBuyerSup(t.id)}')">✅ Issue Resolved</button>
        </div>
      `;
    } else {
      const ratingVal = parseInt(t.rating || 0, 10);
      const ratingBlock = ratingVal > 0
        ? `<span style="font-size:13px; font-weight:700; color:#854d0e;">⭐ You rated ${ratingVal}/5</span>`
        : `<div class="sup-star-row"><span style="font-size:12px;color:#475569;">Rate support:</span> ${[1,2,3,4,5].map(st => `<button type="button" class="sup-star-btn" onclick="rateBuyerTicket('${escBuyerSup(t.id)}', ${st})">${st}⭐</button>`).join("")}</div>`;
      footerHtml = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:8px;">
          ${ratingBlock}
          <button type="button" class="btn btn-outline btn-sm" onclick="reopenBuyerTicket('${escBuyerSup(t.id)}')">🔄 Reopen Ticket</button>
        </div>
      `;
    }

    return `
      <div class="sup-ticket-card">
        <div class="sup-ticket-head">
          <div>
            <strong>${escBuyerSup(t.id)}</strong> • <strong>${escBuyerSup(t.subject)}</strong>
            ${t.orderId ? `<span style="font-size:12px;background:#f1f5f9;padding:2px 7px;border-radius:6px;margin-left:4px;">${escBuyerSup(t.orderId)}</span>` : ""}
            ${parseFloat(t.creditIssued) > 0 ? `<span style="font-size:12px;background:#dcfce7;color:#166534;padding:2px 7px;border-radius:6px;margin-left:4px;">💰 ₹${parseFloat(t.creditIssued).toFixed(0)} Credited</span>` : ""}
            ${timerHtml}
          </div>
          ${pill}
        </div>
        ${chatHtml}
        ${footerHtml}
      </div>
    `;
  }).join("");
  Object.keys(draftReplies).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = draftReplies[id];
  });
}

window.addEventListener("storage", (ev) => {
  if (ev.key === "dairy_erp_data" && ev.newValue) {
    try {
      const erp = JSON.parse(ev.newValue);
      if (Array.isArray(erp.supportTickets)) {
        allSupportTickets = erp.supportTickets;
        renderBuyerSupportTickets();
      }
    } catch (e) {}
  }
});

function sendBuyerTicketReply(ticketId) {
  const inp = document.getElementById(`buyerReplyInp-${ticketId}`);
  const text = (inp?.value || "").trim();
  if (!text) { showToast("Please type a message first."); return; }
  const t = allSupportTickets.find(x => String(x.id) === String(ticketId));
  if (!t) return;

  let msgs = [];
  try { msgs = typeof t.messagesJson === "string" ? JSON.parse(t.messagesJson) : (t.messagesJson || []); } catch (e) {}
  if (!Array.isArray(msgs)) msgs = [];
  const nowIso = new Date().toISOString();
  msgs.push({ sender: "Buyer", text, photo: "", time: nowIso });

  t.messagesJson = JSON.stringify(msgs);
  t.status = "Open";
  t.lastReplyBy = "Buyer";
  t.adminRepliedAt = "";
  t.closedAt = "";
  t.updatedAt = nowIso;

  persistBuyerSupportTickets();
  postToSheet({ action: "upsertSupportTicket", ticket: t });
  renderBuyerSupportTickets();
  showToast("Reply sent to Dairy Support!");
}

function resolveBuyerTicket(ticketId) {
  const t = allSupportTickets.find(x => String(x.id) === String(ticketId));
  if (!t) return;
  const nowIso = new Date().toISOString();
  t.status = "Closed";
  t.closedAt = nowIso;
  t.updatedAt = nowIso;
  persistBuyerSupportTickets();
  postToSheet({ action: "upsertSupportTicket", ticket: t });
  renderBuyerSupportTickets();
  showToast("Ticket marked as Resolved! Please rate your experience.");
}

function rateBuyerTicket(ticketId, stars) {
  const t = allSupportTickets.find(x => String(x.id) === String(ticketId));
  if (!t) return;
  t.rating = String(stars);
  t.updatedAt = new Date().toISOString();
  persistBuyerSupportTickets();
  postToSheet({ action: "upsertSupportTicket", ticket: t });
  renderBuyerSupportTickets();
  showToast(`Thank you for rating ${stars}⭐!`);
}

function reopenBuyerTicket(ticketId) {
  const t = allSupportTickets.find(x => String(x.id) === String(ticketId));
  if (!t) return;
  const nowIso = new Date().toISOString();
  let msgs = [];
  try { msgs = typeof t.messagesJson === "string" ? JSON.parse(t.messagesJson) : (t.messagesJson || []); } catch (e) {}
  if (!Array.isArray(msgs)) msgs = [];
  msgs.push({ sender: "Buyer", text: "🔄 Ticket reopened by Buyer for further help.", photo: "", time: nowIso });

  t.messagesJson = JSON.stringify(msgs);
  t.status = "Open";
  t.lastReplyBy = "Buyer";
  t.closedAt = "";
  t.adminRepliedAt = "";
  t.reopenCount = (parseInt(t.reopenCount || 0, 10) + 1);
  t.updatedAt = nowIso;

  persistBuyerSupportTickets();
  postToSheet({ action: "upsertSupportTicket", ticket: t });
  renderBuyerSupportTickets();
  showToast("Ticket reopened! You can now send a follow-up message.");
}

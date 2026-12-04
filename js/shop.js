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
      subPrepaidDays: "30",
      subDiscountPct: "10",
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
      const paySel = document.getElementById("checkoutPayment");
      let payOpts = '<option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>';
      if (String(storeSettings.enableUpiQr) !== "false" && storeSettings.upiId) {
        payOpts += '<option value="UPI Online">UPI Online (QR / App)</option>';
      }
      if (String(storeSettings.enableKhata) !== "false" && buyer && String(buyer.allowKhata) === "true") {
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
      const fee = subtotal === 0 ? 0 : (subtotal >= freeLimit ? 0 : (parseFloat(storeSettings.deliveryFee) || 0));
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
      const fee = subtotal >= freeLimit ? 0 : (parseFloat(storeSettings.deliveryFee) || 0);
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

      allOrders.unshift(order);
      syncOrderToLocalErp(order);
      postToSheet({ action: "placeOrder", order });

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
              <button type="button" class="btn btn-outline btn-sm" onclick="reorderItems('${o.id}')">🔄 1-Tap Reorder</button>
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

    function getSubPricingCalc() {
      const pid = document.getElementById("subProduct")?.value;
      const prod = catalogItems.find(p => String(p.id) === String(pid)) || catalogItems[0];
      const qty = parseFloat(document.getElementById("subQty")?.value || "1") || 1;
      const freq = document.getElementById("subFreq")?.value || "Daily";
      const billingType = document.getElementById("subBillingType")?.value || "Pre-Paid";
      const days = parseInt(document.getElementById("subDays")?.value || storeSettings.subPrepaidDays || "30", 10) || 30;
      const rate = parseFloat(prod?.rate || 0) || 0;

      let deliveries = days;
      if (freq === "Alternate Days") deliveries = Math.ceil(days / 2);
      else if (freq === "Weekends") deliveries = Math.max(1, Math.round((days / 7) * 2));

      const gross = deliveries * qty * rate;
      const discPct = billingType === "Pre-Paid" ? (parseFloat(storeSettings.subDiscountPct || "0") || 0) : 0;
      const discAmt = (gross * discPct) / 100;
      const finalAmt = Math.max(0, gross - discAmt);

      return { prod, qty, freq, billingType, days, deliveries, rate, gross, discPct, discAmt, finalAmt };
    }

    function updateSubPricePreview() {
      const prepaidAllowed = String(storeSettings.enableSubPrepaid) !== "false";
      const billGroup = document.getElementById("subBillingTypeGroup");
      const billSel = document.getElementById("subBillingType");
      if (billGroup) billGroup.style.display = prepaidAllowed ? "flex" : "none";
      if (!prepaidAllowed && billSel) billSel.value = "Post-Paid";

      const calc = getSubPricingCalc();
      const isPrepaid = calc.billingType === "Pre-Paid" && prepaidAllowed;
      const daysGroup = document.getElementById("subDaysGroup");
      const priceBox = document.getElementById("subPriceBox");
      const submitBtn = document.getElementById("subSubmitBtn");

      if (daysGroup) daysGroup.style.display = isPrepaid ? "flex" : "none";
      if (priceBox) priceBox.style.display = isPrepaid ? "block" : "none";
      if (submitBtn) submitBtn.innerText = isPrepaid ? `➕ Start Pre-Paid Subscription (₹${calc.finalAmt.toFixed(0)})` : "➕ Start Subscription";

      if (!isPrepaid) return;
      document.getElementById("subCalcFormulaText").innerText = `${calc.deliveries} Days × ${calc.qty} × ₹${calc.rate.toFixed(2)}`;
      document.getElementById("subGrossTotal").innerText = `₹${calc.gross.toFixed(2)}`;
      const discRow = document.getElementById("subDiscRow");
      if (discRow) discRow.style.display = calc.discPct > 0 ? "flex" : "none";
      document.getElementById("subDiscLabel").innerText = `Subscription Discount (${calc.discPct}% OFF)`;
      document.getElementById("subDiscAmount").innerText = `-₹${calc.discAmt.toFixed(2)}`;
      document.getElementById("subFinalPayable").innerText = `₹${calc.finalAmt.toFixed(2)}`;

      const upi = storeSettings.upiId || "dairy@okaxis";
      const upiLbl = document.getElementById("subUpiIdLabel");
      if (upiLbl) upiLbl.innerText = upi;
      const upiLink = document.getElementById("subUpiDeepLink");
      if (upiLink) {
        upiLink.href = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(storeSettings.dairyName || "Dairy")}&am=${calc.finalAmt.toFixed(2)}&cu=INR`;
      }
      onSubPayModeChange();
    }

    function onSubPayModeChange() {
      const mode = document.getElementById("subPayMode")?.value || "UPI Online";
      const isUpi = mode.includes("UPI");
      const utrWrap = document.getElementById("subUtrWrap");
      const btnWrap = document.getElementById("subUpiBtnWrap");
      if (utrWrap) utrWrap.style.display = isUpi ? "flex" : "none";
      if (btnWrap) btnWrap.style.display = isUpi ? "flex" : "none";
    }

    function renderSubscriptionsView() {
      const prodSel = document.getElementById("subProduct");
      const prevPid = prodSel.value;
      prodSel.innerHTML = catalogItems.filter(i => i.inStock !== false).map(i => `<option value="${i.id}">${i.name} (₹${i.rate}/${i.unit})</option>`).join("");
      if (prevPid && catalogItems.some(i => String(i.id) === String(prevPid))) prodSel.value = prevPid;
      document.getElementById("subSlot").innerHTML = `<option value="${storeSettings.morningSlot}">${storeSettings.morningSlot}</option><option value="${storeSettings.eveningSlot}">${storeSettings.eveningSlot}</option>`;

      const daysSel = document.getElementById("subDays");
      const defDays = String(storeSettings.subPrepaidDays || "30");
      if (daysSel && !Array.from(daysSel.options).some(o => o.value === defDays)) {
        const opt = document.createElement("option");
        opt.value = defDays;
        opt.innerText = `${defDays} Days`;
        daysSel.insertBefore(opt, daysSel.firstChild);
        daysSel.value = defDays;
      }

      updateSubPricePreview();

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
            <button type="button" class="btn btn-outline btn-sm" onclick="togglePauseToday('${s.id}')">
              ${isPausedToday ? '▶️ Resume Today' : '⏸️ Pause Today'}
            </button>
          </div>
        `;
      }).join("");
    }

    function handleCreateSubscription(e) {
      e.preventDefault();
      const buyer = getCurrentBuyer();
      if (!buyer) { openAuthModal(); return; }
      const calc = getSubPricingCalc();
      const prod = calc.prod;
      if (!prod) return;

      let addrs = [];
      try { addrs = typeof buyer.addressesJson === "string" ? JSON.parse(buyer.addressesJson) : (buyer.addressesJson || []); } catch (err) {}

      const prepaidAllowed = String(storeSettings.enableSubPrepaid) !== "false";
      const isPrepaid = calc.billingType === "Pre-Paid" && prepaidAllowed;
      const payMode = isPrepaid ? (document.getElementById("subPayMode")?.value || "UPI Online") : "Post-Paid";
      const utr = isPrepaid ? (document.getElementById("subUtrInput")?.value || "").trim() : "";

      const freqLabel = isPrepaid
        ? `${calc.freq} • Pre-Paid ${calc.days}D: ₹${calc.finalAmt.toFixed(0)} (${calc.discPct}% Off, ${payMode}${utr ? " UTR:" + utr : ""})`
        : calc.freq;

      const sub = {
        id: "SUB-" + Date.now().toString().slice(-5),
        buyerId: buyer.id,
        buyerName: buyer.name,
        buyerPhone: buyer.phone,
        productId: prod.id,
        productName: prod.name,
        unit: prod.unit,
        qty: calc.qty,
        rate: prod.rate,
        frequency: freqLabel,
        slot: document.getElementById("subSlot").value,
        address: addrs[0]?.full || "Saved Profile",
        gpsLink: capturedGpsLink,
        pausedDatesJson: "[]",
        status: "Active",
        billingType: isPrepaid ? "Pre-Paid" : "Post-Paid",
        planDays: calc.days,
        discountPct: calc.discPct,
        prepaidTotal: calc.finalAmt.toFixed(2),
        paymentMode: payMode,
        utrNote: utr,
        createdAt: new Date().toISOString()
      };
      allSubs.unshift(sub);
      syncSubToLocalErp(sub);
      postToSheet({ action: "upsertSubscription", subscription: sub });
      if (document.getElementById("subUtrInput")) document.getElementById("subUtrInput").value = "";
      renderSubscriptionsView();
      showToast(isPrepaid ? `Pre-Paid Subscription started! Paid: ₹${calc.finalAmt.toFixed(2)}` : "Subscription started!");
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
      updateCartBadge();
    }

    window.addEventListener("DOMContentLoaded", () => {
      loadLocalFallback();
      applyStoreBranding();
      renderAllShopViews();
      syncShopData(true);
    });

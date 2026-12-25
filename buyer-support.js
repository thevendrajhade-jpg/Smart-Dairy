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

let buyerSupportFilter = "all";
const buyerSupportExpandedIds = new Set();
let buyerSupportAutoExpandedOnce = false;

function setBuyerSupportFilter(mode) {
  buyerSupportFilter = mode || "all";
  renderBuyerSupportTickets();
}

function toggleBuyerTicketAccordion(ticketId) {
  const id = String(ticketId || "");
  if (!id) return;
  if (buyerSupportExpandedIds.has(id)) {
    buyerSupportExpandedIds.delete(id);
  } else {
    buyerSupportExpandedIds.add(id);
  }
  renderBuyerSupportTickets();
}

function renderBuyerSupportTickets() {
  sweepBuyerExpiredTickets();
  const box = document.getElementById("mySupportTicketsContainer");
  if (!box) return;
  const draftReplies = {};
  const activeEl = document.activeElement;
  const activeId = (activeEl && activeEl.id && activeEl.id.startsWith("buyerReplyInp-")) ? activeEl.id : "";
  const activeStart = activeId ? activeEl.selectionStart : null;
  const activeEnd = activeId ? activeEl.selectionEnd : null;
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

  const openList = mine.filter(t => t.status !== "Closed");
  const closedList = mine.filter(t => t.status === "Closed");

  // Default: expand ONLY the latest 1 Open/Replied ticket once; Closed always collapsed
  if (!buyerSupportAutoExpandedOnce) {
    buyerSupportAutoExpandedOnce = true;
    if (openList.length > 0) buyerSupportExpandedIds.add(String(openList[0].id));
  }

  const filtered = buyerSupportFilter === "open"
    ? openList
    : (buyerSupportFilter === "closed" ? closedList : mine);

  const filterTabsHtml = `
    <div class="sup-filter-tabs">
      <button type="button" class="sup-filter-pill ${buyerSupportFilter === "all" ? "active" : ""}" onclick="setBuyerSupportFilter('all')">All (${mine.length})</button>
      <button type="button" class="sup-filter-pill ${buyerSupportFilter === "open" ? "active" : ""}" onclick="setBuyerSupportFilter('open')">Open (${openList.length})</button>
      <button type="button" class="sup-filter-pill ${buyerSupportFilter === "closed" ? "active" : ""}" onclick="setBuyerSupportFilter('closed')">Closed (${closedList.length})</button>
    </div>
  `;

  const cardsHtml = filtered.length === 0
    ? '<p style="color:var(--muted);padding:12px 4px;">No tickets in this filter.</p>'
    : filtered.map(t => {
        const isOpen = buyerSupportExpandedIds.has(String(t.id));
        const isClosed = t.status === "Closed";
        let pill = `<span class="sup-pill sup-pill-open">🟡 Open</span>`;
        let timerHtml = "";
        if (t.status === "Replied") {
          pill = `<span class="sup-pill sup-pill-replied">🟢 Admin Replied</span>`;
          const rem = (new Date(t.adminRepliedAt).getTime() + BUYER_SUPPORT_CLOSE_MS) - Date.now();
          const hrs = Math.max(0, Math.floor(rem / 3600000));
          const mins = Math.max(0, Math.ceil((rem % 3600000) / 60000));
          timerHtml = `<div class="sup-countdown">⏱️ Auto-closes in ${hrs}h ${mins}m if no reply</div>`;
        } else if (isClosed) {
          pill = `<span class="sup-pill sup-pill-closed">⚫ Closed</span>`;
        }

        const ratingVal = parseInt(t.rating || 0, 10);
        const ratingMini = (isClosed && ratingVal > 0)
          ? `<span class="sup-rating-mini">⭐ ${ratingVal}/5</span>`
          : "";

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
        if (!isClosed) {
          footerHtml = `
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-top:8px;">
              <input type="text" id="buyerReplyInp-${escBuyerSup(t.id)}" class="form-control" style="flex:1; min-width:180px;" placeholder="Write a follow-up reply...">
              <button type="button" class="btn btn-primary btn-sm" onclick="sendBuyerTicketReply('${escBuyerSup(t.id)}')">Send Reply</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="resolveBuyerTicket('${escBuyerSup(t.id)}')">✅ Issue Resolved</button>
            </div>
          `;
        } else {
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
          <div class="sup-ticket-card sup-acc-card ${isOpen ? 'sup-acc-open' : 'sup-acc-collapsed'}">
            <div class="sup-ticket-head sup-acc-head" role="button" tabindex="0" onclick="toggleBuyerTicketAccordion('${escBuyerSup(t.id)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleBuyerTicketAccordion('${escBuyerSup(t.id)}');}">
              <div class="sup-acc-title">
                <span class="sup-acc-arrow">${isOpen ? "▾" : "▸"}</span>
                <strong>${escBuyerSup(t.id)}</strong>
                <span class="sup-acc-sep">•</span>
                <span class="sup-acc-sub">${escBuyerSup(t.subject)}</span>
                ${t.orderId ? `<span class="sup-acc-oid">${escBuyerSup(t.orderId)}</span>` : ""}
                ${parseFloat(t.creditIssued) > 0 ? `<span class="sup-acc-cred">💰 ₹${parseFloat(t.creditIssued).toFixed(0)}</span>` : ""}
              </div>
              <div class="sup-acc-meta">
                ${ratingMini}
                ${pill}
                <span class="sup-acc-hint">${isOpen ? "Hide Chat" : "View Chat"}</span>
              </div>
            </div>
            <div class="sup-acc-body" style="display:${isOpen ? 'block' : 'none'};">
              ${timerHtml}
              ${chatHtml}
              ${footerHtml}
            </div>
          </div>
        `;
      }).join("");

  box.innerHTML = filterTabsHtml + cardsHtml;
  Object.keys(draftReplies).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = draftReplies[id];
  });
  if (activeId) {
    const focusedEl = document.getElementById(activeId);
    if (focusedEl) {
      focusedEl.focus();
      try {
        if (activeStart !== null && activeEnd !== null) focusedEl.setSelectionRange(activeStart, activeEnd);
      } catch (e) {}
    }
  }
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
  if (inp) inp.value = "";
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

// ============================================================================
// DAIRY MITRA ERP - BUYER & ADMIN SUPPORT HELPDESK MODULE (V26)
// ============================================================================

let supportFilterStatus = "All";
let activeSupportTicketId = null;
let supAdminReplyPhotoData = "";

const SUPPORT_CLOSE_MS = 12 * 60 * 60 * 1000; // 12 hours

function escSupHtml(s) {
  return String(s === undefined || s === null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getSupportTicketsData() {
  const data = getAppData();
  if (!Array.isArray(data.supportTickets)) data.supportTickets = [];
  return data;
}

function parseTicketMessages(ticket) {
  if (!ticket || !ticket.messagesJson) return [];
  if (Array.isArray(ticket.messagesJson)) return ticket.messagesJson;
  try {
    const parsed = JSON.parse(ticket.messagesJson);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function getSupportRemainingMs(ticket) {
  if (!ticket || ticket.status !== "Replied" || !ticket.adminRepliedAt) return 0;
  const repliedTime = new Date(ticket.adminRepliedAt).getTime();
  if (isNaN(repliedTime)) return 0;
  return (repliedTime + SUPPORT_CLOSE_MS) - Date.now();
}

function formatSupportCountdown(ms) {
  if (ms <= 0) return "Auto-closing...";
  const totalMins = Math.ceil(ms / 60000);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  return `${hrs}h ${mins}m left`;
}

function sweepExpiredSupportTickets(saveIfChanged = true) {
  const data = getSupportTicketsData();
  let changed = false;
  const nowIso = new Date().toISOString();
  data.supportTickets.forEach(t => {
    if (t.status === "Replied" && t.adminRepliedAt) {
      if (getSupportRemainingMs(t) <= 0) {
        t.status = "Closed";
        t.closedAt = t.closedAt || nowIso;
        t.updatedAt = nowIso;
        changed = true;
      }
    }
  });
  if (changed && saveIfChanged) {
    saveAppData(data);
  }
  return changed;
}

function refreshSupportBadge() {
  sweepExpiredSupportTickets(true);
  const data = getSupportTicketsData();
  const openCount = data.supportTickets.filter(t => t.status === "Open").length;
  const badge = document.getElementById("supportNavBadge");
  if (badge) {
    if (openCount > 0) {
      badge.innerText = String(openCount);
      badge.style.display = "inline-block";
    } else {
      badge.style.display = "none";
    }
  }
}

function setSupportFilter(status) {
  supportFilterStatus = status || "All";
  const keys = ["All", "Open", "Replied", "Closed"];
  document.querySelectorAll("#supportFilterPills .sup-pill").forEach((btn, idx) => {
    btn.classList.toggle("active", keys[idx] === supportFilterStatus);
  });
  renderSupportTab();
}

function renderSupportImgTag(url, cssClass, altText) {
  const norm = typeof normalizeCloudImageUrl === "function" ? normalizeCloudImageUrl(url) : url;
  const fb = typeof getGoogleDriveFallbackUrl === "function" ? getGoogleDriveFallbackUrl(url) : "";
  const safeNorm = escSupHtml(norm);
  const safeFb = escSupHtml(fb);
  const onErrAttr = safeFb ? `onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${safeFb}';}"` : "";
  return `<img src="${safeNorm}" ${onErrAttr} class="${cssClass}" alt="${escSupHtml(altText || 'Attachment')}" onclick="openSupportPhotoZoom('${safeNorm}', '${safeFb}')">`;
}

function openSupportPhotoZoom(url, fallbackUrl) {
  const img = document.getElementById("supportZoomImg");
  const modal = document.getElementById("supportPhotoLightbox");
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

function closeSupportPhotoZoom() {
  const modal = document.getElementById("supportPhotoLightbox");
  if (modal) modal.classList.remove("open");
}

function renderSupportTab() {
  sweepExpiredSupportTickets(true);
  refreshSupportBadge();
  const data = getSupportTicketsData();
  const tickets = data.supportTickets.slice().sort((a, b) => {
    const ta = new Date(a.updatedAt || a.createdAt || 0).getTime();
    const tb = new Date(b.updatedAt || b.createdAt || 0).getTime();
    return tb - ta;
  });

  // KPIs
  const openCnt = tickets.filter(t => t.status === "Open").length;
  const repliedCnt = tickets.filter(t => t.status === "Replied").length;
  const closedCnt = tickets.filter(t => t.status === "Closed").length;
  const rated = tickets.filter(t => parseFloat(t.rating) > 0);
  const avgRating = rated.length
    ? (rated.reduce((s, t) => s + parseFloat(t.rating), 0) / rated.length).toFixed(1) + " ⭐"
    : "—";

  const elOpen = document.getElementById("supKpiOpen");
  const elRep = document.getElementById("supKpiReplied");
  const elCls = document.getElementById("supKpiClosed");
  const elRat = document.getElementById("supKpiRating");
  if (elOpen) elOpen.innerText = String(openCnt);
  if (elRep) elRep.innerText = String(repliedCnt);
  if (elCls) elCls.innerText = String(closedCnt);
  if (elRat) elRat.innerText = avgRating;

  const q = (document.getElementById("supSearchInput")?.value || "").trim().toLowerCase();
  const filtered = tickets.filter(t => {
    if (supportFilterStatus !== "All" && t.status !== supportFilterStatus) return false;
    if (!q) return true;
    const hay = `${t.id} ${t.buyerName} ${t.buyerPhone} ${t.orderId} ${t.subject} ${t.description}`.toLowerCase();
    return hay.includes(q);
  });

  const tbody = document.getElementById("supportTicketsTbody");
  if (!tbody) return;
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:26px; color:var(--muted);">No support tickets found matching this filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(t => {
    const dt = (t.updatedAt || t.createdAt || "").slice(0, 16).replace("T", " ");
    let statusBadge = `<span class="sup-status-badge sup-status-open">🟡 Open</span>`;
    let extraTag = "";
    if (t.status === "Replied") {
      statusBadge = `<span class="sup-status-badge sup-status-replied">🟢 Replied</span>`;
      extraTag = `<div class="sup-timer-tag">⏱️ ${formatSupportCountdown(getSupportRemainingMs(t))}</div>`;
    } else if (t.status === "Closed") {
      statusBadge = `<span class="sup-status-badge sup-status-closed">⚫ Closed</span>`;
      if (parseFloat(t.rating) > 0) {
        extraTag = `<div class="sup-timer-tag" style="background:#fefce8;border-color:#fde047;color:#854d0e;">⭐ ${t.rating}/5 Rated</div>`;
      }
    }
    const photoChip = t.attachmentJpg ? `<span class="sup-meta-chip">📷 JPG</span>` : "";
    const creditChip = parseFloat(t.creditIssued) > 0 ? `<span class="sup-meta-chip" style="background:#dcfce7;color:#166534;">💰 ₹${parseFloat(t.creditIssued).toFixed(0)} Credit</span>` : "";
    const reopenChip = parseInt(t.reopenCount, 10) > 0 ? `<span class="sup-meta-chip" style="background:#fee2e2;color:#991b1b;">🔄 Reopened (${t.reopenCount})</span>` : "";
    const snip = String(t.description || "").slice(0, 75) + (String(t.description || "").length > 75 ? "..." : "");

    return `
      <tr>
        <td><strong>${escSupHtml(t.id)}</strong><br><small style="color:var(--muted);">${escSupHtml(dt)}</small></td>
        <td><strong>${escSupHtml(t.buyerName || "Buyer")}</strong><br><small>${escSupHtml(t.buyerPhone || "")}</small></td>
        <td>${t.orderId ? `<span class="sup-meta-chip">${escSupHtml(t.orderId)}</span>` : '<span style="color:var(--muted);">General</span>'}</td>
        <td>
          <strong>${escSupHtml(t.subject || "Support Request")}</strong>
          <div style="font-size:12px; color:#475569; margin-top:2px;">${escSupHtml(snip)}</div>
          <div style="margin-top:4px;">${photoChip}${creditChip}${reopenChip}</div>
        </td>
        <td>${statusBadge}${extraTag}</td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="openSupportTicketModal('${escSupHtml(t.id)}')">View / Reply</button>
        </td>
      </tr>
    `;
  }).join("");
}

function openSupportTicketModal(ticketId, preserveDraft = false) {
  const data = getSupportTicketsData();
  const t = data.supportTickets.find(x => String(x.id) === String(ticketId));
  if (!t) return;
  activeSupportTicketId = t.id;
  if (!preserveDraft) {
    supAdminReplyPhotoData = "";
    const photoInput = document.getElementById("supAdminPhotoInput");
    if (photoInput) photoInput.value = "";
    const photoPreview = document.getElementById("supAdminPhotoPreview");
    if (photoPreview) photoPreview.innerHTML = "";
    const replyInput = document.getElementById("supAdminReplyText");
    if (replyInput) replyInput.value = "";
  }

  document.getElementById("supModalTitle").innerText = `🎫 Ticket ${t.id} — ${t.subject || "Support"}`;

  // Linked order or subscription info
  let linkedHtml = `<span style="color:var(--muted);">No specific Order/Subscription linked.</span>`;
  if (t.orderId) {
    const ord = (data.onlineOrders || []).find(o => String(o.id) === String(t.orderId));
    const sub = (data.subscriptions || []).find(s => String(s.id) === String(t.orderId));
    if (ord) {
      linkedHtml = `<strong>Order:</strong> ${escSupHtml(ord.id)} (${escSupHtml(ord.status)})<br><strong>Total:</strong> ₹${parseFloat(ord.total || 0).toFixed(2)} • ${escSupHtml(ord.paymentMode || "")}<br><strong>Delivery:</strong> ${escSupHtml(ord.deliveryBoy || "Unassigned")} (${escSupHtml(ord.routeName || "-")})`;
    } else if (sub) {
      linkedHtml = `<strong>Subscription:</strong> ${escSupHtml(sub.id)} (${escSupHtml(sub.status)})<br><strong>Product:</strong> ${escSupHtml(sub.productName)} × ${escSupHtml(sub.qty)} (${escSupHtml(sub.frequency)})<br><strong>Delivery:</strong> ${escSupHtml(sub.deliveryBoy || "Unassigned")} (${escSupHtml(sub.routeName || "-")})`;
    } else {
      linkedHtml = `<strong>Ref ID:</strong> ${escSupHtml(t.orderId)}`;
    }
  }

  let statusLine = t.status === "Open"
    ? `<span class="sup-status-badge sup-status-open">🟡 Open (Awaiting Admin Reply)</span>`
    : t.status === "Replied"
      ? `<span class="sup-status-badge sup-status-replied">🟢 Replied • ⏱️ ${formatSupportCountdown(getSupportRemainingMs(t))}</span>`
      : `<span class="sup-status-badge sup-status-closed">⚫ Closed</span>`;

  document.getElementById("supModalInfoGrid").innerHTML = `
    <div class="sup-info-box">
      <div style="margin-bottom:6px;">${statusLine}</div>
      <strong>Buyer:</strong> ${escSupHtml(t.buyerName)} (${escSupHtml(t.buyerPhone)})<br>
      <strong>Buyer ID:</strong> ${escSupHtml(t.buyerId || "-")} • <strong>Reopens:</strong> ${parseInt(t.reopenCount || 0, 10)}<br>
      ${parseFloat(t.creditIssued) > 0 ? `<strong>Credit Issued:</strong> <span style="color:#166534;font-weight:700;">₹${parseFloat(t.creditIssued).toFixed(2)}</span><br>` : ""}
      ${parseFloat(t.rating) > 0 ? `<strong>Buyer Rating:</strong> ⭐ ${t.rating}/5` : ""}
    </div>
    <div class="sup-info-box">
      ${linkedHtml}
      ${t.attachmentJpg ? `<div style="margin-top:6px;"><strong>Buyer Photo (Click to zoom):</strong>${renderSupportImgTag(t.attachmentJpg, "sup-attachment-thumb", "Ticket Photo")}</div>` : ""}
    </div>
  `;

  // Render message thread
  const msgs = parseTicketMessages(t);
  const threadBox = document.getElementById("supModalThread");
  const initialMsg = `
    <div class="sup-msg sup-msg-buyer">
      <div class="sup-msg-meta">👤 ${escSupHtml(t.buyerName || "Buyer")} • ${escSupHtml((t.createdAt || "").slice(0, 16).replace("T", " "))}</div>
      <div>${escSupHtml(t.description || "")}</div>
    </div>
  `;
  const repliesHtml = msgs.map(m => {
    const isAdm = String(m.sender).toLowerCase() === "admin";
    const cls = isAdm ? "sup-msg-admin" : "sup-msg-buyer";
    const who = isAdm ? "🛡️ Dairy Admin" : `👤 ${escSupHtml(t.buyerName || "Buyer")}`;
    const photoHtml = m.photo ? renderSupportImgTag(m.photo, "sup-attachment-thumb", "Reply Photo") : "";
    return `
      <div class="sup-msg ${cls}">
        <div class="sup-msg-meta">${who} • ${escSupHtml((m.time || "").slice(0, 16).replace("T", " "))}</div>
        <div>${escSupHtml(m.text || "")}</div>
        ${photoHtml}
      </div>
    `;
  }).join("");
  threadBox.innerHTML = initialMsg + repliesHtml;
  threadBox.scrollTop = threadBox.scrollHeight;

  // Toggle Close / Reopen buttons
  const closeBtn = document.getElementById("supAdminCloseBtn");
  const reopenBtn = document.getElementById("supAdminReopenBtn");
  if (closeBtn) closeBtn.style.display = t.status === "Closed" ? "none" : "inline-flex";
  if (reopenBtn) reopenBtn.style.display = t.status === "Closed" ? "inline-flex" : "none";

  document.getElementById("supportDetailModal").classList.add("open");
}

function closeSupportDetailModal() {
  const m = document.getElementById("supportDetailModal");
  if (m) m.classList.remove("open");
  activeSupportTicketId = null;
}

function useQuickSupportReply(text) {
  const ta = document.getElementById("supAdminReplyText");
  if (ta) {
    ta.value = text;
    ta.focus();
  }
}

async function compressSupportJpg(file) {
  return new Promise((resolve) => {
    if (!file) { resolve(""); return; }
    const reader = new FileReader();
    reader.onload = function(ev) {
      const img = new Image();
      img.onload = function() {
        const canvas = document.createElement("canvas");
        let w = img.width;
        let h = img.height;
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

async function handleAdminSupportPhotoSelect(event) {
  const file = event.target.files && event.target.files[0];
  const prev = document.getElementById("supAdminPhotoPreview");
  if (!file) {
    supAdminReplyPhotoData = "";
    if (prev) prev.innerHTML = "";
    return;
  }
  supAdminReplyPhotoData = await compressSupportJpg(file);
  if (prev && supAdminReplyPhotoData) {
    prev.innerHTML = `<img src="${supAdminReplyPhotoData}" style="max-height:70px;border-radius:6px;border:1px solid #cbd5e1;margin-top:6px;"> <small style="color:#166534;">JPG compressed & ready</small>`;
  }
}

async function postSupportTicketToSheet(ticket) {
  try {
    const cfg = getSyncConfig();
    const url = (cfg && cfg.url) || (typeof DEFAULT_GS_URL !== "undefined" ? DEFAULT_GS_URL : "");
    if (!url) return;
    await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "upsertSupportTicket", ticket })
    });
  } catch (e) {}
}

async function submitAdminSupportReply() {
  if (!activeSupportTicketId) return;
  const text = (document.getElementById("supAdminReplyText")?.value || "").trim();
  if (!text && !supAdminReplyPhotoData) {
    showToast("Please type a reply or attach a JPG photo.", "⚠️");
    return;
  }
  const data = getSupportTicketsData();
  const idx = data.supportTickets.findIndex(x => String(x.id) === String(activeSupportTicketId));
  if (idx === -1) return;

  const t = data.supportTickets[idx];
  const nowIso = new Date().toISOString();
  const msgs = parseTicketMessages(t);
  msgs.push({
    sender: "Admin",
    text: text || "Photo proof attached.",
    photo: supAdminReplyPhotoData || "",
    time: nowIso
  });

  t.messagesJson = JSON.stringify(msgs);
  t.status = "Replied";
  t.lastReplyBy = "Admin";
  t.adminRepliedAt = nowIso;
  t.closedAt = "";
  t.updatedAt = nowIso;

  safeSetStorage("dairy_erp_data", JSON.stringify(data));
  renderSupportTab();
  openSupportTicketModal(t.id);
  await postSupportTicketToSheet(t);
  showToast("Reply sent! 12-hour auto-close timer started.", "📤");
}

async function adminCloseSupportTicket() {
  if (!activeSupportTicketId) return;
  const ok = await showConfirmModal("Mark this support ticket as Closed?");
  if (!ok) return;
  const data = getSupportTicketsData();
  const t = data.supportTickets.find(x => String(x.id) === String(activeSupportTicketId));
  if (!t) return;
  const nowIso = new Date().toISOString();
  t.status = "Closed";
  t.closedAt = nowIso;
  t.updatedAt = nowIso;
  safeSetStorage("dairy_erp_data", JSON.stringify(data));
  renderSupportTab();
  openSupportTicketModal(t.id);
  await postSupportTicketToSheet(t);
  showToast("Ticket closed.", "✅");
}

async function adminReopenSupportTicket() {
  if (!activeSupportTicketId) return;
  const data = getSupportTicketsData();
  const t = data.supportTickets.find(x => String(x.id) === String(activeSupportTicketId));
  if (!t) return;
  const nowIso = new Date().toISOString();
  const msgs = parseTicketMessages(t);
  msgs.push({
    sender: "Admin",
    text: "Ticket reopened by Admin for further follow-up.",
    photo: "",
    time: nowIso
  });
  t.messagesJson = JSON.stringify(msgs);
  t.status = "Open";
  t.closedAt = "";
  t.adminRepliedAt = "";
  t.reopenCount = (parseInt(t.reopenCount || 0, 10) + 1);
  t.updatedAt = nowIso;

  safeSetStorage("dairy_erp_data", JSON.stringify(data));
  renderSupportTab();
  openSupportTicketModal(t.id);
  await postSupportTicketToSheet(t);
  showToast("Ticket reopened!", "🔄");
}

async function issueSupportBuyerCredit() {
  if (!activeSupportTicketId) return;
  const amtEl = document.getElementById("supCreditAmount");
  const amt = parseFloat(amtEl?.value || "0");
  if (isNaN(amt) || amt <= 0) {
    showToast("Enter a valid credit amount (₹).", "⚠️");
    return;
  }
  const data = getSupportTicketsData();
  const t = data.supportTickets.find(x => String(x.id) === String(activeSupportTicketId));
  if (!t) return;

  const ok = await showConfirmModal(`Credit ₹${amt.toFixed(2)} to ${t.buyerName}'s Khata & log Journal entry?`);
  if (!ok) return;

  const buyer = (data.buyers || []).find(b =>
    (t.buyerId && String(b.id) === String(t.buyerId)) ||
    (t.buyerPhone && String(b.phone) === String(t.buyerPhone))
  );
  if (buyer) {
    buyer.khataPaid = parseFloat(((parseFloat(buyer.khataPaid) || 0) + amt).toFixed(2));
  }

  // Log in Journal_Entries
  if (!Array.isArray(data.journalEntries)) data.journalEntries = [];
  const today = new Date().toISOString().slice(0, 10);
  data.journalEntries.unshift({
    id: "JE-SUP-" + Date.now(),
    autoRef: `SUPPORT:${t.id}`,
    date: today,
    voucherNo: "SUP-" + (data.journalEntries.length + 101),
    type: "Adjustment",
    ledgerId: "LH-SUP-CREDIT",
    ledgerName: "Customer Support Credit / Refund",
    accountId: "ACC-KHATA",
    accountName: "Buyer Khata Adjustment",
    amount: amt,
    party: t.buyerName || "Buyer",
    narration: `Support Credit for Ticket ${t.id} (${t.orderId || t.subject})`
  });

  const nowIso = new Date().toISOString();
  const msgs = parseTicketMessages(t);
  msgs.push({
    sender: "Admin",
    text: `✅ ₹${amt.toFixed(2)} credit has been added to your Dairy Khata account.`,
    photo: "",
    time: nowIso
  });
  t.messagesJson = JSON.stringify(msgs);
  t.creditIssued = parseFloat(((parseFloat(t.creditIssued) || 0) + amt).toFixed(2));
  t.status = "Replied";
  t.lastReplyBy = "Admin";
  t.adminRepliedAt = nowIso;
  t.updatedAt = nowIso;

  if (amtEl) amtEl.value = "";
  safeSetStorage("dairy_erp_data", JSON.stringify(data));
  renderSupportTab();
  openSupportTicketModal(t.id);
  await postSupportTicketToSheet(t);
  showToast(`₹${amt.toFixed(2)} credited & synced to Journal!`, "💰");
}

function sendSupportWhatsApp() {
  if (!activeSupportTicketId) return;
  const data = getSupportTicketsData();
  const t = data.supportTickets.find(x => String(x.id) === String(activeSupportTicketId));
  if (!t) return;
  const phone = String(t.buyerPhone || "").replace(/\D/g, "").slice(-10);
  if (phone.length < 10) {
    showToast("Valid 10-digit buyer phone not found.", "⚠️");
    return;
  }
  const msgs = parseTicketMessages(t);
  const lastAdminMsg = msgs.slice().reverse().find(m => String(m.sender).toLowerCase() === "admin");
  const replyLine = lastAdminMsg ? `\nUpdate: ${lastAdminMsg.text}` : "";
  const txt = `Namaste ${t.buyerName || ""},\nRegarding your Dairy Mitra Support Ticket *${t.id}* (${t.subject}):\nStatus: *${t.status}*${replyLine}\nThank you!`;
  window.open(`https://wa.me/91${phone}?text=${encodeURIComponent(txt)}`, "_blank");
}

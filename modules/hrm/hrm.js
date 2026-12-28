// ============================================================================
// DAIRY MITRA ERP - MODULAR HRM, PF/ESIC PAYROLL & ROUTE DELIVERY SHEET (V25)
// ============================================================================

let activeHrmSubTab = "staff";
let hrmAttDraft = {}; // { staffId: { status: "P", overtimeHours: 0, note: "" } }
let activeSlipRecord = null;

function escHrmHtml(s) {
  return String(s === undefined || s === null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getHrmData() {
  const data = getAppData();
  if (!Array.isArray(data.staffDirectory)) data.staffDirectory = [];
  if (!Array.isArray(data.staffAttendance)) data.staffAttendance = [];
  if (!Array.isArray(data.staffPayroll)) data.staffPayroll = [];
  return data;
}

function getActiveAdminBrandMeta() {
  if (typeof getAdminBrandingState === "function") {
    const st = getAdminBrandingState();
    const active = st.profiles.find(p => String(p.id) === String(st.activeId)) || st.profiles[0];
    if (active) return active;
  }
  return { title: "Dairy Mitra ERP", subtitle: "Smart Dairy Management", logo: "🥛" };
}

function setHrmSubTab(tab) {
  activeHrmSubTab = tab || "staff";
  const keys = ["staff", "attendance", "advance", "payroll"];
  document.querySelectorAll("#hrmSubTabs .sub-tab-btn").forEach((b, i) => {
    b.classList.toggle("active", keys[i] === activeHrmSubTab);
  });
  keys.forEach(k => {
    const panel = document.getElementById(`hrmPanel-${k}`);
    if (panel) panel.style.display = k === activeHrmSubTab ? "block" : "none";
  });
  renderHrmTab();
}

function renderHrmTab() {
  const data = getHrmData();
  const activeStaff = data.staffDirectory.filter(s => (s.status || "Active") === "Active");
  const today = new Date().toISOString().slice(0, 10);
  const currMonth = today.slice(0, 7);

  // KPI summary
  const todayPresent = data.staffAttendance.filter(a => String(a.date).slice(0, 10) === today && (a.status === "P" || a.status === "HD")).length;
  const pendingAdvTotal = computeAllStaffPendingAdvance(data);
  const monthPaidTotal = data.staffPayroll
    .filter(p => p.recordType === "Salary" && String(p.month) === currMonth)
    .reduce((sum, p) => sum + (parseFloat(p.netAmount) || 0), 0);

  const kpiStaff = document.getElementById("hrmKpiStaffCount");
  const kpiPresent = document.getElementById("hrmKpiTodayPresent");
  const kpiAdv = document.getElementById("hrmKpiPendingAdv");
  const kpiPaid = document.getElementById("hrmKpiMonthPaid");
  if (kpiStaff) kpiStaff.innerText = `${activeStaff.length} / ${data.staffDirectory.length}`;
  if (kpiPresent) kpiPresent.innerText = String(todayPresent);
  if (kpiAdv) kpiAdv.innerText = `₹${pendingAdvTotal.toFixed(0)}`;
  if (kpiPaid) kpiPaid.innerText = `₹${monthPaidTotal.toFixed(0)}`;

  if (activeHrmSubTab === "staff") renderHrmStaffPanel(data);
  if (activeHrmSubTab === "attendance") renderHrmAttendancePanel(data);
  if (activeHrmSubTab === "advance") renderHrmAdvancePanel(data);
  if (activeHrmSubTab === "payroll") renderHrmPayrollPanel(data);
}

// ----------------------------------------------------------------------------
// 1. STAFF DIRECTORY (ADD / EDIT / PF & ESIC / ROUTES)
// ----------------------------------------------------------------------------
function generateNextStaffId(staffList) {
  let maxNum = 100;
  (staffList || []).forEach(s => {
    const m = String(s.id || "").match(/(\d+)$/);
    if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
  });
  return "EMP-" + (maxNum + 1);
}

function toggleHrmPfEsicInputs() {
  const pfOn = document.getElementById("hrmPfApplicable")?.checked;
  const esicOn = document.getElementById("hrmEsicApplicable")?.checked;
  const pfFields = document.getElementById("hrmPfFields");
  const esicFields = document.getElementById("hrmEsicFields");
  if (pfFields) pfFields.style.display = pfOn ? "grid" : "none";
  if (esicFields) esicFields.style.display = esicOn ? "grid" : "none";
}


function getServiceLocationsForHrm() {
  if (typeof window !== "undefined" && window.adminV3124 && Array.isArray(window.adminV3124.serviceLocations) && window.adminV3124.serviceLocations.length > 0) {
    return window.adminV3124.serviceLocations;
  }
  return [
    { city: "Bhubaneswar", hubName: "Bhubaneswar Central Hub", areasJson: JSON.stringify(["Patia", "Nayapalli", "Khandagiri", "Saheed Nagar", "Jaydev Vihar", "Chandrasekharpur"]) },
    { city: "Cuttack", hubName: "Cuttack CDA Hub", areasJson: JSON.stringify(["CDA Sector 6-11", "Badambadi", "Link Road", "Buxi Bazar", "College Square"]) },
    { city: "Rourkela", hubName: "Rourkela Steel Hub", areasJson: JSON.stringify(["Civil Township", "Chhend Colony", "Sector 19", "Udit Nagar", "Koel Nagar"]) },
    { city: "Sambalpur", hubName: "Sambalpur Main Hub", areasJson: JSON.stringify(["Ainthapali", "Budharaja", "Dhanupali", "Modipara", "Burla"]) },
    { city: "Puri", hubName: "Puri Coastal Hub", areasJson: JSON.stringify(["Grand Road", "Chakratirtha Road", "Swargadwar", "Balighat", "Kumbharapada"]) }
  ];
}

function parseHrmAreasJson(v) {
  if (Array.isArray(v)) return v;
  try { const p = JSON.parse(v || "[]"); return Array.isArray(p) ? p : []; } catch (e) { return []; }
}

function populateHrmStaffHubDropdown(preHubVal, preAreaVal) {
  const hubSel = document.getElementById("hrmStaffHub");
  if (!hubSel) return;
  const locs = getServiceLocationsForHrm();
  const currentHub = preHubVal !== undefined ? String(preHubVal || "").trim() : String(hubSel.value || "").trim();
  let opts = '<option value="">-- Select City / Hub --</option>';
  locs.forEach(l => {
    const label = l.hubName ? `${l.city} — ${l.hubName}` : l.city;
    const val = l.hubName || l.city;
    const sel = (currentHub && (currentHub === val || currentHub.toLowerCase() === String(l.city || "").toLowerCase())) ? "selected" : "";
    opts += `<option value="${escHrmHtml(val)}" data-city="${escHrmHtml(l.city)}" ${sel}>${escHrmHtml(label)}</option>`;
  });
  if (currentHub && !locs.some(l => (l.hubName || l.city) === currentHub || String(l.city || "").toLowerCase() === currentHub.toLowerCase())) {
    opts += `<option value="${escHrmHtml(currentHub)}" selected>${escHrmHtml(currentHub)}</option>`;
  }
  hubSel.innerHTML = opts;
  onHrmStaffHubChange(preAreaVal);
}

function onHrmStaffHubChange(preAreaVal) {
  const hubSel = document.getElementById("hrmStaffHub");
  const areaSel = document.getElementById("hrmStaffRoute");
  if (!areaSel) return;
  const locs = getServiceLocationsForHrm();
  const chosenHub = hubSel ? String(hubSel.value || "").trim() : "";
  const currentArea = preAreaVal !== undefined ? String(preAreaVal || "").trim() : String(areaSel.value || "").trim();

  let areas = [];
  if (chosenHub) {
    const matched = locs.find(l => String(l.hubName || "") === chosenHub || String(l.city || "").toLowerCase() === chosenHub.toLowerCase());
    if (matched) areas = parseHrmAreasJson(matched.areasJson);
  }
  if (areas.length === 0) {
    const allSet = new Set();
    locs.forEach(l => parseHrmAreasJson(l.areasJson).forEach(a => allSet.add(a)));
    areas = Array.from(allSet);
  }

  let html = `<option value="All" ${(!currentArea || currentArea === "All") ? "selected" : ""}>All Areas</option>`;
  areas.forEach(a => {
    html += `<option value="${escHrmHtml(a)}" ${currentArea === a ? "selected" : ""}>${escHrmHtml(a)}</option>`;
  });
  if (currentArea && currentArea !== "All" && !areas.includes(currentArea)) {
    html += `<option value="${escHrmHtml(currentArea)}" selected>${escHrmHtml(currentArea)}</option>`;
  }
  areaSel.innerHTML = html;
}
window.populateHrmStaffHubDropdown = populateHrmStaffHubDropdown;
window.onHrmStaffHubChange = onHrmStaffHubChange;

function renderHrmStaffPanel(data) {
  if (document.getElementById("hrmStaffHub") && document.getElementById("hrmStaffHub").options.length <= 1) {
    populateHrmStaffHubDropdown();
  }
  const idInp = document.getElementById("hrmStaffId");
  const editOld = document.getElementById("hrmEditStaffOldId")?.value || "";
  if (idInp && !editOld && !idInp.value) {
    idInp.value = generateNextStaffId(data.staffDirectory);
  }
  const joinInp = document.getElementById("hrmStaffJoinDate");
  if (joinInp && !joinInp.value) joinInp.value = new Date().toISOString().slice(0, 10);

  const tbody = document.getElementById("hrmStaffTbody");
  if (!tbody) return;
  const q = (document.getElementById("hrmStaffSearch")?.value || "").trim().toLowerCase();
  const filtered = data.staffDirectory.filter(s =>
    !q ||
    String(s.id || "").toLowerCase().includes(q) ||
    String(s.name || "").toLowerCase().includes(q) ||
    String(s.phone || "").toLowerCase().includes(q) ||
    String(s.role || "").toLowerCase().includes(q) ||
    String(s.routeName || "").toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:#64748b;padding:20px;">No staff members added yet. Add your first staff member above!</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map(s => {
    const pfBadge = String(s.pfApplicable) === "true" ? `<span class="badge badge-blue" style="font-size:0.72rem;">PF ${s.pfPct || 12}%</span>` : "";
    const esicBadge = String(s.esicApplicable) === "true" ? `<span class="badge badge-amber" style="font-size:0.72rem;">ESIC ${s.esicPct || 0.75}%</span>` : "";
    const statusCls = (s.status || "Active") === "Active" ? "badge-green" : "badge-red";
    return `
      <tr>
        <td><strong>${escHrmHtml(s.id)}</strong>${String(s.role||"").toLowerCase().includes("delivery") ? `<br><small style="color:#0369a1;font-weight:600;">COD: ${escHrmHtml(s.codLedgerId || (s.id + "-COD-RECV"))}</small>` : ""}</td>
        <td><strong>${escHrmHtml(s.name)}</strong><br><small style="color:#64748b;">${escHrmHtml(s.phone || "-")}</small></td>
        <td><span class="badge badge-blue">${escHrmHtml(s.role || "-")}</span><br><small style="color:#64748b;">${escHrmHtml(s.shift || "Full Day")}</small></td>
        <td><strong>₹${parseFloat(s.basicSalary || 0).toFixed(0)}</strong><br><small style="color:#64748b;">${escHrmHtml(s.salaryType || "Monthly Fixed")}</small></td>
        <td>${pfBadge || esicBadge ? `${pfBadge} ${esicBadge}` : '<small style="color:#94a3b8;">None</small>'}</td>
        <td><small>${s.hubName ? "<strong>" + escHrmHtml(s.hubName) + "</strong><br>" : ""}${escHrmHtml(s.routeName || "-")}</small></td>
        <td><small>${escHrmHtml(s.bankUpi || "-")}</small></td>
        <td><span class="badge ${statusCls}">${escHrmHtml(s.status || "Active")}</span>${String(s.role||"").toLowerCase().includes("delivery") ? `<br><small style="color:${s.riderStatus==="Silent"?"#64748b":"#166534"};">${s.riderStatus==="Silent"?"🌙 Silent":"🟢 Live"}${String(s.dpin || s.pin || "").replace(/^\x27/, "").trim() ? " • PIN: "+escHrmHtml(String(s.dpin || s.pin || "").replace(/^\x27/, "").trim()) : " • No PIN"}</small>` : ""}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm" style="padding:4px 8px;" onclick="editHrmStaff('${escHrmHtml(s.id)}')">✏️</button>
          <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);padding:4px 8px;" onclick="deleteHrmStaff('${escHrmHtml(s.id)}')">🗑️</button>
        </td>
      </tr>
    `;
  }).join("");
}

function handleSaveHrmStaff(e) {
  e.preventDefault();
  const oldId = (document.getElementById("hrmEditStaffOldId")?.value || "").trim();
  const id = (document.getElementById("hrmStaffId")?.value || "").trim().toUpperCase();
  const name = (document.getElementById("hrmStaffName")?.value || "").trim();
  const phone = (document.getElementById("hrmStaffPhone")?.value || "").trim();
  const role = document.getElementById("hrmStaffRole")?.value || "Delivery Boy";
  const shift = document.getElementById("hrmStaffShift")?.value || "Full Day";
  const salaryType = document.getElementById("hrmStaffSalaryType")?.value || "Monthly Fixed";
  const basicSalary = parseFloat(document.getElementById("hrmStaffSalary")?.value || "0") || 0;
  const joiningDate = document.getElementById("hrmStaffJoinDate")?.value || new Date().toISOString().slice(0, 10);
  const bankUpi = (document.getElementById("hrmStaffBank")?.value || "").trim();
  const hubName = (document.getElementById("hrmStaffHub")?.value || "").trim();
  const routeName = (document.getElementById("hrmStaffRoute")?.value || "All").trim();
  const status = document.getElementById("hrmStaffStatus")?.value || "Active";
  const rawPin = (document.getElementById("hrmStaffPin")?.value || "").replace(/\D/g, "").slice(0, 4);
  if (rawPin && rawPin.length !== 4) {
    showToast("Rider Login PIN exact 4 digits ka hona chahiye (e.g. 1234).", "⚠️");
    return;
  }
  const pin = rawPin;
  const existingStaff = oldId ? getHrmData().staffDirectory.find(x => String(x.id) === oldId) : null;
  const riderStatus = (existingStaff && existingStaff.riderStatus) ? existingStaff.riderStatus : "Active";
  const parentLedgerId = (existingStaff && existingStaff.parentLedgerId) ? existingStaff.parentLedgerId : "LH-SALARY";
  const codLedgerId = String(role || "").toLowerCase().includes("delivery") ? ((existingStaff && existingStaff.codLedgerId) ? existingStaff.codLedgerId : (id + "-COD-RECV")) : "";

  const pfApplicable = document.getElementById("hrmPfApplicable")?.checked ? "true" : "false";
  const pfPct = parseFloat(document.getElementById("hrmPfPct")?.value || "12") || 0;
  const uanNo = (document.getElementById("hrmUanNo")?.value || "").trim();
  const esicApplicable = document.getElementById("hrmEsicApplicable")?.checked ? "true" : "false";
  const esicPct = parseFloat(document.getElementById("hrmEsicPct")?.value || "0.75") || 0;
  const esicNo = (document.getElementById("hrmEsicNo")?.value || "").trim();

  if (!id || !name) return;
  const data = getHrmData();
  const item = {
    id, name, phone, role, shift, parentLedgerId, codLedgerId, salaryType, basicSalary, joiningDate, bankUpi,
    pfApplicable, pfPct, uanNo, esicApplicable, esicPct, esicNo, hubName, routeName, status, dpin: pin, pin, riderStatus
  };

  if (oldId) {
    if (id !== oldId && data.staffDirectory.some(s => String(s.id) === id)) {
      showConfirmModal("Staff ID already exists! Use a unique ID.", true);
      return;
    }
    const idx = data.staffDirectory.findIndex(s => String(s.id) === oldId);
    if (idx !== -1) data.staffDirectory[idx] = item;
    if (id !== oldId) {
      data.staffAttendance.forEach(a => { if (String(a.staffId) === oldId) a.staffId = id; });
      data.staffPayroll.forEach(p => { if (String(p.staffId) === oldId) p.staffId = id; });
    }
    showToast(`Staff "${name}" updated!`, "✏️");
  } else {
    if (data.staffDirectory.some(s => String(s.id) === id)) {
      showConfirmModal("Staff ID already exists! Use a unique ID.", true);
      return;
    }
    data.staffDirectory.push(item);
    showToast(`Staff "${name}" added!`, "👨‍💼");
  }

  saveAppData(data);
  if (pin && pin.length === 4 && typeof getSyncConfig === "function") {
    try {
      const cfg = getSyncConfig();
      if (cfg && cfg.url) {
        fetch(cfg.url, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "setStaffPin", staffId: id, dpin: pin })
        }).catch(() => {});
      }
    } catch (err) {}
  }
  cancelHrmStaffEdit();
  renderHrmTab();
}

function editHrmStaff(staffId) {
  const data = getHrmData();
  const s = data.staffDirectory.find(x => String(x.id) === String(staffId));
  if (!s) return;

  document.getElementById("hrmEditStaffOldId").value = s.id;
  document.getElementById("hrmStaffId").value = s.id;
  document.getElementById("hrmStaffName").value = s.name || "";
  document.getElementById("hrmStaffPhone").value = s.phone || "";
  document.getElementById("hrmStaffRole").value = s.role || "Delivery Boy";
  document.getElementById("hrmStaffShift").value = s.shift || "Full Day";
  document.getElementById("hrmStaffSalaryType").value = s.salaryType || "Monthly Fixed";
  document.getElementById("hrmStaffSalary").value = s.basicSalary || 0;
  document.getElementById("hrmStaffJoinDate").value = s.joiningDate || "";
  document.getElementById("hrmStaffBank").value = s.bankUpi || "";
  populateHrmStaffHubDropdown(s.hubName || "", s.routeName || "All");
  document.getElementById("hrmStaffStatus").value = s.status || "Active";
  if (document.getElementById("hrmStaffPin")) document.getElementById("hrmStaffPin").value = String(s.dpin || s.pin || "").replace(/^\x27/, "").trim();

  document.getElementById("hrmPfApplicable").checked = String(s.pfApplicable) === "true";
  document.getElementById("hrmPfPct").value = s.pfPct !== undefined && s.pfPct !== "" ? s.pfPct : 12;
  document.getElementById("hrmUanNo").value = s.uanNo || "";
  document.getElementById("hrmEsicApplicable").checked = String(s.esicApplicable) === "true";
  document.getElementById("hrmEsicPct").value = s.esicPct !== undefined && s.esicPct !== "" ? s.esicPct : 0.75;
  document.getElementById("hrmEsicNo").value = s.esicNo || "";
  toggleHrmPfEsicInputs();

  document.getElementById("hrmStaffFormTitle").innerText = `Edit Staff Member (${s.id})`;
  document.getElementById("hrmSaveStaffBtn").innerText = "💾 Update Staff";
  document.getElementById("hrmCancelStaffBtn").style.display = "inline-flex";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function cancelHrmStaffEdit() {
  const form = document.getElementById("hrmStaffForm");
  if (form) form.reset();
  document.getElementById("hrmEditStaffOldId").value = "";
  document.getElementById("hrmStaffId").value = generateNextStaffId(getHrmData().staffDirectory);
  document.getElementById("hrmStaffJoinDate").value = new Date().toISOString().slice(0, 10);
  document.getElementById("hrmPfPct").value = "12";
  document.getElementById("hrmEsicPct").value = "0.75";
  toggleHrmPfEsicInputs();
  document.getElementById("hrmStaffFormTitle").innerText = "Add / Edit Staff Member";
  document.getElementById("hrmSaveStaffBtn").innerText = "➕ Save Staff Member";
  document.getElementById("hrmCancelStaffBtn").style.display = "none";
  populateHrmStaffHubDropdown("", "All");
}

async function deleteHrmStaff(staffId) {
  if (await showConfirmModal(`Delete staff member ${staffId}?`)) {
    const data = getHrmData();
    data.staffDirectory = data.staffDirectory.filter(s => String(s.id) !== String(staffId));
    saveAppData(data);
    renderHrmTab();
    showToast("Staff member deleted", "🗑️");
  }
}

// ----------------------------------------------------------------------------
// 2. DAILY ATTENDANCE & OVERTIME
// ----------------------------------------------------------------------------
function renderHrmAttendancePanel(data) {
  const dateEl = document.getElementById("hrmAttDate");
  if (dateEl && !dateEl.value) dateEl.value = new Date().toISOString().slice(0, 10);
  const targetDate = dateEl?.value || new Date().toISOString().slice(0, 10);

  const monthEl = document.getElementById("hrmAttSummaryMonth");
  if (monthEl && !monthEl.value) monthEl.value = targetDate.slice(0, 7);

  const activeStaff = data.staffDirectory.filter(s => (s.status || "Active") === "Active");
  hrmAttDraft = {};
  activeStaff.forEach(s => {
    const existing = data.staffAttendance.find(a => String(a.date).slice(0, 10) === targetDate && String(a.staffId) === String(s.id));
    hrmAttDraft[s.id] = {
      status: existing ? existing.status : "P",
      overtimeHours: existing ? (parseFloat(existing.overtimeHours) || 0) : 0,
      note: existing ? (existing.note || "") : ""
    };
  });

  const tbody = document.getElementById("hrmAttDailyTbody");
  if (tbody) {
    if (activeStaff.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#64748b;padding:20px;">No active staff found. Add staff in Staff Directory first.</td></tr>';
    } else {
      tbody.innerHTML = activeStaff.map(s => {
        const d = hrmAttDraft[s.id];
        return `
          <tr>
            <td><strong>${escHrmHtml(s.name)}</strong><br><small style="color:#64748b;">${escHrmHtml(s.id)} • ${escHrmHtml(s.role)}</small></td>
            <td>${escHrmHtml(s.shift || "Full Day")}</td>
            <td>
              <div class="att-pill-group" id="attGroup_${escHrmHtml(s.id)}">
                ${["P", "HD", "A", "PL"].map(st => `<button type="button" class="att-pill-btn ${d.status === st ? `active-${st}` : ""}" onclick="setStaffAttDraft('${escHrmHtml(s.id)}','${st}')">${st}</button>`).join("")}
              </div>
            </td>
            <td><input type="number" step="0.5" min="0" max="16" class="form-control" style="width:85px;padding:4px 8px;" value="${d.overtimeHours}" oninput="hrmAttDraft['${escHrmHtml(s.id)}'].overtimeHours=parseFloat(this.value)||0"></td>
            <td><input type="text" class="form-control" style="min-width:140px;padding:4px 8px;" placeholder="Optional note..." value="${escHrmHtml(d.note)}" oninput="hrmAttDraft['${escHrmHtml(s.id)}'].note=this.value"></td>
          </tr>
        `;
      }).join("");
    }
  }

  renderHrmAttendanceSummary(data);
}

function setStaffAttDraft(staffId, status) {
  if (!hrmAttDraft[staffId]) hrmAttDraft[staffId] = { status: "P", overtimeHours: 0, note: "" };
  hrmAttDraft[staffId].status = status;
  const grp = document.getElementById(`attGroup_${staffId}`);
  if (grp) {
    grp.querySelectorAll(".att-pill-btn").forEach(btn => {
      const st = btn.innerText.trim();
      btn.className = "att-pill-btn" + (st === status ? ` active-${st}` : "");
    });
  }
}

function markAllHrmPresent() {
  Object.keys(hrmAttDraft).forEach(sid => setStaffAttDraft(sid, "P"));
  showToast("All active staff marked Present (P) — click Save Day Attendance!", "✅");
}

function saveDayAttendance() {
  const dateEl = document.getElementById("hrmAttDate");
  const targetDate = dateEl?.value || new Date().toISOString().slice(0, 10);
  const data = getHrmData();

  // Remove old entries for targetDate for drafted staff, then insert fresh
  const draftedIds = new Set(Object.keys(hrmAttDraft));
  data.staffAttendance = data.staffAttendance.filter(a => !(String(a.date).slice(0, 10) === targetDate && draftedIds.has(String(a.staffId))));

  draftedIds.forEach(sid => {
    const d = hrmAttDraft[sid];
    data.staffAttendance.unshift({
      id: `ATT-${targetDate}-${sid}`,
      date: targetDate,
      staffId: sid,
      status: d.status || "P",
      overtimeHours: parseFloat(d.overtimeHours) || 0,
      note: (d.note || "").trim()
    });
  });

  saveAppData(data);
  renderHrmTab();
  showToast(`Attendance saved for ${targetDate}!`, "📅");
}

function getMonthlyAttendanceStats(data, staffId, monthStr) {
  const rows = data.staffAttendance.filter(a => String(a.staffId) === String(staffId) && String(a.date || "").slice(0, 7) === monthStr);
  let P = 0, HD = 0, A = 0, PL = 0, otHours = 0;
  rows.forEach(r => {
    if (r.status === "P") P++;
    else if (r.status === "HD") HD++;
    else if (r.status === "A") A++;
    else if (r.status === "PL") PL++;
    otHours += parseFloat(r.overtimeHours) || 0;
  });
  const payableDays = P + PL + (HD * 0.5);
  return { P, HD, A, PL, otHours, payableDays, markedCount: rows.length };
}

function renderHrmAttendanceSummary(data) {
  const monthStr = document.getElementById("hrmAttSummaryMonth")?.value || new Date().toISOString().slice(0, 7);
  const tbody = document.getElementById("hrmAttSummaryTbody");
  if (!tbody) return;
  if (data.staffDirectory.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#64748b;padding:16px;">No staff records.</td></tr>';
    return;
  }
  tbody.innerHTML = data.staffDirectory.map(s => {
    const st = getMonthlyAttendanceStats(data, s.id, monthStr);
    return `
      <tr>
        <td><strong>${escHrmHtml(s.name)}</strong> <small style="color:#64748b;">(${escHrmHtml(s.id)})</small></td>
        <td><span class="badge badge-green">${st.P}</span></td>
        <td><span class="badge badge-amber">${st.HD}</span></td>
        <td><span class="badge badge-red">${st.A}</span></td>
        <td><span class="badge badge-blue">${st.PL}</span></td>
        <td><strong>${st.payableDays.toFixed(1)} Days</strong></td>
        <td><strong>${st.otHours.toFixed(1)} Hrs</strong></td>
      </tr>
    `;
  }).join("");
}

// ----------------------------------------------------------------------------
// 3. STAFF ADVANCE / UDHAAR + ACCOUNTS SYNC
// ----------------------------------------------------------------------------
function computeStaffPendingAdvance(data, staffId) {
  const given = data.staffPayroll
    .filter(p => p.recordType === "Advance" && String(p.staffId) === String(staffId))
    .reduce((s, p) => s + (parseFloat(p.netAmount) || 0), 0);
  const deducted = data.staffPayroll
    .filter(p => p.recordType === "Salary" && String(p.staffId) === String(staffId))
    .reduce((s, p) => s + (parseFloat(p.advanceDeducted) || 0), 0);
  return Math.max(0, parseFloat((given - deducted).toFixed(2)));
}

function computeAllStaffPendingAdvance(data) {
  return data.staffDirectory.reduce((sum, s) => sum + computeStaffPendingAdvance(data, s.id), 0);
}

function populateHrmPayAccountSelect(selectId) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  const payAccounts = getLedgerHeads().filter(h => h.accountType === "Cash" || h.accountType === "Bank" || h.accountType === "Wallet");
  const prev = sel.value;
  sel.innerHTML = payAccounts.map(a => `<option value="${a.id}">${a.name} (${a.accountType})</option>`).join("");
  if (prev && payAccounts.some(a => a.id === prev)) sel.value = prev;
}

function renderHrmAdvancePanel(data) {
  const dateEl = document.getElementById("hrmAdvDate");
  if (dateEl && !dateEl.value) dateEl.value = new Date().toISOString().slice(0, 10);

  const staffSel = document.getElementById("hrmAdvStaffSelect");
  if (staffSel) {
    const prev = staffSel.value;
    staffSel.innerHTML = '<option value="">-- Select Staff --</option>' +
      data.staffDirectory.map(s => `<option value="${escHrmHtml(s.id)}">${escHrmHtml(s.id)} - ${escHrmHtml(s.name)} (Pending Adv: ₹${computeStaffPendingAdvance(data, s.id).toFixed(0)})</option>`).join("");
    if (prev) staffSel.value = prev;
  }
  populateHrmPayAccountSelect("hrmAdvAccount");

  const tbody = document.getElementById("hrmAdvTbody");
  if (!tbody) return;
  const advs = data.staffPayroll.filter(p => p.recordType === "Advance");
  if (advs.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#64748b;padding:20px;">No staff advances recorded yet.</td></tr>';
    return;
  }
  tbody.innerHTML = advs.map(a => `
    <tr>
      <td>${escHrmHtml(a.date)}</td>
      <td><strong>${escHrmHtml(a.staffName)}</strong> <small style="color:#64748b;">(${escHrmHtml(a.staffId)})</small></td>
      <td><span class="badge badge-blue">${escHrmHtml(a.paymentMode || "Cash")}</span></td>
      <td><strong style="color:var(--danger);">₹${parseFloat(a.netAmount || 0).toFixed(2)}</strong></td>
      <td><small>${escHrmHtml(a.note || "-")}</small></td>
      <td><button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);padding:4px 8px;" onclick="deleteHrmPayrollRecord('${escHrmHtml(a.id)}')">🗑️</button></td>
    </tr>
  `).join("");
}

function recordHrmJournalEntry(autoRef, dateStr, ledgerId, ledgerName, ledgerGroup, accId, amount, party, narration) {
  if (!amount || amount <= 0 || !accId) return;
  const heads = getLedgerHeads();
  if (!heads.some(h => h.id === ledgerId)) {
    heads.push({ id: ledgerId, name: ledgerName, group: ledgerGroup, accountType: "Ledger", openingBalance: 0, accountNo: "" });
    safeSetStorage("dairy_erp_ledger_heads", JSON.stringify(heads));
  }
  const accObj = heads.find(h => h.id === accId) || { name: accId };
  const entries = getJournalEntries();
  if (entries.some(e => e.autoRef === autoRef)) return;
  entries.unshift({
    id: "JE-" + Date.now() + Math.floor(Math.random() * 100),
    autoRef,
    date: dateStr || new Date().toISOString().slice(0, 10),
    voucherNo: "HR-" + String(autoRef).slice(-4),
    type: "Expense",
    ledgerId,
    ledgerName,
    accountId: accId,
    accountName: accObj.name,
    amount: parseFloat(amount.toFixed(2)),
    party,
    narration
  });
  saveJournalEntries(entries);
}

function handleSaveHrmAdvance(e) {
  e.preventDefault();
  const date = document.getElementById("hrmAdvDate")?.value || new Date().toISOString().slice(0, 10);
  const staffId = document.getElementById("hrmAdvStaffSelect")?.value;
  const amount = parseFloat(document.getElementById("hrmAdvAmount")?.value || "0") || 0;
  const accId = document.getElementById("hrmAdvAccount")?.value || "";
  const note = (document.getElementById("hrmAdvNote")?.value || "").trim();

  if (!staffId || amount <= 0) {
    showConfirmModal("Please select a staff member and enter a valid advance amount.", true);
    return;
  }

  const data = getHrmData();
  const staff = data.staffDirectory.find(s => String(s.id) === String(staffId)) || { name: staffId };
  const accObj = getLedgerHeads().find(h => h.id === accId);
  const modeLabel = accObj ? `${accObj.name} (${accObj.accountType})` : "Cash";
  const recId = "ADV-" + Date.now();

  data.staffPayroll.unshift({
    id: recId,
    recordType: "Advance",
    month: date.slice(0, 7),
    date,
    staffId,
    staffName: staff.name,
    presentDays: 0, halfDays: 0, absentDays: 0, paidLeaves: 0,
    overtimeHours: 0, overtimePay: 0, bonus: 0, grossEarned: 0,
    pfAmount: 0, esicAmount: 0, advanceDeducted: 0,
    netAmount: parseFloat(amount.toFixed(2)),
    paymentMode: modeLabel,
    accountId: accId,
    note: note || "Staff Salary Advance"
  });

  saveAppData(data);
  recordHrmJournalEntry("HRM-ADV-" + recId, date, "LH-STAFF-ADV", "Staff Advance / Udhaar", "Assets", accId, amount, `${staff.name} (${staffId})`, note || "Staff Advance Paid");

  document.getElementById("hrmAdvAmount").value = "";
  document.getElementById("hrmAdvNote").value = "";
  renderHrmTab();
  showToast(`Advance ₹${amount.toFixed(2)} saved & synced to Accounts!`, "💸");
}

// ----------------------------------------------------------------------------
// 4. MONTHLY PAYROLL, PF/ESIC DEDUCTION & BRANDED SALARY SLIP
// ----------------------------------------------------------------------------
function getDaysInMonth(monthStr) {
  const [y, m] = String(monthStr || "2026-12").split("-").map(Number);
  if (!y || !m) return 30;
  return new Date(y, m, 0).getDate();
}

function computeStaffMonthlyPayrollRow(data, s, monthStr, otRatePerHr) {
  const daysInMonth = getDaysInMonth(monthStr);
  const att = getMonthlyAttendanceStats(data, s.id, monthStr);
  const basic = parseFloat(s.basicSalary) || 0;
  const isDaily = (s.salaryType || "").toLowerCase().includes("daily");

  let earnedBase = 0;
  if (isDaily) {
    earnedBase = basic * att.payableDays;
  } else {
    // If attendance marked, pro-rate by payableDays / daysInMonth; if 0 days marked yet, show 0 earned so user knows to mark attendance (or override)
    earnedBase = att.markedCount > 0 ? (basic / daysInMonth) * att.payableDays : 0;
  }

  const overtimePay = att.otHours * (parseFloat(otRatePerHr) || 0);
  const grossBeforeBonus = earnedBase + overtimePay;

  const pfPct = String(s.pfApplicable) === "true" ? (parseFloat(s.pfPct) || 0) : 0;
  const esicPct = String(s.esicApplicable) === "true" ? (parseFloat(s.esicPct) || 0) : 0;

  const pfAmount = pfPct > 0 ? Math.round((earnedBase * pfPct) / 100) : 0;
  const esicAmount = esicPct > 0 ? Math.round((grossBeforeBonus * esicPct) / 100) : 0;
  const pendingAdv = computeStaffPendingAdvance(data, s.id);
  const maxDeduct = Math.max(0, grossBeforeBonus - pfAmount - esicAmount);
  const advDeduct = Math.min(pendingAdv, maxDeduct);
  const netPayable = Math.max(0, grossBeforeBonus - pfAmount - esicAmount - advDeduct);

  const alreadyPaid = data.staffPayroll.find(p => p.recordType === "Salary" && String(p.month) === monthStr && String(p.staffId) === String(s.id));

  return {
    staff: s,
    att,
    daysInMonth,
    earnedBase: parseFloat(earnedBase.toFixed(2)),
    overtimePay: parseFloat(overtimePay.toFixed(2)),
    grossBeforeBonus: parseFloat(grossBeforeBonus.toFixed(2)),
    pfAmount,
    esicAmount,
    pendingAdv,
    advDeduct: parseFloat(advDeduct.toFixed(2)),
    netPayable: parseFloat(netPayable.toFixed(2)),
    alreadyPaid
  };
}

function renderHrmPayrollPanel(data) {
  const monthEl = document.getElementById("hrmPayMonth");
  if (monthEl && !monthEl.value) monthEl.value = new Date().toISOString().slice(0, 7);
  const monthStr = monthEl?.value || new Date().toISOString().slice(0, 7);
  const otRate = parseFloat(document.getElementById("hrmOtRateInput")?.value || "50") || 0;

  populateHrmPayAccountSelect("hrmPayAccountSelect");

  const activeStaff = data.staffDirectory.filter(s => (s.status || "Active") === "Active");
  const tbody = document.getElementById("hrmPayrollCalcTbody");
  if (tbody) {
    if (activeStaff.length === 0) {
      tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#64748b;padding:20px;">No active staff found.</td></tr>';
    } else {
      tbody.innerHTML = activeStaff.map(s => {
        const r = computeStaffMonthlyPayrollRow(data, s, monthStr, otRate);
        const sid = escHrmHtml(s.id);
        return `
          <tr>
            <td><strong>${escHrmHtml(s.name)}</strong><br><small style="color:#64748b;">${sid} • ${escHrmHtml(s.role)}</small></td>
            <td>${r.att.payableDays.toFixed(1)} / ${r.daysInMonth}<br><small style="color:#64748b;">P:${r.att.P} HD:${r.att.HD} A:${r.att.A}</small></td>
            <td>₹${r.earnedBase.toFixed(2)}<br><small style="color:#64748b;">OT: ₹${r.overtimePay.toFixed(0)} (${r.att.otHours}h)</small></td>
            <td><input type="number" step="10" min="0" id="payBonus_${sid}" class="form-control" style="width:78px;padding:4px 6px;" value="0" oninput="recalcHrmPayrollRow('${sid}')"></td>
            <td><input type="number" step="1" min="0" id="payPf_${sid}" class="form-control" style="width:72px;padding:4px 6px;" value="${r.pfAmount}" oninput="recalcHrmPayrollRow('${sid}')"></td>
            <td><input type="number" step="1" min="0" id="payEsic_${sid}" class="form-control" style="width:72px;padding:4px 6px;" value="${r.esicAmount}" oninput="recalcHrmPayrollRow('${sid}')"></td>
            <td>
              <input type="number" step="1" min="0" id="payAdv_${sid}" class="form-control" style="width:78px;padding:4px 6px;" value="${r.advDeduct}" oninput="recalcHrmPayrollRow('${sid}')">
              <small style="color:#64748b;display:block;">Pend: ₹${r.pendingAdv.toFixed(0)}</small>
            </td>
            <td><strong id="payNet_${sid}" data-gross="${r.grossBeforeBonus}" style="color:var(--secondary);font-size:1rem;">₹${r.netPayable.toFixed(2)}</strong></td>
            <td>${r.alreadyPaid ? `<span class="badge badge-green">✅ Paid</span>` : `<span class="badge badge-amber">Pending</span>`}</td>
            <td style="white-space:nowrap;">
              <button type="button" class="btn btn-primary btn-sm" onclick="payAndPrintHrmSalary('${sid}')">💰🖨️ Pay &amp; Slip</button>
            </td>
          </tr>
        `;
      }).join("");
    }
  }

  // Payroll History Table
  const histTbody = document.getElementById("hrmPayrollHistTbody");
  if (histTbody) {
    const salaries = data.staffPayroll.filter(p => p.recordType === "Salary");
    if (salaries.length === 0) {
      histTbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:20px;">No salary payouts recorded yet.</td></tr>';
    } else {
      histTbody.innerHTML = salaries.map(p => `
        <tr>
          <td><strong>${escHrmHtml(p.month)}</strong><br><small style="color:#64748b;">${escHrmHtml(p.date)}</small></td>
          <td><strong>${escHrmHtml(p.staffName)}</strong> <small>(${escHrmHtml(p.staffId)})</small></td>
          <td>₹${parseFloat(p.grossEarned || 0).toFixed(2)}</td>
          <td>PF: ₹${parseFloat(p.pfAmount || 0).toFixed(0)}<br>ESIC: ₹${parseFloat(p.esicAmount || 0).toFixed(0)}</td>
          <td>₹${parseFloat(p.advanceDeducted || 0).toFixed(2)}</td>
          <td><strong style="color:var(--secondary);">₹${parseFloat(p.netAmount || 0).toFixed(2)}</strong></td>
          <td><span class="badge badge-blue">${escHrmHtml(p.paymentMode || "Cash")}</span></td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm" style="padding:4px 8px;" onclick="openHrmSalarySlipModal('${escHrmHtml(p.id)}')">🧾 Slip</button>
            <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);padding:4px 8px;" onclick="deleteHrmPayrollRecord('${escHrmHtml(p.id)}')">🗑️</button>
          </td>
        </tr>
      `).join("");
    }
  }
}

function recalcHrmPayrollRow(staffId) {
  const netEl = document.getElementById(`payNet_${staffId}`);
  if (!netEl) return;
  const baseGross = parseFloat(netEl.dataset.gross || "0") || 0;
  const bonus = parseFloat(document.getElementById(`payBonus_${staffId}`)?.value || "0") || 0;
  const pf = parseFloat(document.getElementById(`payPf_${staffId}`)?.value || "0") || 0;
  const esic = parseFloat(document.getElementById(`payEsic_${staffId}`)?.value || "0") || 0;
  const adv = parseFloat(document.getElementById(`payAdv_${staffId}`)?.value || "0") || 0;
  const net = Math.max(0, baseGross + bonus - pf - esic - adv);
  netEl.innerText = `₹${net.toFixed(2)}`;
}

function payAndPrintHrmSalary(staffId) {
  const data = getHrmData();
  const s = data.staffDirectory.find(x => String(x.id) === String(staffId));
  if (!s) return;

  const monthStr = document.getElementById("hrmPayMonth")?.value || new Date().toISOString().slice(0, 7);
  const otRate = parseFloat(document.getElementById("hrmOtRateInput")?.value || "50") || 0;
  const accId = document.getElementById("hrmPayAccountSelect")?.value || "";
  const calc = computeStaffMonthlyPayrollRow(data, s, monthStr, otRate);

  const bonus = parseFloat(document.getElementById(`payBonus_${staffId}`)?.value || "0") || 0;
  const pfAmount = parseFloat(document.getElementById(`payPf_${staffId}`)?.value || "0") || 0;
  const esicAmount = parseFloat(document.getElementById(`payEsic_${staffId}`)?.value || "0") || 0;
  const advDeduct = parseFloat(document.getElementById(`payAdv_${staffId}`)?.value || "0") || 0;
  const grossEarned = parseFloat((calc.grossBeforeBonus + bonus).toFixed(2));
  const netAmount = Math.max(0, parseFloat((grossEarned - pfAmount - esicAmount - advDeduct).toFixed(2)));

  const accObj = getLedgerHeads().find(h => h.id === accId);
  const modeLabel = accObj ? `${accObj.name} (${accObj.accountType})` : "Cash";
  const today = new Date().toISOString().slice(0, 10);
  const payId = "SAL-" + Date.now();

  const record = {
    id: payId,
    recordType: "Salary",
    month: monthStr,
    date: today,
    staffId: s.id,
    staffName: s.name,
    presentDays: calc.att.P,
    halfDays: calc.att.HD,
    absentDays: calc.att.A,
    paidLeaves: calc.att.PL,
    overtimeHours: calc.att.otHours,
    overtimePay: calc.overtimePay,
    bonus: parseFloat(bonus.toFixed(2)),
    grossEarned,
    pfAmount: parseFloat(pfAmount.toFixed(2)),
    esicAmount: parseFloat(esicAmount.toFixed(2)),
    advanceDeducted: parseFloat(advDeduct.toFixed(2)),
    netAmount,
    paymentMode: modeLabel,
    accountId: accId,
    note: `Salary ${monthStr}`
  };

  data.staffPayroll.unshift(record);
  saveAppData(data);

  // Accounts & Journal Auto-Sync: Net Salary Payout (Expense Dr.)
  if (netAmount > 0) {
    recordHrmJournalEntry("HRM-SAL-" + payId, today, "LH-SALARY", "Staff Salary", "Expenses", accId, netAmount, `${s.name} (${s.id})`, `Salary ${monthStr} (Gross ₹${grossEarned})`);
  }
  // Track PF / ESIC Payable in Ledger Heads if > 0
  if (pfAmount > 0 || esicAmount > 0) {
    const heads = getLedgerHeads();
    let changedHeads = false;
    if (pfAmount > 0 && !heads.some(h => h.id === "LH-PF-PAY")) {
      heads.push({ id: "LH-PF-PAY", name: "PF Payable (Statutory)", group: "Liabilities", accountType: "Ledger", openingBalance: 0, accountNo: "" });
      changedHeads = true;
    }
    if (esicAmount > 0 && !heads.some(h => h.id === "LH-ESIC-PAY")) {
      heads.push({ id: "LH-ESIC-PAY", name: "ESIC Payable (Statutory)", group: "Liabilities", accountType: "Ledger", openingBalance: 0, accountNo: "" });
      changedHeads = true;
    }
    if (changedHeads) safeSetStorage("dairy_erp_ledger_heads", JSON.stringify(heads));
  }

  renderHrmTab();
  showToast(`Salary ₹${netAmount.toFixed(2)} paid to ${s.name} & synced to Journal!`, "💰");
  openHrmSalarySlipModal(payId);
}

async function deleteHrmPayrollRecord(recId) {
  if (await showConfirmModal("Delete this payroll / advance entry? Its auto-journal entry will also be removed.")) {
    const data = getHrmData();
    data.staffPayroll = data.staffPayroll.filter(p => String(p.id) !== String(recId));
    saveAppData(data);

    const entries = getJournalEntries();
    const filtered = entries.filter(e => e.autoRef !== ("HRM-ADV-" + recId) && e.autoRef !== ("HRM-SAL-" + recId));
    if (filtered.length !== entries.length) saveJournalEntries(filtered);

    renderHrmTab();
    showToast("Payroll record deleted", "🗑️");
  }
}

function openHrmSalarySlipModal(payId) {
  const data = getHrmData();
  const rec = data.staffPayroll.find(p => String(p.id) === String(payId));
  if (!rec) return;
  const staff = data.staffDirectory.find(s => String(s.id) === String(rec.staffId)) || {};
  const brand = getActiveAdminBrandMeta();
  activeSlipRecord = { rec, staff, brand };

  const earnedSalary = Math.max(0, (parseFloat(rec.grossEarned) || 0) - (parseFloat(rec.overtimePay) || 0) - (parseFloat(rec.bonus) || 0));
  const totalDed = (parseFloat(rec.pfAmount) || 0) + (parseFloat(rec.esicAmount) || 0) + (parseFloat(rec.advanceDeducted) || 0);

  const html = `
    <div style="border-bottom:2px solid #1e3a8a; padding-bottom:10px; margin-bottom:12px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <div>
        <div style="font-size:1.15rem; font-weight:800; color:#1e3a8a;">${escHrmHtml(brand.title || "Dairy Mitra ERP")}</div>
        <div style="font-size:0.78rem; color:#475569;">${escHrmHtml(brand.subtitle || "Smart Dairy Management")}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:0.95rem; font-weight:800; color:#0f172a;">SALARY SLIP (${escHrmHtml(rec.month)})</div>
        <div style="font-size:0.76rem; color:#64748b;">Slip ID: ${escHrmHtml(rec.id)} • Paid: ${escHrmHtml(rec.date)}</div>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px; margin-bottom:12px; font-size:0.82rem;">
      <div>
        <div><strong>Employee:</strong> ${escHrmHtml(rec.staffName)} (${escHrmHtml(rec.staffId)})</div>
        <div><strong>Role / Shift:</strong> ${escHrmHtml(staff.role || "-")} (${escHrmHtml(staff.shift || "-")})</div>
        <div><strong>Bank / UPI:</strong> ${escHrmHtml(staff.bankUpi || "-")}</div>
      </div>
      <div>
        <div><strong>Attendance:</strong> P:${rec.presentDays || 0} | HD:${rec.halfDays || 0} | A:${rec.absentDays || 0} | PL:${rec.paidLeaves || 0}</div>
        <div><strong>Payment Mode:</strong> ${escHrmHtml(rec.paymentMode || "Cash")}</div>
        <div><strong>UAN / ESIC:</strong> ${escHrmHtml(staff.uanNo || "-")} / ${escHrmHtml(staff.esicNo || "-")}</div>
      </div>
    </div>

    <table style="width:100%; border-collapse:collapse; font-size:0.84rem; margin-bottom:12px;">
      <thead>
        <tr style="background:#f1f5f9;">
          <th style="padding:7px 8px; text-align:left;">Earnings</th>
          <th style="padding:7px 8px; text-align:right;">Amount (₹)</th>
          <th style="padding:7px 8px; text-align:left;">Deductions</th>
          <th style="padding:7px 8px; text-align:right;">Amount (₹)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;">Earned Basic Salary</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right;">₹${earnedSalary.toFixed(2)}</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;">PF Deduction</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right;">₹${parseFloat(rec.pfAmount || 0).toFixed(2)}</td>
        </tr>
        <tr>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;">Overtime Pay (${rec.overtimeHours || 0} Hrs)</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right;">₹${parseFloat(rec.overtimePay || 0).toFixed(2)}</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;">ESIC Deduction</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right;">₹${parseFloat(rec.esicAmount || 0).toFixed(2)}</td>
        </tr>
        <tr>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;">Bonus / Allowance</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right;">₹${parseFloat(rec.bonus || 0).toFixed(2)}</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;">Advance Adjusted</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right;">₹${parseFloat(rec.advanceDeducted || 0).toFixed(2)}</td>
        </tr>
        <tr style="background:#f8fafc; font-weight:700;">
          <td style="padding:8px;">Total Gross Earnings</td>
          <td style="padding:8px; text-align:right;">₹${parseFloat(rec.grossEarned || 0).toFixed(2)}</td>
          <td style="padding:8px;">Total Deductions</td>
          <td style="padding:8px; text-align:right; color:#dc2626;">₹${totalDed.toFixed(2)}</td>
        </tr>
      </tbody>
    </table>

    <div style="display:flex; justify-content:space-between; align-items:center; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:12px 14px; font-size:1.05rem; font-weight:800; color:#059669;">
      <span>NET SALARY PAID</span>
      <span>₹${parseFloat(rec.netAmount || 0).toFixed(2)}</span>
    </div>
  `;

  document.getElementById("hrmSlipContent").innerHTML = html;
  document.getElementById("hrmSlipPrintArea").innerHTML = html;
  document.getElementById("hrmSalarySlipModal").classList.add("open");
}

function closeHrmSlipModal() {
  document.getElementById("hrmSalarySlipModal").classList.remove("open");
}

function printHrmSalarySlipNow() {
  document.body.classList.add("printing-hrm-slip");
  window.print();
  setTimeout(() => document.body.classList.remove("printing-hrm-slip"), 400);
}

function downloadHrmSalarySlipPdf() {
  if (!activeSlipRecord) return;
  const { rec, staff, brand } = activeSlipRecord;
  const earnedSalary = Math.max(0, (parseFloat(rec.grossEarned) || 0) - (parseFloat(rec.overtimePay) || 0) - (parseFloat(rec.bonus) || 0));
  const totalDed = (parseFloat(rec.pfAmount) || 0) + (parseFloat(rec.esicAmount) || 0) + (parseFloat(rec.advanceDeducted) || 0);

  const canvas = document.createElement("canvas");
  const W = 1240, H = 1200;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#1e3a8a";
  ctx.fillRect(40, 40, W - 80, 120);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 32px Arial, sans-serif";
  ctx.fillText(brand.title || "Dairy Mitra ERP", 70, 95);
  ctx.font = "18px Arial, sans-serif";
  ctx.fillStyle = "#dbeafe";
  ctx.fillText(brand.subtitle || "Smart Dairy Management", 70, 130);

  ctx.textAlign = "right";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 24px Arial, sans-serif";
  ctx.fillText(`SALARY SLIP (${rec.month})`, W - 70, 95);
  ctx.font = "17px Arial, sans-serif";
  ctx.fillText(`Slip: ${rec.id}  |  Paid: ${rec.date}`, W - 70, 130);
  ctx.textAlign = "left";

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(40, 180, W - 80, 150);
  ctx.strokeStyle = "#cbd5e1";
  ctx.strokeRect(40, 180, W - 80, 150);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 20px Arial, sans-serif";
  ctx.fillText(`Employee: ${rec.staffName} (${rec.staffId})`, 65, 222);
  ctx.fillText(`Payment Mode: ${rec.paymentMode || "Cash"}`, 640, 222);
  ctx.font = "18px Arial, sans-serif";
  ctx.fillStyle = "#334155";
  ctx.fillText(`Role: ${staff.role || "-"} (${staff.shift || "-"})  |  Bank: ${staff.bankUpi || "-"}`, 65, 260);
  ctx.fillText(`Attendance: P:${rec.presentDays || 0}  HD:${rec.halfDays || 0}  A:${rec.absentDays || 0}  PL:${rec.paidLeaves || 0}`, 640, 260);
  ctx.fillText(`UAN: ${staff.uanNo || "-"}  |  ESIC No: ${staff.esicNo || "-"}`, 65, 298);

  let y = 365;
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(40, y, W - 80, 44);
  ctx.fillStyle = "#334155";
  ctx.font = "bold 17px Arial, sans-serif";
  ctx.fillText("EARNINGS", 65, y + 29);
  ctx.fillText("AMOUNT (₹)", 430, y + 29);
  ctx.fillText("DEDUCTIONS", 640, y + 29);
  ctx.fillText("AMOUNT (₹)", 1020, y + 29);
  y += 44;

  const rows = [
    ["Earned Basic Salary", `₹${earnedSalary.toFixed(2)}`, "PF Deduction", `₹${parseFloat(rec.pfAmount || 0).toFixed(2)}`],
    [`Overtime (${rec.overtimeHours || 0} Hrs)`, `₹${parseFloat(rec.overtimePay || 0).toFixed(2)}`, "ESIC Deduction", `₹${parseFloat(rec.esicAmount || 0).toFixed(2)}`],
    ["Bonus / Allowance", `₹${parseFloat(rec.bonus || 0).toFixed(2)}`, "Advance Adjusted", `₹${parseFloat(rec.advanceDeducted || 0).toFixed(2)}`]
  ];
  rows.forEach((r, idx) => {
    ctx.fillStyle = idx % 2 === 0 ? "#ffffff" : "#f8fafc";
    ctx.fillRect(40, y, W - 80, 46);
    ctx.strokeStyle = "#e2e8f0";
    ctx.strokeRect(40, y, W - 80, 46);
    ctx.fillStyle = "#0f172a";
    ctx.font = "18px Arial, sans-serif";
    ctx.fillText(r[0], 65, y + 30);
    ctx.fillText(r[1], 430, y + 30);
    ctx.fillText(r[2], 640, y + 30);
    ctx.fillText(r[3], 1020, y + 30);
    y += 46;
  });

  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(40, y, W - 80, 48);
  ctx.strokeStyle = "#94a3b8";
  ctx.strokeRect(40, y, W - 80, 48);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 18px Arial, sans-serif";
  ctx.fillText("Total Gross Earnings", 65, y + 31);
  ctx.fillText(`₹${parseFloat(rec.grossEarned || 0).toFixed(2)}`, 430, y + 31);
  ctx.fillText("Total Deductions", 640, y + 31);
  ctx.fillStyle = "#dc2626";
  ctx.fillText(`₹${totalDed.toFixed(2)}`, 1020, y + 31);
  y += 75;

  ctx.fillStyle = "#f0fdf4";
  ctx.fillRect(40, y, W - 80, 68);
  ctx.strokeStyle = "#86efac";
  ctx.strokeRect(40, y, W - 80, 68);
  ctx.fillStyle = "#059669";
  ctx.font = "bold 26px Arial, sans-serif";
  ctx.fillText("NET SALARY PAID", 65, y + 43);
  ctx.textAlign = "right";
  ctx.fillText(`₹${parseFloat(rec.netAmount || 0).toFixed(2)}`, W - 65, y + 43);
  ctx.textAlign = "left";

  ctx.fillStyle = "#64748b";
  ctx.font = "15px Arial, sans-serif";
  ctx.fillText("* Computer-generated Salary Slip. Dairy Mitra ERP.", 45, y + 130);

  buildPdfFromCanvas(canvas, `Salary_Slip_${rec.staffId}_${rec.month}.pdf`);
  showToast("Salary Slip PDF downloaded!", "📥");
}

function sendHrmSalaryWhatsApp() {
  if (!activeSlipRecord) return;
  const { rec, staff, brand } = activeSlipRecord;
  const text = encodeURIComponent(
    `*${brand.title || "Dairy Mitra ERP"} - Salary Slip (${rec.month})*\n` +
    `Employee: ${rec.staffName} (${rec.staffId})\n` +
    `Attendance: P:${rec.presentDays || 0}, HD:${rec.halfDays || 0}, A:${rec.absentDays || 0}, OT:${rec.overtimeHours || 0}h\n` +
    `Gross Earnings: ₹${parseFloat(rec.grossEarned || 0).toFixed(2)}\n` +
    `PF: ₹${parseFloat(rec.pfAmount || 0).toFixed(0)} | ESIC: ₹${parseFloat(rec.esicAmount || 0).toFixed(0)} | Adv: ₹${parseFloat(rec.advanceDeducted || 0).toFixed(0)}\n` +
    `*Net Salary Paid: ₹${parseFloat(rec.netAmount || 0).toFixed(2)}* (${rec.paymentMode})`
  );
  const phone = String(staff.phone || "").replace(/\D/g, "");
  const waPhone = phone.length === 10 ? ("91" + phone) : phone;
  window.open(`https://wa.me/${waPhone}?text=${text}`, "_blank", "noopener,noreferrer");
}

// ----------------------------------------------------------------------------
// 5. DELIVERY BOY ROUTE TAGGING + 1-CLICK ROUTE DELIVERY SHEET
// ----------------------------------------------------------------------------
function getDeliveryBoysList() {
  const data = getHrmData();
  const active = data.staffDirectory.filter(s => (s.status || "Active") === "Active");
  const boys = active.filter(s => String(s.role || "").toLowerCase().includes("delivery"));
  return boys.length > 0 ? boys : active;
}

function normalizeRouteLabelForHrm(val) {
  const s = String(val || "").trim();
  if (!s || s.toLowerCase() === "all" || s.toLowerCase() === "all areas") return "All Areas";
  return s;
}

function buildOrderRouteOptionsHtml(order, assignedStaff) {
  const locs = getServiceLocationsForHrm();
  const orderCity = String((order && order.city) || "").trim().toLowerCase();
  const staffHub = String((assignedStaff && assignedStaff.hubName) || "").trim().toLowerCase();
  const primaryAreas = [];
  const otherAreas = [];
  locs.forEach(l => {
    let arr = [];
    try { arr = JSON.parse(l.areasJson || "[]"); } catch (e) { arr = []; }
    const isMatch = (orderCity && String(l.city || "").trim().toLowerCase() === orderCity) ||
                    (staffHub && (String(l.hubName || "").trim().toLowerCase() === staffHub || String(l.city || "").trim().toLowerCase() === staffHub));
    arr.forEach(a => {
      const clean = String(a || "").trim();
      if (!clean) return;
      if (isMatch) {
        if (!primaryAreas.includes(clean)) primaryAreas.push(clean);
      } else {
        if (!otherAreas.includes(clean)) otherAreas.push(clean);
      }
    });
  });
  const allAreas = [...primaryAreas];
  otherAreas.forEach(a => { if (!allAreas.includes(a)) allAreas.push(a); });

  const currentRoute = normalizeRouteLabelForHrm(
    (order && order.routeName) || (assignedStaff && assignedStaff.routeName) || "All Areas"
  );
  let html = `<option value="All Areas" ${currentRoute === "All Areas" ? "selected" : ""}>All Areas</option>`;
  allAreas.forEach(a => {
    html += `<option value="${escHrmHtml(a)}" ${currentRoute === a ? "selected" : ""}>${escHrmHtml(a)}</option>`;
  });
  if (currentRoute && currentRoute !== "All Areas" && !allAreas.includes(currentRoute)) {
    html += `<option value="${escHrmHtml(currentRoute)}" selected>${escHrmHtml(currentRoute)}</option>`;
  }
  return html;
}

async function assignOrderDeliveryMeta(orderId, field, value) {
  const data = getHrmData();
  const idx = (data.onlineOrders || []).findIndex(o => String(o.id) === String(orderId));
  if (idx === -1) return;
  const tickEl = document.getElementById("assignTick_" + orderId);
  if (tickEl) {
    tickEl.textContent = "⏳";
    tickEl.className = "assign-tick-badge is-saving";
    tickEl.title = "Saving to Google Sheet...";
  }
  const cleanVal = field === "routeName" ? normalizeRouteLabelForHrm(value) : value;
  data.onlineOrders[idx][field] = cleanVal;
  let matchedStaff = null;
  if (field === "deliveryBoy") {
    matchedStaff = data.staffDirectory.find(s => `${s.name} (${s.id})` === value || String(s.name) === String(value)) || null;
    data.onlineOrders[idx].deliveryBoyId = matchedStaff ? String(matchedStaff.id || "") : "";
    const staffRoute = matchedStaff && matchedStaff.routeName ? normalizeRouteLabelForHrm(matchedStaff.routeName) : "";
    if (staffRoute) {
      data.onlineOrders[idx].routeName = staffRoute;
    } else if (!data.onlineOrders[idx].routeName || String(data.onlineOrders[idx].routeName).trim().toLowerCase() === "all") {
      data.onlineOrders[idx].routeName = "All Areas";
    }
    const routeSelEl = document.getElementById("assignRouteSel_" + orderId);
    if (routeSelEl) {
      routeSelEl.innerHTML = buildOrderRouteOptionsHtml(data.onlineOrders[idx], matchedStaff);
      routeSelEl.value = normalizeRouteLabelForHrm(data.onlineOrders[idx].routeName);
    }
  } else if (data.onlineOrders[idx].deliveryBoy) {
    matchedStaff = data.staffDirectory.find(s => String(s.name) === String(data.onlineOrders[idx].deliveryBoy)) || null;
  }

  // Persist locally without triggering full-sheet race; use instant single-row Apps Script POST
  safeSetStorage("dairy_erp_data", JSON.stringify(data));
  window._adminPushLockUntil = Date.now() + 4500;

  const ord = data.onlineOrders[idx];
  const cfg = typeof getSyncConfig === "function" ? getSyncConfig() : { url: "" };
  let serverSaved = false;
  if (cfg && cfg.url) {
    try {
      const res = await fetch(cfg.url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "assignOrderRider",
          orderId: String(orderId),
          deliveryBoy: String(ord.deliveryBoy || ""),
          deliveryBoyId: String(ord.deliveryBoyId || (matchedStaff && matchedStaff.id) || ""),
          routeName: String(ord.routeName || "")
        })
      });
      const json = await res.json();
      if (json && json.status === "success") {
        serverSaved = true;
        if (json.version && typeof lastKnownAdminSheetVersion !== "undefined") {
          lastKnownAdminSheetVersion = String(json.version);
        }
      } else {
        // Fallback to full sync if older deployment lacks assignOrderRider
        if (typeof triggerAutoSync === "function") triggerAutoSync(data);
        showToast(`⚠️ Sheet assign warning: ${(json && json.message) || "retrying via full sync"}`, "⚠️");
      }
    } catch (err) {
      if (typeof triggerAutoSync === "function") triggerAutoSync(data);
    }
  }

  if (field === "deliveryBoy") {
    renderOnlineOrdersTab();
  }
  const t2 = document.getElementById("assignTick_" + orderId);
  if (t2) {
    if (ord.deliveryBoy) {
      t2.textContent = serverSaved ? "✓" : "!";
      t2.className = "assign-tick-badge " + (serverSaved ? "is-assigned" : "is-saving");
      t2.title = serverSaved ? "Assigned & Confirmed in Google Sheet" : "Saved locally — syncing...";
    } else {
      t2.textContent = "";
      t2.className = "assign-tick-badge is-empty";
    }
  }
  if (field === "deliveryBoy" && value && matchedStaff && matchedStaff.riderStatus === "Silent") {
    showToast(`⚠️ Note: ${matchedStaff.name} is in Silent (Break) mode! (Saved to Sheet)`, "🌙");
    return;
  }
  showToast(serverSaved ? `✅ Order ${orderId} assigned & synced to Rider Portal!` : `Order ${orderId} updated!`, "🚚");
}

function assignSubDeliveryMeta(subId, field, value) {
  const data = getHrmData();
  const idx = (data.subscriptions || []).findIndex(s => String(s.id) === String(subId));
  if (idx === -1) return;
  data.subscriptions[idx][field] = value;
  if (field === "deliveryBoy" && !data.subscriptions[idx].routeName) {
    const staff = data.staffDirectory.find(s => `${s.name} (${s.id})` === value || s.name === value);
    if (staff && staff.routeName) data.subscriptions[idx].routeName = staff.routeName;
  }
  saveAppData(data);
  if (field === "deliveryBoy") renderOnlineOrdersTab();
  showToast(`Subscription ${subId} route/boy updated!`, "🚚");
}

function openRouteSheetModal() {
  const boySel = document.getElementById("routeSheetBoyFilter");
  const boys = getDeliveryBoysList();
  if (boySel) {
    boySel.innerHTML = '<option value="all">All Delivery Boys</option>' +
      boys.map(b => `<option value="${escHrmHtml(b.name)}">${escHrmHtml(b.name)} (${escHrmHtml(b.id)})</option>`).join("");
  }
  renderRouteSheetPreview();
  document.getElementById("routeDeliverySheetModal").classList.add("open");
}

function closeRouteSheetModal() {
  document.getElementById("routeDeliverySheetModal").classList.remove("open");
}

function getFilteredRouteOrders() {
  const data = getHrmData();
  const boyFilter = document.getElementById("routeSheetBoyFilter")?.value || "all";
  const routeFilter = (document.getElementById("routeSheetRouteFilter")?.value || "").trim().toLowerCase();
  const slotFilter = document.getElementById("routeSheetSlotFilter")?.value || "all";

  return (data.onlineOrders || []).filter(o => {
    if (o.status === "Cancelled") return false;
    if (boyFilter !== "all" && !String(o.deliveryBoy || "").includes(boyFilter)) return false;
    if (routeFilter && !String(o.routeName || "").toLowerCase().includes(routeFilter)) return false;
    if (slotFilter !== "all" && !String(o.slot || "").toLowerCase().includes(slotFilter.toLowerCase())) return false;
    return true;
  });
}

function renderRouteSheetPreview() {
  const orders = getFilteredRouteOrders();
  const brand = getActiveAdminBrandMeta();
  const boyFilter = document.getElementById("routeSheetBoyFilter")?.value || "all";
  const routeFilter = (document.getElementById("routeSheetRouteFilter")?.value || "").trim();

  let codPending = 0, codCollected = 0;
  orders.forEach(o => {
    const isCod = String(o.paymentMode || "").toLowerCase().includes("cod") || String(o.paymentMode || "").toLowerCase().includes("cash");
    if (isCod) {
      const amt = parseFloat(o.total) || 0;
      if (o.status === "Delivered") codCollected += amt;
      else codPending += amt;
    }
  });

  const rowsHtml = orders.length === 0
    ? '<tr><td colspan="7" style="text-align:center;color:#64748b;padding:20px;">No matching orders for this route/delivery boy.</td></tr>'
    : orders.map((o, idx) => {
        let items = [];
        try { items = typeof o.itemsJson === "string" ? JSON.parse(o.itemsJson) : (o.itemsJson || []); } catch (e) {}
        const itemsText = items.map(it => `${it.name} x${it.qty}`).join(", ") || "-";
        const isCod = String(o.paymentMode || "").toLowerCase().includes("cod") || String(o.paymentMode || "").toLowerCase().includes("cash");
        return `
          <tr>
            <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0;">${idx + 1}</td>
            <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0;"><strong>${escHrmHtml(o.id)}</strong><br><small>${escHrmHtml(o.routeName || "-")}</small></td>
            <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0;"><strong>${escHrmHtml(o.buyerName)}</strong><br><small>${escHrmHtml(o.buyerPhone)}</small></td>
            <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0;"><small>${escHrmHtml(o.address || "-")}</small></td>
            <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0;"><small>${escHrmHtml(itemsText)}</small></td>
            <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:700; color:${isCod ? "#dc2626" : "#059669"};">${isCod ? `₹${parseFloat(o.total || 0).toFixed(0)} COD` : "PAID"}</td>
            <td style="padding:7px 6px; border-bottom:1px solid #e2e8f0;">${escHrmHtml(o.status || "Pending")}</td>
          </tr>
        `;
      }).join("");

  const html = `
    <div style="border-bottom:2px solid #1e3a8a; padding-bottom:10px; margin-bottom:12px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <div>
        <div style="font-size:1.1rem; font-weight:800; color:#1e3a8a;">🚚 ${escHrmHtml(brand.title || "Dairy Mitra ERP")} — Route Delivery Sheet</div>
        <div style="font-size:0.8rem; color:#475569;">Delivery Boy: <strong>${escHrmHtml(boyFilter === "all" ? "All Boys" : boyFilter)}</strong> • Route: <strong>${escHrmHtml(routeFilter || "All Routes")}</strong></div>
      </div>
      <div style="text-align:right; font-size:0.8rem;">
        <div>Date: <strong>${new Date().toISOString().slice(0, 10)}</strong></div>
        <div>Total Stops: <strong>${orders.length}</strong></div>
      </div>
    </div>
    <div style="display:flex; gap:12px; flex-wrap:wrap; margin-bottom:12px; font-size:0.84rem;">
      <div style="background:#fef2f2; border:1px solid #fecaca; padding:8px 12px; border-radius:8px;">💵 COD To Collect: <strong style="color:#dc2626;">₹${codPending.toFixed(2)}</strong></div>
      <div style="background:#f0fdf4; border:1px solid #bbf7d0; padding:8px 12px; border-radius:8px;">✅ COD Collected (Delivered): <strong style="color:#059669;">₹${codCollected.toFixed(2)}</strong></div>
    </div>
    <table style="width:100%; border-collapse:collapse; font-size:0.82rem;">
      <thead>
        <tr style="background:#f1f5f9;">
          <th style="padding:7px 6px; text-align:left;">#</th>
          <th style="padding:7px 6px; text-align:left;">Order / Route</th>
          <th style="padding:7px 6px; text-align:left;">Customer</th>
          <th style="padding:7px 6px; text-align:left;">Address</th>
          <th style="padding:7px 6px; text-align:left;">Items</th>
          <th style="padding:7px 6px; text-align:right;">COD Collect</th>
          <th style="padding:7px 6px; text-align:left;">Status</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;

  document.getElementById("routeSheetPreviewContent").innerHTML = html;
  document.getElementById("routeSheetPrintArea").innerHTML = html;
}

function printRouteSheetNow() {
  document.body.classList.add("printing-route-sheet");
  window.print();
  setTimeout(() => document.body.classList.remove("printing-route-sheet"), 400);
}

function sendRouteSheetWhatsApp() {
  const orders = getFilteredRouteOrders();
  const boyName = document.getElementById("routeSheetBoyFilter")?.value || "all";
  const staff = getHrmData().staffDirectory.find(s => s.name === boyName);
  let codTot = 0;
  const lines = orders.map((o, i) => {
    const isCod = String(o.paymentMode || "").toLowerCase().includes("cod") || String(o.paymentMode || "").toLowerCase().includes("cash");
    if (isCod && o.status !== "Delivered") codTot += (parseFloat(o.total) || 0);
    return `${i + 1}. ${o.buyerName} (${o.buyerPhone}) - ${o.address} [${isCod ? `COD ₹${o.total}` : "PAID"}]`;
  });
  const text = encodeURIComponent(
    `*🚚 Delivery Route Sheet (${new Date().toISOString().slice(0, 10)})*\n` +
    `Boy: ${boyName === "all" ? "All" : boyName} | Stops: ${orders.length}\n` +
    `Total COD To Collect: ₹${codTot.toFixed(0)}\n\n` +
    (lines.join("\n") || "No orders.")
  );
  const phone = String(staff?.phone || "").replace(/\D/g, "");
  const waPhone = phone.length === 10 ? ("91" + phone) : phone;
  window.open(`https://wa.me/${waPhone}?text=${text}`, "_blank", "noopener,noreferrer");
}

// ----------------------------------------------------------------------------
// 6. HOOK INTO ONLINE ORDERS & SUBSCRIPTIONS TABLES
// ----------------------------------------------------------------------------
const _v24RenderOnlineOrdersTab = renderOnlineOrdersTab;
renderOnlineOrdersTab = function() {
  _v24RenderOnlineOrdersTab();
  const data = getHrmData();
  const boys = getDeliveryBoysList();
  const boyFilterVal = document.getElementById("deliveryBoyFilter")?.value || "all";

  // Populate Delivery Boy filter dropdown in Online Orders
  const boyFilterEl = document.getElementById("deliveryBoyFilter");
  if (boyFilterEl) {
    const prev = boyFilterEl.value;
    boyFilterEl.innerHTML = '<option value="all">All Delivery Boys</option>' +
      boys.map(b => `<option value="${escHrmHtml(b.name)}">${escHrmHtml(b.name)}</option>`).join("");
    if (prev) boyFilterEl.value = prev;
  }

  // Add Delivery Boy & Route selector inside Online Orders table
  const tbody = document.getElementById("onlineOrdersTbody");
  if (tbody) {
    tbody.querySelectorAll("tr").forEach(tr => {
      const sel = tr.querySelector("select[onchange^='updateOnlineOrderStatus']");
      if (!sel) return;
      const m = sel.getAttribute("onchange").match(/updateOnlineOrderStatus\('([^']+)'/);
      if (!m) return;
      const oid = m[1];
      const order = (data.onlineOrders || []).find(o => String(o.id) === String(oid));
      if (!order) return;

      if (boyFilterVal !== "all" && !String(order.deliveryBoy || "").includes(boyFilterVal)) {
        tr.style.display = "none";
      }

      if (tr.cells[4] && !tr.cells[4].querySelector(".route-assign-box")) {
        const box = document.createElement("div");
        box.className = "route-assign-box";
        box.style.cssText = "margin-top:6px; display:flex; gap:4px; flex-wrap:wrap;";
        const boyOpts = '<option value="">-- Boy --</option>' +
          boys.map(b => `<option value="${escHrmHtml(b.name)}" ${String(order.deliveryBoy||"")===b.name?"selected":""}>${b.riderStatus==="Silent"?"🌙 ":"🟢 "}${escHrmHtml(b.name)}${b.riderStatus==="Silent"?" (Silent)":""}</option>`).join("");
        const hasBoy = Boolean(String(order.deliveryBoy || "").trim());
        const assignedObj = hasBoy ? boys.find(b => String(b.name) === String(order.deliveryBoy)) : null;
        const isSilentAssigned = Boolean(assignedObj && assignedObj.riderStatus === "Silent");
        const tickCls = hasBoy ? (isSilentAssigned ? "assign-tick-badge is-silent" : "assign-tick-badge is-assigned") : "assign-tick-badge is-empty";
        const tickTitle = hasBoy ? (isSilentAssigned ? "Assigned (Rider in Silent mode)" : "Assigned & Saved") : "Not assigned yet";
        const tickText = hasBoy ? "✓" : "";
        box.style.cssText = "margin-top:6px; display:flex; gap:4px; flex-wrap:wrap; align-items:center;";
        const routeOptsHtml = buildOrderRouteOptionsHtml(order, assignedObj);
        box.innerHTML = `
          <select class="form-control" style="padding:2px 6px;font-size:0.75rem;width:auto;min-width:95px;" onchange="assignOrderDeliveryMeta('${escHrmHtml(oid)}','deliveryBoy',this.value)">${boyOpts}</select>
          <select id="assignRouteSel_${escHrmHtml(oid)}" class="form-control" style="padding:2px 6px;font-size:0.75rem;width:auto;min-width:105px;max-width:140px;" title="Assigned Area / Route (Service_Locations)" onchange="assignOrderDeliveryMeta('${escHrmHtml(oid)}','routeName',this.value)">${routeOptsHtml}</select>
          <span id="assignTick_${escHrmHtml(oid)}" class="${tickCls}" title="${escHrmHtml(tickTitle)}">${tickText}</span>
        `;
        tr.cells[4].appendChild(box);
      }
    });
  }

  // Add Delivery Boy & Route selector inside Subscriptions table
  const subTbody = document.getElementById("onlineSubsTbody");
  if (subTbody) {
    subTbody.querySelectorAll("tr").forEach(tr => {
      const btn = tr.querySelector("button[onclick^='toggleSubscriptionStatus']");
      if (!btn) return;
      const m = btn.getAttribute("onclick").match(/toggleSubscriptionStatus\('([^']+)'/);
      if (!m) return;
      const sid = m[1];
      const sub = (data.subscriptions || []).find(s => String(s.id) === String(sid));
      if (!sub || !tr.cells[4] || tr.cells[4].querySelector(".route-assign-box")) return;

      const box = document.createElement("div");
      box.className = "route-assign-box";
      box.style.cssText = "margin-top:6px; display:flex; gap:4px; flex-wrap:wrap;";
      const boyOpts = '<option value="">-- Boy --</option>' +
        boys.map(b => `<option value="${escHrmHtml(b.name)}" ${String(sub.deliveryBoy||"")===b.name?"selected":""}>${escHrmHtml(b.name)}</option>`).join("");
      box.innerHTML = `
        <select class="form-control" style="padding:2px 6px;font-size:0.75rem;width:auto;min-width:95px;" onchange="assignSubDeliveryMeta('${escHrmHtml(sid)}','deliveryBoy',this.value)">${boyOpts}</select>
        <input type="text" class="form-control" style="padding:2px 6px;font-size:0.75rem;width:95px;" placeholder="Route..." value="${escHrmHtml(sub.routeName || "")}" onchange="assignSubDeliveryMeta('${escHrmHtml(sid)}','routeName',this.value)">
      `;
      tr.cells[4].appendChild(box);
    });
  }
};

// Also carry deliveryBoy & routeName when generating today's subscription dispatch
const _v24GenSubDispatch = generateTodaysSubscriptionDispatch;
generateTodaysSubscriptionDispatch = function() {
  const beforeLen = (getAppData().onlineOrders || []).length;
  _v24GenSubDispatch();
  const data = getAppData();
  const addedCount = (data.onlineOrders || []).length - beforeLen;
  if (addedCount > 0) {
    let changed = false;
    for (let i = 0; i < addedCount; i++) {
      const o = data.onlineOrders[i];
      const sub = (data.subscriptions || []).find(s => String(o.id).startsWith(`SUB-${s.id}-`));
      if (sub && (sub.deliveryBoy || sub.routeName)) {
        o.deliveryBoy = sub.deliveryBoy || "";
        o.routeName = sub.routeName || "";
        changed = true;
      }
    }
    if (changed) {
      saveAppData(data);
      renderOnlineOrdersTab();
    }
  }
};

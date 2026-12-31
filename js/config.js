// ============================================================================
// SHARED CONFIG & HELPERS (Used by both index.html Admin & shop.html Buyer)
// ============================================================================
const DEFAULT_GS_URL = "https://script.google.com/macros/s/AKfycbxYnHpg8AegMEsFMzZFYCjc1YKs8DqHesLY6S3gnG6N6w5KHZLskt19Wg4Q-C66OpaC/exec";
// V31.26.2: Central Fastgrow Master Registry Web App URL (paste Master_Code_gs_v31.26.2.txt deployment URL here)
const DEFAULT_MASTER_GS_URL = "";
function getMasterGsUrl() {
  try {
    const saved = localStorage.getItem("fastgrow_master_gs_url");
    if (saved && saved.trim()) return saved.trim();
  } catch (e) {}
  return (typeof DEFAULT_MASTER_GS_URL === "string" && DEFAULT_MASTER_GS_URL.trim()) ? DEFAULT_MASTER_GS_URL.trim() : "";
}

// --- SAFE STORAGE & MODAL HELPERS ---
    function safeGetStorage(key, fallback = null) {
      try {
        return localStorage.getItem(key);
      } catch (e) {
        return fallback;
      }
    }
    function safeSetStorage(key, val) {
      try {
        localStorage.setItem(key, val);
      } catch (e) {}
    }

    let confirmResolver = null;
    function showConfirmModal(msg, isAlertOnly = false) {
      return new Promise(resolve => {
        confirmResolver = resolve;
        const lang = getCurrentLang();
        document.getElementById("confirmModalTitle").innerText = lang === 'en' ? (isAlertOnly ? "Notice" : "Please Confirm") : (isAlertOnly ? "सूचना" : "पुष्टि करें");
        document.getElementById("confirmModalMsg").innerText = msg;
        document.getElementById("confirmCancelBtn").style.display = isAlertOnly ? "none" : "inline-flex";
        document.getElementById("confirmCancelBtn").innerText = lang === 'en' ? "Cancel" : "रद्द करें";
        document.getElementById("confirmOkBtn").innerText = lang === 'en' ? "OK" : "ठीक है";
        document.getElementById("confirmModal").classList.add("open");
      });
    }
    function resolveConfirm(val) {
      document.getElementById("confirmModal").classList.remove("open");
      if (confirmResolver) {
        confirmResolver(val);
        confirmResolver = null;
      }
    }

    
    // --- BILINGUAL DATA TRANSLATION MAP (FRONTEND & BACKEND SYNC) ---
    const dataTranslations = {
      // Members
      "रामेश्वर चौधरी": "Rameshwar Choudhary",
      "मुकेश जाट": "Mukesh Jat",
      "सुनीता देवी": "Sunita Devi",
      "कन्हैया लाल शर्मा": "Kanhaiya Lal Sharma",
      "बलवीर सिंह": "Balveer Singh",
      "श्यामपुरा": "Shyampura",
      "हरिपुरा": "Haripura",
      "गोविंदगढ़": "Govindgarh",
      "रामपुर": "Rampur",
      // Products
      "ताज़ा गाय का दूध (Cow Milk)": "Fresh Cow Milk",
      "ताज़ा भैंस का दूध (Buff Milk)": "Fresh Buffalo Milk",
      "देसी घी (Desi Cow Ghee)": "Desi Cow Ghee",
      "ताज़ा पनीर (Fresh Paneer)": "Fresh Paneer",
      "मीठा / सादा दही (Curd/Dahi)": "Sweet / Plain Curd (Dahi)",
      "मसाला छाछ (Butter Milk)": "Masala Buttermilk (Chaas)",
      "शुद्ध मावा / खोया (Khoya)": "Pure Mawa / Khoya",
      // Customers
      "होटल राज पैलेस": "Hotel Raj Palace",
      "दिनेश स्वीट्स": "Dinesh Sweets",
      "स्थानीय ग्राहक": "Walk-in Customer",
      "शर्मा कैफ़े": "Sharma Cafe",
      // Shifts, Milk Types, Payments, Categories, Units
      "Morning (सुबह)": "Morning",
      "Evening (शाम)": "Evening",
      "Cow (गाय)": "Cow",
      "Buffalo (भैंस)": "Buffalo",
      "नकद (Cash)": "Cash",
      "ऑनलाइन UPI": "Online UPI",
      "उधार (Credit / Member Account)": "Credit (Member Account)",
      "Cow & Buffalo": "Cow & Buffalo",
      "Cow Only": "Cow Only",
      "Buffalo Only": "Buffalo Only",
      "Ltr": "Ltr",
      "Kg": "Kg",
      "उपलब्ध नहीं": "Not Available"
    };

    const reverseTranslations = {};
    Object.keys(dataTranslations).forEach(hiKey => {
      const enVal = dataTranslations[hiKey];
      // Clean Hindi display for composite strings
      let cleanHi = hiKey
        .replace(" (Cow Milk)", "").replace(" (Buff Milk)", "").replace(" (Desi Cow Ghee)", "")
        .replace(" (Fresh Paneer)", "").replace(" (Curd/Dahi)", "").replace(" (Butter Milk)", "")
        .replace(" (Khoya)", "");
      reverseTranslations[enVal] = cleanHi;
    });

    function trData(val) {
      if (val === null || val === undefined) return "";
      const str = String(val);
      const lang = getCurrentLang();
      if (lang === "en") {
        return dataTranslations[str] || str;
      } else {
        if (reverseTranslations[str]) return reverseTranslations[str];
        // Strip English parens in Hindi mode for cleaner Hindi UI
        return str
          .replace("Morning (सुबह)", "सुबह")
          .replace("Evening (शाम)", "शाम")
          .replace("Cow (गाय)", "गाय")
          .replace("Buffalo (भैंस)", "भैंस")
          .replace("Cow & Buffalo", "गाय व भैंस")
          .replace("Cow Only", "केवल गाय")
          .replace("Buffalo Only", "केवल भैंस")
          .replace(" (Cow Milk)", "").replace(" (Buff Milk)", "").replace(" (Desi Cow Ghee)", "")
          .replace(" (Fresh Paneer)", "").replace(" (Curd/Dahi)", "").replace(" (Butter Milk)", "")
          .replace(" (Khoya)", "");
      }
    }

// --- GOOGLE SHEET AUTO-SYNC ENGINE ---
    const APPS_SCRIPT_CODE = `// ============================================================================
// DAIRY MITRA ERP & BUYER PORTAL (V31.26.2 - ERP Sheet Control Lock/Unlock Menu + Strong SHA-256 Passcode + 5-Try/15-Min Lockout + Security_Audit_Log + 3-Way Live Status Sync + Cancel on Not Received + Auto Header Lock/Unlock/Re-Lock + Delivery Boy Portal + LH-SALES Delivered Revenue Rule + ProductSales/OnlineOrders Audit Columns + Automated Member/Ledger Audit Columns + Safe Editor Guards + Auto Header Setup + COD Cash Deposit + Saved GPS + Gmail OTP)
// Google Sheet: https://docs.google.com/spreadsheets/d/1cJVSsJ-kX-FJa1OjajIslq5-Nktr-jMwNA3EXXpJ_Q0/edit?gid=636360224#gid=636360224
//
// Cashfree Setup (One-Time):
// 1. Open Apps Script -> Project Settings (Gear icon) -> Script Properties -> Add:
//      CF_APP_ID     = &lt;Your Cashfree App ID&gt;
//      CF_SECRET_KEY = &lt;Your Cashfree Secret Key&gt;
//      CF_MODE       = sandbox   (change to "production" when live)
// 2. Paste this code, Save (Ctrl+S), run "authorizeCashfreePermissions" & "authorizeDriveAndMailPermissions" once
//    once to approve UrlFetchApp ("Connect to an external service").
// 3. Deploy -> Manage deployments -> Edit -> New version -> Deploy (Execute as: Me, Anyone).
// ============================================================================

var SHEET_HEADERS = {
  members: ["id", "name", "phone", "village", "milkType", "bank", "parentLedgerId", "closingBalance", "createdAt", "updatedAt"],
  milkCollections: ["id", "date", "shift", "memberId", "milkType", "qty", "fat", "snf", "rate", "total", "pdfUrl"],
  productSales: ["id", "date", "customer", "customerPhone", "customerEmail", "buyerId", "productId", "productName", "qty", "rate", "total", "payment", "parentLedgerId", "mode", "closingBalance", "updatedAt", "pdfUrl"],
  salesItems: ["id", "Catagory", "productName", "Unit_KG_ML", "qty", "Sale_rate", "Description", "Image_URL", "In_Stock"],
  memberPayments: ["id", "memberId", "date", "amount", "paymentMode", "accountId"],
  buyers: ["id", "name", "phone", "email", "pin", "addressesJson", "allowKhata", "khataPaid", "walletBalance", "creditLimit", "city", "area", "pincode", "createdAt"],
  onlineOrders: ["id", "date", "deliveryDate", "time", "buyerId", "buyerName", "buyerPhone", "city", "area", "pincode", "itemsJson", "subtotal", "discount", "deliveryFee", "total", "couponCode", "slot", "paymentMode", "utrNote", "address", "gpsLink", "status", "stockDeducted", "accountSynced", "walletDeducted", "orderSource", "deliveryBoy", "deliveryBoyId", "routeName", "deliveryStage", "codCollected", "notReceivedReason", "deliveryNote", "deliveredAt", "depositId", "deliveryMailSent", "orderMailSent", "createdAt", "parentLedgerId", "closingBalance", "updatedAt"],
  subscriptions: ["id", "buyerId", "buyerName", "buyerPhone", "city", "area", "pincode", "productId", "productName", "unit", "qty", "rate", "frequency", "skipSundays", "customDaysJson", "overridesJson", "startDate", "slot", "address", "gpsLink", "pausedDatesJson", "status", "billingType", "planDays", "discountPct", "prepaidTotal", "paymentMode", "utrNote", "deliveryBoy", "routeName", "createdAt"],
  ledgerHeads: ["id", "name", "group", "accountType", "openingBalance", "accountNo", "parentLedgerId", "isDefault", "closingBalance", "createdAt", "updatedAt"],
  journalEntries: ["id", "autoRef", "date", "voucherNo", "type", "ledgerId", "ledgerName", "accountId", "accountName", "amount", "party", "narration", "staffId"],
  staffDirectory: ["id", "name", "phone", "role", "shift", "parentLedgerId", "salaryType", "basicSalary", "joiningDate", "bankUpi", "pfApplicable", "pfPct", "uanNo", "esicApplicable", "esicPct", "esicNo", "hubName", "routeName", "status", "dpin", "riderStatus", "codLedgerId"],
  staffAttendance: ["id", "date", "staffId", "status", "overtimeHours", "note"],
  staffPayroll: ["id", "recordType", "month", "date", "staffId", "staffName", "presentDays", "halfDays", "absentDays", "paidLeaves", "overtimeHours", "overtimePay", "bonus", "grossEarned", "pfAmount", "esicAmount", "advanceDeducted", "netAmount", "paymentMode", "accountId", "note"],
  supportTickets: ["id", "buyerId", "buyerName", "buyerPhone", "orderId", "subject", "description", "attachmentJpg", "messagesJson", "status", "lastReplyBy", "adminRepliedAt", "closedAt", "reopenCount", "rating", "creditIssued", "createdAt", "updatedAt"],
  riderCashDeposits: ["id", "date", "time", "riderId", "riderName", "riderPhone", "amount", "orderIdsJson", "status", "verifiedBy", "verifiedAt", "journalRef", "note", "parentLedgerId", "codLedgerId", "closingBalance"],
  securityAuditLog: ["timestamp", "actorRole", "actorId", "actorName", "action", "status", "detail"],
  serviceLocations: ["id", "state", "city", "areasJson", "pincodesJson", "hubName", "cutoffTime", "deliveryFee", "status", "updatedAt"],
  deliveryCalendar: ["id", "date", "subscriptionId", "buyerId", "buyerName", "buyerPhone", "city", "area", "productId", "productName", "plannedQty", "overrideQty", "effectiveQty", "rate", "amount", "paymentMode", "status", "orderId", "deliveryBoy", "note", "updatedAt"],
  storeHolidays: ["id", "date", "city", "title", "status", "createdAt"],
  walletTransactions: ["id", "date", "time", "buyerId", "buyerName", "buyerPhone", "type", "amount", "balanceAfter", "refId", "mode", "note", "createdAt"],
  companyProfile: ["key", "value"],
  companyLeads: ["id", "date", "name", "phone", "biz", "plan", "msg", "status"]
};

// Run this function once in the editor to trigger UrlFetchApp authorization
function authorizeCashfreePermissions() {
  var res = UrlFetchApp.fetch("https://sandbox.cashfree.com/pg", { muteHttpExceptions: true });
  Logger.log("Cashfree endpoint reachable. HTTP " + res.getResponseCode());
}

// Run this function once in the editor to authorize MailApp (Gmail OTP & PDF Receipt emails)
function authorizeMailPermissions() {
  var quota = MailApp.getRemainingDailyQuota();
  Logger.log("MailApp authorized. Remaining daily email quota: " + quota);
}

// V31.26.2: Run this function once in the editor to authorize BOTH Google Drive (Dairy_Mitra_Slips PDFs) & Gmail (MailApp)
function authorizeDriveAndMailPermissions() {
  var quota = MailApp.getRemainingDailyQuota();
  var folder = getOrCreateSlipFolder_();
  Logger.log("Drive & Mail authorized! Folder: " + folder.getName() + " (" + folder.getId() + ") | MailApp quota: " + quota);
}

// ============================================================================
// V31.04: AUTO HEADER LOCK / UNLOCK / RE-LOCK HELPERS
// (Protects Row 1 headers & freezes Row 1 on all tabs. Code.gs auto-unlocks
// before adding any new header column, then immediately re-locks it.)
// ============================================================================
var HEADER_LOCK_DESC = "LOCKED_ERP_HEADER";
var FULL_SHEET_LOCK_DESC = "LOCKED_ERP_FULL_SHEET";
var DEFAULT_ADMIN_SHA256 = "SHA256:b388cb95df5d049f6da200a115b8ad7fb9499fe04a2a1ddc811e3a96bf86054a";
var SEC_MAX_ATTEMPTS = 5;
var SEC_LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

// ============================================================================
// V31.26.0: GOOGLE SHEET CUSTOM MENU — 🔐 ERP Sheet Control
// ============================================================================
function onOpen(e) {
  try {
    var ui = SpreadsheetApp.getUi();
    ui.createMenu("🔐 ERP Sheet Control")
      .addItem("⚙️ Sync All Headers + 🔒 Lock All (Strict — Owner Only)", "menuSyncAndLockAllStrict")
      .addItem("⚙️ Sync All Headers + ⚠️ Lock All (Warning Mode)", "menuSyncAndLockAllWarning")
      .addItem("🔒 Lock Only Row 1 Headers", "menuLockOnlyHeaders")
      .addItem("🔓 Unlock All Tabs (Full + Headers)", "menuUnlockAllTabsAndHeaders")
      .addSeparator()
      .addItem("🧹 Preview Legacy COD Duplicates (Dry Run)", "menuPreviewLegacyCodDuplicates")
      .addItem("🧹 Clean Legacy COD Duplicates (Auto-Backup)", "menuCleanLegacyCodDuplicatesWithBackup")
      .addToUi();
  } catch (err) {
    Logger.log("onOpen menu skipped: " + err);
  }
}

function showSheetAlertSafe_(title, message) {
  try {
    var ui = SpreadsheetApp.getUi();
    ui.alert(title, message, ui.ButtonSet.OK);
  } catch (err) {
    Logger.log(title + ": " + message);
  }
}

function getCurrentSheetActorEmail_() {
  try {
    var email = Session.getActiveUser().getEmail();
    return email || "Sheet Owner";
  } catch (err) {
    return "Sheet Owner";
  }
}

function unlockFullSheet_(sheet) {
  if (!sheet) return;
  try {
    var protections = sheet.getProtections(SpreadsheetApp.ProtectionType.SHEET);
    for (var i = 0; i < protections.length; i++) {
      if (protections[i].getDescription() === FULL_SHEET_LOCK_DESC) {
        protections[i].remove();
      }
    }
  } catch (err) {
    Logger.log("unlockFullSheet_ skipped on " + sheet.getName() + ": " + err);
  }
}

function lockFullSheet_(sheet, strictMode) {
  if (!sheet) return;
  try {
    sheet.setFrozenRows(1);
    unlockFullSheet_(sheet);
    var protection = sheet.protect().setDescription(FULL_SHEET_LOCK_DESC);
    if (strictMode === true) {
      protection.setWarningOnly(false);
      var editors = protection.getEditors();
      if (editors && editors.length) {
        protection.removeEditors(editors);
      }
      if (protection.canDomainEdit()) {
        protection.setDomainEdit(false);
      }
    } else {
      protection.setWarningOnly(true);
    }
  } catch (err) {
    Logger.log("lockFullSheet_ skipped on " + sheet.getName() + ": " + err);
  }
}

function lockAllTabsFull(strictMode) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  var strict = (strictMode === true);
  sheets.forEach(function(sheet) {
    lockSheetHeader_(sheet, strict);
    lockFullSheet_(sheet, strict);
  });
  var modeLabel = strict ? "Strict Owner-Only" : "Warning Mode";
  appendSecurityAuditLog_(ss, "ADMIN", "SHEET_MENU", getCurrentSheetActorEmail_(), strict ? "SHEET_LOCK_STRICT" : "SHEET_LOCK_WARNING", "SUCCESS", "Locked " + sheets.length + " tabs (" + modeLabel + ")");
  Logger.log("Locked all " + sheets.length + " tabs (" + modeLabel + ").");
  return { status: "success", count: sheets.length, mode: modeLabel };
}

function unlockAllTabsAndHeaders() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  sheets.forEach(function(sheet) {
    unlockFullSheet_(sheet);
    unlockSheetHeader_(sheet);
  });
  appendSecurityAuditLog_(ss, "ADMIN", "SHEET_MENU", getCurrentSheetActorEmail_(), "SHEET_UNLOCK_ALL", "SUCCESS", "Unlocked full-sheet + header protections on " + sheets.length + " tabs");
  Logger.log("Unlocked full + header locks on " + sheets.length + " tabs.");
  return { status: "success", count: sheets.length };
}

function menuSyncAndLockAllStrict() {
  setupAllSheetHeaders();
  var res = lockAllTabsFull(true);
  showSheetAlertSafe_(
    "🔐 ERP Sheet Control",
    "✅ Synced all headers & applied STRICT Owner-Only lock on " + res.count + " tabs.\\n\\nApps Script Web App sync will continue working smoothly."
  );
  return res;
}

function menuSyncAndLockAllWarning() {
  setupAllSheetHeaders();
  var res = lockAllTabsFull(false);
  showSheetAlertSafe_(
    "🔐 ERP Sheet Control",
    "✅ Synced all headers & applied WARNING MODE lock on " + res.count + " tabs.\\n\\nManual edits will now show a confirmation warning."
  );
  return res;
}

function menuLockOnlyHeaders() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  sheets.forEach(function(sheet) {
    unlockFullSheet_(sheet);
    lockSheetHeader_(sheet, false);
  });
  appendSecurityAuditLog_(ss, "ADMIN", "SHEET_MENU", getCurrentSheetActorEmail_(), "SHEET_LOCK_HEADERS_ONLY", "SUCCESS", "Locked Row 1 headers on " + sheets.length + " tabs (data rows unlocked)");
  showSheetAlertSafe_(
    "🔐 ERP Sheet Control",
    "🔒 Locked Row 1 Headers on " + sheets.length + " tabs (full-sheet locks removed)."
  );
  return { status: "success", count: sheets.length };
}

function menuUnlockAllTabsAndHeaders() {
  var res = unlockAllTabsAndHeaders();
  showSheetAlertSafe_(
    "🔐 ERP Sheet Control",
    "🔓 Unlocked ALL " + res.count + " tabs (both Full-Sheet and Row 1 Header protections removed)."
  );
  return res;
}

function previewLegacyCodDuplicates() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var orders = sheetToObjects(ss.getSheetByName("Online_Orders"));
  var jeSheet = ss.getSheetByName("Journal_Entries");
  if (!jeSheet || jeSheet.getLastRow() < 2) {
    return { status: "success", duplicateCount: 0, matches: [] };
  }
  var codOrderIds = [];
  orders.forEach(function(o) {
    if (!o || !o.id) return;
    var pm = String(o.paymentMode || o.paymentMethod || "").toLowerCase();
    if (pm.indexOf("cod") >= 0 || pm.indexOf("cash on delivery") >= 0) {
      codOrderIds.push(String(o.id).trim());
    }
  });
  var data = jeSheet.getDataRange().getValues();
  var headers = data[0].map(function(h) { return String(h || "").trim(); });
  var autoRefCol = headers.indexOf("autoRef");
  var vchCol = headers.indexOf("voucherNo");
  var accCol = headers.indexOf("accountId");
  var amtCol = headers.indexOf("amount");
  var idCol = headers.indexOf("id");
  var matches = [];
  for (var r = 1; r < data.length; r++) {
    var aRef = autoRefCol >= 0 ? String(data[r][autoRefCol] || "").trim() : "";
    var vch = vchCol >= 0 ? String(data[r][vchCol] || "").trim() : "";
    var acc = accCol >= 0 ? String(data[r][accCol] || "").trim() : "";
    for (var i = 0; i < codOrderIds.length; i++) {
      var oid = codOrderIds[i];
      if (aRef === ("ONLINE-" + oid) || (vch === ("AUTO-" + oid.slice(-4)) && acc === "ACC-CASH")) {
        matches.push({
          row: r + 1,
          id: idCol >= 0 ? String(data[r][idCol] || "") : "",
          orderId: oid,
          autoRef: aRef,
          voucherNo: vch,
          amount: amtCol >= 0 ? (parseFloat(data[r][amtCol]) || 0) : 0
        });
        break;
      }
    }
  }
  return { status: "success", duplicateCount: matches.length, matches: matches };
}

function menuPreviewLegacyCodDuplicates() {
  var res = previewLegacyCodDuplicates();
  if (res.duplicateCount === 0) {
    showSheetAlertSafe_("🧹 Preview Legacy COD Duplicates", "✅ No legacy COD duplicate rows found in Journal_Entries.");
  } else {
    var sample = res.matches.slice(0, 8).map(function(m) {
      return "• Row " + m.row + " | " + (m.autoRef || m.voucherNo) + " | ₹" + m.amount;
    }).join("\\n");
    showSheetAlertSafe_(
      "🧹 Preview Legacy COD Duplicates (Dry Run)",
      "Found " + res.duplicateCount + " legacy COD duplicate row(s) in Journal_Entries:\\n\\n" + sample + (res.duplicateCount > 8 ? "\\n...and " + (res.duplicateCount - 8) + " more." : "") + "\\n\\nNo rows were deleted. Use 'Clean Legacy COD Duplicates (Auto-Backup)' to clean safely."
    );
  }
  return res;
}

function cleanLegacyCodDuplicatesWithBackup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var preview = previewLegacyCodDuplicates();
  if (preview.duplicateCount === 0) {
    return { status: "success", deletedCount: 0, backupSheetName: "" };
  }
  var jeSheet = ss.getSheetByName("Journal_Entries");
  var tz = Session.getScriptTimeZone() || "Asia/Kolkata";
  var stamp = Utilities.formatDate(new Date(), tz, "yyyyMMdd_HHmm");
  var backupName = "Journal_Backup_" + stamp;
  var backupCopy = jeSheet.copyTo(ss);
  backupCopy.setName(backupName);
  var cleanRes = cleanupLegacyCodDuplicates();
  appendSecurityAuditLog_(ss, "ADMIN", "SHEET_MENU", getCurrentSheetActorEmail_(), "COD_DUPLICATES_CLEANED", "SUCCESS", "Deleted " + cleanRes.deletedCount + " duplicate rows; backup=" + backupName);
  return { status: "success", deletedCount: cleanRes.deletedCount, backupSheetName: backupName };
}

function menuCleanLegacyCodDuplicatesWithBackup() {
  var res = cleanLegacyCodDuplicatesWithBackup();
  if (res.deletedCount === 0) {
    showSheetAlertSafe_("🧹 Clean Legacy COD Duplicates", "✅ Journal_Entries is already clean. No duplicates found.");
  } else {
    showSheetAlertSafe_(
      "🧹 Clean Legacy COD Duplicates",
      "✅ Removed " + res.deletedCount + " legacy COD duplicate row(s).\\n\\n🛡️ Full backup saved to tab: " + res.backupSheetName
    );
  }
  return res;
}

// ============================================================================
// V31.26.0: SHA-256 PASSCODE, 5-TRY / 15-MIN LOCKOUT & SECURITY_AUDIT_LOG
// ============================================================================
function computeSha256Hex_(text) {
  var rawBytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(text || ""), Utilities.Charset.UTF_8);
  var hex = [];
  for (var i = 0; i < rawBytes.length; i++) {
    var b = rawBytes[i];
    if (b < 0) b += 256;
    var h = b.toString(16);
    hex.push(h.length === 1 ? "0" + h : h);
  }
  return hex.join("");
}

function normalizeSha256Hash_(val) {
  var s = String(val || "").trim();
  if (!s) return "";
  if (/^SHA256:[a-f0-9]{64}$/i.test(s)) {
    return "SHA256:" + s.slice(7).toLowerCase();
  }
  return "SHA256:" + computeSha256Hex_(s);
}

function isStrongPasscode_(raw) {
  var s = String(raw || "");
  if (s.length < 8 || s.length > 32) return false;
  return /[A-Za-z]/.test(s) && /[0-9]/.test(s) && /[^A-Za-z0-9\\s]/.test(s);
}

function formatLockRemaining_(ms) {
  var totalSec = Math.max(1, Math.ceil(ms / 1000));
  var m = Math.floor(totalSec / 60);
  var s = totalSec % 60;
  return (m > 0 ? m + "m " : "") + (s < 10 && m > 0 ? "0" + s : s) + "s";
}

function getLockState_(lockKey) {
  try {
    var props = PropertiesService.getScriptProperties();
    var raw = props.getProperty(lockKey);
    if (!raw) return { count: 0, lockUntil: 0 };
    var parsed = JSON.parse(raw);
    return { count: Number(parsed.count || 0), lockUntil: Number(parsed.lockUntil || 0) };
  } catch (err) {
    return { count: 0, lockUntil: 0 };
  }
}

function saveLockState_(lockKey, state) {
  try {
    PropertiesService.getScriptProperties().setProperty(lockKey, JSON.stringify(state));
  } catch (err) {
    Logger.log("saveLockState_ error: " + err);
  }
}

function clearLockState_(lockKey) {
  try {
    PropertiesService.getScriptProperties().deleteProperty(lockKey);
  } catch (err) {
    Logger.log("clearLockState_ error: " + err);
  }
}

function appendSecurityAuditLog_(ss, actorRole, actorId, actorName, action, status, detail) {
  try {
    if (!ss) ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = "Security_Audit_Log";
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }
    if (sheet.getLastRow() === 0 || sheet.getLastColumn() < 1) {
      sheet.getRange(1, 1, 1, SHEET_HEADERS.securityAuditLog.length).setValues([SHEET_HEADERS.securityAuditLog]);
    }
    var tz = Session.getScriptTimeZone() || "Asia/Kolkata";
    var ts = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd HH:mm:ss");
    sheet.appendRow([
      ts,
      String(actorRole || "SYSTEM"),
      String(actorId || ""),
      String(actorName || ""),
      String(action || ""),
      String(status || ""),
      String(detail || "")
    ]);
  } catch (err) {
    Logger.log("appendSecurityAuditLog_ error: " + err);
  }
}

function getSecurityAuditLog_(ss, params) {
  if (!ss) ss = SpreadsheetApp.getActiveSpreadsheet();
  var limit = Math.min(200, Math.max(10, parseInt((params && params.limit) || "100", 10) || 100));
  var rows = sheetToObjects(ss.getSheetByName("Security_Audit_Log"));
  var recent = rows.slice(-limit).reverse();
  return { status: "success", logs: recent, total: rows.length };
}

function ensureAdminPasscodesInStoreSettings_(ss) {
  var fallback = [{ id: "ADM-1", name: "Dairy Admin", role: "Owner / Admin", passcodeHash: DEFAULT_ADMIN_SHA256 }];
  try {
    var settings = sheetToKeyValue(ss.getSheetByName("Store_Settings"));
    var raw = settings.adminPasscodesJson;
    if (!raw || String(raw).trim() === "" || String(raw).trim() === "[]") {
      settings.adminPasscodesJson = JSON.stringify(fallback);
      writeKeyValue(ss, "Store_Settings", settings, { allowReplaceProtected: true });
    }
  } catch (e) {}
  return fallback;
}

function getStoredAdminList_(ss) {
  var fallback = [{ id: "ADM-1", name: "Dairy Admin", role: "Owner / Admin", passcodeHash: DEFAULT_ADMIN_SHA256 }];
  try {
    var settings = sheetToKeyValue(ss.getSheetByName("Store_Settings"));
    var raw = settings.adminPasscodesJson;
    if (!raw) {
      ensureAdminPasscodesInStoreSettings_(ss);
      return fallback;
    }
    var parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback;
    var cleaned = parsed.map(function(a) {
      var hash = a.passcodeHash ? normalizeSha256Hash_(a.passcodeHash) : (a.passcode ? normalizeSha256Hash_(a.passcode) : "");
      return {
        id: String(a.id || "ADM-1"),
        name: String(a.name || "Admin"),
        role: String(a.role || "Owner / Admin"),
        passcodeHash: hash
      };
    }).filter(function(a) { return !!a.passcodeHash; });
    return cleaned.length > 0 ? cleaned : fallback;
  } catch (err) {
    return fallback;
  }
}

function verifyAdminPasscode_(ss, payload) {
  var now = Date.now();
  var lockKey = "SEC_LOCK_ADMIN";
  var lockState = getLockState_(lockKey);

  if (lockState.lockUntil && lockState.lockUntil > now) {
    var remMs = lockState.lockUntil - now;
    var remText = formatLockRemaining_(remMs);
    appendSecurityAuditLog_(ss, "ADMIN", "UNKNOWN", "Admin Portal", "LOGIN_LOCKED_15M", "BLOCKED", "Attempt during 15m lockout; remaining " + remText);
    return {
      status: "error",
      locked: true,
      lockUntil: lockState.lockUntil,
      remainingSeconds: Math.ceil(remMs / 1000),
      attemptsUsed: SEC_MAX_ATTEMPTS,
      attemptsRemaining: 0,
      message: "🔒 Too many wrong attempts (5/5). Try again in " + remText + "."
    };
  }
  if (lockState.lockUntil && lockState.lockUntil <= now) {
    lockState = { count: 0, lockUntil: 0 };
    clearLockState_(lockKey);
  }

  var providedHash = "";
  if (payload && payload.passcodeHash) {
    providedHash = normalizeSha256Hash_(payload.passcodeHash);
  } else if (payload && payload.passcode) {
    providedHash = normalizeSha256Hash_(payload.passcode);
  }

  if (!providedHash) {
    return { status: "error", locked: false, message: "Passcode is required." };
  }

  var admins = getStoredAdminList_(ss);
  var matched = null;
  for (var i = 0; i < admins.length; i++) {
    if (String(admins[i].passcodeHash).toLowerCase() === providedHash.toLowerCase()) {
      matched = admins[i];
      break;
    }
  }

  if (matched) {
    clearLockState_(lockKey);
    appendSecurityAuditLog_(ss, "ADMIN", matched.id, matched.name, "LOGIN_SUCCESS", "SUCCESS", "Role: " + matched.role);
    return {
      status: "success",
      locked: false,
      admin: { id: matched.id, name: matched.name, role: matched.role },
      admins: admins
    };
  }

  var nextCount = (lockState.count || 0) + 1;
  if (nextCount >= SEC_MAX_ATTEMPTS) {
    var lockUntil = now + SEC_LOCKOUT_MS;
    saveLockState_(lockKey, { count: nextCount, lockUntil: lockUntil });
    appendSecurityAuditLog_(ss, "ADMIN", "UNKNOWN", "Admin Portal", "LOGIN_LOCKED_15M", "LOCKED", "5/5 failed attempts — locked for 15 minutes");
    return {
      status: "error",
      locked: true,
      lockUntil: lockUntil,
      remainingSeconds: Math.ceil(SEC_LOCKOUT_MS / 1000),
      attemptsUsed: nextCount,
      attemptsRemaining: 0,
      message: "🔒 5 wrong attempts! Portal locked for 15 minutes."
    };
  }

  saveLockState_(lockKey, { count: nextCount, lockUntil: 0 });
  var left = SEC_MAX_ATTEMPTS - nextCount;
  appendSecurityAuditLog_(ss, "ADMIN", "UNKNOWN", "Admin Portal", "LOGIN_FAILED", "FAILED", "Wrong passcode (Attempt " + nextCount + "/" + SEC_MAX_ATTEMPTS + ")");
  return {
    status: "error",
    locked: false,
    attemptsUsed: nextCount,
    attemptsRemaining: left,
    message: "Incorrect passcode! (" + nextCount + "/" + SEC_MAX_ATTEMPTS + " attempts used — " + left + " left before 15m lock)"
  };
}

function saveAdminPasscodes_(ss, payload) {
  var list = payload && Array.isArray(payload.admins) ? payload.admins : [];
  if (list.length === 0) {
    return { status: "error", message: "At least one admin passcode is required." };
  }
  var sanitized = [];
  for (var i = 0; i < list.length; i++) {
    var a = list[i] || {};
    var hash = a.passcodeHash ? normalizeSha256Hash_(a.passcodeHash) : "";
    if (!/^SHA256:[a-f0-9]{64}$/.test(hash)) {
      return { status: "error", message: "Invalid SHA-256 passcode hash for admin: " + (a.name || "Unknown") };
    }
    sanitized.push({
      id: String(a.id || ("ADM-" + (i + 1))),
      name: String(a.name || "Admin"),
      role: String(a.role || "Owner / Admin"),
      passcodeHash: hash
    });
  }
  var currentSettings = sheetToKeyValue(ss.getSheetByName("Store_Settings"));
  currentSettings.adminPasscodesJson = JSON.stringify(sanitized);
  writeKeyValue(ss, "Store_Settings", currentSettings, { allowReplaceProtected: true });
  bumpSheetVersion();
  var actorName = String((payload && payload.actorName) || "Admin");
  var actorId = String((payload && payload.actorId) || "ADM");
  var detail = String((payload && payload.detail) || ("Saved " + sanitized.length + " hashed admin passcode(s)"));
  appendSecurityAuditLog_(ss, "ADMIN", actorId, actorName, "PASSCODE_CHANGED", "SUCCESS", detail);
  return { status: "success", admins: sanitized };
}


function unlockSheetHeader_(sheet) {
  if (!sheet) return;
  try {
    var protections = sheet.getProtections(SpreadsheetApp.ProtectionType.RANGE);
    for (var i = 0; i < protections.length; i++) {
      if (protections[i].getDescription() === HEADER_LOCK_DESC) {
        protections[i].remove();
      }
    }
  } catch (err) {
    Logger.log("unlockSheetHeader_ skipped on " + sheet.getName() + ": " + err);
  }
}

function lockSheetHeader_(sheet, strictMode) {
  if (!sheet) return;
  try {
    sheet.setFrozenRows(1);
    unlockSheetHeader_(sheet);
    var maxCols = Math.max(sheet.getMaxColumns(), 1);
    var headerRange = sheet.getRange(1, 1, 1, maxCols);
    var protection = headerRange.protect().setDescription(HEADER_LOCK_DESC);
    if (strictMode === true) {
      protection.setWarningOnly(false);
      var editors = protection.getEditors();
      if (editors && editors.length) {
        protection.removeEditors(editors);
      }
      if (protection.canDomainEdit()) {
        protection.setDomainEdit(false);
      }
    } else {
      protection.setWarningOnly(true);
    }
  } catch (err) {
    Logger.log("lockSheetHeader_ skipped on " + sheet.getName() + ": " + err);
  }
}

// Run manually from editor to lock & freeze Row 1 headers on ALL tabs (default: Warning mode)
// Pass true (or call lockAllHeadersStrict) to strictly block all non-owner editors.
function lockAllHeadersAndTabs(strictMode) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  var strict = (strictMode === true);
  sheets.forEach(function(sheet) {
    lockSheetHeader_(sheet, strict);
  });
  Logger.log("Locked Row 1 headers on " + sheets.length + " tabs (" + (strict ? "Strict Owner-Only" : "Warning Mode") + ").");
}

function lockAllHeadersStrict() {
  lockAllHeadersAndTabs(true);
}

// Run manually from editor to remove Row 1 header locks across ALL tabs
function unlockAllHeaders() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  sheets.forEach(function(sheet) {
    unlockSheetHeader_(sheet);
  });
  Logger.log("Unlocked Row 1 headers on " + sheets.length + " tabs.");
}

// Run this function once from the editor to add ALL missing column headers safely (auto unlock -> sync -> re-lock, no data deleted)
function setupAllSheetHeaders() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  unlockAllTabsAndHeaders();
  var sheetMap = {
    "सदस्य सूची (Members Directory)": SHEET_HEADERS.members,
    "दूध संकलन (Milk Purchase)": SHEET_HEADERS.milkCollections,
    "उत्पाद बिक्री (Product Sales)": SHEET_HEADERS.productSales,
    "Sales_Items": SHEET_HEADERS.salesItems,
    "Member_Payments": SHEET_HEADERS.memberPayments,
    "Buyers": SHEET_HEADERS.buyers,
    "Online_Orders": SHEET_HEADERS.onlineOrders,
    "Subscriptions": SHEET_HEADERS.subscriptions,
    "Ledger_Heads": SHEET_HEADERS.ledgerHeads,
    "Journal_Entries": SHEET_HEADERS.journalEntries,
    "Staff_Directory": SHEET_HEADERS.staffDirectory,
    "Staff_Attendance": SHEET_HEADERS.staffAttendance,
    "Staff_Payroll": SHEET_HEADERS.staffPayroll,
    "Support_Tickets": SHEET_HEADERS.supportTickets,
    "Rider_Cash_Deposits": SHEET_HEADERS.riderCashDeposits,
    "Security_Audit_Log": SHEET_HEADERS.securityAuditLog,
    "Service_Locations": SHEET_HEADERS.serviceLocations,
    "Delivery_Calendar": SHEET_HEADERS.deliveryCalendar,
    "Store_Holidays": SHEET_HEADERS.storeHolidays,
    "Wallet_Transactions": SHEET_HEADERS.walletTransactions,
    "Company_Profile": SHEET_HEADERS.companyProfile,
    "Company_Leads": SHEET_HEADERS.companyLeads
  };
  Object.keys(sheetMap).forEach(function(sheetName) {
    var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
    var hdrs = sheetMap[sheetName];
    if (sheet.getLastColumn() < 1) {
      sheet.getRange(1, 1, 1, hdrs.length).setValues([hdrs]);
      Logger.log("Created headers for: " + sheetName);
    } else {
      hdrs.forEach(function(h) {
        ensureSheetHeader(ss, sheetName, h);
      });
      Logger.log("Verified/added missing headers for: " + sheetName);
    }
  });
  var sd = ss.getSheetByName("Staff_Directory");
  if (sd && sd.getLastRow() > 1) {
    var sdHdr = sd.getRange(1, 1, 1, sd.getLastColumn()).getValues()[0];
    ["dpin", "pin", "phone"].forEach(function(c) {
      var ci = sdHdr.indexOf(c);
      if (ci !== -1) sd.getRange(2, ci + 1, sd.getLastRow() - 1, 1).setNumberFormat("@");
    });
  }
  ensureDefaultServiceLocations_(ss);
  ensureAdminPasscodesInStoreSettings_(ss);
  lockAllHeadersAndTabs(false);
  Logger.log("ALL SHEET HEADERS READY & LOCKED (V31.26.0)!");
}

function getCashfreeConfig(overrideMode) {
  var props = PropertiesService.getScriptProperties();
  var appId = (props.getProperty("CF_APP_ID") || "").trim();
  var secret = (props.getProperty("CF_SECRET_KEY") || "").trim();
  var mode = (overrideMode || props.getProperty("CF_MODE") || "sandbox").toLowerCase();
  if (mode !== "production") mode = "sandbox";
  var baseUrl = (mode === "production") ? "https://api.cashfree.com/pg" : "https://sandbox.cashfree.com/pg";
  return { appId: appId, secret: secret, mode: mode, baseUrl: baseUrl };
}

function testCashfreeConnection(params) {
  params = params || {};
  var cfg = getCashfreeConfig(params.mode);
  if (!cfg.appId || !cfg.secret) {
    return {
      status: "error",
      configured: false,
      mode: cfg.mode,
      message: "CF_APP_ID or CF_SECRET_KEY is not set in Apps Script Script Properties."
    };
  }
  try {
    var res = UrlFetchApp.fetch(cfg.baseUrl + "/orders/TEST_CONN_CHECK", {
      method: "get",
      headers: {
        "x-client-id": cfg.appId,
        "x-client-secret": cfg.secret,
        "x-api-version": "2025-01-01",
        "Accept": "application/json"
      },
      muteHttpExceptions: true
    });
    var code = res.getResponseCode();
    var body = {};
    try { body = JSON.parse(res.getContentText() || "{}"); } catch (e) {}
    if (code === 401 || code === 403) {
      return {
        status: "error",
        configured: true,
        mode: cfg.mode,
        httpCode: code,
        message: body.message || ("Cashfree " + cfg.mode.toUpperCase() + " Authentication Failed (HTTP " + code + ").")
      };
    }
    if (code === 404 || (code >= 200 && code < 300)) {
      return {
        status: "success",
        configured: true,
        mode: cfg.mode,
        httpCode: code,
        message: "Cashfree " + cfg.mode.toUpperCase() + " connection verified!"
      };
    }
    return {
      status: "error",
      configured: true,
      mode: cfg.mode,
      httpCode: code,
      message: body.message || ("Cashfree HTTP " + code)
    };
  } catch (err) {
    return { status: "error", configured: true, mode: cfg.mode, message: err.toString() };
  }
}

function createCashfreeOrder(params) {
  params = params || {};
  var cfg = getCashfreeConfig(params.mode);
  if (!cfg.appId || !cfg.secret) {
    return { status: "error", message: "CF_APP_ID / CF_SECRET_KEY not set in Apps Script Script Properties." };
  }
  var orderId = String(params.orderId || ("ORD-" + new Date().getTime()));
  var amount = parseFloat(params.amount || "0");
  if (isNaN(amount) || amount <= 0) {
    return { status: "error", message: "Invalid order amount." };
  }
  var phone = String(params.buyerPhone || "9999999999").replace(/\\D/g, "").slice(-10);
  if (phone.length < 10) phone = "9999999999";
  var payload = {
    order_id: orderId,
    order_amount: Number(amount.toFixed(2)),
    order_currency: "INR",
    customer_details: {
      customer_id: String(params.buyerId || ("CUST-" + phone)),
      customer_name: String(params.buyerName || "Dairy Customer"),
      customer_phone: phone
    }
  };
  if (params.returnUrl) {
    payload.order_meta = { return_url: String(params.returnUrl) };
  }
  var res = UrlFetchApp.fetch(cfg.baseUrl + "/orders", {
    method: "post",
    contentType: "application/json",
    headers: {
      "x-client-id": cfg.appId,
      "x-client-secret": cfg.secret,
      "x-api-version": "2025-01-01",
      "Accept": "application/json"
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });
  var body = JSON.parse(res.getContentText() || "{}");
  if (res.getResponseCode() >= 200 && res.getResponseCode() < 300 && body.payment_session_id) {
    return {
      status: "success",
      order_id: body.order_id || orderId,
      cf_order_id: body.cf_order_id || "",
      payment_session_id: body.payment_session_id,
      mode: cfg.mode
    };
  }
  return { status: "error", message: body.message || ("Cashfree Error HTTP " + res.getResponseCode()) };
}

function verifyCashfreeOrder(params) {
  params = params || {};
  var cfg = getCashfreeConfig(params.mode);
  if (!cfg.appId || !cfg.secret) {
    return { status: "error", paid: false, message: "CF_APP_ID / CF_SECRET_KEY not configured." };
  }
  var orderId = String(params.orderId || "").trim();
  if (!orderId) return { status: "error", paid: false, message: "Missing orderId." };

  var res = UrlFetchApp.fetch(cfg.baseUrl + "/orders/" + encodeURIComponent(orderId) + "/payments", {
    method: "get",
    headers: {
      "x-client-id": cfg.appId,
      "x-client-secret": cfg.secret,
      "x-api-version": "2025-01-01",
      "Accept": "application/json"
    },
    muteHttpExceptions: true
  });
  var list = JSON.parse(res.getContentText() || "[]");
  var successPay = null;
  if (Array.isArray(list)) {
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].payment_status || "").toUpperCase() === "SUCCESS") {
        successPay = list[i];
        break;
      }
    }
  }
  if (successPay) {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    updateFieldById(ss, "Online_Orders", "id", orderId, "status", "Confirmed");
    updateFieldById(ss, "Online_Orders", "id", orderId, "utrNote", "CF:" + (successPay.cf_payment_id || "PAID"));
    bumpSheetVersion();
    return {
      status: "success",
      paid: true,
      order_id: orderId,
      cf_payment_id: String(successPay.cf_payment_id || ""),
      payment_group: String(successPay.payment_group || "UPI/Online")
    };
  }
  return { status: "success", paid: false, order_id: orderId, message: "Payment not completed yet." };
}

function getSheetVersion() {
  try {
    var props = PropertiesService.getScriptProperties();
    var v = props.getProperty("SHEET_VERSION");
    if (!v) {
      v = String(new Date().getTime());
      props.setProperty("SHEET_VERSION", v);
    }
    return v;
  } catch (err) {
    return "0";
  }
}

function bumpSheetVersion() {
  try {
    var v = String(new Date().getTime());
    PropertiesService.getScriptProperties().setProperty("SHEET_VERSION", v);
    return v;
  } catch (err) {
    return String(new Date().getTime());
  }
}

function onEdit(e) {
  bumpSheetVersion();
}

function doGet(e) {
  try {
    var params = (e && e.parameter) ? e.parameter : {};
    var action = params.action || "getAll";
    var ver = getSheetVersion();
    if (action === "getVersion") {
      return jsonResponse({ status: "success", version: ver });
    }
    if (action === "createCashfreeOrder") {
      return jsonResponse(createCashfreeOrder(params));
    }
    if (action === "verifyCashfreeOrder") {
      return jsonResponse(verifyCashfreeOrder(params));
    }
    if (action === "testCashfreeConnection") {
      return jsonResponse(testCashfreeConnection(params));
    }
    if (action === "sendBuyerResetOtp") {
      return jsonResponse(sendBuyerResetOtp(params));
    }
    if (action === "verifyBuyerResetOtp") {
      return jsonResponse(verifyBuyerResetOtp(params));
    }
    if (action === "getRiderData") {
      return jsonResponse(getRiderData(params));
    }
    if (action === "getDriveJson") {
      return jsonResponse(getDriveLottieJson_(params));
    }
    if (action === "getSecurityAuditLog") {
      return jsonResponse(getSecurityAuditLog_(SpreadsheetApp.getActiveSpreadsheet(), params));
    }
    if (action === "getCompanyProfile") {
      return jsonResponse(getCompanyProfilePublic_(SpreadsheetApp.getActiveSpreadsheet()));
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var result = {
      version: ver,
      members: sheetToObjects(ss.getSheetByName("सदस्य सूची (Members Directory)")),
      milkCollections: sheetToObjects(ss.getSheetByName("दूध संकलन (Milk Purchase)")),
      productSales: sheetToObjects(ss.getSheetByName("उत्पाद बिक्री (Product Sales)")),
      salesItems: sheetToObjects(ss.getSheetByName("Sales_Items")),
      memberPayments: sheetToObjects(ss.getSheetByName("Member_Payments")),
      storeSettings: sheetToKeyValue(ss.getSheetByName("Store_Settings")),
      buyers: sheetToObjects(ss.getSheetByName("Buyers")),
      onlineOrders: sheetToObjects(ss.getSheetByName("Online_Orders")),
      subscriptions: sheetToObjects(ss.getSheetByName("Subscriptions")),
      ledgerHeads: sheetToObjects(ss.getSheetByName("Ledger_Heads")),
      journalEntries: sheetToObjects(ss.getSheetByName("Journal_Entries")),
      staffDirectory: sheetToObjects(ss.getSheetByName("Staff_Directory")),
      staffAttendance: sheetToObjects(ss.getSheetByName("Staff_Attendance")),
      staffPayroll: sheetToObjects(ss.getSheetByName("Staff_Payroll")),
      supportTickets: sheetToObjects(ss.getSheetByName("Support_Tickets")),
      riderCashDeposits: sheetToObjects(ss.getSheetByName("Rider_Cash_Deposits")),
      serviceLocations: ensureDefaultServiceLocations_(ss),
      deliveryCalendar: sheetToObjects(ss.getSheetByName("Delivery_Calendar")),
      storeHolidays: sheetToObjects(ss.getSheetByName("Store_Holidays")),
      walletTransactions: sheetToObjects(ss.getSheetByName("Wallet_Transactions")),
      cutoffMeta: getCutoffMetaIst_(ss)
    };
    return jsonResponse({ status: "success", version: ver, data: result });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(15000);
  try {
    var rawBody = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var payload = JSON.parse(rawBody);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var action = payload.action || "syncAll";

    // V31.26.0: Idempotent Offline Replay Guard (prevents duplicate writes on flaky mobile reconnect)
    var incomingOpId = String((payload && payload.opId) || "").trim();
    if (incomingOpId && incomingOpId.indexOf("erp_syncAll_latest") !== 0) {
      try {
        var opCache = CacheService.getScriptCache();
        if (opCache.get("OP_" + incomingOpId)) {
          return jsonResponse({ status: "success", deduplicated: true, opId: incomingOpId, version: getSheetVersion() });
        }
        opCache.put("OP_" + incomingOpId, "1", 21600); // 6-hour idempotency window
      } catch (opErr) {}
    }

    if (action === "syncAll") {
      var data = payload.data || {};
      // V31.26.0 EMPTY-PAYLOAD GUARD: Block blank browser from wiping populated Sheet
      var coreIncomingCount =
        (Array.isArray(data.members) ? data.members.length : 0) +
        (Array.isArray(data.milkCollections) ? data.milkCollections.length : 0) +
        (Array.isArray(data.productSales) ? data.productSales.length : 0) +
        (Array.isArray(data.buyers) ? data.buyers.length : 0) +
        (Array.isArray(data.onlineOrders) ? data.onlineOrders.length : 0);
      if (!payload.forceWipe && coreIncomingCount === 0) {
        var existingMemSheet = ss.getSheetByName("सदस्य सूची (Members Directory)");
        var existingMilkSheet = ss.getSheetByName("दूध संकलन (Milk Purchase)");
        var existingBuyersSheet = ss.getSheetByName("Buyers");
        var hasExistingData =
          (existingMemSheet && existingMemSheet.getLastRow() > 1) ||
          (existingMilkSheet && existingMilkSheet.getLastRow() > 1) ||
          (existingBuyersSheet && existingBuyersSheet.getLastRow() > 1);
        if (hasExistingData) {
          try {
            appendSecurityAuditLog_(ss, "Admin", "SYSTEM", "EmptySyncGuard", "syncAll", "BLOCKED", "Blocked empty syncAll payload to protect populated Google Sheet.");
          } catch (audErr) {}
          return jsonResponse({ status: "blocked", reason: "empty_payload_guard", message: "Empty syncAll blocked to protect existing Google Sheet data." });
        }
      }
      if (data.members) {
        var nowIstMem = Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "Asia/Kolkata", "yyyy-MM-dd HH:mm");
        var existingMemMap = {};
        sheetToObjects(ss.getSheetByName("सदस्य सूची (Members Directory)")).forEach(function(em) {
          if (em && em.id) existingMemMap[String(em.id)] = em;
        });
        var milkByMem = {};
        (data.milkCollections || []).forEach(function(mc) {
          var mid = String((mc && mc.memberId) || "");
          if (mid) milkByMem[mid] = (milkByMem[mid] || 0) + (parseFloat(mc.total) || 0);
        });
        var payByMem = {};
        (data.memberPayments || []).forEach(function(mp) {
          var mid = String((mp && mp.memberId) || "");
          if (mid) payByMem[mid] = (payByMem[mid] || 0) + (parseFloat(mp.amount) || 0);
        });
        data.members.forEach(function(m) {
          if (!m) return;
          var prev = existingMemMap[String(m.id)] || {};
          if (!m.parentLedgerId) m.parentLedgerId = prev.parentLedgerId || "LH-PURC";
          var bal = (milkByMem[String(m.id)] || 0) - (payByMem[String(m.id)] || 0);
          m.closingBalance = Number(bal.toFixed(2));
          if (!m.createdAt) m.createdAt = prev.createdAt || nowIstMem;
          m.updatedAt = nowIstMem;
        });
        writeObjects(ss, "सदस्य सूची (Members Directory)", SHEET_HEADERS.members, data.members);
      }
      if (data.milkCollections) writeObjects(ss, "दूध संकलन (Milk Purchase)", SHEET_HEADERS.milkCollections, data.milkCollections);
      if (data.productSales) {
        var nowIstPs = getNowIstGs();
        data.productSales.forEach(function(ps) {
          if (!ps) return;
          ps.parentLedgerId = ps.parentLedgerId || "LH-SALES";
          ps.mode = ps.mode || "In-house";
          ps.closingBalance = computeProductSaleDueGs(ps);
          ps.updatedAt = nowIstPs;
        });
        writeObjects(ss, "उत्पाद बिक्री (Product Sales)", SHEET_HEADERS.productSales, data.productSales);
      }
      if (data.salesItems) writeObjects(ss, "Sales_Items", SHEET_HEADERS.salesItems, data.salesItems);
      if (data.memberPayments) writeObjects(ss, "Member_Payments", SHEET_HEADERS.memberPayments, data.memberPayments);
      if (data.storeSettings) writeKeyValue(ss, "Store_Settings", data.storeSettings);
      if (data.buyers) writeObjects(ss, "Buyers", SHEET_HEADERS.buyers, data.buyers);
      if (data.onlineOrders) {
        var existingOrders = sheetToObjects(ss.getSheetByName("Online_Orders"));
        var existingSentMap = {};
        existingOrders.forEach(function(eo) {
          if (eo && eo.id && String(eo.deliveryMailSent || "").toLowerCase() === "true") {
            existingSentMap[String(eo.id)] = true;
          }
        });
        data.onlineOrders.forEach(function(ord) {
          if (!ord) return;
          if (existingSentMap[String(ord.id)]) {
            ord.deliveryMailSent = "true";
          } else if (String(ord.status || "") === "Delivered" && String(ord.deliveryMailSent || "").toLowerCase() !== "true") {
            if (sendOrderDeliveredEmail(ss, ord)) {
              ord.deliveryMailSent = "true";
            }
          }
        });
        var nowIstOo = getNowIstGs();
        data.onlineOrders.forEach(function(ord) {
          if (!ord) return;
          ord.parentLedgerId = ord.parentLedgerId || "LH-SALES";
          ord.closingBalance = computeOnlineOrderDueGs(ord);
          ord.updatedAt = nowIstOo;
        });
        writeObjects(ss, "Online_Orders", SHEET_HEADERS.onlineOrders, data.onlineOrders);
      }
      if (data.subscriptions) writeObjects(ss, "Subscriptions", SHEET_HEADERS.subscriptions, data.subscriptions);
      if (data.ledgerHeads) {
        var nowIstLh = Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "Asia/Kolkata", "yyyy-MM-dd HH:mm");
        var defaultLhIds = ["LH-SALES","ACC-CASH","ACC-BANK1","ACC-WAL1","LH-FEED","LH-PETROL","LH-SALARY","LH-ELEC","LH-OTHERINC","LH-LOAN","LH-0229","LH-CREDIT-REC","LH-PURC","LH-SNDBT","LH-COD-RECV"];
        var existingLhMap = {};
        sheetToObjects(ss.getSheetByName("Ledger_Heads")).forEach(function(el) {
          if (el && el.id) existingLhMap[String(el.id)] = el;
        });
        var lhBalMap = {};
        var lhMetaMap = {};
        data.ledgerHeads.forEach(function(lh) {
          if (!lh) return;
          lhBalMap[String(lh.id)] = parseFloat(lh.openingBalance) || 0;
          lhMetaMap[String(lh.id)] = lh;
        });
        function isDebitNormalGs(h) {
          if (!h) return true;
          var g = String(h.group || "").toLowerCase();
          var t = String(h.accountType || "").toLowerCase();
          if (t === "cash" || t === "bank" || t === "wallet") return true;
          return g.indexOf("asset") !== -1 || g.indexOf("expense") !== -1 || g.indexOf("loss") !== -1;
        }
        (data.journalEntries || []).forEach(function(je) {
          if (!je) return;
          var amt = parseFloat(je.amount) || 0;
          if (!amt) return;
          var lId = String(je.ledgerId || "");
          var aId = String(je.accountId || "");
          var aRef = String(je.autoRef || "");
          var skipLhSalesAuto = (lId === "LH-SALES" && (aRef.indexOf("INHOUSE-") === 0 || aRef.indexOf("ONLINE-") === 0 || aRef.indexOf("COD-DELIV-") === 0));
          if (je.type === "Expense" || je.type === "Contra") {
            if (lhBalMap[lId] !== undefined && !skipLhSalesAuto) lhBalMap[lId] += isDebitNormalGs(lhMetaMap[lId]) ? amt : -amt;
            if (lhBalMap[aId] !== undefined) lhBalMap[aId] += isDebitNormalGs(lhMetaMap[aId]) ? -amt : amt;
          } else if (je.type === "Receipt") {
            if (lhBalMap[aId] !== undefined) lhBalMap[aId] += isDebitNormalGs(lhMetaMap[aId]) ? amt : -amt;
            if (lhBalMap[lId] !== undefined && !skipLhSalesAuto) lhBalMap[lId] += isDebitNormalGs(lhMetaMap[lId]) ? -amt : amt;
          }
        });
        if (lhBalMap["LH-SALES"] !== undefined) {
          var inhouseSum = 0;
          (data.productSales || []).forEach(function(ps) {
            if (ps) inhouseSum += parseFloat(ps.total) || 0;
          });
          var deliveredOnlineSum = 0;
          (data.onlineOrders || []).forEach(function(ord) {
            if (ord && String(ord.status || "") === "Delivered") {
              deliveredOnlineSum += parseFloat(ord.total) || 0;
            }
          });
          lhBalMap["LH-SALES"] += (inhouseSum + deliveredOnlineSum);
        }
        data.ledgerHeads.forEach(function(lh) {
          if (!lh) return;
          var prev = existingLhMap[String(lh.id)] || {};
          if (!lh.parentLedgerId) lh.parentLedgerId = prev.parentLedgerId || "-";
          if (lh.isDefault === undefined || lh.isDefault === "") {
            lh.isDefault = prev.isDefault || (defaultLhIds.indexOf(String(lh.id)) !== -1 ? "TRUE" : "FALSE");
          }
          lh.closingBalance = Number((lhBalMap[String(lh.id)] || 0).toFixed(2));
          if (!lh.createdAt) lh.createdAt = prev.createdAt || nowIstLh;
          lh.updatedAt = nowIstLh;
        });
        writeObjects(ss, "Ledger_Heads", SHEET_HEADERS.ledgerHeads, data.ledgerHeads);
      }
      if (data.journalEntries) writeObjects(ss, "Journal_Entries", SHEET_HEADERS.journalEntries, data.journalEntries);
      if (data.staffDirectory) {
        data.staffDirectory.forEach(function(st) {
          if (!st) return;
          if ((st.dpin === undefined || st.dpin === "") && st.pin !== undefined && st.pin !== "") {
            st.dpin = String(st.pin).trim();
          }
          if (st.dpin !== undefined && st.dpin !== "") {
            var dp = String(st.dpin).replace(/\\D/g, "");
            if (dp.length >= 1 && dp.length <= 3) dp = ("0000" + dp).slice(-4);
            if (dp.length === 4) { st.dpin = dp; st.pin = dp; }
          }
          if (!st.parentLedgerId) st.parentLedgerId = "LH-SALARY";
          if (!st.codLedgerId && String(st.role || "").toLowerCase().indexOf("delivery") !== -1 && st.id) {
            st.codLedgerId = String(st.id).trim() + "-COD-RECV";
          }
        });
        writeObjects(ss, "Staff_Directory", SHEET_HEADERS.staffDirectory, data.staffDirectory);
      }
      if (data.staffAttendance) writeObjects(ss, "Staff_Attendance", SHEET_HEADERS.staffAttendance, data.staffAttendance);
      if (data.staffPayroll) writeObjects(ss, "Staff_Payroll", SHEET_HEADERS.staffPayroll, data.staffPayroll);
      if (data.supportTickets) writeObjects(ss, "Support_Tickets", SHEET_HEADERS.supportTickets, data.supportTickets);
      if (data.riderCashDeposits) writeObjects(ss, "Rider_Cash_Deposits", SHEET_HEADERS.riderCashDeposits, data.riderCashDeposits);
      if (Array.isArray(data.serviceLocations) && data.serviceLocations.length > 0) {
        writeObjects(ss, "Service_Locations", SHEET_HEADERS.serviceLocations, data.serviceLocations);
      }
      if (Array.isArray(data.storeHolidays) && data.storeHolidays.length > 0) {
        writeObjects(ss, "Store_Holidays", SHEET_HEADERS.storeHolidays, data.storeHolidays);
      }
      if (Array.isArray(data.deliveryCalendar) && data.deliveryCalendar.length > 0) {
        writeObjects(ss, "Delivery_Calendar", SHEET_HEADERS.deliveryCalendar, data.deliveryCalendar);
      }
      if (Array.isArray(data.walletTransactions) && data.walletTransactions.length > 0) {
        writeObjects(ss, "Wallet_Transactions", SHEET_HEADERS.walletTransactions, data.walletTransactions);
      }
      return jsonResponse({ status: "success", action: "syncAll", version: bumpSheetVersion() });
    }

    if (action === "upsertBuyer" && payload.buyer) {
      upsertRow(ss, "Buyers", SHEET_HEADERS.buyers, "id", payload.buyer);
      return jsonResponse({ status: "success", action: "upsertBuyer", version: bumpSheetVersion() });
    }

    if (action === "placeOrder" && payload.order) {
      // V31.26.0: Server-side Paused City Guard (Service_Locations)
      var reqCity = String(payload.order.city || "").trim();
      if (reqCity) {
        var allSvcLocs = ensureDefaultServiceLocations_(ss);
        for (var li = 0; li < allSvcLocs.length; li++) {
          if (String(allSvcLocs[li].city || "").trim().toLowerCase() === reqCity.toLowerCase()) {
            if (String(allSvcLocs[li].status || "Active").trim().toLowerCase() !== "active") {
              return jsonResponse({
                status: "error",
                code: "CITY_PAUSED",
                message: "Delivery in " + reqCity + " is temporarily paused. Please choose another active city."
              });
            }
            break;
          }
        }
      }
      // V31.26.0: Server-side IST Cutoff Enforcement (No Same-Day Delivery)
      var cutoffMeta = getCutoffMetaIst_(ss, payload.order.city || "");
      var reqDelDate = String(payload.order.deliveryDate || "").slice(0, 10);
      if (!reqDelDate || reqDelDate < cutoffMeta.earliestDeliveryDate) {
        if (payload.strictCutoff !== false && reqDelDate && reqDelDate <= cutoffMeta.todayIst) {
          return jsonResponse({
            status: "error",
            code: "SAME_DAY_BLOCKED",
            message: "Same-day delivery is closed. Earliest available delivery date is " + cutoffMeta.earliestDeliveryDate + " (Cutoff " + cutoffMeta.cutoffTime + " IST).",
            cutoffMeta: cutoffMeta
          });
        }
        payload.order.deliveryDate = cutoffMeta.earliestDeliveryDate;
      } else {
        var maxAllowedDate = addDaysIso_(cutoffMeta.earliestDeliveryDate, (cutoffMeta.advanceOrderDays || 7) - 1);
        payload.order.deliveryDate = (reqDelDate > maxAllowedDate) ? maxAllowedDate : reqDelDate;
      }
      // V31.26.0: Strict Prepaid Milk Wallet Guard (Column I walletBalance — separate from Column H khataPaid)
      var reqPmLower = String(payload.order.paymentMode || "").toLowerCase();
      if (reqPmLower.indexOf("wallet") !== -1) {
        ensureSheetHeader(ss, "Buyers", "walletBalance");
        var allBuyersCheck = sheetToObjects(ss.getSheetByName("Buyers"));
        var reqBuyerId = String(payload.order.buyerId || "").trim();
        var reqBuyerPhone10 = normalizePhone10(payload.order.buyerPhone || "");
        var walletBuyer = null;
        for (var bi = 0; bi < allBuyersCheck.length; bi++) {
          var bRow = allBuyersCheck[bi];
          if ((reqBuyerId && String(bRow.id || "").trim() === reqBuyerId) ||
              (reqBuyerPhone10 && normalizePhone10(bRow.phone || "") === reqBuyerPhone10)) {
            walletBuyer = bRow;
            break;
          }
        }
        var currentWalletBal = Math.max(0, parseFloat(walletBuyer && walletBuyer.walletBalance) || 0);
        var orderAmtCheck = parseFloat(payload.order.total) || 0;
        if (!walletBuyer || currentWalletBal <= 0 || currentWalletBal + 0.001 < orderAmtCheck) {
          return jsonResponse({
            status: "error",
            code: "INSUFFICIENT_WALLET_BALANCE",
            walletBalance: currentWalletBal,
            orderTotal: orderAmtCheck,
            message: "Prepaid Milk Wallet balance (₹" + currentWalletBal.toFixed(2) + ") is insufficient for this order (₹" + orderAmtCheck.toFixed(2) + "). Please pay via UPI or recharge your Wallet."
          });
        }
      }
      payload.order.orderSource = payload.order.orderSource || "OneTime";
      payload.order.walletDeducted = payload.order.walletDeducted || "false";
      payload.order.parentLedgerId = payload.order.parentLedgerId || "LH-SALES";
      payload.order.closingBalance = computeOnlineOrderDueGs(payload.order);
      payload.order.updatedAt = getNowIstGs();
      upsertRow(ss, "Online_Orders", SHEET_HEADERS.onlineOrders, "id", payload.order);
      var orderMailRes = { sent: false };
      try {
        orderMailRes = sendNewOrderConfirmationEmail_(ss, payload.order);
        if (orderMailRes && orderMailRes.sent) {
          ensureSheetHeader(ss, "Online_Orders", "orderMailSent");
          updateFieldById(ss, "Online_Orders", "id", payload.order.id, "orderMailSent", "true");
        }
      } catch (mailErr) {
        Logger.log("placeOrder confirmation email skipped: " + mailErr.toString());
      }
      return jsonResponse({
        status: "success",
        action: "placeOrder",
        orderMailSent: Boolean(orderMailRes && orderMailRes.sent),
        version: bumpSheetVersion()
      });
    }

    if (action === "updateOrderStatus" && payload.orderId) {
      var rawStatus = String(payload.status || "Pending").trim();
      var liveStages = ["Near by Pickup", "Pickup Done", "On the Way", "Near by Location"];
      var newStatus = rawStatus;
      var newStage = payload.deliveryStage !== undefined && payload.deliveryStage !== null
        ? String(payload.deliveryStage).trim()
        : "";
      if (liveStages.indexOf(rawStatus) !== -1) {
        newStatus = "Out for Delivery";
        newStage = rawStatus;
      } else if (rawStatus === "Delivered") {
        newStage = "Delivered";
      } else if (rawStatus === "Cancelled") {
        newStage = newStage || "Not Received";
      } else if (rawStatus === "Pending" || rawStatus === "Confirmed") {
        if (!payload.deliveryStage) newStage = "";
      }

      ensureSheetHeader(ss, "Online_Orders", "deliveryStage");
      ensureSheetHeader(ss, "Online_Orders", "parentLedgerId");
      ensureSheetHeader(ss, "Online_Orders", "closingBalance");
      ensureSheetHeader(ss, "Online_Orders", "updatedAt");
      updateFieldById(ss, "Online_Orders", "id", payload.orderId, "status", newStatus);
      updateFieldById(ss, "Online_Orders", "id", payload.orderId, "deliveryStage", newStage);
      if (payload.notReceivedReason !== undefined) {
        ensureSheetHeader(ss, "Online_Orders", "notReceivedReason");
        updateFieldById(ss, "Online_Orders", "id", payload.orderId, "notReceivedReason", String(payload.notReceivedReason || "").trim());
      }
      updateFieldById(ss, "Online_Orders", "id", payload.orderId, "parentLedgerId", "LH-SALES");
      updateFieldById(ss, "Online_Orders", "id", payload.orderId, "updatedAt", getNowIstGs());

      var allOrds = sheetToObjects(ss.getSheetByName("Online_Orders"));
      for (var oi = 0; oi < allOrds.length; oi++) {
        if (String(allOrds[oi].id) === String(payload.orderId)) {
          allOrds[oi].status = newStatus;
          allOrds[oi].deliveryStage = newStage;
          updateFieldById(ss, "Online_Orders", "id", payload.orderId, "closingBalance", computeOnlineOrderDueGs(allOrds[oi]));
          if (newStatus === "Delivered") {
            try { deductBuyerWalletOnDelivery_(ss, allOrds[oi]); } catch (walErr) { Logger.log("Wallet deduction err: " + walErr); }
            try { syncDeliveryCalendarStatusByOrderId_(ss, allOrds[oi].id, "Delivered"); } catch (calErr) {}
          } else if (newStatus === "Cancelled") {
            try { syncDeliveryCalendarStatusByOrderId_(ss, allOrds[oi].id, "Cancelled"); } catch (calErr) {}
          }
          if (newStatus === "Delivered" && String(allOrds[oi].deliveryMailSent || "").toLowerCase() !== "true") {
            if (sendOrderDeliveredEmail(ss, allOrds[oi])) {
              ensureSheetHeader(ss, "Online_Orders", "deliveryMailSent");
              updateFieldById(ss, "Online_Orders", "id", payload.orderId, "deliveryMailSent", "true");
            }
          }
          break;
        }
      }
      return jsonResponse({ status: "success", action: "updateOrderStatus", orderStatus: newStatus, deliveryStage: newStage, version: bumpSheetVersion() });
    }

    if (action === "sendBuyerResetOtp") {
      return jsonResponse(sendBuyerResetOtp(payload));
    }

    if (action === "verifyBuyerResetOtp") {
      return jsonResponse(verifyBuyerResetOtp(payload));
    }

    if (action === "upsertSubscription" && payload.subscription) {
      upsertRow(ss, "Subscriptions", SHEET_HEADERS.subscriptions, "id", payload.subscription);
      return jsonResponse({ status: "success", action: "upsertSubscription", version: bumpSheetVersion() });
    }

    if (action === "upsertSupportTicket" && payload.ticket) {
      var ticketObj = payload.ticket;
      if (ticketObj.attachmentJpg && String(ticketObj.attachmentJpg).indexOf("data:image") === 0) {
        var uploadedUrl = saveSupportPhotoToDrive(ticketObj.attachmentJpg, (ticketObj.id || "TKT") + "_main.jpg");
        if (uploadedUrl) ticketObj.attachmentJpg = uploadedUrl;
      }
      if (ticketObj.messagesJson) {
        try {
          var msgs = (typeof ticketObj.messagesJson === "string") ? JSON.parse(ticketObj.messagesJson) : ticketObj.messagesJson;
          if (Array.isArray(msgs)) {
            var changed = false;
            for (var m = 0; m < msgs.length; m++) {
              if (msgs[m] && msgs[m].photo && String(msgs[m].photo).indexOf("data:image") === 0) {
                var msgUrl = saveSupportPhotoToDrive(msgs[m].photo, (ticketObj.id || "TKT") + "_msg_" + (m + 1) + ".jpg");
                if (msgUrl) {
                  msgs[m].photo = msgUrl;
                  changed = true;
                }
              }
            }
            if (changed) ticketObj.messagesJson = JSON.stringify(msgs);
          }
        } catch (parseErr) {}
      }
      upsertRow(ss, "Support_Tickets", SHEET_HEADERS.supportTickets, "id", ticketObj);
      return jsonResponse({ status: "success", action: "upsertSupportTicket", ticket: ticketObj, version: bumpSheetVersion() });
    }


    if (action === "recordCashfreeKhataPayment" && payload.buyerId && payload.amount) {
      var amt = parseFloat(payload.amount) || 0;
      if (amt <= 0) {
        return jsonResponse({ status: "error", message: "Invalid Khata payment amount." });
      }
      var buyersSheet = ss.getSheetByName("Buyers");
      var newPaid = amt;
      if (buyersSheet) {
        var bRows = buyersSheet.getDataRange().getValues();
        if (bRows.length >= 2) {
          var bHeaders = bRows[0];
          var bIdCol = bHeaders.indexOf("id");
          var bPaidCol = bHeaders.indexOf("khataPaid");
          if (bIdCol !== -1 && bPaidCol !== -1) {
            for (var bi = 1; bi < bRows.length; bi++) {
              if (String(bRows[bi][bIdCol]) === String(payload.buyerId)) {
                var curPaid = parseFloat(bRows[bi][bPaidCol]) || 0;
                newPaid = Number((curPaid + amt).toFixed(2));
                buyersSheet.getRange(bi + 1, bPaidCol + 1).setValue(newPaid);
                break;
              }
            }
          }
        }
      }
      var jeObj = {
        id: "JE-CFK-" + new Date().getTime(),
        autoRef: "KHATA-CF-" + (payload.cfOrderId || new Date().getTime()),
        date: payload.date || Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "Asia/Kolkata", "yyyy-MM-dd"),
        voucherNo: payload.cfOrderId || ("CF-" + new Date().getTime().toString().slice(-6)),
        type: "Contra",
        ledgerId: "ACC-BANK1",
        ledgerName: "SBI Dairy Current A/c (Cashfree)",
        accountId: "LH-CREDIT-REC",
        accountName: "Credit Buyer Recovery",
        amount: Number(amt.toFixed(2)),
        party: String(payload.buyerName || payload.buyerId) + (payload.buyerId ? (" (" + payload.buyerId + ")") : ""),
        narration: "Cashfree Khata Due Payment • " + (payload.cfPaymentId ? ("CF:" + payload.cfPaymentId) : (payload.cfOrderId || "")),
        staffId: String(payload.buyerId || "").trim()
      };
      upsertRow(ss, "Journal_Entries", SHEET_HEADERS.journalEntries, "id", jeObj);
      return jsonResponse({ status: "success", action: "recordCashfreeKhataPayment", newKhataPaid: newPaid, journalEntry: jeObj, version: bumpSheetVersion() });
    }

    if (action === "setRiderMode") {
      return jsonResponse(setRiderMode(ss, payload));
    }

    if (action === "setStaffPin") {
      var sid = String(payload.staffId || "").trim();
      var newPin = String(payload.dpin || payload.pin || "").replace(/\\D/g, "").slice(0, 4);
      if (!sid || !/^\\d{4}$/.test(newPin)) {
        return jsonResponse({ status: "error", message: "Valid staffId and 4-digit dpin are required." });
      }
      ensureSheetHeader(ss, "Staff_Directory", "dpin");
      updateFieldById(ss, "Staff_Directory", "id", sid, "dpin", "'" + newPin);
      return jsonResponse({ status: "success", action: "setStaffPin", staffId: sid, dpin: newPin, version: bumpSheetVersion() });
    }

    if (action === "updateDeliveryStage") {
      return jsonResponse(updateDeliveryStage(ss, payload));
    }

    if (action === "requestCashDeposit") {
      return jsonResponse(requestCashDeposit(ss, payload));
    }

    if (action === "verifyCashDeposit") {
      return jsonResponse(verifyCashDeposit(ss, payload));
    }

    if (action === "receiveRiderCashDirectly") {
      return jsonResponse(receiveRiderCashDirectly(ss, payload));
    }

    if (action === "generateSlipPdf") {
      var pdfResult = generateAndSaveSlipPdf_(ss, payload);
      return jsonResponse(pdfResult);
    }

    if (action === "verifyAdminPasscode") {
      return jsonResponse(verifyAdminPasscode_(ss, payload));
    }

    // ========================================================================
    // V31.26.0 ACTIONS: Fastgrow.online Company Profile CMS & Leads (Server-Verified)
    // ========================================================================
    if (action === "submitCompanyLead") {
      return jsonResponse(submitCompanyLead_(ss, payload));
    }

    if (action === "verifyCompanyAdminPin") {
      return jsonResponse(verifyCompanyAdminPin_(ss, payload));
    }

    if (action === "saveCompanyProfile") {
      return jsonResponse(saveCompanyProfile_(ss, payload));
    }

    if (action === "updateCompanyLeadStatus") {
      return jsonResponse(updateCompanyLeadStatus_(ss, payload));
    }

    if (action === "deleteCompanyLead") {
      return jsonResponse(deleteCompanyLead_(ss, payload));
    }

    if (action === "saveAdminPasscodes") {
      return jsonResponse(saveAdminPasscodes_(ss, payload));
    }

    if (action === "logSecurityEvent") {
      appendSecurityAuditLog_(ss, payload.actorRole || "ADMIN", payload.actorId || "", payload.actorName || "", payload.eventAction || "EVENT", payload.eventStatus || "INFO", payload.detail || "");
      return jsonResponse({ status: "success" });
    }

    // ========================================================================
    // V31.26.0 ACTIONS: Odisha Locations, Holidays, Delivery Calendar, Wallet, Smart Subscriptions
    // ========================================================================
    if (action === "saveServiceLocation" && payload.location) {
      ensureDefaultServiceLocations_(ss);
      var loc = payload.location;
      loc.id = loc.id || ("LOC-" + Date.now());
      loc.state = loc.state || "Odisha";
      loc.cutoffTime = loc.cutoffTime || "21:00";
      loc.deliveryFee = parseFloat(loc.deliveryFee) || 0;
      loc.status = loc.status || "Active";
      loc.updatedAt = getNowIstGs();
      if (Array.isArray(loc.areasJson)) loc.areasJson = JSON.stringify(loc.areasJson);
      if (Array.isArray(loc.pincodesJson)) loc.pincodesJson = JSON.stringify(loc.pincodesJson);
      upsertRow(ss, "Service_Locations", SHEET_HEADERS.serviceLocations, "id", loc);
      return jsonResponse({
        status: "success",
        action: "saveServiceLocation",
        location: loc,
        serviceLocations: sheetToObjects(ss.getSheetByName("Service_Locations")),
        version: bumpSheetVersion()
      });
    }

    if (action === "assignOrderRider" && payload.orderId) {
      var oidAssign = String(payload.orderId || "").trim();
      var boyName = String(payload.deliveryBoy || "").trim();
      var boyId = String(payload.deliveryBoyId || "").trim();
      var rName = payload.routeName !== undefined ? String(payload.routeName || "").trim() : null;
      ensureSheetHeader(ss, "Online_Orders", "deliveryBoy");
      ensureSheetHeader(ss, "Online_Orders", "deliveryBoyId");
      ensureSheetHeader(ss, "Online_Orders", "routeName");
      ensureSheetHeader(ss, "Online_Orders", "updatedAt");
      updateFieldById(ss, "Online_Orders", "id", oidAssign, "deliveryBoy", boyName);
      updateFieldById(ss, "Online_Orders", "id", oidAssign, "deliveryBoyId", boyId);
      if (rName !== null) {
        updateFieldById(ss, "Online_Orders", "id", oidAssign, "routeName", rName);
      }
      updateFieldById(ss, "Online_Orders", "id", oidAssign, "updatedAt", getNowIstGs());
      return jsonResponse({
        status: "success",
        action: "assignOrderRider",
        orderId: oidAssign,
        deliveryBoy: boyName,
        deliveryBoyId: boyId,
        routeName: rName,
        version: bumpSheetVersion()
      });
    }

    if (action === "deleteServiceLocation" && payload.locationId) {
      var locs = ensureDefaultServiceLocations_(ss).filter(function(x) { return String(x.id) !== String(payload.locationId); });
      writeObjects(ss, "Service_Locations", SHEET_HEADERS.serviceLocations, locs, { forceWipe: true });
      return jsonResponse({ status: "success", action: "deleteServiceLocation", version: bumpSheetVersion() });
    }

    if (action === "saveStoreHoliday" && payload.holiday) {
      var hol = payload.holiday;
      hol.id = hol.id || ("HOL-" + Date.now());
      hol.date = String(hol.date || "").slice(0, 10);
      hol.city = hol.city || "ALL";
      hol.title = hol.title || "Store Holiday";
      hol.status = hol.status || "Active";
      hol.createdAt = hol.createdAt || getNowIstGs();
      upsertRow(ss, "Store_Holidays", SHEET_HEADERS.storeHolidays, "id", hol);
      return jsonResponse({ status: "success", action: "saveStoreHoliday", holiday: hol, version: bumpSheetVersion() });
    }

    if (action === "deleteStoreHoliday" && payload.holidayId) {
      var hols = sheetToObjects(ss.getSheetByName("Store_Holidays")).filter(function(x) { return String(x.id) !== String(payload.holidayId); });
      writeObjects(ss, "Store_Holidays", SHEET_HEADERS.storeHolidays, hols, { forceWipe: true });
      return jsonResponse({ status: "success", action: "deleteStoreHoliday", version: bumpSheetVersion() });
    }

    if (action === "saveCalendarOverride" && payload.entry) {
      var cEntry = payload.entry;
      var cDate = String(cEntry.date || "").slice(0, 10);
      var cMeta = getCutoffMetaIst_(ss, cEntry.city || "");
      if (!payload.adminBypass && (!cDate || cDate < cMeta.earliestDeliveryDate)) {
        return jsonResponse({
          status: "error",
          code: "CUTOFF_LOCKED",
          message: "Cutoff (" + cMeta.cutoffTime + " IST) passed. Changes allowed from " + cMeta.earliestDeliveryDate + " onward."
        });
      }
      cEntry.id = cEntry.id || ("CAL-" + cDate.replace(/-/g, "") + "-" + String(cEntry.subscriptionId || cEntry.buyerId || Date.now()));
      cEntry.date = cDate;
      var ovQty = parseFloat(cEntry.overrideQty);
      if (isNaN(ovQty) || ovQty < 0) ovQty = 0;
      cEntry.overrideQty = ovQty;
      cEntry.effectiveQty = ovQty;
      cEntry.amount = Number((ovQty * (parseFloat(cEntry.rate) || 0)).toFixed(2));
      cEntry.status = ovQty === 0 ? "Paused" : "Scheduled";
      cEntry.updatedAt = getNowIstGs();
      upsertRow(ss, "Delivery_Calendar", SHEET_HEADERS.deliveryCalendar, "id", cEntry);
      return jsonResponse({ status: "success", action: "saveCalendarOverride", entry: cEntry, version: bumpSheetVersion() });
    }

    if (action === "topupBuyerWallet" && payload.buyerId) {
      var wRes = creditBuyerWallet_(ss, payload.buyerId, payload.amount, payload.mode || "Online", payload.refId || "", payload.note || "Wallet Recharge");
      return jsonResponse(wRes);
    }

    if (action === "updateBuyerBilling" && payload.buyerId) {
      ensureSheetHeader(ss, "Buyers", "allowKhata");
      ensureSheetHeader(ss, "Buyers", "creditLimit");
      ensureSheetHeader(ss, "Buyers", "walletBalance");
      if (payload.allowKhata !== undefined) {
        updateFieldById(ss, "Buyers", "id", payload.buyerId, "allowKhata", String(payload.allowKhata).toLowerCase() === "true" ? "true" : "false");
      }
      if (payload.creditLimit !== undefined) {
        updateFieldById(ss, "Buyers", "id", payload.buyerId, "creditLimit", parseFloat(payload.creditLimit) || 0);
      }
      if (payload.city !== undefined) {
        ensureSheetHeader(ss, "Buyers", "city");
        updateFieldById(ss, "Buyers", "id", payload.buyerId, "city", String(payload.city || "").trim());
      }
      if (payload.area !== undefined) {
        ensureSheetHeader(ss, "Buyers", "area");
        updateFieldById(ss, "Buyers", "id", payload.buyerId, "area", String(payload.area || "").trim());
      }
      return jsonResponse({ status: "success", action: "updateBuyerBilling", version: bumpSheetVersion() });
    }

    if (action === "generateTomorrowSubscriptionOrders") {
      var genRes = generateSubscriptionOrdersForDate_(ss, payload.targetDate || "");
      return jsonResponse(genRes);
    }

    return jsonResponse({ status: "error", message: "Unknown action: " + action });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  } finally {
    lock.releaseLock();
  }
}


function getNowIstGs() {
  return Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "Asia/Kolkata", "yyyy-MM-dd HH:mm");
}
function computeProductSaleDueGs(sale) {
  var pm = String((sale && sale.payment) || "").toLowerCase();
  var isCredit = pm.indexOf("credit") !== -1 || pm.indexOf("khata") !== -1 || pm.indexOf("उधार") !== -1;
  return isCredit ? Number((parseFloat(sale.total) || 0).toFixed(2)) : 0;
}
function computeOnlineOrderDueGs(ord) {
  var st = String((ord && ord.status) || "");
  if (st === "Cancelled") return 0;
  var pm = String((ord && ord.paymentMode) || "").toLowerCase();
  var isCod = pm.indexOf("cod") !== -1 || pm.indexOf("cash") !== -1;
  var isKhata = pm.indexOf("khata") !== -1 || pm.indexOf("credit") !== -1;
  var codPaid = String((ord && ord.codCollected) || "").toLowerCase() === "true";
  if (isCod && st === "Delivered" && codPaid) return 0;
  if (isCod || isKhata) return Number((parseFloat(ord.total) || 0).toFixed(2));
  return 0;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function sheetToObjects(sheet) {
  if (!sheet) return [];
  var rows = sheet.getDataRange().getValues();
  if (rows.length < 2) return [];
  var headers = rows[0];
  return rows.slice(1).map(function(r) {
    var obj = {};
    headers.forEach(function(h, i) {
      if (h !== "" && h !== null && h !== undefined) {
        obj[String(h)] = r[i];
      }
    });
    return obj;
  });
}

function sheetToKeyValue(sheet) {
  if (!sheet) return {};
  var rows = sheet.getDataRange().getValues();
  var obj = {};
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][0] !== "" && rows[i][0] !== null && rows[i][0] !== undefined) {
      obj[String(rows[i][0])] = rows[i][1];
    }
  }
  return obj;
}

function writeKeyValue(ss, sheetName, obj, opts) {
  var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  var allowReplaceProtected = Boolean(opts && opts.allowReplaceProtected === true);
  var merged = {};
  if (sheetName === "Store_Settings") {
    var existing = sheetToKeyValue(sheet);
    Object.keys(existing).forEach(function(ek) {
      merged[ek] = existing[ek];
    });
  }
  Object.keys(obj || {}).forEach(function(k) {
    if (sheetName === "Store_Settings" && k === "adminPasscodesJson" && !allowReplaceProtected) {
      var incomingRaw = String(obj[k] || "").trim();
      var existingRaw = String(merged[k] || "").trim();
      if (existingRaw && existingRaw !== "[]") {
        return; // Keep existing protected adminPasscodesJson unless saved via saveAdminPasscodes
      }
      if (!incomingRaw || incomingRaw === "[]") return;
    }
    merged[k] = obj[k];
  });
  if (sheetName === "Store_Settings") {
    var finalAdm = String(merged.adminPasscodesJson || "").trim();
    if (!finalAdm || finalAdm === "[]") {
      merged.adminPasscodesJson = JSON.stringify([{ id: "ADM-1", name: "Dairy Admin", role: "Owner / Admin", passcodeHash: DEFAULT_ADMIN_SHA256 }]);
    }
  }
  sheet.clearContents();
  var rows = [["key", "value"]];
  Object.keys(merged).forEach(function(k) {
    var val = merged[k];
    if (typeof val === "object" && val !== null) val = JSON.stringify(val);
    rows.push([k, (val !== undefined && val !== null) ? val : ""]);
  });
  sheet.getRange(1, 1, rows.length, 2).setValues(rows);
}

function writeObjects(ss, sheetName, headers, list, opts) {
  var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  // V31.26.0 PERMANENT EMPTY-SHEET WIPE PROTECTION:
  // Never wipe a populated Google Sheet tab with an empty array [] unless opts.forceWipe === true
  var forceWipe = Boolean(opts && opts.forceWipe === true);
  if (!forceWipe && (!list || list.length === 0) && sheet.getLastRow() > 1) {
    try {
      Logger.log("V31.26.0 EMPTY_WIPE_BLOCKED on tab: " + sheetName + " (existing rows: " + (sheet.getLastRow() - 1) + ")");
    } catch (logErr) {}
    return;
  }
  var mergedHeaders = headers.slice();
  try {
    var lastCol = sheet.getLastColumn();
    if (lastCol > 0) {
      var existingHdr = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
      existingHdr.forEach(function(eh) {
        var hName = String(eh || "").trim();
        if (hName && mergedHeaders.indexOf(hName) === -1) {
          mergedHeaders.push(hName);
        }
      });
    }
  } catch (e) {}
  sheet.clearContents();
  var rows = [mergedHeaders];
  (list || []).forEach(function(item) {
    rows.push(mergedHeaders.map(function(h) {
      var v = item[h];
      if (typeof v === "object" && v !== null) return JSON.stringify(v);
      return (v !== undefined && v !== null) ? v : "";
    }));
  });
  sheet.getRange(1, 1, rows.length, mergedHeaders.length).setValues(rows);
  if (rows.length > 1) {
    ["dpin", "pin", "phone"].forEach(function(colName) {
      var ci = mergedHeaders.indexOf(colName);
      if (ci !== -1) {
        try { sheet.getRange(2, ci + 1, rows.length - 1, 1).setNumberFormat("@"); } catch (e) {}
      }
    });
  }
}

function upsertRow(ss, sheetName, headers, idField, item) {
  var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  var rows = sheet.getDataRange().getValues();
  if (rows.length === 0 || (rows.length === 1 && rows[0].join("") === "")) {
    sheet.clearContents();
    sheet.appendRow(headers);
    rows = [headers];
  }
  var sheetHeaders = rows[0].slice();
  var addedHeader = false;
  headers.forEach(function(h) {
    if (sheetHeaders.indexOf(h) === -1) {
      sheetHeaders.push(h);
      addedHeader = true;
    }
  });
  if (addedHeader) {
    sheet.getRange(1, 1, 1, sheetHeaders.length).setValues([sheetHeaders]);
  }

  var idCol = sheetHeaders.indexOf(idField);
  var rowValues = sheetHeaders.map(function(h) {
    var v = item[h];
    if (typeof v === "object" && v !== null) return JSON.stringify(v);
    return (v !== undefined && v !== null) ? v : "";
  });
  if (idCol !== -1) {
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][idCol]) === String(item[idField])) {
        sheet.getRange(i + 1, 1, 1, sheetHeaders.length).setValues([rowValues]);
        return;
      }
    }
  }
  sheet.appendRow(rowValues);
}

function updateFieldById(ss, sheetName, idField, idVal, targetField, newVal) {
  if (!ss) ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!sheetName || !idField || !targetField) {
    Logger.log("updateFieldById is a helper called from doPost(e). Run setupAllSheetHeaders() to sync headers.");
    return;
  }
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return;
  var rows = sheet.getDataRange().getValues();
  if (rows.length < 2) return;
  var idCol = rows[0].indexOf(idField);
  var targetCol = rows[0].indexOf(targetField);
  if (idCol === -1 || targetCol === -1) return;
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][idCol]) === String(idVal)) {
      sheet.getRange(i + 1, targetCol + 1).setValue(newVal);
      return;
    }
  }
}

function saveSupportPhotoToDrive(base64DataUrl, fileName) {
  try {
    var str = String(base64DataUrl || "");
    var commaIdx = str.indexOf(",");
    if (commaIdx === -1) return "";
    var meta = str.substring(0, commaIdx);
    var b64 = str.substring(commaIdx + 1);
    var mime = "image/jpeg";
    var mimeMatch = meta.match(/data:([^;]+);base64/i);
    if (mimeMatch && mimeMatch[1]) mime = mimeMatch[1];
    var bytes = Utilities.base64Decode(b64);
    var blob = Utilities.newBlob(bytes, mime, fileName || ("support_" + new Date().getTime() + ".jpg"));

    var folderName = "Dairy_Mitra_Support_Photos";
    var folders = DriveApp.getFoldersByName(folderName);
    var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);
    var file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return "https://lh3.googleusercontent.com/d/" + file.getId() + "=w1000";
  } catch (err) {
    return "";
  }
}


// ============================================================================
// V29: GMAIL OTP PIN RESET + AUTO ORDER DELIVERED PDF RECEIPT EMAIL
// ============================================================================
function ensureSheetHeader(ss, sheetName, headerName) {
  if (!ss) ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!sheetName || !headerName) {
    Logger.log("ensureSheetHeader is a helper called from doPost(e). Run setupAllSheetHeaders() to sync headers.");
    return;
  }
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return;
  var lastCol = sheet.getLastColumn();
  if (lastCol < 1) return;
  var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  if (headers.indexOf(headerName) === -1) {
    var wasProtected = false;
    var wasWarningOnly = true;
    try {
      var prots = sheet.getProtections(SpreadsheetApp.ProtectionType.RANGE);
      for (var p = 0; p < prots.length; p++) {
        if (prots[p].getDescription() === HEADER_LOCK_DESC) {
          wasProtected = true;
          wasWarningOnly = prots[p].isWarningOnly();
          prots[p].remove();
        }
      }
    } catch (e) {}
    sheet.getRange(1, lastCol + 1).setValue(headerName);
    if (wasProtected) {
      lockSheetHeader_(sheet, !wasWarningOnly);
    }
  }
}

function maskEmailForHint(email) {
  var parts = String(email || "").split("@");
  if (parts.length !== 2) return email;
  var name = parts[0];
  var visible = name.length <= 2 ? name.charAt(0) : name.substring(0, 2);
  return visible + "***@" + parts[1];
}

function escapeHtmlGs(str) {
  return String(str === undefined || str === null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sendBuyerResetOtp(params) {
  try {
    var phone = String((params && params.phone) || "").replace(/\\D/g, "");
    var emailInput = String((params && params.email) || "").trim().toLowerCase();
    if (!/^\\d{10}$/.test(phone)) {
      return { status: "error", message: "Please enter a valid 10-digit mobile number." };
    }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(emailInput)) {
      return { status: "error", message: "Please enter a valid Gmail address." };
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var buyers = sheetToObjects(ss.getSheetByName("Buyers"));
    var buyer = null;
    for (var i = 0; i < buyers.length; i++) {
      if (String(buyers[i].phone || "").replace(/\\D/g, "") === phone) {
        buyer = buyers[i];
        break;
      }
    }
    if (!buyer) {
      return { status: "error", message: "No buyer account found with this mobile number." };
    }

    var savedEmail = String(buyer.email || "").trim().toLowerCase();
    if (!savedEmail) {
      return { status: "error", message: "No Gmail is saved on this account yet. Please update your Email in Profile first." };
    }
    if (savedEmail !== emailInput) {
      return { status: "error", message: "Entered Gmail does not match the registered email for this mobile number." };
    }

    var cache = CacheService.getScriptCache();
    if (cache.get("otp_cd_" + phone)) {
      return { status: "error", message: "Please wait 45 seconds before requesting another OTP." };
    }

    var otp = String(Math.floor(100000 + Math.random() * 900000));
    cache.put("otp_reset_" + phone, JSON.stringify({ otp: otp, email: savedEmail, attempts: 0 }), 300);
    cache.put("otp_cd_" + phone, "1", 45);

    var settings = sheetToKeyValue(ss.getSheetByName("Store_Settings"));
    var storeName = String(settings.dairyName || "Dairy Mitra Fresh");

    var htmlBody = ''
      + '<div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">'
      + '  <div style="background:#1e3a8a;color:#ffffff;padding:16px 20px;">'
      + '    <h2 style="margin:0;font-size:18px;">' + escapeHtmlGs(storeName) + '</h2>'
      + '    <p style="margin:4px 0 0;font-size:13px;opacity:0.9;">Buyer PIN Reset Verification</p>'
      + '  </div>'
      + '  <div style="padding:20px;color:#0f172a;">'
      + '    <p style="margin:0 0 12px;">Hello <strong>' + escapeHtmlGs(buyer.name || "Customer") + '</strong>,</p>'
      + '    <p style="margin:0 0 16px;font-size:14px;">Use the 6-digit OTP below to reset your 4-digit Buyer Login PIN. This code is valid for <strong>5 minutes</strong>.</p>'
      + '    <div style="background:#f1f5f9;border:1px dashed #94a3b8;border-radius:10px;padding:14px;text-align:center;font-size:28px;font-weight:800;letter-spacing:6px;color:#1e40af;margin-bottom:16px;">' + otp + '</div>'
      + '    <p style="margin:0;font-size:12px;color:#64748b;">If you did not request a PIN reset, please ignore this email.</p>'
      + '  </div>'
      + '</div>';

    MailApp.sendEmail({
      to: savedEmail,
      subject: storeName + " — PIN Reset OTP: " + otp,
      htmlBody: htmlBody
    });

    return { status: "success", message: "6-digit OTP sent to " + maskEmailForHint(savedEmail) };
  } catch (err) {
    return { status: "error", message: "Failed to send OTP: " + err.toString() };
  }
}

function verifyBuyerResetOtp(params) {
  try {
    var phone = String((params && params.phone) || "").replace(/\\D/g, "");
    var otpInput = String((params && params.otp) || "").trim();
    var newPin = String((params && params.newPin) || "").trim();

    if (!/^\\d{10}$/.test(phone)) {
      return { status: "error", message: "Invalid 10-digit mobile number." };
    }
    if (!/^\\d{6}$/.test(otpInput)) {
      return { status: "error", message: "Please enter a valid 6-digit OTP." };
    }
    if (!/^\\d{4}$/.test(newPin)) {
      return { status: "error", message: "New PIN must be strictly 4 digits." };
    }

    var cache = CacheService.getScriptCache();
    var raw = cache.get("otp_reset_" + phone);
    if (!raw) {
      return { status: "error", message: "OTP expired or not requested. Please request a new OTP." };
    }

    var record = JSON.parse(raw);
    if (String(record.otp) !== otpInput) {
      var attempts = (parseInt(record.attempts, 10) || 0) + 1;
      if (attempts >= 5) {
        cache.remove("otp_reset_" + phone);
        return { status: "error", message: "Too many incorrect attempts. Please request a new OTP." };
      }
      cache.put("otp_reset_" + phone, JSON.stringify({ otp: record.otp, email: record.email, attempts: attempts }), 300);
      return { status: "error", message: "Incorrect OTP. " + (5 - attempts) + " attempt(s) remaining." };
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Buyers");
    if (!sheet) {
      return { status: "error", message: "Buyers sheet not found." };
    }
    var rows = sheet.getDataRange().getValues();
    if (rows.length < 2) {
      return { status: "error", message: "Buyer record not found." };
    }
    var headers = rows[0];
    var phoneCol = headers.indexOf("phone");
    var pinCol = headers.indexOf("pin");
    if (phoneCol === -1 || pinCol === -1) {
      return { status: "error", message: "Buyers sheet columns missing." };
    }
    var updated = false;
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][phoneCol] || "").replace(/\\D/g, "") === phone) {
        sheet.getRange(i + 1, pinCol + 1).setValue(newPin);
        updated = true;
        break;
      }
    }
    if (!updated) {
      return { status: "error", message: "Buyer record not found." };
    }

    cache.remove("otp_reset_" + phone);
    cache.remove("otp_cd_" + phone);
    bumpSheetVersion();
    return { status: "success", message: "PIN updated successfully! Please login with your new 4-digit PIN." };
  } catch (err) {
    return { status: "error", message: "Verification failed: " + err.toString() };
  }
}

function sendOrderDeliveredEmail(ss, order) {
  try {
    if (!order || String(order.status || "") !== "Delivered") return false;
    var buyerEmail = String(order.buyerEmail || "").trim().toLowerCase();
    if (!buyerEmail) {
      var buyers = sheetToObjects(ss.getSheetByName("Buyers"));
      var orderPhone = String(order.buyerPhone || "").replace(/\\D/g, "");
      for (var i = 0; i < buyers.length; i++) {
        if ((order.buyerId && String(buyers[i].id) === String(order.buyerId)) ||
            (orderPhone && String(buyers[i].phone || "").replace(/\\D/g, "") === orderPhone)) {
          buyerEmail = String(buyers[i].email || "").trim().toLowerCase();
          break;
        }
      }
    }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(buyerEmail)) {
      return false;
    }

    var settings = sheetToKeyValue(ss.getSheetByName("Store_Settings"));
    var storeName = String(settings.dairyName || "Dairy Mitra Fresh");
    var storePhone = String(settings.contactPhone || "");
    var storeAddress = String(settings.storeAddress || "");
    var fssaiNo = String(settings.fssaiNo || "");
    var gstNo = String(settings.gstNo || "");

    var items = [];
    try {
      items = (typeof order.itemsJson === "string") ? JSON.parse(order.itemsJson || "[]") : (order.itemsJson || []);
    } catch (e) { items = []; }

    var itemRowsHtml = "";
    if (Array.isArray(items) && items.length > 0) {
      items.forEach(function(it, idx) {
        var qty = parseFloat(it.qty || 1) || 1;
        var rate = parseFloat(it.rate || 0) || 0;
        var lineTotal = parseFloat(it.total !== undefined ? it.total : (qty * rate)) || 0;
        itemRowsHtml += ''
          + '<tr>'
          + '  <td style="padding:8px;border-bottom:1px solid #e2e8f0;">' + (idx + 1) + '</td>'
          + '  <td style="padding:8px;border-bottom:1px solid #e2e8f0;">' + escapeHtmlGs(it.name || "Dairy Item") + (it.unit ? " (" + escapeHtmlGs(it.unit) + ")" : "") + '</td>'
          + '  <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:center;">' + qty + '</td>'
          + '  <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">Rs. ' + rate.toFixed(2) + '</td>'
          + '  <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:600;">Rs. ' + lineTotal.toFixed(2) + '</td>'
          + '</tr>';
      });
    } else {
      itemRowsHtml = '<tr><td colspan="5" style="padding:10px;text-align:center;color:#64748b;">Order items</td></tr>';
    }

    var orderId = String(order.id || "ORD");
    var subtotal = parseFloat(order.subtotal || 0) || 0;
    var discount = parseFloat(order.discount || 0) || 0;
    var deliveryFee = parseFloat(order.deliveryFee || 0) || 0;
    var total = parseFloat(order.total || 0) || 0;

    var receiptHtml = ''
      + '<!DOCTYPE html><html><head><meta charset="UTF-8"></head>'
      + '<body style="font-family:Arial,sans-serif;color:#0f172a;padding:24px;max-width:680px;margin:0 auto;">'
      + '  <div style="border-bottom:2px solid #1e3a8a;padding-bottom:12px;margin-bottom:16px;display:flex;justify-content:space-between;">'
      + '    <div>'
      + '      <h1 style="margin:0;font-size:22px;color:#1e3a8a;">' + escapeHtmlGs(storeName) + '</h1>'
      + (storeAddress ? '<p style="margin:3px 0;font-size:12px;color:#475569;">' + escapeHtmlGs(storeAddress) + '</p>' : '')
      + (storePhone ? '<p style="margin:2px 0;font-size:12px;color:#475569;">Phone: ' + escapeHtmlGs(storePhone) + '</p>' : '')
      + (fssaiNo || gstNo ? '<p style="margin:2px 0;font-size:11px;color:#64748b;">' + (fssaiNo ? 'FSSAI: ' + escapeHtmlGs(fssaiNo) + '  ' : '') + (gstNo ? 'GSTIN: ' + escapeHtmlGs(gstNo) : '') + '</p>' : '')
      + '    </div>'
      + '    <div style="text-align:right;">'
      + '      <div style="font-size:16px;font-weight:700;color:#059669;">DELIVERED RECEIPT</div>'
      + '      <div style="font-size:12px;color:#475569;margin-top:4px;">Order ID: <strong>' + escapeHtmlGs(orderId) + '</strong></div>'
      + '      <div style="font-size:12px;color:#475569;">Date: ' + escapeHtmlGs(order.date || "") + '</div>'
      + '    </div>'
      + '  </div>'
      + '  <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px;margin-bottom:16px;font-size:13px;">'
      + '    <div><strong>Customer:</strong> ' + escapeHtmlGs(order.buyerName || "Customer") + ' (' + escapeHtmlGs(order.buyerPhone || "") + ')</div>'
      + '    <div style="margin-top:4px;"><strong>Delivery Address:</strong> ' + escapeHtmlGs(order.address || "-") + '</div>'
      + '    <div style="margin-top:4px;"><strong>Delivery Slot:</strong> ' + escapeHtmlGs(order.slot || "-") + ' &nbsp;|&nbsp; <strong>Payment Mode:</strong> ' + escapeHtmlGs(order.paymentMode || "-") + '</div>'
      + '  </div>'
      + '  <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px;">'
      + '    <thead>'
      + '      <tr style="background:#f1f5f9;text-align:left;">'
      + '        <th style="padding:8px;border-bottom:2px solid #cbd5e1;">#</th>'
      + '        <th style="padding:8px;border-bottom:2px solid #cbd5e1;">Item</th>'
      + '        <th style="padding:8px;border-bottom:2px solid #cbd5e1;text-align:center;">Qty</th>'
      + '        <th style="padding:8px;border-bottom:2px solid #cbd5e1;text-align:right;">Rate</th>'
      + '        <th style="padding:8px;border-bottom:2px solid #cbd5e1;text-align:right;">Amount</th>'
      + '      </tr>'
      + '    </thead>'
      + '    <tbody>' + itemRowsHtml + '</tbody>'
      + '  </table>'
      + '  <div style="width:260px;margin-left:auto;font-size:13px;">'
      + '    <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>Subtotal:</span><span>Rs. ' + subtotal.toFixed(2) + '</span></div>'
      + (discount > 0 ? '<div style="display:flex;justify-content:space-between;padding:4px 0;color:#059669;"><span>Discount:</span><span>- Rs. ' + discount.toFixed(2) + '</span></div>' : '')
      + '    <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>Delivery Fee:</span><span>Rs. ' + deliveryFee.toFixed(2) + '</span></div>'
      + '    <div style="display:flex;justify-content:space-between;padding:8px 0;border-top:2px solid #0f172a;font-size:15px;font-weight:800;margin-top:4px;"><span>Grand Total:</span><span>Rs. ' + total.toFixed(2) + '</span></div>'
      + '  </div>'
      + '  <p style="margin-top:24px;font-size:12px;color:#64748b;text-align:center;border-top:1px solid #e2e8f0;padding-top:12px;">Thank you for ordering from ' + escapeHtmlGs(storeName) + '! This is a computer-generated receipt.</p>'
      + '</body></html>';

    var pdfBlob = Utilities.newBlob(receiptHtml, "text/html", "Receipt_" + orderId + ".html")
      .getAs("application/pdf")
      .setName("Receipt_" + orderId + ".pdf");

    var emailBody = ''
      + '<div style="font-family:Arial,sans-serif;max-width:540px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">'
      + '  <div style="background:#059669;color:#ffffff;padding:16px 20px;">'
      + '    <h2 style="margin:0;font-size:18px;">Order Delivered Successfully!</h2>'
      + '    <p style="margin:4px 0 0;font-size:13px;opacity:0.95;">' + escapeHtmlGs(storeName) + ' • Order #' + escapeHtmlGs(orderId) + '</p>'
      + '  </div>'
      + '  <div style="padding:20px;color:#0f172a;font-size:14px;">'
      + '    <p style="margin:0 0 10px;">Hello <strong>' + escapeHtmlGs(order.buyerName || "Customer") + '</strong>,</p>'
      + '    <p style="margin:0 0 12px;">Your order <strong>' + escapeHtmlGs(orderId) + '</strong> (Total: <strong>Rs. ' + total.toFixed(2) + '</strong>) has been delivered.</p>'
      + '    <p style="margin:0 0 12px;">Your official PDF Order Receipt (<strong>Receipt_' + escapeHtmlGs(orderId) + '.pdf</strong>) is attached to this email.</p>'
      + '    <p style="margin:0;font-size:12px;color:#64748b;">Thank you for choosing ' + escapeHtmlGs(storeName) + '!</p>'
      + '  </div>'
      + '</div>';

    MailApp.sendEmail({
      to: buyerEmail,
      subject: storeName + " — Order Delivered! (" + orderId + ")",
      htmlBody: emailBody,
      attachments: [pdfBlob]
    });

    return true;
  } catch (err) {
    Logger.log("sendOrderDeliveredEmail error: " + err.toString());
    return false;
  }
}



// ============================================================================
// V31.26.0: 100% FREE GOOGLE DRIVE PDF SLIP GENERATOR (Dairy_Mitra_Slips)
//         + FREE GMAIL NEW ORDER CONFIRMATION EMAIL (Buyer + Admin)
// ============================================================================
function getOrCreateSlipFolder_() {
  var folderName = "Dairy_Mitra_Slips";
  var it = DriveApp.getFoldersByName(folderName);
  if (it.hasNext()) return it.next();
  return DriveApp.createFolder(folderName);
}

function generateAndSaveSlipPdf_(ss, payload) {
  try {
    var slipType = String((payload && payload.slipType) || "").trim().toLowerCase();
    if (slipType !== "milk" && slipType !== "sale") {
      return { status: "error", message: "Unsupported slipType: " + slipType };
    }

    var settings = sheetToKeyValue(ss.getSheetByName("Store_Settings"));
    var storeName = String(settings.dairyName || "Dairy Mitra Fresh");
    var storePhone = String(settings.contactPhone || "");
    var storeAddress = String(settings.storeAddress || "");
    var fssaiNo = String(settings.fssaiNo || "");
    var gstNo = String(settings.gstNo || "");
    var footerNote = String(settings.waFooterNote || ("Dhanyawad — " + storeName));

    var recordId = "";
    var fileBase = "";
    var titleBadge = "";
    var bodyHtml = "";
    var emailSubject = "";
    var customerEmail = "";

    if (slipType === "milk") {
      var entry = (payload && payload.entry) || {};
      var member = (payload && payload.member) || {};
      recordId = String(entry.id || Date.now());
      fileBase = "Milk_Slip_" + recordId.replace(/[^A-Za-z0-9_-]/g, "");
      titleBadge = "MILK COLLECTION SLIP";
      var memName = String(member.name || entry.memberName || entry.memberId || "Member");
      var memId = String(entry.memberId || member.id || "-");
      var memPhone = String(member.phone || "");
      var qty = parseFloat(entry.qty || 0) || 0;
      var fat = parseFloat(entry.fat || 0) || 0;
      var snf = parseFloat(entry.snf || 0) || 0;
      var rate = parseFloat(entry.rate || 0) || 0;
      var total = parseFloat(entry.total || (qty * rate)) || 0;
      emailSubject = storeName + " — Milk Slip #" + recordId;

      bodyHtml = ''
        + '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px;margin-bottom:16px;font-size:13px;">'
        + '  <div><strong>Farmer / Member:</strong> ' + escapeHtmlGs(memName) + ' (' + escapeHtmlGs(memId) + ')</div>'
        + (memPhone ? '  <div style="margin-top:4px;"><strong>Mobile:</strong> ' + escapeHtmlGs(memPhone) + '</div>' : '')
        + '  <div style="margin-top:4px;"><strong>Date &amp; Shift:</strong> ' + escapeHtmlGs(entry.date || "") + ' &nbsp;|&nbsp; ' + escapeHtmlGs(entry.shift || "-") + '</div>'
        + '</div>'
        + '<table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px;">'
        + '  <thead><tr style="background:#1e3a8a;color:#ffffff;">'
        + '    <th style="padding:9px;text-align:left;">Milk Type</th>'
        + '    <th style="padding:9px;text-align:center;">Qty (Ltr)</th>'
        + '    <th style="padding:9px;text-align:center;">Fat %</th>'
        + '    <th style="padding:9px;text-align:center;">SNF %</th>'
        + '    <th style="padding:9px;text-align:right;">Rate (Rs.)</th>'
        + '    <th style="padding:9px;text-align:right;">Total (Rs.)</th>'
        + '  </tr></thead>'
        + '  <tbody><tr>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;font-weight:600;">' + escapeHtmlGs(entry.milkType || "Milk") + '</td>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:center;">' + qty.toFixed(2) + '</td>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:center;">' + fat.toFixed(1) + '%</td>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:center;">' + snf.toFixed(1) + '%</td>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;">Rs. ' + rate.toFixed(2) + '</td>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;color:#059669;">Rs. ' + total.toFixed(2) + '</td>'
        + '  </tr></tbody>'
        + '</table>'
        + '<div style="text-align:right;padding:12px 14px;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:8px;font-size:16px;font-weight:700;color:#065f46;">'
        + '  Total Payable Amount: Rs. ' + total.toFixed(2)
        + '</div>';
    } else {
      var sale = (payload && payload.sale) || {};
      recordId = String(sale.id || Date.now());
      fileBase = "Counter_Bill_" + recordId.replace(/[^A-Za-z0-9_-]/g, "");
      titleBadge = "IN-HOUSE COUNTER BILL";
      var custName = String(sale.customer || "Walk-in Customer");
      var custPhone = String(sale.customerPhone || "");
      customerEmail = String(payload.customerEmail || sale.customerEmail || "").trim().toLowerCase();
      var sQty = parseFloat(sale.qty || 1) || 1;
      var sRate = parseFloat(sale.rate || 0) || 0;
      var sTotal = parseFloat(sale.total || (sQty * sRate)) || 0;
      emailSubject = storeName + " — Counter Bill #" + recordId;

      bodyHtml = ''
        + '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px;margin-bottom:16px;font-size:13px;">'
        + '  <div><strong>Customer:</strong> ' + escapeHtmlGs(custName) + '</div>'
        + (custPhone ? '  <div style="margin-top:4px;"><strong>Mobile:</strong> ' + escapeHtmlGs(custPhone) + '</div>' : '')
        + '  <div style="margin-top:4px;"><strong>Date:</strong> ' + escapeHtmlGs(sale.date || "") + ' &nbsp;|&nbsp; <strong>Payment:</strong> ' + escapeHtmlGs(sale.payment || "Cash") + '</div>'
        + '</div>'
        + '<table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px;">'
        + '  <thead><tr style="background:#1e3a8a;color:#ffffff;">'
        + '    <th style="padding:9px;text-align:left;">#</th>'
        + '    <th style="padding:9px;text-align:left;">Product / Item</th>'
        + '    <th style="padding:9px;text-align:center;">Qty</th>'
        + '    <th style="padding:9px;text-align:right;">Rate (Rs.)</th>'
        + '    <th style="padding:9px;text-align:right;">Amount (Rs.)</th>'
        + '  </tr></thead>'
        + '  <tbody><tr>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;">1</td>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;font-weight:600;">' + escapeHtmlGs(sale.productName || "Dairy Item") + '</td>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:center;">' + sQty + '</td>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;">Rs. ' + sRate.toFixed(2) + '</td>'
        + '    <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;color:#059669;">Rs. ' + sTotal.toFixed(2) + '</td>'
        + '  </tr></tbody>'
        + '</table>'
        + '<div style="text-align:right;padding:12px 14px;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:8px;font-size:16px;font-weight:700;color:#065f46;">'
        + '  Grand Total: Rs. ' + sTotal.toFixed(2)
        + '</div>';
    }

    var fullHtml = ''
      + '<!DOCTYPE html><html><head><meta charset="UTF-8"></head>'
      + '<body style="font-family:Arial,sans-serif;color:#0f172a;padding:24px;max-width:680px;margin:0 auto;">'
      + '  <div style="border-bottom:2px solid #1e3a8a;padding-bottom:12px;margin-bottom:16px;display:flex;justify-content:space-between;">'
      + '    <div>'
      + '      <h1 style="margin:0;font-size:22px;color:#1e3a8a;">' + escapeHtmlGs(storeName) + '</h1>'
      + (storeAddress ? '<p style="margin:3px 0;font-size:12px;color:#475569;">' + escapeHtmlGs(storeAddress) + '</p>' : '')
      + (storePhone ? '<p style="margin:2px 0;font-size:12px;color:#475569;">Phone: ' + escapeHtmlGs(storePhone) + '</p>' : '')
      + (fssaiNo || gstNo ? '<p style="margin:2px 0;font-size:11px;color:#64748b;">' + (fssaiNo ? 'FSSAI: ' + escapeHtmlGs(fssaiNo) + '  ' : '') + (gstNo ? 'GSTIN: ' + escapeHtmlGs(gstNo) : '') + '</p>' : '')
      + '    </div>'
      + '    <div style="text-align:right;">'
      + '      <div style="font-size:14px;font-weight:700;color:#059669;">' + titleBadge + '</div>'
      + '      <div style="font-size:12px;color:#475569;margin-top:4px;">Ref ID: <strong>' + escapeHtmlGs(recordId) + '</strong></div>'
      + '    </div>'
      + '  </div>'
      + bodyHtml
      + '  <div style="margin-top:22px;padding-top:12px;border-top:1px dashed #cbd5e1;text-align:center;font-size:12px;color:#64748b;">'
      + '    ' + escapeHtmlGs(footerNote) + ' • Computer-generated PDF slip'
      + '  </div>'
      + '</body></html>';

    var pdfBlob = Utilities.newBlob(fullHtml, "text/html", fileBase + ".html")
      .getAs("application/pdf")
      .setName(fileBase + ".pdf");

    var folder = getOrCreateSlipFolder_();
    var file = folder.createFile(pdfBlob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    var fileId = file.getId();
    var pdfUrl = "https://drive.google.com/file/d/" + fileId + "/view";
    var downloadUrl = "https://drive.google.com/uc?export=download&id=" + fileId;

    // Persist pdfUrl back to the matching sheet row
    try {
      var targetSheet = slipType === "milk" ? "दूध संकलन (Milk Purchase)" : "उत्पाद बिक्री (Product Sales)";
      ensureSheetHeader(ss, targetSheet, "pdfUrl");
      updateFieldById(ss, targetSheet, "id", recordId, "pdfUrl", pdfUrl);
    } catch (sheetErr) {
      Logger.log("pdfUrl sheet update warning: " + sheetErr.toString());
    }

    // Optional Free Gmail PDF Counter Bill when customerEmail is valid
    var emailed = false;
    if (slipType === "sale" && /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(customerEmail)) {
      try {
        MailApp.sendEmail({
          to: customerEmail,
          subject: emailSubject,
          htmlBody: '<div style="font-family:Arial,sans-serif;max-width:540px;margin:0 auto;border:1px solid #e2e8f0;border-radius:10px;padding:18px;color:#0f172a;">'
            + '<h2 style="margin:0 0 8px;color:#1e3a8a;font-size:18px;">' + escapeHtmlGs(storeName) + ' — Counter Bill</h2>'
            + '<p style="margin:0 0 10px;font-size:14px;">Your PDF bill (<strong>' + escapeHtmlGs(fileBase + ".pdf") + '</strong>) is attached.</p>'
            + '<p style="margin:0 0 10px;font-size:13px;"><a href="' + pdfUrl + '" style="color:#059669;font-weight:700;">📄 View / Download PDF Online</a></p>'
            + '<p style="margin:0;font-size:12px;color:#64748b;">' + escapeHtmlGs(footerNote) + '</p>'
            + '</div>',
          attachments: [pdfBlob]
        });
        emailed = true;
      } catch (mailErr) {
        Logger.log("Counter bill PDF email skipped: " + mailErr.toString());
      }
    }

    return {
      status: "success",
      slipType: slipType,
      recordId: recordId,
      fileId: fileId,
      fileName: fileBase + ".pdf",
      pdfUrl: pdfUrl,
      downloadUrl: downloadUrl,
      emailed: emailed
    };
  } catch (err) {
    Logger.log("generateAndSaveSlipPdf_ error: " + err.toString());
    return { status: "error", message: "PDF generation failed: " + err.toString() };
  }
}

function sendNewOrderConfirmationEmail_(ss, order) {
  try {
    if (!order) return { sent: false, skipped: "no_order" };
    if (String(order.orderMailSent || "").toLowerCase() === "true") {
      return { sent: false, skipped: "already_sent" };
    }

    var settings = sheetToKeyValue(ss.getSheetByName("Store_Settings"));
    if (String(settings.emailNewOrderAlert || "true").toLowerCase() === "false") {
      return { sent: false, skipped: "disabled" };
    }

    var emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    var buyerEmail = String(order.buyerEmail || "").trim().toLowerCase();
    if (!emailRegex.test(buyerEmail)) {
      var buyers = sheetToObjects(ss.getSheetByName("Buyers"));
      var orderPhone = String(order.buyerPhone || "").replace(/\\D/g, "");
      for (var i = 0; i < buyers.length; i++) {
        if ((order.buyerId && String(buyers[i].id) === String(order.buyerId)) ||
            (orderPhone && String(buyers[i].phone || "").replace(/\\D/g, "") === orderPhone)) {
          buyerEmail = String(buyers[i].email || "").trim().toLowerCase();
          break;
        }
      }
    }
    var adminEmail = String(settings.contactEmail || "").trim().toLowerCase();
    var hasBuyer = emailRegex.test(buyerEmail);
    var hasAdmin = emailRegex.test(adminEmail) && adminEmail !== buyerEmail;
    if (!hasBuyer && !hasAdmin) {
      return { sent: false, skipped: "no_valid_recipient" };
    }

    var storeName = String(settings.dairyName || "Dairy Mitra Fresh");
    var storePhone = String(settings.contactPhone || "");
    var storeAddress = String(settings.storeAddress || "");
    var orderId = String(order.id || "ORD");
    var total = parseFloat(order.total || 0) || 0;
    var subtotal = parseFloat(order.subtotal || total) || 0;
    var discount = parseFloat(order.discount || 0) || 0;
    var deliveryFee = parseFloat(order.deliveryFee || 0) || 0;

    var items = [];
    try {
      items = (typeof order.itemsJson === "string") ? JSON.parse(order.itemsJson || "[]") : (order.itemsJson || []);
    } catch (e) { items = []; }

    var itemRowsHtml = "";
    if (Array.isArray(items) && items.length > 0) {
      items.forEach(function(it, idx) {
        var q = parseFloat(it.qty || 1) || 1;
        var r = parseFloat(it.rate || 0) || 0;
        var lt = parseFloat(it.total !== undefined ? it.total : (q * r)) || 0;
        itemRowsHtml += '<tr>'
          + '<td style="padding:7px;border-bottom:1px solid #e2e8f0;">' + (idx + 1) + '</td>'
          + '<td style="padding:7px;border-bottom:1px solid #e2e8f0;">' + escapeHtmlGs(it.name || "Dairy Item") + (it.unit ? ' (' + escapeHtmlGs(it.unit) + ')' : '') + '</td>'
          + '<td style="padding:7px;border-bottom:1px solid #e2e8f0;text-align:center;">' + q + '</td>'
          + '<td style="padding:7px;border-bottom:1px solid #e2e8f0;text-align:right;">Rs. ' + r.toFixed(2) + '</td>'
          + '<td style="padding:7px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:600;">Rs. ' + lt.toFixed(2) + '</td>'
          + '</tr>';
      });
    } else {
      itemRowsHtml = '<tr><td colspan="5" style="padding:8px;text-align:center;color:#64748b;">Order items</td></tr>';
    }

    var summaryHtml = ''
      + '<!DOCTYPE html><html><head><meta charset="UTF-8"></head>'
      + '<body style="font-family:Arial,sans-serif;color:#0f172a;padding:24px;max-width:680px;margin:0 auto;">'
      + '  <div style="border-bottom:2px solid #1e3a8a;padding-bottom:12px;margin-bottom:16px;display:flex;justify-content:space-between;">'
      + '    <div>'
      + '      <h1 style="margin:0;font-size:21px;color:#1e3a8a;">' + escapeHtmlGs(storeName) + '</h1>'
      + (storeAddress ? '<p style="margin:3px 0;font-size:12px;color:#475569;">' + escapeHtmlGs(storeAddress) + '</p>' : '')
      + (storePhone ? '<p style="margin:2px 0;font-size:12px;color:#475569;">Phone: ' + escapeHtmlGs(storePhone) + '</p>' : '')
      + '    </div>'
      + '    <div style="text-align:right;">'
      + '      <div style="font-size:15px;font-weight:700;color:#2563eb;">ORDER CONFIRMED</div>'
      + '      <div style="font-size:12px;color:#475569;margin-top:4px;">Order ID: <strong>' + escapeHtmlGs(orderId) + '</strong></div>'
      + '      <div style="font-size:12px;color:#475569;">Date: ' + escapeHtmlGs(order.date || "") + ' ' + escapeHtmlGs(order.time || "") + '</div>'
      + '    </div>'
      + '  </div>'
      + '  <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px;margin-bottom:14px;font-size:13px;">'
      + '    <div><strong>Customer:</strong> ' + escapeHtmlGs(order.buyerName || "Customer") + ' (' + escapeHtmlGs(order.buyerPhone || "-") + ')</div>'
      + '    <div style="margin-top:4px;"><strong>Delivery Address:</strong> ' + escapeHtmlGs(order.address || "-") + '</div>'
      + '    <div style="margin-top:4px;"><strong>Slot:</strong> ' + escapeHtmlGs(order.slot || "-") + ' &nbsp;|&nbsp; <strong>Payment:</strong> ' + escapeHtmlGs(order.paymentMode || "-") + '</div>'
      + '  </div>'
      + '  <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:14px;">'
      + '    <thead><tr style="background:#1e3a8a;color:#ffffff;">'
      + '      <th style="padding:8px;text-align:left;">#</th>'
      + '      <th style="padding:8px;text-align:left;">Item</th>'
      + '      <th style="padding:8px;text-align:center;">Qty</th>'
      + '      <th style="padding:8px;text-align:right;">Rate</th>'
      + '      <th style="padding:8px;text-align:right;">Total</th>'
      + '    </tr></thead>'
      + '    <tbody>' + itemRowsHtml + '</tbody>'
      + '  </table>'
      + '  <div style="text-align:right;font-size:13px;line-height:1.7;">'
      + '    <div>Subtotal: Rs. ' + subtotal.toFixed(2) + '</div>'
      + (discount > 0 ? '<div>Discount: -Rs. ' + discount.toFixed(2) + '</div>' : '')
      + (deliveryFee > 0 ? '<div>Delivery Fee: Rs. ' + deliveryFee.toFixed(2) + '</div>' : '')
      + '    <div style="font-size:16px;font-weight:700;color:#1e3a8a;margin-top:4px;">Grand Total: Rs. ' + total.toFixed(2) + '</div>'
      + '  </div>'
      + '</body></html>';

    var pdfBlob = Utilities.newBlob(summaryHtml, "text/html", "Order_Summary_" + orderId + ".html")
      .getAs("application/pdf")
      .setName("Order_Summary_" + orderId + ".pdf");

    var buyerSent = false;
    var adminSent = false;

    if (hasBuyer) {
      try {
        MailApp.sendEmail({
          to: buyerEmail,
          subject: storeName + " — Order Confirmed! (" + orderId + ")",
          htmlBody: '<div style="font-family:Arial,sans-serif;max-width:540px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">'
            + '<div style="background:#1e3a8a;color:#ffffff;padding:16px 20px;">'
            + '  <h2 style="margin:0;font-size:18px;">Order Confirmed!</h2>'
            + '  <p style="margin:4px 0 0;font-size:13px;opacity:0.95;">' + escapeHtmlGs(storeName) + ' • Order #' + escapeHtmlGs(orderId) + '</p>'
            + '</div>'
            + '<div style="padding:20px;color:#0f172a;font-size:14px;">'
            + '  <p style="margin:0 0 10px;">Hello <strong>' + escapeHtmlGs(order.buyerName || "Customer") + '</strong>,</p>'
            + '  <p style="margin:0 0 10px;">Thank you! Your order <strong>' + escapeHtmlGs(orderId) + '</strong> (Total: <strong>Rs. ' + total.toFixed(2) + '</strong>, Mode: ' + escapeHtmlGs(order.paymentMode || "-") + ') has been received.</p>'
            + '  <p style="margin:0 0 10px;"><strong>Delivery Slot:</strong> ' + escapeHtmlGs(order.slot || "-") + '</p>'
            + '  <p style="margin:0;font-size:12px;color:#64748b;">Your PDF Order Summary is attached to this email.</p>'
            + '</div></div>',
          attachments: [pdfBlob]
        });
        buyerSent = true;
      } catch (bErr) {
        Logger.log("Buyer order confirmation email error: " + bErr.toString());
      }
    }

    if (hasAdmin) {
      try {
        MailApp.sendEmail({
          to: adminEmail,
          subject: "New Online Order: " + orderId + " (Rs. " + total.toFixed(2) + ") — " + (order.buyerName || "Customer"),
          htmlBody: '<div style="font-family:Arial,sans-serif;max-width:540px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;padding:18px;color:#0f172a;font-size:14px;">'
            + '<h2 style="margin:0 0 8px;color:#059669;font-size:18px;">🛒 New Online Order Received</h2>'
            + '<p style="margin:0 0 8px;"><strong>Order ID:</strong> ' + escapeHtmlGs(orderId) + ' | <strong>Total:</strong> Rs. ' + total.toFixed(2) + '</p>'
            + '<p style="margin:0 0 8px;"><strong>Customer:</strong> ' + escapeHtmlGs(order.buyerName || "-") + ' (' + escapeHtmlGs(order.buyerPhone || "-") + ')</p>'
            + '<p style="margin:0 0 8px;"><strong>Payment:</strong> ' + escapeHtmlGs(order.paymentMode || "-") + ' | <strong>Slot:</strong> ' + escapeHtmlGs(order.slot || "-") + '</p>'
            + '<p style="margin:0;font-size:13px;color:#475569;"><strong>Address:</strong> ' + escapeHtmlGs(order.address || "-") + '</p>'
            + '</div>',
          attachments: [pdfBlob]
        });
        adminSent = true;
      } catch (aErr) {
        Logger.log("Admin new order alert email error: " + aErr.toString());
      }
    }

    return { sent: buyerSent || adminSent, buyerSent: buyerSent, adminSent: adminSent };
  } catch (err) {
    Logger.log("sendNewOrderConfirmationEmail_ error: " + err.toString());
    return { sent: false, error: err.toString() };
  }
}

// ============================================================================
// V31.26.0: GOOGLE DRIVE JSON PROXY FOR BUYER LOTTIE LOADER (CORS-FREE, 100% FREE)
// ============================================================================
function extractDriveFileId_(input) {
  var s = String(input || "").trim();
  if (!s) return "";
  var m = s.match(/\\/file\\/d\\/([A-Za-z0-9_-]{10,})/);
  if (m && m[1]) return m[1];
  m = s.match(/\\/d\\/([A-Za-z0-9_-]{10,})/);
  if (m && m[1]) return m[1];
  m = s.match(/[?&]id=([A-Za-z0-9_-]{10,})/);
  if (m && m[1]) return m[1];
  if (/^[A-Za-z0-9_-]{20,}$/.test(s)) return s;
  return "";
}

function getDriveLottieJson_(params) {
  try {
    var rawInput = (params && (params.fileId || params.url || params.driveUrl)) || "";
    var fileId = extractDriveFileId_(rawInput);
    if (!fileId) {
      return { status: "error", message: "Invalid Google Drive file link or ID" };
    }
    var file = DriveApp.getFileById(fileId);
    var blob = file.getBlob();
    var bytes = blob.getBytes();
    if (bytes.length > 2 * 1024 * 1024) {
      return { status: "error", message: "JSON file too large (max 2 MB allowed)" };
    }
    var text = blob.getDataAsString("UTF-8");
    var parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object") {
      return { status: "error", message: "File does not contain a valid JSON object" };
    }
    return {
      status: "success",
      fileId: fileId,
      name: file.getName(),
      bytes: bytes.length,
      data: parsed
    };
  } catch (err) {
    return { status: "error", message: "Drive JSON read failed: " + String(err) };
  }
}

// ============================================================================
// V30: DELIVERY BOY PORTAL (/delivery) + COD CASH DEPOSIT VERIFICATION
// ============================================================================
function normalizePhone10(p) {
  var d = String(p || "").replace(/\\D/g, "");
  return d.length > 10 ? d.slice(-10) : d;
}

function authenticateRider(ss, phone, pin) {
  var cleanPhone = normalizePhone10(phone);
  var cleanPin = String(pin || "").trim();
  if (!/^\\d{10}$/.test(cleanPhone)) {
    return { ok: false, message: "Please enter a valid 10-digit mobile number." };
  }
  if (!/^\\d{4}$/.test(cleanPin)) {
    return { ok: false, message: "Please enter a valid 4-digit PIN." };
  }
  var now = Date.now();
  var lockKey = "SEC_LOCK_RIDER_" + cleanPhone;
  var lockState = getLockState_(lockKey);
  if (lockState.lockUntil && lockState.lockUntil > now) {
    var remText = formatLockRemaining_(lockState.lockUntil - now);
    appendSecurityAuditLog_(ss, "RIDER", cleanPhone, cleanPhone, "RIDER_LOGIN_LOCKED_15M", "BLOCKED", "Attempt during 15m lockout; remaining " + remText);
    return { ok: false, locked: true, lockUntil: lockState.lockUntil, message: "🔒 Too many wrong PIN attempts (5/5). Try again in " + remText + "." };
  }
  if (lockState.lockUntil && lockState.lockUntil <= now) {
    lockState = { count: 0, lockUntil: 0 };
    clearLockState_(lockKey);
  }

  var staff = sheetToObjects(ss.getSheetByName("Staff_Directory"));
  for (var i = 0; i < staff.length; i++) {
    var s = staff[i];
    if (normalizePhone10(s.phone) === cleanPhone) {
      var riderId = String(s.id || cleanPhone);
      var riderName = String(s.name || cleanPhone);
      var savedPin = String(s.dpin !== undefined && s.dpin !== "" ? s.dpin : (s.pin || "")).replace(/^[']/, "").trim();
      if (/^\\d{1,3}$/.test(savedPin)) savedPin = ("0000" + savedPin).slice(-4);
      if (!savedPin) {
        return { ok: false, message: "Delivery PIN is not set for this account yet. Ask Admin to set a 4-digit PIN (dpin) in HRM → Staff Directory." };
      }
      if (savedPin !== cleanPin) {
        var nextCount = (lockState.count || 0) + 1;
        if (nextCount >= SEC_MAX_ATTEMPTS) {
          var lockUntil = now + SEC_LOCKOUT_MS;
          saveLockState_(lockKey, { count: nextCount, lockUntil: lockUntil });
          appendSecurityAuditLog_(ss, "RIDER", riderId, riderName, "RIDER_LOGIN_LOCKED_15M", "LOCKED", "5/5 wrong PIN attempts (" + cleanPhone + ") — locked 15m");
          return { ok: false, locked: true, lockUntil: lockUntil, message: "🔒 5 wrong PIN attempts! Account locked for 15 minutes." };
        }
        saveLockState_(lockKey, { count: nextCount, lockUntil: 0 });
        var left = SEC_MAX_ATTEMPTS - nextCount;
        appendSecurityAuditLog_(ss, "RIDER", riderId, riderName, "RIDER_LOGIN_FAILED", "FAILED", "Wrong PIN for " + cleanPhone + " (Attempt " + nextCount + "/" + SEC_MAX_ATTEMPTS + ")");
        return { ok: false, message: "Incorrect 4-digit PIN. (" + nextCount + "/" + SEC_MAX_ATTEMPTS + " attempts — " + left + " left)" };
      }
      if (String(s.status || "Active").toLowerCase() === "inactive") {
        appendSecurityAuditLog_(ss, "RIDER", riderId, riderName, "RIDER_LOGIN_FAILED", "BLOCKED", "Account Inactive (" + cleanPhone + ")");
        return { ok: false, message: "This staff account is currently Inactive." };
      }
      clearLockState_(lockKey);
      appendSecurityAuditLog_(ss, "RIDER", riderId, riderName, "RIDER_LOGIN_SUCCESS", "SUCCESS", "Mobile: " + cleanPhone);
      return { ok: true, rider: s };
    }
  }
  appendSecurityAuditLog_(ss, "RIDER", cleanPhone, "Unknown", "RIDER_LOGIN_FAILED", "FAILED", "Mobile not found: " + cleanPhone);
  return { ok: false, message: "No staff account found with mobile " + cleanPhone + "." };
}

function isOrderAssignedToRider(order, rider) {
  if (!order || !rider) return false;
  var rName = String(rider.name || "").trim().toLowerCase();
  var rId = String(rider.id || "").trim().toLowerCase();
  var dbId = String(order.deliveryBoyId || "").trim().toLowerCase();
  if (rId && dbId && dbId === rId) return true;
  var db = String(order.deliveryBoy || "").trim().toLowerCase();
  if (!db) return false;
  if (rName && (db === rName || db.indexOf(rName) !== -1)) return true;
  if (rId && db.indexOf(rId) !== -1) return true;
  return false;
}

function getRiderData(params) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var auth = authenticateRider(ss, params.phone, params.pin);
    if (!auth.ok) {
      return { status: "error", message: auth.message };
    }
    var rider = auth.rider;
    var allOrders = sheetToObjects(ss.getSheetByName("Online_Orders"));
    var myOrders = allOrders.filter(function(o) {
      return isOrderAssignedToRider(o, rider);
    });
    var allDeposits = sheetToObjects(ss.getSheetByName("Rider_Cash_Deposits"));
    var rPhone = normalizePhone10(rider.phone);
    var myDeposits = allDeposits.filter(function(d) {
      return String(d.riderId || "") === String(rider.id || "") ||
             normalizePhone10(d.riderPhone) === rPhone;
    });
    var settings = sheetToKeyValue(ss.getSheetByName("Store_Settings"));
    return {
      status: "success",
      version: getSheetVersion(),
      rider: {
        id: String(rider.id || ""),
        name: String(rider.name || ""),
        phone: String(rider.phone || ""),
        role: String(rider.role || "Delivery Boy"),
        hubName: String(rider.hubName || ""),
        routeName: String(rider.routeName || ""),
        riderStatus: String(rider.riderStatus || "Active")
      },
      store: {
        dairyName: String(settings.dairyName || "Dairy Mitra Fresh"),
        contactPhone: String(settings.contactPhone || ""),
        storeAddress: String(settings.storeAddress || "")
      },
      serviceLocations: ensureDefaultServiceLocations_(ss),
      orders: myOrders,
      deposits: myDeposits
    };
  } catch (err) {
    return { status: "error", message: err.toString() };
  }
}

function setRiderMode(ss, payload) {
  var auth = authenticateRider(ss, payload.phone, payload.pin);
  if (!auth.ok) return { status: "error", message: auth.message };
  var mode = String(payload.riderStatus || "Active").trim();
  if (mode !== "Silent") mode = "Active";
  ensureSheetHeader(ss, "Staff_Directory", "riderStatus");
  updateFieldById(ss, "Staff_Directory", "id", auth.rider.id, "riderStatus", mode);
  return {
    status: "success",
    action: "setRiderMode",
    riderStatus: mode,
    version: bumpSheetVersion()
  };
}

function updateDeliveryStage(ss, payload) {
  if (!ss) ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!payload || typeof payload !== "object") {
    Logger.log("updateDeliveryStage is called automatically from /delivery portal via doPost(e).");
    return { status: "error", message: "Helper function: call via doPost(e) with payload." };
  }
  var auth = authenticateRider(ss, payload.phone, payload.pin);
  if (!auth.ok) return { status: "error", message: auth.message };
  var orderId = String(payload.orderId || "").trim();
  if (!orderId) return { status: "error", message: "Missing orderId." };

  var allOrders = sheetToObjects(ss.getSheetByName("Online_Orders"));
  var order = null;
  for (var i = 0; i < allOrders.length; i++) {
    if (String(allOrders[i].id) === orderId) {
      order = allOrders[i];
      break;
    }
  }
  if (!order) return { status: "error", message: "Order not found: " + orderId };
  if (!isOrderAssignedToRider(order, auth.rider)) {
    return { status: "error", message: "This order is not assigned to you." };
  }

  var stage = String(payload.deliveryStage || "").trim();
  var allowedStages = [
    "Near by Pickup",
    "Pickup Done",
    "On the Way",
    "Near by Location",
    "Not Received",
    "Delivered"
  ];
  if (allowedStages.indexOf(stage) === -1) {
    return { status: "error", message: "Invalid delivery stage: " + stage };
  }

  ensureSheetHeader(ss, "Online_Orders", "deliveryStage");
  ensureSheetHeader(ss, "Online_Orders", "codCollected");
  ensureSheetHeader(ss, "Online_Orders", "notReceivedReason");
  ensureSheetHeader(ss, "Online_Orders", "deliveryNote");
  ensureSheetHeader(ss, "Online_Orders", "deliveredAt");
  ensureSheetHeader(ss, "Online_Orders", "deliveryMailSent");

  updateFieldById(ss, "Online_Orders", "id", orderId, "deliveryStage", stage);
  order.deliveryStage = stage;

  var newOrderStatus = String(order.status || "Confirmed");
  var tz = Session.getScriptTimeZone() || "Asia/Kolkata";
  var nowStr = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd HH:mm");

  if (stage === "Near by Pickup" || stage === "Pickup Done" || stage === "On the Way" || stage === "Near by Location") {
    newOrderStatus = "Out for Delivery";
  } else if (stage === "Delivered") {
    newOrderStatus = "Delivered";
    updateFieldById(ss, "Online_Orders", "id", orderId, "deliveredAt", nowStr);
    order.deliveredAt = nowStr;
    if (payload.codCollected === true || String(payload.codCollected || "").toLowerCase() === "true") {
      updateFieldById(ss, "Online_Orders", "id", orderId, "codCollected", "true");
      order.codCollected = "true";
      // V31.26.0: Post idempotent COD Receivable JE under Sundry Debtors (LH-SNDBT -> LH-COD-RECV)
      // Skipped from LH-SALES sum to avoid double-count with Online_Orders Delivered revenue.
      try {
        var riderStaff = (typeof auth !== "undefined" && auth && auth.rider) ? auth.rider : findStaffByIdOrName_(ss, order.deliveryBoyId, order.deliveryBoy);
        var codSubLedger = getRiderCodLedgerId_(riderStaff) || (String(order.deliveryBoy || "RIDER").trim() + "-COD-RECV");
        var riderLabel = String((riderStaff && riderStaff.name) || order.deliveryBoy || "Delivery Boy").trim();
        var codAmt = Number((parseFloat(order.total || "0") || 0).toFixed(2));
        if (codAmt > 0) {
          var jeCodObj = {
            id: "JE-COD-" + orderId,
            autoRef: "COD-DELIV-" + orderId,
            date: Utilities.formatDate(new Date(), tz, "yyyy-MM-dd"),
            voucherNo: orderId,
            type: "Receipt",
            ledgerId: "LH-SALES",
            ledgerName: "Dairy Counter & Online Sales",
            accountId: "LH-COD-RECV",
            accountName: "COD Collection Receivables",
            amount: codAmt,
            party: riderLabel + " (" + codSubLedger + ")",
            narration: "COD collected on delivery • " + orderId + " • Sub-ledger: " + codSubLedger,
            staffId: codSubLedger
          };
          removeLegacyOnlineCodJe_(ss, orderId);
          upsertRow(ss, "Journal_Entries", SHEET_HEADERS.journalEntries, "id", jeCodObj);
        }
      } catch (jeErr) {}
    }
    updateFieldById(ss, "Online_Orders", "id", orderId, "notReceivedReason", "");
    order.notReceivedReason = "";
  } else if (stage === "Not Received") {
    var reason = String(payload.notReceivedReason || "Buyer Cancelled").trim();
    updateFieldById(ss, "Online_Orders", "id", orderId, "notReceivedReason", reason);
    order.notReceivedReason = reason;
    newOrderStatus = "Cancelled";
  }

  if (payload.deliveryNote !== undefined && payload.deliveryNote !== null) {
    var noteStr = String(payload.deliveryNote).trim();
    updateFieldById(ss, "Online_Orders", "id", orderId, "deliveryNote", noteStr);
    order.deliveryNote = noteStr;
  }

  order.status = newOrderStatus;
  updateFieldById(ss, "Online_Orders", "id", orderId, "status", newOrderStatus);
  ensureSheetHeader(ss, "Online_Orders", "parentLedgerId");
  ensureSheetHeader(ss, "Online_Orders", "closingBalance");
  ensureSheetHeader(ss, "Online_Orders", "updatedAt");
  updateFieldById(ss, "Online_Orders", "id", orderId, "parentLedgerId", "LH-SALES");
  updateFieldById(ss, "Online_Orders", "id", orderId, "closingBalance", computeOnlineOrderDueGs(order));
  updateFieldById(ss, "Online_Orders", "id", orderId, "updatedAt", nowStr);

  var mailSentNow = false;
  if (newOrderStatus === "Delivered" && String(order.deliveryMailSent || "").toLowerCase() !== "true") {
    if (sendOrderDeliveredEmail(ss, order)) {
      updateFieldById(ss, "Online_Orders", "id", orderId, "deliveryMailSent", "true");
      order.deliveryMailSent = "true";
      mailSentNow = true;
    }
  }

  return {
    status: "success",
    action: "updateDeliveryStage",
    orderId: orderId,
    deliveryStage: stage,
    orderStatus: newOrderStatus,
    mailSent: mailSentNow,
    version: bumpSheetVersion()
  };
}


function getRiderCodLedgerId_(staff) {
  if (!staff) return "";
  var explicit = String(staff.codLedgerId || "").trim();
  if (explicit) return explicit;
  var sid = String(staff.id || "").trim();
  return sid ? (sid + "-COD-RECV") : "";
}

function findStaffByIdOrName_(ss, riderId, riderName) {
  var list = sheetToObjects(ss.getSheetByName("Staff_Directory"));
  var rid = String(riderId || "").trim();
  var rnm = String(riderName || "").trim().toLowerCase();
  for (var i = 0; i < list.length; i++) {
    if (rid && String(list[i].id || "").trim() === rid) return list[i];
  }
  for (var j = 0; j < list.length; j++) {
    if (rnm && String(list[j].name || "").trim().toLowerCase() === rnm) return list[j];
  }
  return null;
}

function computeRiderClosingDue_(ss, riderId, riderName, riderPhone) {
  var rid = String(riderId || "").trim();
  var rnm = String(riderName || "").trim().toLowerCase();
  var rph = String(riderPhone || "").replace(/\\D/g, "").slice(-10);

  function matchesRider(oId, oName, oPhone) {
    var oid = String(oId || "").trim();
    var onm = String(oName || "").trim().toLowerCase();
    var oph = String(oPhone || "").replace(/\\D/g, "").slice(-10);
    if (rid && oid && oid === rid) return true;
    if (rph && oph && oph === rph) return true;
    if (rnm && onm && onm === rnm) return true;
    return false;
  }

  var orders = sheetToObjects(ss.getSheetByName("Online_Orders"));
  var totalCollected = 0;
  orders.forEach(function(o) {
    if (!o) return;
    var pMode = String(o.paymentMode || o.paymentMethod || "").toUpperCase();
    var isCod = pMode.indexOf("COD") >= 0;
    var isDeliv = String(o.status || "") === "Delivered";
    var isCol = (o.codCollected === true || String(o.codCollected || "").toLowerCase() === "true");
    if (!isCod || !isDeliv || !isCol) return;
    if (!matchesRider(o.deliveryBoyId, o.deliveryBoy, o.deliveryBoyPhone)) return;
    totalCollected += (parseFloat(o.total || "0") || 0);
  });

  var deposits = sheetToObjects(ss.getSheetByName("Rider_Cash_Deposits"));
  var totalVerified = 0;
  deposits.forEach(function(d) {
    if (!d) return;
    if (String(d.status || "").toLowerCase() !== "verified") return;
    if (!matchesRider(d.riderId, d.riderName, d.riderPhone)) return;
    totalVerified += (parseFloat(d.amount || "0") || 0);
  });

  return Number(Math.max(0, totalCollected - totalVerified).toFixed(2));
}

function requestCashDeposit(ss, payload) {
  var auth = authenticateRider(ss, payload.phone, payload.pin);
  if (!auth.ok) return { status: "error", message: auth.message };
  var rider = auth.rider;
  var amt = parseFloat(payload.amount || "0");
  if (isNaN(amt) || amt <= 0) {
    return { status: "error", message: "Deposit amount must be greater than Rs. 0." };
  }
  var orderIds = Array.isArray(payload.orderIds) ? payload.orderIds.map(String) : [];
  if (orderIds.length === 0) {
    return { status: "error", message: "No collected COD orders selected for deposit." };
  }

  var tz = Session.getScriptTimeZone() || "Asia/Kolkata";
  var now = new Date();
  var depId = "DEP-" + now.getTime().toString().slice(-8);
  var rId = String(rider.id || "").trim();
  var rName = String(rider.name || "").trim();
  var rPhone = String(rider.phone || "").trim();
  var codLedgerId = getRiderCodLedgerId_(rider) || ((rId || rName || "RIDER") + "-COD-RECV");
  var closingDue = computeRiderClosingDue_(ss, rId, rName, rPhone);
  if (closingDue <= 0) closingDue = Number(amt.toFixed(2));

  var depObj = {
    id: depId,
    date: Utilities.formatDate(now, tz, "yyyy-MM-dd"),
    time: Utilities.formatDate(now, tz, "HH:mm"),
    riderId: rId,
    riderName: rName,
    riderPhone: rPhone,
    amount: Number(amt.toFixed(2)),
    orderIdsJson: JSON.stringify(orderIds),
    status: "Pending",
    verifiedBy: "",
    verifiedAt: "",
    journalRef: "",
    note: String(payload.note || "Counter cash deposit submitted by rider").trim(),
    parentLedgerId: "LH-COD-RECV",
    codLedgerId: codLedgerId,
    closingBalance: closingDue
  };

  upsertRow(ss, "Rider_Cash_Deposits", SHEET_HEADERS.riderCashDeposits, "id", depObj);
  ensureSheetHeader(ss, "Online_Orders", "depositId");
  orderIds.forEach(function(oid) {
    updateFieldById(ss, "Online_Orders", "id", oid, "depositId", depId);
  });

  return {
    status: "success",
    action: "requestCashDeposit",
    deposit: depObj,
    version: bumpSheetVersion()
  };
}

function verifyCashDeposit(ss, payload) {
  var depId = String(payload.depositId || "").trim();
  if (!depId) return { status: "error", message: "Missing depositId." };

  var deposits = sheetToObjects(ss.getSheetByName("Rider_Cash_Deposits"));
  var dep = null;
  for (var i = 0; i < deposits.length; i++) {
    if (String(deposits[i].id) === depId) {
      dep = deposits[i];
      break;
    }
  }
  if (!dep) return { status: "error", message: "Deposit record not found: " + depId };
  if (String(dep.status || "").toLowerCase() === "verified") {
    return { status: "error", message: "Deposit already verified!" };
  }

  var amt = parseFloat(dep.amount || "0") || 0;
  if (amt <= 0) return { status: "error", message: "Invalid deposit amount." };

  var tz = Session.getScriptTimeZone() || "Asia/Kolkata";
  var now = new Date();
  var verifiedAt = Utilities.formatDate(now, tz, "yyyy-MM-dd HH:mm");
  var verifiedBy = String(payload.verifiedBy || "Admin").trim();
  var depStaff = findStaffByIdOrName_(ss, dep.riderId, dep.riderName);
  var depCodSubLedger = getRiderCodLedgerId_(depStaff) || String(dep.codLedgerId || "").trim() || (String(dep.riderId || dep.riderName || "RIDER").trim() + "-COD-RECV");
  var depOrderIds = [];
  try {
    var parsedOids = typeof dep.orderIdsJson === "string" ? JSON.parse(dep.orderIdsJson) : dep.orderIdsJson;
    if (Array.isArray(parsedOids)) depOrderIds = parsedOids.map(String);
  } catch (eOid) {}
  var depRiderLabel = String(dep.riderName || (depStaff && depStaff.name) || dep.riderId || "Delivery Boy").trim();
  var jeId = "JE-DEP-" + depId;
  var jeObj = {
    id: jeId,
    autoRef: "RIDER-DEP-" + depId,
    date: Utilities.formatDate(now, tz, "yyyy-MM-dd"),
    voucherNo: depId,
    type: "Contra",
    ledgerId: "ACC-CASH",
    ledgerName: "Cash in Hand",
    accountId: "LH-COD-RECV",
    accountName: "COD Collection Receivables",
    amount: Number(amt.toFixed(2)),
    party: depRiderLabel + " (" + depCodSubLedger + ")",
    narration: "Verified COD cash deposit " + depId + (depOrderIds.length ? " • Orders: " + depOrderIds.join(", ") : ""),
    staffId: depCodSubLedger
  };

  var backfilledCodJes = ensureMissingCodDelivJes_(ss, depOrderIds, depCodSubLedger, depRiderLabel, tz);
  upsertRow(ss, "Journal_Entries", SHEET_HEADERS.journalEntries, "id", jeObj);
  ensureSheetHeader(ss, "Rider_Cash_Deposits", "parentLedgerId");
  ensureSheetHeader(ss, "Rider_Cash_Deposits", "codLedgerId");
  ensureSheetHeader(ss, "Rider_Cash_Deposits", "closingBalance");
  updateFieldById(ss, "Rider_Cash_Deposits", "id", depId, "status", "Verified");
  updateFieldById(ss, "Rider_Cash_Deposits", "id", depId, "verifiedBy", verifiedBy);
  updateFieldById(ss, "Rider_Cash_Deposits", "id", depId, "verifiedAt", verifiedAt);
  updateFieldById(ss, "Rider_Cash_Deposits", "id", depId, "journalRef", jeId);
  updateFieldById(ss, "Rider_Cash_Deposits", "id", depId, "parentLedgerId", "LH-COD-RECV");
  updateFieldById(ss, "Rider_Cash_Deposits", "id", depId, "codLedgerId", depCodSubLedger);

  var closingBal = computeRiderClosingDue_(ss, dep.riderId, depRiderLabel, dep.riderPhone);
  updateFieldById(ss, "Rider_Cash_Deposits", "id", depId, "closingBalance", closingBal);

  return {
    status: "success",
    action: "verifyCashDeposit",
    depositId: depId,
    verifiedAt: verifiedAt,
    parentLedgerId: "LH-COD-RECV",
    codLedgerId: depCodSubLedger,
    closingBalance: closingBal,
    journalEntry: jeObj,
    codJournalEntries: backfilledCodJes,
    version: bumpSheetVersion()
  };
}

function ensureMissingCodDelivJes_(ss, orderIds, codSubLedger, riderLabel, tz) {
  var created = [];
  if (!Array.isArray(orderIds) || orderIds.length === 0) return created;
  var orders = sheetToObjects(ss.getSheetByName("Online_Orders"));
  var existingJes = sheetToObjects(ss.getSheetByName("Journal_Entries"));
  var jeMap = {};
  existingJes.forEach(function(j) { if (j && j.id) jeMap[String(j.id)] = true; });
  var ordMap = {};
  orders.forEach(function(o) { if (o && o.id) ordMap[String(o.id)] = o; });
  var todayStr = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd");

  orderIds.forEach(function(oidRaw) {
    var oid = String(oidRaw || "").trim();
    if (!oid) return;
    removeLegacyOnlineCodJe_(ss, oid);
    var jeId = "JE-COD-" + oid;
    if (jeMap[jeId]) return;
    var o = ordMap[oid];
    if (!o) return;
    var amt = Number((parseFloat(o.total || "0") || 0).toFixed(2));
    if (amt <= 0) return;
    var jeCodObj = {
      id: jeId,
      autoRef: "COD-DELIV-" + oid,
      date: todayStr,
      voucherNo: oid,
      type: "Receipt",
      ledgerId: "LH-SALES",
      ledgerName: "Dairy Counter & Online Sales",
      accountId: "LH-COD-RECV",
      accountName: "COD Collection Receivables",
      amount: amt,
      party: riderLabel + " (" + codSubLedger + ")",
      narration: "COD collected on delivery • " + oid + " • Sub-ledger: " + codSubLedger,
      staffId: codSubLedger
    };
    upsertRow(ss, "Journal_Entries", SHEET_HEADERS.journalEntries, "id", jeCodObj);
    jeMap[jeId] = true;
    created.push(jeCodObj);
  });
  return created;
}

function receiveRiderCashDirectly(ss, payload) {
  var amt = parseFloat(payload.amount || "0") || 0;
  if (amt <= 0) return { status: "error", message: "Receive amount must be greater than Rs. 0." };
  var orderIds = Array.isArray(payload.orderIds) ? payload.orderIds.map(String) : [];
  var depStaff = findStaffByIdOrName_(ss, payload.riderId, payload.riderName);
  var codSubLedger = String(payload.subLedger || getRiderCodLedgerId_(depStaff) || (String(payload.riderId || payload.riderName || "RIDER").trim() + "-COD-RECV")).trim();
  var riderLabel = String(payload.riderName || (depStaff && depStaff.name) || payload.riderId || "Delivery Boy").trim();
  var riderId = String(payload.riderId || (depStaff && depStaff.id) || "").trim();
  var riderPhone = String((depStaff && depStaff.phone) || payload.riderPhone || "").trim();
  var verifiedBy = String(payload.verifiedBy || "Admin").trim();
  var tz = Session.getScriptTimeZone() || "Asia/Kolkata";
  var now = new Date();
  var dateStr = Utilities.formatDate(now, tz, "yyyy-MM-dd");
  var timeStr = Utilities.formatDate(now, tz, "HH:mm");
  var verifiedAt = Utilities.formatDate(now, tz, "yyyy-MM-dd HH:mm");

  // Deduplicate: check if a Pending deposit already exists for this rider with overlapping orders or matching amount
  var existingDeps = sheetToObjects(ss.getSheetByName("Rider_Cash_Deposits"));
  var matchedPending = null;
  var orderIdSet = {};
  orderIds.forEach(function(oid) { orderIdSet[String(oid)] = true; });
  for (var i = 0; i < existingDeps.length; i++) {
    var ex = existingDeps[i];
    if (!ex || String(ex.status || "").toLowerCase() !== "pending") continue;
    var exRid = String(ex.riderId || "").trim();
    var exName = String(ex.riderName || "").trim().toLowerCase();
    var exPhone = String(ex.riderPhone || "").replace(/\\D/g, "").slice(-10);
    var curPhone = riderPhone.replace(/\\D/g, "").slice(-10);
    var sameRider = (riderId && exRid && exRid === riderId) ||
                    (curPhone && exPhone && exPhone === curPhone) ||
                    (riderLabel && exName && exName === riderLabel.toLowerCase());
    if (!sameRider) continue;

    var exOids = [];
    try {
      var pOids = typeof ex.orderIdsJson === "string" ? JSON.parse(ex.orderIdsJson) : ex.orderIdsJson;
      if (Array.isArray(pOids)) exOids = pOids.map(String);
    } catch (eEx) {}
    var hasOverlap = exOids.some(function(oid) { return !!orderIdSet[oid]; });
    var sameAmt = Math.abs((parseFloat(ex.amount || "0") || 0) - amt) < 0.01;
    if (hasOverlap || sameAmt) {
      matchedPending = ex;
      if (exOids.length && orderIds.length === 0) orderIds = exOids;
      break;
    }
  }

  var depId = matchedPending ? String(matchedPending.id) : ("DEP-" + now.getTime().toString().slice(-8));
  var jeId = "JE-DEP-" + depId;

  var backfilledCodJes = ensureMissingCodDelivJes_(ss, orderIds, codSubLedger, riderLabel, tz);

  var jeObj = {
    id: jeId,
    autoRef: "RIDER-DEP-" + depId,
    date: dateStr,
    voucherNo: depId,
    type: "Contra",
    ledgerId: "ACC-CASH",
    ledgerName: "Cash in Hand",
    accountId: "LH-COD-RECV",
    accountName: "COD Collection Receivables",
    amount: Number(amt.toFixed(2)),
    party: riderLabel + " (" + codSubLedger + ")",
    narration: (matchedPending ? "Verified pending COD deposit " : "Direct COD cash received at counter ") + depId + (orderIds.length ? " • Orders: " + orderIds.join(", ") : ""),
    staffId: codSubLedger
  };
  upsertRow(ss, "Journal_Entries", SHEET_HEADERS.journalEntries, "id", jeObj);

  ensureSheetHeader(ss, "Rider_Cash_Deposits", "parentLedgerId");
  ensureSheetHeader(ss, "Rider_Cash_Deposits", "codLedgerId");
  ensureSheetHeader(ss, "Rider_Cash_Deposits", "closingBalance");

  var depObj = {
    id: depId,
    date: matchedPending ? String(matchedPending.date || dateStr) : dateStr,
    time: matchedPending ? String(matchedPending.time || timeStr) : timeStr,
    riderId: riderId || (matchedPending ? String(matchedPending.riderId || "") : ""),
    riderName: riderLabel,
    riderPhone: riderPhone || (matchedPending ? String(matchedPending.riderPhone || "") : ""),
    amount: Number(amt.toFixed(2)),
    orderIdsJson: JSON.stringify(orderIds),
    status: "Verified",
    verifiedBy: verifiedBy,
    verifiedAt: verifiedAt,
    journalRef: jeId,
    note: matchedPending
      ? String(matchedPending.note || "Counter cash verified directly by Admin").trim()
      : String(payload.note || "Direct counter cash received by Admin").trim(),
    parentLedgerId: "LH-COD-RECV",
    codLedgerId: codSubLedger,
    closingBalance: 0
  };
  upsertRow(ss, "Rider_Cash_Deposits", SHEET_HEADERS.riderCashDeposits, "id", depObj);

  var closingBal = computeRiderClosingDue_(ss, depObj.riderId, depObj.riderName, depObj.riderPhone);
  depObj.closingBalance = closingBal;
  updateFieldById(ss, "Rider_Cash_Deposits", "id", depId, "closingBalance", closingBal);

  ensureSheetHeader(ss, "Online_Orders", "depositId");
  orderIds.forEach(function(oid) {
    updateFieldById(ss, "Online_Orders", "id", oid, "depositId", depId);
  });

  return {
    status: "success",
    action: "receiveRiderCashDirectly",
    deduplicatedPending: !!matchedPending,
    deposit: depObj,
    journalEntry: jeObj,
    codJournalEntries: backfilledCodJes,
    version: bumpSheetVersion()
  };
}

// V31.26.0: Auto-remove legacy ONLINE-ORD-xxxx (AUTO-xxxx) Journal_Entries row for a COD order so it never double-counts in LH-SALES or ACC-CASH
function removeLegacyOnlineCodJe_(ss, orderId) {
  var oid = String(orderId || "").trim();
  if (!oid) return 0;
  var sheet = ss.getSheetByName("Journal_Entries");
  if (!sheet || sheet.getLastRow() < 2) return 0;
  var data = sheet.getDataRange().getValues();
  var headers = data[0].map(function(h) { return String(h || "").trim(); });
  var autoRefCol = headers.indexOf("autoRef");
  var vchCol = headers.indexOf("voucherNo");
  var accCol = headers.indexOf("accountId");
  var targetAutoRef = "ONLINE-" + oid;
  var targetAutoVch = "AUTO-" + oid.slice(-4);
  var deleted = 0;
  for (var r = data.length - 1; r >= 1; r--) {
    var aRef = autoRefCol >= 0 ? String(data[r][autoRefCol] || "").trim() : "";
    var vch = vchCol >= 0 ? String(data[r][vchCol] || "").trim() : "";
    var acc = accCol >= 0 ? String(data[r][accCol] || "").trim() : "";
    if (aRef === targetAutoRef || (vch === targetAutoVch && acc === "ACC-CASH")) {
      sheet.deleteRow(r + 1);
      deleted++;
    }
  }
  return deleted;
}

// Run once in Apps Script Editor to clean ALL old legacy ONLINE-ORD-xxxx duplicate rows for COD orders
function cleanupLegacyCodDuplicates() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var orders = sheetToObjects(ss.getSheetByName("Online_Orders"));
  var totalDeleted = 0;
  orders.forEach(function(o) {
    if (!o || !o.id) return;
    var pm = String(o.paymentMode || o.paymentMethod || "").toLowerCase();
    if (pm.indexOf("cod") >= 0 || pm.indexOf("cash on delivery") >= 0) {
      totalDeleted += removeLegacyOnlineCodJe_(ss, String(o.id));
    }
  });
  if (totalDeleted > 0) bumpSheetVersion();
  Logger.log("cleanupLegacyCodDuplicates removed " + totalDeleted + " legacy duplicate COD rows.");
  return { status: "success", deletedCount: totalDeleted };
}

// V31.26.0: Restore any missing Contra Journal Entries (Dr ACC-CASH / Cr LH-COD-RECV) for already-Verified Rider_Cash_Deposits rows
function backfillMissingVerifiedDepositJes() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tz = Session.getScriptTimeZone() || "Asia/Kolkata";
  var deposits = sheetToObjects(ss.getSheetByName("Rider_Cash_Deposits"));
  var existingJes = sheetToObjects(ss.getSheetByName("Journal_Entries"));
  var jeMap = {};
  existingJes.forEach(function(j) { if (j && j.id) jeMap[String(j.id)] = true; });
  var restored = 0;

  deposits.forEach(function(d) {
    if (!d || String(d.status || "").toLowerCase() !== "verified") return;
    var depId = String(d.id || "").trim();
    var amt = Number((parseFloat(d.amount || "0") || 0).toFixed(2));
    if (!depId || amt <= 0) return;
    var jeId = String(d.journalRef || ("JE-DEP-" + depId)).trim();
    if (jeMap[jeId]) return;

    var depStaff = findStaffByIdOrName_(ss, d.riderId, d.riderName);
    var codSubLedger = String(d.codLedgerId || getRiderCodLedgerId_(depStaff) || (String(d.riderId || d.riderName || "RIDER").trim() + "-COD-RECV")).trim();
    var riderLabel = String(d.riderName || (depStaff && depStaff.name) || d.riderId || "Delivery Boy").trim();
    var orderIds = [];
    try {
      var parsed = typeof d.orderIdsJson === "string" ? JSON.parse(d.orderIdsJson) : d.orderIdsJson;
      if (Array.isArray(parsed)) orderIds = parsed.map(String);
    } catch (e) {}

    var jeObj = {
      id: jeId,
      autoRef: "RIDER-DEP-" + depId,
      date: String(d.date || Utilities.formatDate(new Date(), tz, "yyyy-MM-dd")).slice(0, 10),
      voucherNo: depId,
      type: "Contra",
      ledgerId: "ACC-CASH",
      ledgerName: "Cash in Hand",
      accountId: "LH-COD-RECV",
      accountName: "COD Collection Receivables",
      amount: amt,
      party: riderLabel + " (" + codSubLedger + ")",
      narration: "Verified COD cash deposit " + depId + (orderIds.length ? " • Orders: " + orderIds.join(", ") : ""),
      staffId: codSubLedger
    };
    upsertRow(ss, "Journal_Entries", SHEET_HEADERS.journalEntries, "id", jeObj);
    jeMap[jeId] = true;
    restored++;
  });

  if (restored > 0) bumpSheetVersion();
  Logger.log("backfillMissingVerifiedDepositJes restored " + restored + " verified COD deposit Contra JEs.");
  return { status: "success", restoredCount: restored };
}


// ============================================================================
// V31.26.0 SMART SUBSCRIPTION ENGINE, ODISHA LOCATIONS, 9 PM IST CUTOFF & WALLET
// ============================================================================
function getDefaultOdishaLocations_() {
  var nowIst = getNowIstGs();
  return [
    { id: "LOC-BBSR", state: "Odisha", city: "Bhubaneswar", areasJson: JSON.stringify(["Patia", "Nayapalli", "Khandagiri", "Saheed Nagar", "Jaydev Vihar", "Chandrasekharpur"]), pincodesJson: JSON.stringify(["751024", "751012", "751030", "751007", "751013", "751016"]), hubName: "Bhubaneswar Central Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active", updatedAt: nowIst },
    { id: "LOC-CTC", state: "Odisha", city: "Cuttack", areasJson: JSON.stringify(["CDA Sector 6-11", "Badambadi", "Link Road", "Buxi Bazar", "College Square"]), pincodesJson: JSON.stringify(["753014", "753012", "753001", "753003"]), hubName: "Cuttack CDA Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active", updatedAt: nowIst },
    { id: "LOC-RKL", state: "Odisha", city: "Rourkela", areasJson: JSON.stringify(["Civil Township", "Chhend Colony", "Sector 19", "Udit Nagar", "Koel Nagar"]), pincodesJson: JSON.stringify(["769004", "769015", "769005", "769012", "769014"]), hubName: "Rourkela Steel Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active", updatedAt: nowIst },
    { id: "LOC-SBP", state: "Odisha", city: "Sambalpur", areasJson: JSON.stringify(["Ainthapali", "Budharaja", "Dhanupali", "Modipara", "Burla"]), pincodesJson: JSON.stringify(["768004", "768001", "768005", "768017"]), hubName: "Sambalpur Main Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active", updatedAt: nowIst },
    { id: "LOC-PURI", state: "Odisha", city: "Puri", areasJson: JSON.stringify(["Grand Road", "Chakratirtha Road", "Swargadwar", "Balighat", "Kumbharapada"]), pincodesJson: JSON.stringify(["752001", "752002"]), hubName: "Puri Coastal Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active", updatedAt: nowIst }
  ];
}

function ensureDefaultServiceLocations_(ss) {
  var sheet = ss.getSheetByName("Service_Locations");
  var existing = sheet ? sheetToObjects(sheet) : [];
  if (existing && existing.length > 0) return existing;
  var defaults = getDefaultOdishaLocations_();
  writeObjects(ss, "Service_Locations", SHEET_HEADERS.serviceLocations, defaults, { forceWipe: true });
  return defaults;
}

function addDaysIso_(isoDateStr, days) {
  var parts = String(isoDateStr).split("-");
  var d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  d.setDate(d.getDate() + (days || 0));
  var y = d.getFullYear();
  var m = String(d.getMonth() + 1); if (m.length < 2) m = "0" + m;
  var dd = String(d.getDate()); if (dd.length < 2) dd = "0" + dd;
  return y + "-" + m + "-" + dd;
}

function getCutoffMetaIst_(ss, cityName) {
  var tz = "Asia/Kolkata";
  var now = new Date();
  var todayIst = Utilities.formatDate(now, tz, "yyyy-MM-dd");
  var hmIst = Utilities.formatDate(now, tz, "HH:mm");
  var settings = sheetToKeyValue(ss.getSheetByName("Store_Settings"));
  var cutoffTime = String(settings.orderCutoffTime || "21:00").trim();
  if (cityName) {
    var locs = ensureDefaultServiceLocations_(ss);
    for (var i = 0; i < locs.length; i++) {
      if (String(locs[i].city || "").toLowerCase() === String(cityName).toLowerCase() && locs[i].cutoffTime) {
        cutoffTime = String(locs[i].cutoffTime).trim();
        break;
      }
    }
  }
  if (!/^\\d{2}:\\d{2}$/.test(cutoffTime)) cutoffTime = "21:00";
  var isPastCutoff = hmIst >= cutoffTime;
  var earliestDeliveryDate = addDaysIso_(todayIst, isPastCutoff ? 2 : 1);
  var advDays = parseInt(settings.advanceOrderDays || "7", 10);
  if (isNaN(advDays) || advDays < 1 || advDays > 30) advDays = 7;
  var gpsRadiusEnabled = String(settings.gpsRadiusEnabled || "true").toLowerCase() !== "false";
  var gpsRadiusKm = parseInt(settings.gpsRadiusKm || "35", 10);
  if ([10, 20, 35].indexOf(gpsRadiusKm) === -1) gpsRadiusKm = 35;
  return {
    todayIst: todayIst,
    currentTimeIst: hmIst,
    cutoffTime: cutoffTime,
    isPastCutoff: isPastCutoff,
    earliestDeliveryDate: earliestDeliveryDate,
    advanceOrderDays: advDays,
    gpsRadiusEnabled: gpsRadiusEnabled,
    gpsRadiusKm: gpsRadiusKm
  };
}

function creditBuyerWallet_(ss, buyerId, amount, mode, refId, note) {
  var amt = parseFloat(amount) || 0;
  if (amt <= 0) return { status: "error", message: "Invalid top-up amount." };
  ensureSheetHeader(ss, "Buyers", "walletBalance");
  var buyers = sheetToObjects(ss.getSheetByName("Buyers"));
  var target = null;
  for (var i = 0; i < buyers.length; i++) {
    if (String(buyers[i].id) === String(buyerId)) { target = buyers[i]; break; }
  }
  if (!target) return { status: "error", message: "Buyer not found." };
  var prevBal = Math.max(0, parseFloat(target.walletBalance) || 0);
  var newBal = Math.max(0, Number((prevBal + amt).toFixed(2)));
  updateFieldById(ss, "Buyers", "id", buyerId, "walletBalance", newBal);
  var now = new Date();
  var tz = "Asia/Kolkata";
  var tx = {
    id: "WLT-" + Date.now(),
    date: Utilities.formatDate(now, tz, "yyyy-MM-dd"),
    time: Utilities.formatDate(now, tz, "HH:mm:ss"),
    buyerId: String(buyerId),
    buyerName: String(target.name || ""),
    buyerPhone: String(target.phone || ""),
    type: "CREDIT",
    amount: amt,
    balanceAfter: newBal,
    refId: String(refId || ""),
    mode: String(mode || "Online"),
    note: String(note || "Wallet Recharge"),
    createdAt: getNowIstGs()
  };
  upsertRow(ss, "Wallet_Transactions", SHEET_HEADERS.walletTransactions, "id", tx);
  return { status: "success", action: "topupBuyerWallet", balance: newBal, transaction: tx, version: bumpSheetVersion() };
}

function deductBuyerWalletOnDelivery_(ss, order) {
  if (!order) return false;
  var pm = String(order.paymentMode || "").toLowerCase();
  if (pm.indexOf("wallet") === -1) return false;
  if (String(order.walletDeducted || "").toLowerCase() === "true") return false;
  var amt = parseFloat(order.total) || 0;
  if (amt <= 0) return false;
  ensureSheetHeader(ss, "Buyers", "walletBalance");
  ensureSheetHeader(ss, "Online_Orders", "walletDeducted");
  var buyers = sheetToObjects(ss.getSheetByName("Buyers"));
  var target = null;
  for (var i = 0; i < buyers.length; i++) {
    if (String(buyers[i].id) === String(order.buyerId)) { target = buyers[i]; break; }
  }
  if (!target) return false;
  var prevBal = Math.max(0, parseFloat(target.walletBalance) || 0);
  if (prevBal <= 0 || prevBal + 0.001 < amt) {
    Logger.log("deductBuyerWalletOnDelivery_ blocked to prevent negative walletBalance for buyer " + String(order.buyerId) + " (bal=" + prevBal + ", amt=" + amt + ")");
    return false;
  }
  var newBal = Math.max(0, Number((prevBal - amt).toFixed(2)));
  updateFieldById(ss, "Buyers", "id", order.buyerId, "walletBalance", newBal);
  updateFieldById(ss, "Online_Orders", "id", order.id, "walletDeducted", "true");
  var now = new Date();
  var tz = "Asia/Kolkata";
  upsertRow(ss, "Wallet_Transactions", SHEET_HEADERS.walletTransactions, "id", {
    id: "WLT-DEL-" + String(order.id),
    date: Utilities.formatDate(now, tz, "yyyy-MM-dd"),
    time: Utilities.formatDate(now, tz, "HH:mm:ss"),
    buyerId: String(order.buyerId || ""),
    buyerName: String(order.buyerName || target.name || ""),
    buyerPhone: String(order.buyerPhone || target.phone || ""),
    type: "DEBIT",
    amount: amt,
    balanceAfter: newBal,
    refId: String(order.id),
    mode: "Wallet Delivery Cut",
    note: "Delivered Order " + String(order.id),
    createdAt: getNowIstGs()
  });
  return true;
}

function syncDeliveryCalendarStatusByOrderId_(ss, orderId, newStatus) {
  var sheet = ss.getSheetByName("Delivery_Calendar");
  if (!sheet || !orderId) return;
  var rows = sheetToObjects(sheet);
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i].orderId || "") === String(orderId)) {
      updateFieldById(ss, "Delivery_Calendar", "id", rows[i].id, "status", newStatus);
      updateFieldById(ss, "Delivery_Calendar", "id", rows[i].id, "updatedAt", getNowIstGs());
    }
  }
}

function generateSubscriptionOrdersForDate_(ss, targetDateIso) {
  var tz = "Asia/Kolkata";
  var todayIst = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd");
  var tDate = (targetDateIso && /^\\d{4}-\\d{2}-\\d{2}$/.test(targetDateIso)) ? targetDateIso : addDaysIso_(todayIst, 1);
  var dtParts = tDate.split("-");
  var dtObj = new Date(parseInt(dtParts[0], 10), parseInt(dtParts[1], 10) - 1, parseInt(dtParts[2], 10));
  var dayOfWeek = dtObj.getDay(); // 0=Sun..6=Sat

  var subs = sheetToObjects(ss.getSheetByName("Subscriptions"));
  var buyers = sheetToObjects(ss.getSheetByName("Buyers"));
  var orders = sheetToObjects(ss.getSheetByName("Online_Orders"));
  var holidays = sheetToObjects(ss.getSheetByName("Store_Holidays"));
  var calRows = sheetToObjects(ss.getSheetByName("Delivery_Calendar"));

  var buyerMap = {};
  buyers.forEach(function(b) { if (b && b.id) buyerMap[String(b.id)] = b; });
  var existingOrderIds = {};
  orders.forEach(function(o) { if (o && o.id) existingOrderIds[String(o.id)] = true; });
  var calMap = {};
  calRows.forEach(function(c) {
    if (c && c.date && c.subscriptionId) calMap[String(c.date).slice(0, 10) + "|" + String(c.subscriptionId)] = c;
  });

  var generated = 0, skippedHoliday = 0, skippedPaused = 0, skippedLowBal = 0, alreadyExists = 0;
  var cityDemand = {};
  var dateKey = tDate.replace(/-/g, "");

  subs.forEach(function(sub) {
    if (!sub || String(sub.status || "").toLowerCase() !== "active") return;
    if (sub.startDate && String(sub.startDate).slice(0, 10) > tDate) return;

    var buyer = buyerMap[String(sub.buyerId)] || {};
    var city = String(sub.city || buyer.city || "Bhubaneswar").trim();
    var area = String(sub.area || buyer.area || "").trim();
    var subOrderId = "SUB-" + dateKey + "-" + String(sub.id).replace(/[^A-Za-z0-9]/g, "");
    var calId = "CAL-" + dateKey + "-" + String(sub.id);

    // 1. Check City / All-Odisha Holidays
    var isHoliday = false;
    var holTitle = "";
    for (var h = 0; h < holidays.length; h++) {
      var hol = holidays[h];
      if (String(hol.status || "Active").toLowerCase() !== "active") continue;
      if (String(hol.date || "").slice(0, 10) === tDate) {
        var hCity = String(hol.city || "ALL").toUpperCase();
        if (hCity === "ALL" || hCity === city.toUpperCase()) {
          isHoliday = true;
          holTitle = hol.title || "Holiday";
          break;
        }
      }
    }
    if (isHoliday) {
      skippedHoliday++;
      upsertRow(ss, "Delivery_Calendar", SHEET_HEADERS.deliveryCalendar, "id", {
        id: calId, date: tDate, subscriptionId: sub.id, buyerId: sub.buyerId, buyerName: sub.buyerName || buyer.name || "",
        buyerPhone: sub.buyerPhone || buyer.phone || "", city: city, area: area, productId: sub.productId || "",
        productName: sub.productName || "Milk", plannedQty: parseFloat(sub.qty) || 1, overrideQty: 0, effectiveQty: 0,
        rate: parseFloat(sub.rate) || 0, amount: 0, paymentMode: sub.paymentMode || "Prepaid Wallet",
        status: "Holiday", orderId: "", deliveryBoy: sub.deliveryBoy || "", note: holTitle, updatedAt: getNowIstGs()
      });
      return;
    }

    // 2. Check Frequency / Sunday / Custom Days
    var freq = String(sub.frequency || "Daily").toLowerCase();
    var skipSun = String(sub.skipSundays || "").toLowerCase() === "true" || freq.indexOf("mon-sat") !== -1;
    var scheduledToday = true;
    if (skipSun && dayOfWeek === 0) scheduledToday = false;
    if (freq.indexOf("alternate") !== -1 && sub.createdAt) {
      var baseIso = String(sub.startDate || sub.createdAt).slice(0, 10);
      if (/^\\d{4}-\\d{2}-\\d{2}$/.test(baseIso)) {
        var bp = baseIso.split("-");
        var diffDays = Math.round((dtObj - new Date(parseInt(bp[0], 10), parseInt(bp[1], 10) - 1, parseInt(bp[2], 10))) / 86400000);
        if (Math.abs(diffDays) % 2 !== 0) scheduledToday = false;
      }
    }
    if (freq.indexOf("custom") !== -1 && sub.customDaysJson) {
      try {
        var cDays = JSON.parse(sub.customDaysJson);
        if (Array.isArray(cDays) && cDays.length > 0 && cDays.indexOf(dayOfWeek) === -1) scheduledToday = false;
      } catch (e) {}
    }

    // 3. Check Vacation Pause Dates & Single-Day Delivery_Calendar Override
    var pausedArr = [];
    try { pausedArr = JSON.parse(sub.pausedDatesJson || "[]"); } catch (e) {}
    var isPaused = Array.isArray(pausedArr) && pausedArr.indexOf(tDate) !== -1;
    var plannedQty = parseFloat(sub.qty) || 1;
    var calExisting = calMap[tDate + "|" + String(sub.id)];
    var effQty = scheduledToday ? plannedQty : 0;
    if (isPaused) effQty = 0;
    if (calExisting && calExisting.overrideQty !== "" && calExisting.overrideQty !== undefined && calExisting.overrideQty !== null) {
      effQty = parseFloat(calExisting.overrideQty) || 0;
    }

    if (effQty <= 0) {
      skippedPaused++;
      upsertRow(ss, "Delivery_Calendar", SHEET_HEADERS.deliveryCalendar, "id", {
        id: calId, date: tDate, subscriptionId: sub.id, buyerId: sub.buyerId, buyerName: sub.buyerName || buyer.name || "",
        buyerPhone: sub.buyerPhone || buyer.phone || "", city: city, area: area, productId: sub.productId || "",
        productName: sub.productName || "Milk", plannedQty: plannedQty, overrideQty: 0, effectiveQty: 0,
        rate: parseFloat(sub.rate) || 0, amount: 0, paymentMode: sub.paymentMode || "Prepaid Wallet",
        status: isPaused ? "Paused" : "Off-Day", orderId: "", deliveryBoy: sub.deliveryBoy || "", note: isPaused ? "Vacation Pause" : "Schedule Off", updatedAt: getNowIstGs()
      });
      return;
    }

    if (existingOrderIds[subOrderId]) {
      alreadyExists++;
      cityDemand[city] = Number(((cityDemand[city] || 0) + effQty).toFixed(2));
      return;
    }

    // 4. Payment Mode Check: Admin-Approved Postpaid (Khata) vs Prepaid Milk Wallet
    var rate = parseFloat(sub.rate) || 0;
    var totalAmt = Number((effQty * rate).toFixed(2));
    var allowPostpaid = String(buyer.allowKhata || "").toLowerCase() === "true";
    var usePostpaid = allowPostpaid && (String(sub.paymentMode || "").toLowerCase().indexOf("khata") !== -1 || String(sub.paymentMode || "").toLowerCase().indexOf("postpaid") !== -1);
    var payMode = usePostpaid ? "Monthly Khata" : "Prepaid Wallet";

    if (!usePostpaid) {
      var walletBal = parseFloat(buyer.walletBalance) || 0;
      if (walletBal < totalAmt) {
        skippedLowBal++;
        upsertRow(ss, "Delivery_Calendar", SHEET_HEADERS.deliveryCalendar, "id", {
          id: calId, date: tDate, subscriptionId: sub.id, buyerId: sub.buyerId, buyerName: sub.buyerName || buyer.name || "",
          buyerPhone: sub.buyerPhone || buyer.phone || "", city: city, area: area, productId: sub.productId || "",
          productName: sub.productName || "Milk", plannedQty: plannedQty, overrideQty: effQty, effectiveQty: effQty,
          rate: rate, amount: totalAmt, paymentMode: payMode, status: "Low Balance", orderId: "",
          deliveryBoy: sub.deliveryBoy || "", note: "Wallet ₹" + walletBal.toFixed(2) + " < ₹" + totalAmt.toFixed(2), updatedAt: getNowIstGs()
        });
        return;
      }
    }

    // 5. Create Auto Order in Online_Orders (Wallet deducted ONLY when Delivery Boy marks Delivered!)
    var newOrder = {
      id: subOrderId,
      date: todayIst,
      deliveryDate: tDate,
      time: "05:30 AM",
      buyerId: String(sub.buyerId || ""),
      buyerName: String(sub.buyerName || buyer.name || ""),
      buyerPhone: String(sub.buyerPhone || buyer.phone || ""),
      city: city,
      area: area,
      pincode: String(sub.pincode || buyer.pincode || ""),
      itemsJson: JSON.stringify([{ id: sub.productId || "", name: sub.productName || "Milk", unit: sub.unit || "Ltr", qty: effQty, rate: rate, total: totalAmt }]),
      subtotal: totalAmt,
      discount: 0,
      deliveryFee: 0,
      total: totalAmt,
      couponCode: "AUTO-SUB",
      slot: sub.slot || "Morning (5:30 AM - 8:00 AM)",
      paymentMode: payMode,
      utrNote: "Auto-generated for " + tDate,
      address: sub.address || "",
      gpsLink: sub.gpsLink || "",
      status: "Confirmed",
      stockDeducted: "false",
      accountSynced: "false",
      walletDeducted: "false",
      orderSource: "AutoSubscription",
      deliveryBoy: sub.deliveryBoy || "",
      routeName: sub.routeName || area || city,
      deliveryStage: "",
      codCollected: "false",
      createdAt: getNowIstGs(),
      parentLedgerId: "LH-SALES",
      closingBalance: usePostpaid ? totalAmt : 0,
      updatedAt: getNowIstGs()
    };
    upsertRow(ss, "Online_Orders", SHEET_HEADERS.onlineOrders, "id", newOrder);
    existingOrderIds[subOrderId] = true;
    generated++;
    cityDemand[city] = Number(((cityDemand[city] || 0) + effQty).toFixed(2));

    upsertRow(ss, "Delivery_Calendar", SHEET_HEADERS.deliveryCalendar, "id", {
      id: calId, date: tDate, subscriptionId: sub.id, buyerId: sub.buyerId, buyerName: sub.buyerName || buyer.name || "",
      buyerPhone: sub.buyerPhone || buyer.phone || "", city: city, area: area, productId: sub.productId || "",
      productName: sub.productName || "Milk", plannedQty: plannedQty, overrideQty: effQty, effectiveQty: effQty,
      rate: rate, amount: totalAmt, paymentMode: payMode, status: "Generated", orderId: subOrderId,
      deliveryBoy: sub.deliveryBoy || "", note: "Auto Order " + subOrderId, updatedAt: getNowIstGs()
    });
  });

  return {
    status: "success",
    action: "generateTomorrowSubscriptionOrders",
    targetDate: tDate,
    generated: generated,
    alreadyExists: alreadyExists,
    skippedHoliday: skippedHoliday,
    skippedPaused: skippedPaused,
    skippedLowBal: skippedLowBal,
    cityDemand: cityDemand,
    version: bumpSheetVersion()
  };
}

// Run once in Apps Script Editor to install the automatic 9:30 PM IST nightly trigger!
function setupNightlySubscriptionTrigger() {
  var triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(function(t) {
    if (t.getHandlerFunction() === "runNightlySubscriptionEngine") {
      ScriptApp.deleteTrigger(t);
    }
  });
  ScriptApp.newTrigger("runNightlySubscriptionEngine")
    .timeBased()
    .everyDays(1)
    .atHour(21)
    .nearMinute(30)
    .inTimezone("Asia/Kolkata")
    .create();
  Logger.log("V31.26.0 Nightly Subscription Trigger installed for 9:30 PM IST daily!");
}

function runNightlySubscriptionEngine() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var res = generateSubscriptionOrdersForDate_(ss, "");
  Logger.log("Nightly Subscription Run: " + JSON.stringify(res));
  return res;
}


// ============================================================================
// V31.26.0: FASTGROW.ONLINE COMPANY PROFILE CMS & LEADS HELPERS
// ============================================================================
function isAuthorizedAdminHash_(ss, payload) {
  var raw = payload && (payload.passcodeHash || payload.passcode || "");
  if (!raw) return null;
  var providedHash = normalizeSha256Hash_(raw);
  if (!providedHash) return null;
  var admins = getStoredAdminList_(ss);
  for (var i = 0; i < admins.length; i++) {
    if (String(admins[i].passcodeHash).toLowerCase() === providedHash.toLowerCase()) {
      return admins[i];
    }
  }
  return null;
}

function getCompanyProfilePublic_(ss) {
  try {
    var sheet = ss.getSheetByName("Company_Profile");
    if (!sheet) return { status: "success", profile: null };
    var kv = sheetToKeyValue(sheet);
    var raw = kv.profileJson || "";
    if (!raw) return { status: "success", profile: null };
    var parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (parsed && typeof parsed === "object") {
      delete parsed.pin;
      delete parsed.leads;
      delete parsed.passcodeHash;
    }
    return { status: "success", profile: parsed };
  } catch (err) {
    return { status: "error", message: "Could not read Company_Profile: " + err };
  }
}

function submitCompanyLead_(ss, payload) {
  try {
    var lead = (payload && payload.lead) ? payload.lead : payload;
    var name = String((lead && lead.name) || "").trim();
    var phone = String((lead && lead.phone) || "").replace(/\\D/g, "");
    if (!name || phone.length < 10) {
      return { status: "error", message: "Valid name and 10-digit phone are required." };
    }
    var row = {
      id: String((lead && lead.id) || ("LD-" + Date.now())),
      date: String((lead && lead.date) || getNowIstGs()),
      name: name,
      phone: phone,
      biz: String((lead && lead.biz) || "—").trim(),
      plan: String((lead && lead.plan) || "General").trim(),
      msg: String((lead && lead.msg) || "—").trim(),
      status: "New"
    };
    upsertRow(ss, "Company_Leads", SHEET_HEADERS.companyLeads, "id", row);
    bumpSheetVersion();
    return { status: "success", lead: row };
  } catch (err) {
    return { status: "error", message: "Failed to save lead: " + err };
  }
}

function verifyCompanyAdminPin_(ss, payload) {
  var auth = verifyAdminPasscode_(ss, payload);
  if (!auth || auth.status !== "success") {
    return auth || { status: "error", message: "Invalid passcode." };
  }
  var profRes = getCompanyProfilePublic_(ss);
  var leads = sheetToObjects(ss.getSheetByName("Company_Leads"));
  leads.reverse(); // Newest lead first
  return {
    status: "success",
    admin: auth.admin,
    profile: profRes.profile || null,
    leads: leads
  };
}

function saveCompanyProfile_(ss, payload) {
  var admin = isAuthorizedAdminHash_(ss, payload);
  if (!admin) {
    appendSecurityAuditLog_(ss, "COMPANY_ADMIN", "UNKNOWN", "Company Profile", "SAVE_PROFILE_DENIED", "BLOCKED", "Invalid or missing passcodeHash");
    return { status: "error", message: "Unauthorized: valid Admin ERP passcode required." };
  }
  var profile = payload && payload.profile;
  if (!profile || typeof profile !== "object") {
    return { status: "error", message: "Profile payload missing." };
  }
  var cleanProfile = {
    company: profile.company || {},
    software: Array.isArray(profile.software) ? profile.software : [],
    plans: Array.isArray(profile.plans) ? profile.plans : [],
    leadership: profile.leadership || {},
    policies: profile.policies || {},
    updatedAt: getNowIstGs(),
    updatedBy: admin.name || "Admin"
  };
  var sheet = ss.getSheetByName("Company_Profile");
  if (!sheet) {
    sheet = ss.insertSheet("Company_Profile");
    sheet.getRange(1, 1, 1, 2).setValues([SHEET_HEADERS.companyProfile]);
  }
  writeKeyValue(ss, "Company_Profile", {
    profileJson: JSON.stringify(cleanProfile),
    updatedAt: cleanProfile.updatedAt,
    updatedBy: cleanProfile.updatedBy
  });
  appendSecurityAuditLog_(ss, "COMPANY_ADMIN", admin.id, admin.name, "SAVE_COMPANY_PROFILE", "SUCCESS", "Updated Company_Profile CMS");
  var newVer = bumpSheetVersion();
  return { status: "success", version: newVer, updatedAt: cleanProfile.updatedAt };
}

function updateCompanyLeadStatus_(ss, payload) {
  var admin = isAuthorizedAdminHash_(ss, payload);
  if (!admin) return { status: "error", message: "Unauthorized." };
  var id = String((payload && payload.id) || "").trim();
  var newStatus = String((payload && payload.status) || "Contacted").trim();
  if (!id) return { status: "error", message: "Lead id required." };
  var leads = sheetToObjects(ss.getSheetByName("Company_Leads"));
  var found = null;
  for (var i = 0; i < leads.length; i++) {
    if (String(leads[i].id) === id) {
      leads[i].status = newStatus;
      found = leads[i];
      break;
    }
  }
  if (!found) return { status: "error", message: "Lead not found." };
  upsertRow(ss, "Company_Leads", SHEET_HEADERS.companyLeads, "id", found);
  bumpSheetVersion();
  return { status: "success", lead: found };
}

function deleteCompanyLead_(ss, payload) {
  var admin = isAuthorizedAdminHash_(ss, payload);
  if (!admin) return { status: "error", message: "Unauthorized." };
  var id = String((payload && payload.id) || "").trim();
  if (!id) return { status: "error", message: "Lead id required." };
  var sheet = ss.getSheetByName("Company_Leads");
  if (!sheet) return { status: "success" };
  var data = sheet.getDataRange().getValues();
  if (data.length < 2) return { status: "success" };
  var idCol = data[0].indexOf("id");
  if (idCol === -1) idCol = 0;
  for (var r = data.length - 1; r >= 1; r--) {
    if (String(data[r][idCol]) === id) {
      sheet.deleteRow(r + 1);
      break;
    }
  }
  bumpSheetVersion();
  return { status: "success" };
}
`;

    function getSyncConfig() {
      const saved = safeGetStorage("dairy_erp_gs_url");
      return {
        url: saved !== null ? saved : DEFAULT_GS_URL,
        autoSync: safeGetStorage("dairy_erp_gs_auto", "true") !== "false"
      };
    }


// --- V24: GOOGLE DRIVE & GOOGLE PHOTOS IMAGE URL NORMALIZER ---
function extractGoogleDriveFileId(url) {
  const s = String(url || "").trim();
  if (!s) return "";
  let m = s.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
  if (m && m[1]) return m[1];
  m = s.match(/drive\.google\.com\/(?:open|uc|thumbnail)\?(?:[^#]*&)?id=([a-zA-Z0-9_-]+)/i);
  if (m && m[1]) return m[1];
  m = s.match(/lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/i);
  if (m && m[1]) return m[1];
  return "";
}

function isGooglePhotosPageLink(url) {
  const s = String(url || "").trim().toLowerCase();
  return s.includes("photos.app.goo.gl/") || s.includes("photos.google.com/share/") || s.includes("photos.google.com/photo/");
}

function normalizeCloudImageUrl(url) {
  const s = String(url || "").trim();
  if (!s) return "";
  const driveId = extractGoogleDriveFileId(s);
  if (driveId) {
    return `https://lh3.googleusercontent.com/d/${driveId}=w1000`;
  }
  return s;
}

function getGoogleDriveFallbackUrl(url) {
  const driveId = extractGoogleDriveFileId(url);
  return driveId ? `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000` : "";
}

// =========================================================================
// V31.05: SHARED 3-WAY LIVE STATUS SYNC & IST DATE FORMATTING HELPERS
// =========================================================================
const LIVE_DELIVERY_STAGES = [
  "Near by Pickup",
  "Pickup Done",
  "On the Way",
  "Near by Location"
];

function getLiveDisplayStatus(order) {
  if (!order) return "Pending";
  const st = String(order.status || "").trim();
  const stage = String(order.deliveryStage || "").trim();
  if (st === "Delivered" || stage === "Delivered") return "Delivered";
  if (st === "Cancelled" || stage === "Not Received") return "Cancelled";
  if (stage && LIVE_DELIVERY_STAGES.includes(stage)) return stage;
  if (stage) return stage;
  return st || "Pending";
}

function getLiveStatusPillClass(statusLabel) {
  const s = String(statusLabel || "").toLowerCase();
  if (s === "delivered") return "st-delivered";
  if (s === "cancelled" || s === "not received") return "st-cancelled";
  if (s === "confirmed") return "st-confirmed";
  if (s === "near by pickup" || s === "pickup done" || s === "on the way" || s === "near by location" || s === "out for delivery") {
    return "st-out";
  }
  return "st-pending";
}

function formatOrderDateTimeIST(dateVal, timeVal) {
  let dStr = "";
  let tStr = "";
  if (dateVal) {
    const rawD = String(dateVal).trim();
    if (/^\d{4}-\d{2}-\d{2}T/.test(rawD)) {
      const dt = new Date(rawD);
      if (!isNaN(dt.getTime())) {
        const parts = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata", day: "2-digit", month: "2-digit", year: "numeric"
        }).formatToParts(dt);
        const dd = (parts.find(p => p.type === "day") || {}).value || "";
        const mm = (parts.find(p => p.type === "month") || {}).value || "";
        const yy = (parts.find(p => p.type === "year") || {}).value || "";
        dStr = dd && mm && yy ? `${dd}-${mm}-${yy}` : rawD;
      }
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(rawD)) {
      const p = rawD.split("-");
      dStr = `${p[2]}-${p[1]}-${p[0]}`;
    } else {
      dStr = rawD;
    }
  }
  if (timeVal) {
    const rawT = String(timeVal).trim();
    if (/^\d{4}-\d{2}-\d{2}T/.test(rawT)) {
      const dtT = new Date(rawT);
      if (!isNaN(dtT.getTime())) {
        tStr = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true
        }).format(dtT).toUpperCase();
      }
    } else {
      tStr = rawT;
    }
  }
  return [dStr, tStr].filter(Boolean).join(" • ");
}

// V31.26.2: Shared Newest-First Order Sorter across Admin, Buyer & Delivery Portals
function getOrderSortTimestampMs(o) {
  if (!o) return 0;
  const rawCreated = String(o.createdAt || "").trim();
  if (rawCreated) {
    const tC = Date.parse(rawCreated);
    if (!isNaN(tC)) return tC;
  }
  let y = 0, m = 0, d = 0;
  const rawDate = String(o.date || o.deliveryDate || "").trim();
  if (/^\d{4}-\d{2}-\d{2}T/.test(rawDate)) {
    const dt = new Date(rawDate);
    if (!isNaN(dt.getTime())) {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
      }).formatToParts(dt);
      const mp = {};
      parts.forEach(p => { mp[p.type] = p.value; });
      y = parseInt(mp.year, 10) || 0;
      m = parseInt(mp.month, 10) || 0;
      d = parseInt(mp.day, 10) || 0;
    }
  } else if (/^\d{4}-\d{2}-\d{2}/.test(rawDate)) {
    const p = rawDate.slice(0, 10).split("-");
    y = parseInt(p[0], 10) || 0;
    m = parseInt(p[1], 10) || 0;
    d = parseInt(p[2], 10) || 0;
  } else if (/^\d{2}-\d{2}-\d{4}/.test(rawDate)) {
    const p = rawDate.slice(0, 10).split("-");
    d = parseInt(p[0], 10) || 0;
    m = parseInt(p[1], 10) || 0;
    y = parseInt(p[2], 10) || 0;
  }
  let hh = 0, mm = 0, ss = 0;
  const rawTime = String(o.time || "").trim();
  if (/^\d{4}-\d{2}-\d{2}T/.test(rawTime)) {
    const dtT = new Date(rawTime);
    if (!isNaN(dtT.getTime())) {
      const partsT = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).formatToParts(dtT);
      const mt = {};
      partsT.forEach(p => { mt[p.type] = p.value; });
      hh = parseInt(mt.hour, 10) || 0;
      mm = parseInt(mt.minute, 10) || 0;
      ss = parseInt(mt.second, 10) || 0;
    }
  } else {
    const tm = rawTime.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);
    if (tm) {
      hh = parseInt(tm[1], 10) || 0;
      mm = parseInt(tm[2], 10) || 0;
      ss = parseInt(tm[3], 10) || 0;
      const ap = (tm[4] || "").toUpperCase();
      if (ap === "PM" && hh < 12) hh += 12;
      if (ap === "AM" && hh === 12) hh = 0;
    }
  }
  if (y > 2000 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
    return Date.UTC(y, m - 1, d, hh, mm, ss);
  }
  return 0;
}

function sortOrdersNewestFirst(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map((item, idx) => ({ item, idx, ts: getOrderSortTimestampMs(item) }))
    .sort((a, b) => {
      if (b.ts !== a.ts) return b.ts - a.ts;
      return b.idx - a.idx;
    })
    .map(x => x.item);
}

// ============================================================================
// SHARED CONFIG & HELPERS (Used by both index.html Admin & shop.html Buyer)
// ============================================================================
const DEFAULT_GS_URL = "https://script.google.com/macros/s/AKfycbzEoGzyFOa83CXapjcMIP9QOGtwM_ebOPk2JLjuNlLmiVJ5sguRHCsvnFyvMDK62QiE/exec";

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
// DAIRY MITRA ERP & BUYER PORTAL (V28 - Modular Cashfree Payment Gateway + Support + HRM)
// Google Sheet: https://docs.google.com/spreadsheets/d/1cJVSsJ-kX-FJa1OjajIslq5-Nktr-jMwNA3EXXpJ_Q0/edit?gid=636360224#gid=636360224
//
// Cashfree Setup (One-Time):
// 1. Open Apps Script -> Project Settings (Gear icon) -> Script Properties -> Add:
//      CF_APP_ID     = <Your Cashfree App ID>
//      CF_SECRET_KEY = <Your Cashfree Secret Key>
//      CF_MODE       = sandbox   (change to "production" when live)
// 2. Paste this code, Save (Ctrl+S), select "authorizeCashfreePermissions" & click Run
//    once to approve UrlFetchApp ("Connect to an external service").
// 3. Deploy -> Manage deployments -> Edit -> New version -> Deploy (Execute as: Me, Anyone).
// ============================================================================

var SHEET_HEADERS = {
  members: ["id", "name", "phone", "village", "milkType", "bank"],
  milkCollections: ["id", "date", "shift", "memberId", "milkType", "qty", "fat", "snf", "rate", "total"],
  productSales: ["id", "date", "customer", "buyerId", "productId", "productName", "qty", "rate", "total", "payment"],
  salesItems: ["id", "Catagory", "productName", "Unit_KG_ML", "qty", "Sale_rate", "Description", "Image_URL", "In_Stock"],
  memberPayments: ["id", "memberId", "date", "amount", "paymentMode", "accountId"],
  buyers: ["id", "name", "phone", "pin", "addressesJson", "allowKhata", "khataPaid", "createdAt"],
  onlineOrders: ["id", "date", "time", "buyerId", "buyerName", "buyerPhone", "itemsJson", "subtotal", "discount", "deliveryFee", "total", "couponCode", "slot", "paymentMode", "utrNote", "address", "gpsLink", "status", "stockDeducted", "accountSynced", "deliveryBoy", "routeName", "createdAt"],
  subscriptions: ["id", "buyerId", "buyerName", "buyerPhone", "productId", "productName", "unit", "qty", "rate", "frequency", "slot", "address", "gpsLink", "pausedDatesJson", "status", "billingType", "planDays", "discountPct", "prepaidTotal", "paymentMode", "utrNote", "deliveryBoy", "routeName", "createdAt"],
  ledgerHeads: ["id", "name", "group", "accountType", "openingBalance", "accountNo"],
  journalEntries: ["id", "autoRef", "date", "voucherNo", "type", "ledgerId", "ledgerName", "accountId", "accountName", "amount", "party", "narration"],
  staffDirectory: ["id", "name", "phone", "role", "shift", "salaryType", "basicSalary", "joiningDate", "bankUpi", "pfApplicable", "pfPct", "uanNo", "esicApplicable", "esicPct", "esicNo", "routeName", "status"],
  staffAttendance: ["id", "date", "staffId", "status", "overtimeHours", "note"],
  staffPayroll: ["id", "recordType", "month", "date", "staffId", "staffName", "presentDays", "halfDays", "absentDays", "paidLeaves", "overtimeHours", "overtimePay", "bonus", "grossEarned", "pfAmount", "esicAmount", "advanceDeducted", "netAmount", "paymentMode", "accountId", "note"],
  supportTickets: ["id", "buyerId", "buyerName", "buyerPhone", "orderId", "subject", "description", "attachmentJpg", "messagesJson", "status", "lastReplyBy", "adminRepliedAt", "closedAt", "reopenCount", "rating", "creditIssued", "createdAt", "updatedAt"]
};

// Run this function once in the editor to trigger UrlFetchApp authorization
function authorizeCashfreePermissions() {
  var res = UrlFetchApp.fetch("https://sandbox.cashfree.com/pg", { muteHttpExceptions: true });
  Logger.log("Cashfree endpoint reachable. HTTP " + res.getResponseCode());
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
      supportTickets: sheetToObjects(ss.getSheetByName("Support_Tickets"))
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

    if (action === "syncAll") {
      var data = payload.data || {};
      if (data.members) writeObjects(ss, "सदस्य सूची (Members Directory)", SHEET_HEADERS.members, data.members);
      if (data.milkCollections) writeObjects(ss, "दूध संकलन (Milk Purchase)", SHEET_HEADERS.milkCollections, data.milkCollections);
      if (data.productSales) writeObjects(ss, "उत्पाद बिक्री (Product Sales)", SHEET_HEADERS.productSales, data.productSales);
      if (data.salesItems) writeObjects(ss, "Sales_Items", SHEET_HEADERS.salesItems, data.salesItems);
      if (data.memberPayments) writeObjects(ss, "Member_Payments", SHEET_HEADERS.memberPayments, data.memberPayments);
      if (data.storeSettings) writeKeyValue(ss, "Store_Settings", data.storeSettings);
      if (data.buyers) writeObjects(ss, "Buyers", SHEET_HEADERS.buyers, data.buyers);
      if (data.onlineOrders) writeObjects(ss, "Online_Orders", SHEET_HEADERS.onlineOrders, data.onlineOrders);
      if (data.subscriptions) writeObjects(ss, "Subscriptions", SHEET_HEADERS.subscriptions, data.subscriptions);
      if (data.ledgerHeads) writeObjects(ss, "Ledger_Heads", SHEET_HEADERS.ledgerHeads, data.ledgerHeads);
      if (data.journalEntries) writeObjects(ss, "Journal_Entries", SHEET_HEADERS.journalEntries, data.journalEntries);
      if (data.staffDirectory) writeObjects(ss, "Staff_Directory", SHEET_HEADERS.staffDirectory, data.staffDirectory);
      if (data.staffAttendance) writeObjects(ss, "Staff_Attendance", SHEET_HEADERS.staffAttendance, data.staffAttendance);
      if (data.staffPayroll) writeObjects(ss, "Staff_Payroll", SHEET_HEADERS.staffPayroll, data.staffPayroll);
      if (data.supportTickets) writeObjects(ss, "Support_Tickets", SHEET_HEADERS.supportTickets, data.supportTickets);
      return jsonResponse({ status: "success", action: "syncAll", version: bumpSheetVersion() });
    }

    if (action === "upsertBuyer" && payload.buyer) {
      upsertRow(ss, "Buyers", SHEET_HEADERS.buyers, "id", payload.buyer);
      return jsonResponse({ status: "success", action: "upsertBuyer", version: bumpSheetVersion() });
    }

    if (action === "placeOrder" && payload.order) {
      upsertRow(ss, "Online_Orders", SHEET_HEADERS.onlineOrders, "id", payload.order);
      return jsonResponse({ status: "success", action: "placeOrder", version: bumpSheetVersion() });
    }

    if (action === "updateOrderStatus" && payload.orderId) {
      updateFieldById(ss, "Online_Orders", "id", payload.orderId, "status", payload.status || "Pending");
      return jsonResponse({ status: "success", action: "updateOrderStatus", version: bumpSheetVersion() });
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
        type: "Receipt",
        ledgerId: "LH-CREDIT-REC",
        ledgerName: "Credit Buyer Recovery",
        accountId: "ACC-BANK",
        accountName: "Bank / UPI (Cashfree)",
        amount: Number(amt.toFixed(2)),
        party: String(payload.buyerName || payload.buyerId),
        narration: "Cashfree Khata Due Payment • " + (payload.cfPaymentId ? ("CF:" + payload.cfPaymentId) : (payload.cfOrderId || ""))
      };
      upsertRow(ss, "Journal_Entries", SHEET_HEADERS.journalEntries, "id", jeObj);
      return jsonResponse({ status: "success", action: "recordCashfreeKhataPayment", newKhataPaid: newPaid, journalEntry: jeObj, version: bumpSheetVersion() });
    }

    return jsonResponse({ status: "error", message: "Unknown action: " + action });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  } finally {
    lock.releaseLock();
  }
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

function writeKeyValue(ss, sheetName, obj) {
  var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  sheet.clearContents();
  var rows = [["key", "value"]];
  Object.keys(obj).forEach(function(k) {
    var val = obj[k];
    if (typeof val === "object" && val !== null) val = JSON.stringify(val);
    rows.push([k, (val !== undefined && val !== null) ? val : ""]);
  });
  sheet.getRange(1, 1, rows.length, 2).setValues(rows);
}

function writeObjects(ss, sheetName, headers, list) {
  var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  sheet.clearContents();
  var rows = [headers];
  (list || []).forEach(function(item) {
    rows.push(headers.map(function(h) {
      var v = item[h];
      if (typeof v === "object" && v !== null) return JSON.stringify(v);
      return (v !== undefined && v !== null) ? v : "";
    }));
  });
  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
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

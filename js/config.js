// ============================================================================
// SHARED CONFIG & HELPERS (Used by both index.html Admin & shop.html Buyer)
// ============================================================================
const DEFAULT_GS_URL = "https://script.google.com/macros/s/AKfycbyome8dXpxRBhYxyEiJHfDAHFuLINk7dUuxO02rYRPXiz4q_UrqjWUvB5l7_y2mxQhX/exec";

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
// DAIRY MITRA ERP & BUYER PORTAL - GOOGLE APPS SCRIPT (Code.gs)
// Google Sheet: https://docs.google.com/spreadsheets/d/1Gjg40pf0KgqUt50u29b_EWIPOCIV23qFvYeEpDM57Pg/edit
// Instructions:
// 1. Open your Google Sheet -> Extensions -> Apps Script
// 2. Delete existing code, paste this entire script, and click Save (Ctrl+S)
// 3. Click Deploy -> New deployment -> Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 4. Copy the Web App URL and paste it in Admin (index.html) -> Google Sheet Settings
//    and in Buyer Portal (shop.html) DEFAULT_GS_URL if needed.
// ============================================================================

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var result = {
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
    journalEntries: sheetToObjects(ss.getSheetByName("Journal_Entries"))
  };
  return ContentService.createTextOutput(JSON.stringify({ status: "success", data: result }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(15000);
  try {
    var payload = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var action = payload.action || "syncAll";

    if (action === "syncAll") {
      var data = payload.data || {};
      if (data.members) writeObjects(ss, "सदस्य सूची (Members Directory)", ["id","name","phone","village","milkType","bank"], data.members);
      if (data.milkCollections) writeObjects(ss, "दूध संकलन (Milk Purchase)", ["id","date","shift","memberId","milkType","qty","fat","snf","rate","total"], data.milkCollections);
      if (data.productSales) writeObjects(ss, "उत्पाद बिक्री (Product Sales)", ["id","date","customer","productId","productName","qty","rate","total","payment"], data.productSales);
      if (data.salesItems) writeObjects(ss, "Sales_Items", ["id","Catagory","productName","Unit_KG_ML","qty","Sale_rate","Description","Image_URL","In_Stock"], data.salesItems);
      if (data.memberPayments) writeObjects(ss, "Member_Payments", ["id","memberId","date","amount"], data.memberPayments);
      if (data.storeSettings) writeKeyValue(ss, "Store_Settings", data.storeSettings);
      if (data.buyers) writeObjects(ss, "Buyers", ["id","name","phone","pin","addressesJson","allowKhata","khataPaid","createdAt"], data.buyers);
      if (data.onlineOrders) writeObjects(ss, "Online_Orders", ["id","date","time","buyerId","buyerName","buyerPhone","itemsJson","subtotal","discount","deliveryFee","total","couponCode","slot","paymentMode","utrNote","address","gpsLink","status","createdAt"], data.onlineOrders);
      if (data.subscriptions) writeObjects(ss, "Subscriptions", ["id","buyerId","buyerName","buyerPhone","productId","productName","unit","qty","rate","frequency","slot","address","gpsLink","pausedDatesJson","status","createdAt"], data.subscriptions);
      if (data.ledgerHeads) writeObjects(ss, "Ledger_Heads", ["id","name","group","accountType","openingBalance","accountNo"], data.ledgerHeads);
      if (data.journalEntries) writeObjects(ss, "Journal_Entries", ["id","date","voucherNo","type","ledgerId","ledgerName","accountId","accountName","amount","party","narration"], data.journalEntries);
      return jsonResponse({ status: "success", action: "syncAll" });
    }

    if (action === "upsertBuyer" && payload.buyer) {
      upsertRow(ss, "Buyers", ["id","name","phone","pin","addressesJson","allowKhata","khataPaid","createdAt"], "id", payload.buyer);
      return jsonResponse({ status: "success", action: "upsertBuyer" });
    }

    if (action === "placeOrder" && payload.order) {
      upsertRow(ss, "Online_Orders", ["id","date","time","buyerId","buyerName","buyerPhone","itemsJson","subtotal","discount","deliveryFee","total","couponCode","slot","paymentMode","utrNote","address","gpsLink","status","createdAt"], "id", payload.order);
      return jsonResponse({ status: "success", action: "placeOrder" });
    }

    if (action === "updateOrderStatus" && payload.orderId) {
      updateFieldById(ss, "Online_Orders", "id", payload.orderId, "status", payload.status || "Pending");
      return jsonResponse({ status: "success", action: "updateOrderStatus" });
    }

    if (action === "upsertSubscription" && payload.subscription) {
      upsertRow(ss, "Subscriptions", ["id","buyerId","buyerName","buyerPhone","productId","productName","unit","qty","rate","frequency","slot","address","gpsLink","pausedDatesJson","status","createdAt"], "id", payload.subscription);
      return jsonResponse({ status: "success", action: "upsertSubscription" });
    }

    return jsonResponse({ status: "error", message: "Unknown action" });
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
    headers.forEach(function(h, i) { obj[h] = r[i]; });
    return obj;
  });
}

function sheetToKeyValue(sheet) {
  if (!sheet) return {};
  var rows = sheet.getDataRange().getValues();
  var obj = {};
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][0]) obj[String(rows[i][0])] = rows[i][1];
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
    rows.push([k, val !== undefined ? val : ""]);
  });
  sheet.getRange(1, 1, rows.length, 2).setValues(rows);
}

function writeObjects(ss, sheetName, headers, list) {
  var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  sheet.clearContents();
  var rows = [headers];
  list.forEach(function(item) {
    rows.push(headers.map(function(h) {
      var v = item[h];
      if (typeof v === "object" && v !== null) return JSON.stringify(v);
      return v !== undefined ? v : "";
    }));
  });
  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
}

function upsertRow(ss, sheetName, headers, idField, item) {
  var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  var rows = sheet.getDataRange().getValues();
  if (rows.length === 0) {
    sheet.appendRow(headers);
    rows = [headers];
  }
  var sheetHeaders = rows[0];
  var idCol = sheetHeaders.indexOf(idField);
  var rowValues = sheetHeaders.map(function(h) {
    var v = item[h];
    if (typeof v === "object" && v !== null) return JSON.stringify(v);
    return v !== undefined ? v : "";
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
`;

    function getSyncConfig() {
      const saved = safeGetStorage("dairy_erp_gs_url");
      return {
        url: saved !== null ? saved : DEFAULT_GS_URL,
        autoSync: safeGetStorage("dairy_erp_gs_auto", "true") !== "false"
      };
    }

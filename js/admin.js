// ============================================================================
// DAIRY MITRA ERP - ADMIN CONTROLLER (js/admin.js)
// ============================================================================

// --- BILINGUAL LANGUAGE ENGINE (HINDI / ENGLISH) ---
    const i18n = {
      hi: {
        brandTitle: "डेयरी मित्र ERP",
        brandSub: "स्मार्ट डेयरी प्रबंधन",
        thDate: "तारीख",
        thShift: "शिफ्ट",
        thMember: "सदस्य",
        thType: "प्रकार",
        thQtyL: "मात्रा (L)",
        thFat: "फैट %",
        thSnf: "SNF %",
        thRateL: "दर (₹/L)",
        thTotalAmt: "कुल राशि (₹)",
        thMemberCodeName: "सदस्य कोड व नाम",
        thTotal: "कुल (₹)",
        thAction: "कार्रवाई",
        thBillNo: "बिल नंबर",
        thCustomer: "ग्राहक / सदस्य",
        thProduct: "उत्पाद",
        thQty: "मात्रा",
        thRate: "दर (₹)",
        thTotalPrice: "कुल मूल्य (₹)",
        thPayment: "भुगतान",
        thDelete: "हटाएं",
        thCode: "कोड",
        thName: "नाम",
        thMobile: "मोबाइल",
        thVillage: "गाँव",
        thMilkCat: "दूध श्रेणी",
        thBank: "बैंक / UPI",
        thViewStmt: "स्टेटमेंट देखें",
        thMilkType: "दूध प्रकार",
        thMemberName: "सदस्य नाम",
        thTotalQtyL: "कुल मात्रा (Ltr)",
        thTotalPay: "कुल भुगतान (₹)",
        thProductName: "उत्पाद नाम",
        thSoldQty: "बिकी मात्रा",
        thTotalRev: "कुल आय (₹)",
        optMorning: "सुबह (Morning)",
        optEvening: "शाम (Evening)",
        optCow: "गाय (Cow)",
        optBuffalo: "भैंस (Buffalo)",
        optCash: "नकद (Cash)",
        optUpi: "ऑनलाइन UPI",
        optCredit: "उधार (Credit / Member Account)",
        optBothMilk: "गाय व भैंस दोनों",
        optCowOnly: "केवल गाय",
        optBuffOnly: "केवल भैंस",
        optWeek: "साप्ताहिक (अंतिम 7 दिन)",
        optCycle10: "10-दिवसीय चक्र",
        optMonth: "मासिक (इस माह)",
        optYear: "वार्षिक (इस वर्ष)",
        optCustom: "कस्टम तारीख",
        optRep7: "पिछले 7 दिन (Weekly)",
        optRep30: "पिछले 30 दिन (Monthly)",
        optRep365: "पिछले 365 दिन (Yearly)",
        optRepAll: "सम्पूर्ण डेटा (All Time)",
        lblFromDate: "शुरुआती तारीख (From)",
        lblToDate: "अंतिम तारीख (To)",
        slipSub: "स्मार्ट डेयरी दूध उत्पादक स्टेटमेंट व पासबुक",
        lblIssueDate: "स्टेटमेंट जारी तिथि:",
        lblBillingCycle: "बिलिंग चक्र:",
        lblStmtCode: "सदस्य कोड",
        lblStmtName: "सदस्य का नाम",
        lblStmtVillage: "गाँव / पता",
        lblStmtBank: "बैंक खाता / UPI",
        lblStmtTotalQty: "कुल दूध मात्रा",
        lblStmtAvgFat: "औसत फैट %",
        lblStmtAvgSnf: "औसत SNF %",
        lblStmtTotalAmt: "कुल देय राशि",
        lblStmtTotalPaid: "कुल भुगतान (Paid)",
        lblStmtBalanceDue: "शेष राशि (Balance)",
        lblPaidDate: "भुगतान तिथि (Date)",
        lblPaidAmount: "भुगतान राशि (Paid Amount ₹)",
        btnSavePayment: "सेव करें (Save)",
        btnSaveAndPrint: "सेव व प्रिंट स्लिप (Save & Print Slip)",
        btnPrintSlipShort: "प्रिंट स्लिप (Print Slip)",
        btnDownloadSlip: "डाउनलोड स्लिप (Download)",
        thPaidAmt: "भुगतान राशि (₹)",
        badgePaid: "भुगतान (Paid)",
        lblTotalsRow: "कुल योग (Total)",
        slipFooterNote: "* यह पर्ची कंप्यूटर जनरेटेड है। किसी भी विसंगति पर डेयरी संचालक से संपर्क करें।",
        slipSignature: "डेयरी संचालक हस्ताक्षर",
        lblAvgRate: "औसत दर:",
        lblTotalBills: "कुल बिक्री बिल:",
        lblNetSub: "बिक्री आय - दूध खरीद",
        phQty: "उदा. 12.5",
        phFat: "उदा. 4.2",
        phSnf: "उदा. 8.5",
        phSearchCollection: "सदस्य या कोड खोजें...",
        phCustomer: "उदा. रमेश कुमार / Cash",
        phMemberCode: "उदा. M-106",
        phMemberName: "उदा. सुरेश यादव",
        phMobile: "उदा. 9876543210",
        phVillage: "उदा. रामपुर",
        phBank: "SBI A/c या UPI ID",
        phSearchMember: "नाम, कोड या गाँव से खोजें...",
        step1: "ऊपर 'अपनी Google Sheet खोलें' पर क्लिक करें → Extensions > Apps Script चुनें।",
        step2: "नीचे दिया गया कोड कॉपी करके वहां पेस्ट करें और Save करें।",
        step3: "Deploy > New deployment > Web app चुनें (Execute as: Me, Who has access: Anyone)।",
        step4: "मिली हुई Web App URL ऊपर बॉक्स में पेस्ट करके 'सेव व सिंक करें' दबाएं।",

        navDashboard: "डैशबोर्ड (Overview)",
        navPurchase: "दूध खरीद (Purchase / Fat)",
        navStore: "इन-हाउस काउंटर (In-House Counter)",
        navMembers: "सदस्य सूची (Members)",
        navStatement: "सदस्य स्टेटमेंट (Passbook)",
        navReports: "रिपोर्ट्स (Reports)",
        navCalculator: "दूध कैलकुलेटर (Calculator)",
        navSalesItems: "बिक्री आइटम (Sales Items)",
        navHrm: "HRM व पेरोल (Staff & Payroll)",
        navSupport: "हेल्प व सपोर्ट (Helpdesk)",
        catMgrTitle: "श्रेणी प्रबंधन (Category Add / Edit)",
        lblCategoryName: "श्रेणी का नाम (Category Name)",
        phCategoryName: "उदा. Ghee, Paneer, Sweets",
        btnAddCategory: "+ श्रेणी जोड़ें (Add Category)",
        btnUpdateCategory: "💾 श्रेणी अपडेट करें",
        btnCancel: "रद्द करें",
        salesItemFormAddTitle: "नया बिक्री आइटम जोड़ें (Add / Edit Sales Item)",
        salesItemFormEditTitle: "आइटम संपादित करें (Edit Sales Item)",
        lblItemName: "आइटम का नाम (Item Name)",
        phItemName: "उदा. Desi Cow Ghee",
        lblItemCategory: "श्रेणी (Category)",
        lblItemUnit: "इकाई / पैक (Unit / KG / ML)",
        phItemUnit: "उदा. 500Ml, 500G, Kg, Ltr",
        lblItemQty: "स्टॉक मात्रा (Stock Qty)",
        lblItemRate: "विक्रय दर (Rate ₹)",
        lblItemDesc: "विवरण (Description)",
        phItemDesc: "उदा. Pure A2 Cow Ghee 500ml jar",
        btnSaveItem: "💾 आइटम सेव करें (Save Item)",
        btnUpdateItem: "💾 आइटम अपडेट करें (Update Item)",
        salesItemsTableTitle: "बिक्री आइटम सूची (Sales_Items Table)",
        phSearchItem: "आइटम या श्रेणी खोजें...",
        thItemName: "आइटम नाम",
        thCategory: "श्रेणी",
        thUnit: "इकाई",
        thStockQty: "स्टॉक",
        thDesc: "विवरण",

        calcCardTitle: "दूध दर कैलकुलेटर (Milk Rate Calculator)",
        calcSyncedBadge: "● दूध खरीद से जुड़ा हुआ",
        calcCowBtn: "गाय का दूध (Cow Milk)",
        calcBuffBtn: "भैंस का दूध (Buffalo Milk)",
        lblFatRate: "फैट दर (Fat Rate ₹)",
        lblSnfRate: "SNF दर (SNF Rate ₹)",
        lblCalcQty: "दूध की मात्रा - लीटर (Milk Quantity Litre)",
        lblTotalMilkAmt: "कुल दूध राशि (Total Milk Amount)",
        lblRatePerLitre: "दर प्रति लीटर (Rate per litre)",
        btnUseInPurchase: "📥 दूध खरीद में उपयोग करें",

        footerVer: "संस्करण: v31.26.1 (Sheet Sync)",
        footerStorage: "डेटा: Local + Google Sheet",
        btnSheetSync: "Google Sheet",
        btnBackup: "बैकअप डेटा",
        btnReset: "रीसेट डेटा",
        btnSettings: "सेटिंग्स",
        welcomeTitle: "डेयरी मित्र ERP में स्वागत है",
        welcomeSub: "आगे बढ़ने के लिए 8+ अक्षरों का मजबूत पासकोड दर्ज करें",
        btnUnlock: "🔓 अनलॉक करें (Unlock)",
        adminMgrTitle: "एडमिन पासकोड प्रबंधन (Add / Edit)",
        adminMgrEditTitle: "एडमिन पासकोड संपादित करें (Edit)",
        btnLockNow: "अभी लॉक करें",
        lblAdminName: "एडमिन का नाम (Admin Name)",
        phAdminName: "उदा. राजेश कुमार",
        lblAdminRole: "भूमिका (Role)",
        lblAdminPasscode: "मजबूत पासकोड (8+ अक्षर: अक्षर + अंक + चिह्न)",
        btnSaveAdmin: "💾 पासकोड सेव करें",
        btnUpdateAdmin: "💾 पासकोड अपडेट करें",
        adminListTitle: "पंजीकृत एडमिन पासकोड सूची",
        thAdminName: "एडमिन नाम",
        thRole: "भूमिका (Role)",
        thPasscode: "पासकोड",
        syncLocal: "Sheet: Local",
        syncSyncing: "सिंक हो रहा है...",
        syncSynced: "Sheet Synced",
        syncError: "Sync Error",
        kpiTotalMilk: "कुल दूध आवक (Total Milk)",
        kpiTotalMilkSub: "आज की शिफ्ट: सुबह / शाम",
        kpiMilkPayout: "दूध खरीद भुगतान (Milk Payout)",
        kpiMilkPayoutSub: "किसानों/सदस्यों को देय राशि",
        kpiProductSales: "डेयरी उत्पाद बिक्री (Sales)",
        kpiProductSalesSub: "दूध, घी, पनीर, दही आदि",
        kpiActiveMembers: "सक्रिय सदस्य (Active Members)",
        kpiActiveMembersSub: "पंजीकृत दूध उत्पादक",
        recentCollectionsTitle: "हालिया दूध संकलन (Recent Milk Collections)",
        btnNewEntry: "+ नई एंट्री",
        popularProductsTitle: "लोकप्रिय उत्पाद (Popular Products)",
        btnViewAllProducts: "सभी उत्पाद देखें व बेचें",
        milkEntryCardTitle: "दूध खरीद / संकलन प्रविष्टि (Milk Purchase & Collection Entry)",
        autoRateBadge: "ऑटो फैट/एसएनएफ दर कैलकुलेटर",
        lblDate: "तारीख (Date)",
        lblShift: "शिफ्ट (Shift)",
        lblSelectMember: "सदस्य / किसान चुनें (Select Member)",
        lblMilkType: "दूध का प्रकार (Milk Type)",
        lblQtyLtr: "मात्रा - लीटर (Quantity Ltr)",
        lblFatPct: "फैट प्रतिशत (Fat %)",
        lblSnfPct: "एस.एन.एफ (SNF %)",
        lblCalcRate: "निर्धारित दर (Rate / Ltr)",
        lblCalcTotal: "कुल देय राशि (Total Amount)",
        btnSaveEntry: "💾 एंट्री सुरक्षित करें (Save Entry)",
        collectionRecordsTitle: "संकलन रजिस्टर (Collection Records)",
        productSaleCardTitle: "डेयरी उत्पाद बिक्री प्रविष्टि (Dairy Product Sell & Purchase)",
        lblCustomer: "ग्राहक / सदस्य नाम (Customer/Member)",
        lblSelectProduct: "उत्पाद चुनें (Select Product)",
        lblRateUnit: "दर प्रति इकाई (Rate ₹)",
        lblQuantity: "मात्रा (Quantity)",
        lblPaymentMode: "भुगतान माध्यम (Payment Mode)",
        lblBillAmount: "बिल राशि (Bill Amount)",
        btnRecordSale: "🛒 बिल जनरेट करें (Record Sale)",
        btnSyncSalesItems: "Sales_Items सिंक करें",
        productCatalogTitle: "उत्पाद सूची व स्टॉक दरें (Product Catalog)",
        salesHistoryTitle: "हालिया उत्पाद बिक्री रिकॉर्ड (Product Sales History)",
        addMemberCardTitle: "नया सदस्य / किसान जोड़ें (Add New Member)",
        editMemberCardTitle: "सदस्य संपादित करें (Edit Member)",
        btnUpdateMember: "💾 सदस्य अपडेट करें (Update Member)",
        thEdit: "संपादित करें",
        lblMemberCode: "सदस्य कोड (Member Code / ID)",
        lblFullName: "पूरा नाम (Full Name)",
        lblMobile: "मोबाइल नंबर (Mobile No.)",
        lblVillage: "गाँव / पता (Village / Address)",
        lblMilkCat: "दूध श्रेणी (Milk Category)",
        lblBankUpi: "बैंक खाता / UPI (Bank / UPI ID)",
        btnRegisterMember: "+ सदस्य पंजीकृत करें (Register Member)",
        membersDirTitle: "पंजीकृत सदस्य डायरेक्टरी (Registered Members)",
        stmtCardTitle: "सदस्य स्तर स्टेटमेंट व बिलिंग (Member Level Statement & Bill Slip)",
        btnPrintSlip: "🖨️ स्टेटमेंट प्रिंट करें (Print Bill Slip)",
        lblPeriod: "अवधि (Period Filter)",
        slipHeading: "डेयरी मित्र - सदस्य दूध भुगतान पर्ची",
        reportsCardTitle: "आवधिक रिपोर्ट्स (Weekly, Monthly, Yearly Analysis)",
        btnExportCsv: "📥 CSV डाउनलोड करें",
        repKpiMilk: "कुल दूध संकलन",
        repKpiCost: "दूध खरीद खर्च",
        repKpiSales: "उत्पाद व दूध बिक्री आय",
        repKpiNet: "नेट लाभ / स्थिति (Net Cashflow)",
        topSuppliersTitle: "टॉप दूध आपूर्तिकर्ता (Top Suppliers)",
        prodWiseSalesTitle: "उत्पादवार बिक्री आय (Productwise Sales)",
        syncModalTitle: "📊 Google Sheet Auto-Sync सेटअप",
        syncModalDesc: "अपना डेटा सीधे Google Sheet में ऑटो-सिंक करने के लिए नीचे अपनी Google Apps Script Web App URL जोड़ें। हर नई एंट्री अपने-आप Sheet में सेव होगी।",
        btnOpenSheet: "अपनी Google Sheet खोलें",
        lblGsUrl: "Google Apps Script Web App URL",
        lblAutoSync: "Auto-Sync चालू रखें (हर एंट्री पर ऑटो सेव)",
        lblAutoSyncSub: "नया सदस्य, दूध खरीद या बिक्री जोड़ते ही Google Sheet अपडेट होगी",
        btnSaveSync: "सेव व सिंक करें",
        btnPushSheet: "अभी पूरा डेटा भेजें (Push)",
        btnPullSheet: "Sheet से डेटा लाएं (Pull)",
        setupStepsTitle: "🛠️ 2-मिनट सेटअप गाइड (Google Apps Script कोड)",
        btnCopyScript: "Apps Script कोड कॉपी करें",
        headings: {
          dashboard: "डैशबोर्ड (Dashboard Overview)",
          purchase: "दूध खरीद व संकलन (Milk Purchase & Collection)",
          store: "इन-हाउस काउंटर (In-House Counter Sales)",
          members: "सदस्य / किसान प्रबंधन (Members Directory)",
          statement: "सदस्य भुगतान विवरण व पर्ची (Member Statement & Passbook)",
          reports: "आँकड़े एवं आवधिक रिपोर्ट्स (Periodic Reports & Analytics)",
          calculator: "दूध दर कैलकुलेटर (Milk Rate Calculator)",
          "sales-items": "बिक्री आइटम व श्रेणी प्रबंधन (Sales Items)",
          "online-orders": "ऑनलाइन ऑर्डर व डिलीवरी (Online Orders)",
          accounts: "अकाउंट्स व जर्नल (Accounts & Journal)",
          hrm: "HRM, अटेंडेंस व पेरोल (Staff & Payroll)",
          support: "ग्राहक सहायता व टिकट (Help & Support)",
          settings: "सेटिंग्स व एडमिन पासकोड (Settings)"
        }
      },
      en: {
        brandTitle: "Dairy Mitra ERP",
        brandSub: "Smart Dairy Management",
        thDate: "Date",
        thShift: "Shift",
        thMember: "Member",
        thType: "Type",
        thQtyL: "Qty (L)",
        thFat: "Fat %",
        thSnf: "SNF %",
        thRateL: "Rate (₹/L)",
        thTotalAmt: "Total Amount (₹)",
        thMemberCodeName: "Member Code & Name",
        thTotal: "Total (₹)",
        thAction: "Action",
        thBillNo: "Bill No.",
        thCustomer: "Customer / Member",
        thProduct: "Product",
        thQty: "Qty",
        thRate: "Rate (₹)",
        thTotalPrice: "Total Price (₹)",
        thPayment: "Payment",
        thDelete: "Delete",
        thCode: "Code",
        thName: "Name",
        thMobile: "Mobile",
        thVillage: "Village",
        thMilkCat: "Milk Category",
        thBank: "Bank / UPI",
        thViewStmt: "View Statement",
        thMilkType: "Milk Type",
        thMemberName: "Member Name",
        thTotalQtyL: "Total Qty (Ltr)",
        thTotalPay: "Total Payout (₹)",
        thProductName: "Product Name",
        thSoldQty: "Sold Qty",
        thTotalRev: "Total Revenue (₹)",
        optMorning: "Morning",
        optEvening: "Evening",
        optCow: "Cow",
        optBuffalo: "Buffalo",
        optCash: "Cash",
        optUpi: "Online UPI",
        optCredit: "Credit (Member Account)",
        optBothMilk: "Cow & Buffalo",
        optCowOnly: "Cow Only",
        optBuffOnly: "Buffalo Only",
        optWeek: "Weekly (Last 7 Days)",
        optCycle10: "10-Day Billing Cycle",
        optMonth: "Monthly (This Month)",
        optYear: "Yearly (This Year)",
        optCustom: "Custom Date Range",
        optRep7: "Last 7 Days (Weekly)",
        optRep30: "Last 30 Days (Monthly)",
        optRep365: "Last 365 Days (Yearly)",
        optRepAll: "All Time Data",
        lblFromDate: "From Date",
        lblToDate: "To Date",
        slipSub: "Smart Dairy Milk Producer Statement & Passbook",
        lblIssueDate: "Statement Issue Date:",
        lblBillingCycle: "Billing Cycle:",
        lblStmtCode: "Member Code",
        lblStmtName: "Member Name",
        lblStmtVillage: "Village / Address",
        lblStmtBank: "Bank Account / UPI",
        lblStmtTotalQty: "Total Milk Qty",
        lblStmtAvgFat: "Average Fat %",
        lblStmtAvgSnf: "Average SNF %",
        lblStmtTotalAmt: "Total Payable Amount",
        lblStmtTotalPaid: "Total Paid",
        lblStmtBalanceDue: "Balance Due",
        lblPaidDate: "Payment Date",
        lblPaidAmount: "Paid Amount (₹)",
        btnSavePayment: "Save",
        btnSaveAndPrint: "Save & Print Slip",
        btnPrintSlipShort: "Print Slip",
        btnDownloadSlip: "Download Slip",
        thPaidAmt: "PAID AMT (₹)",
        badgePaid: "Paid",
        lblTotalsRow: "Total",
        slipFooterNote: "* This slip is computer-generated. Contact the dairy operator for any discrepancies.",
        slipSignature: "Dairy Operator Signature",
        lblAvgRate: "Avg Rate:",
        lblTotalBills: "Total Sales Bills:",
        lblNetSub: "Sales Income - Milk Purchase",
        phQty: "e.g. 12.5",
        phFat: "e.g. 4.2",
        phSnf: "e.g. 8.5",
        phSearchCollection: "Search member or code...",
        phCustomer: "e.g. Ramesh Kumar / Cash",
        phMemberCode: "e.g. M-106",
        phMemberName: "e.g. Suresh Yadav",
        phMobile: "e.g. 9876543210",
        phVillage: "e.g. Rampur",
        phBank: "SBI A/c or UPI ID",
        phSearchMember: "Search by name, code, or village...",
        step1: "Click 'Open Your Google Sheet' above → select Extensions > Apps Script.",
        step2: "Copy the code below, paste it there, and click Save.",
        step3: "Click Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).",
        step4: "Paste the generated Web App URL in the box above and click 'Save & Sync Now'.",

        navDashboard: "Dashboard (Overview)",
        navPurchase: "Milk Purchase (Fat/SNF)",
        navStore: "In-House Counter",
        navMembers: "Members Directory",
        navStatement: "Member Statement",
        navReports: "Reports & Analytics",
        navCalculator: "Milk Rate Calculator",
        navSalesItems: "Sales Items Management",
        navHrm: "HRM & Payroll",
        navSupport: "Help & Support",
        catMgrTitle: "Category Management (Add / Edit)",
        lblCategoryName: "Category Name",
        phCategoryName: "e.g. Ghee, Paneer, Sweets",
        btnAddCategory: "+ Add Category",
        btnUpdateCategory: "💾 Update Category",
        btnCancel: "Cancel",
        salesItemFormAddTitle: "Add / Edit Sales Item",
        salesItemFormEditTitle: "Edit Sales Item",
        lblItemName: "Item Name",
        phItemName: "e.g. Desi Cow Ghee",
        lblItemCategory: "Category",
        lblItemUnit: "Unit / Pack (KG / ML)",
        phItemUnit: "e.g. 500Ml, 500G, Kg, Ltr",
        lblItemQty: "Stock Qty",
        lblItemRate: "Rate (₹)",
        lblItemDesc: "Description",
        phItemDesc: "e.g. Pure A2 Cow Ghee 500ml jar",
        btnSaveItem: "💾 Save Item",
        btnUpdateItem: "💾 Update Item",
        salesItemsTableTitle: "Sales Items Table (Sales_Items)",
        phSearchItem: "Search item or category...",
        thItemName: "Item Name",
        thCategory: "Category",
        thUnit: "Unit",
        thStockQty: "Stock",
        thDesc: "Description",

        calcCardTitle: "Milk Rate Calculator",
        calcSyncedBadge: "● Linked to Milk Purchase",
        calcCowBtn: "Cow Milk",
        calcBuffBtn: "Buffalo Milk",
        lblFatRate: "Fat Rate (₹)",
        lblSnfRate: "SNF Rate (₹)",
        lblCalcQty: "Milk Quantity (Litre)",
        lblTotalMilkAmt: "Total Milk Amount",
        lblRatePerLitre: "Rate per litre",
        btnUseInPurchase: "📥 Use in Milk Purchase",

        footerVer: "Version: v31.26.1 (Sheet Sync)",
        footerStorage: "Data: Local + Google Sheet",
        btnSheetSync: "Google Sheet",
        btnBackup: "Backup JSON",
        btnReset: "Reset Demo",
        btnSettings: "Settings",
        welcomeTitle: "Welcome to Dairy Mitra ERP",
        welcomeSub: "Enter 8+ char strong passcode (letters, numbers & symbol)",
        btnUnlock: "🔓 Unlock & Enter",
        adminMgrTitle: "Admin Passcode Management (Add / Edit)",
        adminMgrEditTitle: "Edit Admin Passcode",
        btnLockNow: "Lock App Now",
        lblAdminName: "Admin Name",
        phAdminName: "e.g. Rajesh Kumar",
        lblAdminRole: "Role",
        lblAdminPasscode: "Strong Passcode (8+ chars: Letter + Number + Symbol)",
        btnSaveAdmin: "💾 Save Passcode",
        btnUpdateAdmin: "💾 Update Passcode",
        adminListTitle: "Registered Admin Passcodes",
        thAdminName: "Admin Name",
        thRole: "Role",
        thPasscode: "Passcode",
        syncLocal: "Sheet: Local",
        syncSyncing: "Syncing...",
        syncSynced: "Sheet Synced",
        syncError: "Sync Error",
        kpiTotalMilk: "Total Milk Inward",
        kpiTotalMilkSub: "Shifts: Morning / Evening",
        kpiMilkPayout: "Milk Purchase Payout",
        kpiMilkPayoutSub: "Total payable to farmers",
        kpiProductSales: "Dairy Product Sales",
        kpiProductSalesSub: "Milk, Ghee, Paneer, Curd, etc.",
        kpiActiveMembers: "Active Members",
        kpiActiveMembersSub: "Registered milk suppliers",
        recentCollectionsTitle: "Recent Milk Collections",
        btnNewEntry: "+ New Entry",
        popularProductsTitle: "Popular Products",
        btnViewAllProducts: "View & Sell All Products",
        milkEntryCardTitle: "Milk Purchase & Collection Entry",
        autoRateBadge: "Auto Fat/SNF Rate Calculator",
        lblDate: "Date",
        lblShift: "Shift",
        lblSelectMember: "Select Member / Farmer",
        lblMilkType: "Milk Type",
        lblQtyLtr: "Quantity (Liters)",
        lblFatPct: "Fat %",
        lblSnfPct: "SNF %",
        lblCalcRate: "Calculated Rate (₹/Ltr)",
        lblCalcTotal: "Total Payable Amount",
        btnSaveEntry: "💾 Save Milk Entry",
        collectionRecordsTitle: "Milk Collection Register",
        productSaleCardTitle: "In-House Counter Billing & Multi-Item Cart",
        lblCustomer: "Customer / Member Name",
        lblSelectProduct: "Select Product",
        lblRateUnit: "Rate per Unit (₹)",
        lblQuantity: "Quantity",
        lblPaymentMode: "Payment Mode",
        lblBillAmount: "Total Bill Amount",
        btnRecordSale: "🛒 Generate Bill (Record Sale)",
        btnSyncSalesItems: "Sync Sales_Items",
        productCatalogTitle: "Product Catalog & Rates",
        salesHistoryTitle: "Recent Product Sales History",
        addMemberCardTitle: "Add New Member / Farmer",
        editMemberCardTitle: "Edit Member / Farmer",
        btnUpdateMember: "💾 Update Member",
        thEdit: "Edit",
        lblMemberCode: "Member Code / ID",
        lblFullName: "Full Name",
        lblMobile: "Mobile Number",
        lblVillage: "Village / Address",
        lblMilkCat: "Milk Category",
        lblBankUpi: "Bank Account / UPI ID",
        btnRegisterMember: "+ Register Member",
        membersDirTitle: "Registered Members Directory",
        stmtCardTitle: "Member Level Statement & Bill Slip",
        btnPrintSlip: "🖨️ Print Statement Slip",
        lblPeriod: "Billing Period",
        slipHeading: "Dairy Mitra - Member Milk Payment Slip",
        reportsCardTitle: "Periodic Reports (Weekly, Monthly, Yearly)",
        btnExportCsv: "📥 Download CSV",
        repKpiMilk: "Total Milk Collected",
        repKpiCost: "Milk Purchase Cost",
        repKpiSales: "Product Sales Revenue",
        repKpiNet: "Net Cashflow / Profit",
        topSuppliersTitle: "Top Milk Suppliers",
        prodWiseSalesTitle: "Product-wise Sales Revenue",
        syncModalTitle: "📊 Google Sheet Auto-Sync Setup",
        syncModalDesc: "Paste your Google Apps Script Web App URL below to auto-sync every new member, milk collection, and product sale directly to your Google Sheet.",
        btnOpenSheet: "Open Your Google Sheet",
        lblGsUrl: "Google Apps Script Web App URL",
        lblAutoSync: "Enable Auto-Sync (Save automatically on every entry)",
        lblAutoSyncSub: "Automatically updates your Google Sheet whenever you add or delete records",
        btnSaveSync: "Save & Sync Now",
        btnPushSheet: "Push All Data to Sheet",
        btnPullSheet: "Pull Data from Sheet",
        setupStepsTitle: "🛠️ 2-Minute Setup Guide (Google Apps Script Code)",
        btnCopyScript: "Copy Apps Script Code",
        headings: {
          dashboard: "Dashboard Overview",
          purchase: "Milk Purchase & Collection",
          store: "In-House Counter (Product Sales)",
          members: "Members Directory",
          statement: "Member Statement & Passbook",
          reports: "Periodic Reports & Analytics",
          calculator: "Milk Rate Calculator",
          "online-orders": "Online Orders & Delivery Dispatch",
          accounts: "Accounts, Journal & Ledgers",
          "sales-items": "Sales Items & Category Management",
          hrm: "HRM, Attendance & PF/ESIC Payroll",
          support: "Customer Helpdesk & Support Tickets",
          settings: "Settings & Admin Passcode Management"
        }
      }
    };

    let currentTab = "dashboard";
    function getCurrentLang() {
      return safeGetStorage("dairy_erp_lang", "en") || "en";
    }

    function setLanguage(lang) {
      safeSetStorage("dairy_erp_lang", lang);
      document.documentElement.lang = lang;
      document.getElementById("langBtnHi").classList.toggle("active", lang === "hi");
      document.getElementById("langBtnEn").classList.toggle("active", lang === "en");

      const dict = i18n[lang] || i18n.hi;
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.innerText = dict[key];
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key]) el.placeholder = dict[key];
      });

      if (dict.headings && dict.headings[currentTab]) {
        document.getElementById("pageHeading").innerText = dict.headings[currentTab];
      }
      updateSyncBadge();
      renderDashboard();
      if (typeof refreshSupportBadge === "function") refreshSupportBadge();
      populateMemberDropdowns();
      renderMilkEntriesTable();
      renderStoreTab();
      renderMembersTable();
      generateMemberStatement();
      generatePeriodicReports();
      calculateRate();
      if (typeof renderSalesItemsTab === 'function') renderSalesItemsTab();
    }

    // Sync & UI helpers
    function updateSyncBadge(state = null) {
      const badge = document.getElementById("sheetSyncBadge");
      if (!badge) return;
      const cfg = getSyncConfig();
      const lang = getCurrentLang();
      const dict = i18n[lang] || i18n.hi;

      badge.className = "badge sync-badge";
      if (!cfg.url) {
        badge.classList.add("badge-amber");
        badge.innerHTML = `📊 <span>${dict.syncLocal}</span>`;
      } else if (state === "syncing") {
        badge.classList.add("badge-blue");
        badge.innerHTML = `🔄 <span>${dict.syncSyncing}</span>`;
      } else if (state === "error") {
        badge.classList.add("badge-red");
        badge.innerHTML = `⚠️ <span>${dict.syncError}</span>`;
      } else {
        badge.classList.add("badge-green");
        badge.innerHTML = `✅ <span>${dict.syncSynced}</span>`;
      }
    }

    function openSyncModal() {
      const cfg = getSyncConfig();
      document.getElementById("gsWebhookUrl").value = cfg.url;
      document.getElementById("gsAutoSyncToggle").checked = cfg.autoSync;
      document.getElementById("appsScriptCodePre").textContent = APPS_SCRIPT_CODE;
      document.getElementById("sheetSyncModal").classList.add("open");
    }

    function closeSyncModal() {
      document.getElementById("sheetSyncModal").classList.remove("open");
    }

    function copyAppsScriptCode() {
      const text = APPS_SCRIPT_CODE;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          showToast(getCurrentLang() === "en" ? "Apps Script code copied!" : "Apps Script कोड कॉपी हो गया!", "📋");
        }).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }

    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      showToast(getCurrentLang() === "en" ? "Apps Script code copied!" : "Apps Script कोड कॉपी हो गया!", "📋");
    }

    function saveSyncSettings() {
      const url = document.getElementById("gsWebhookUrl").value.trim();
      const autoSync = document.getElementById("gsAutoSyncToggle").checked;
      if (url && !url.startsWith("https://")) {
        showConfirmModal(getCurrentLang() === "en" ? "Please enter a valid https:// Apps Script Web App URL." : "कृपया सही https:// Apps Script Web App URL डालें।", true);
        return;
      }
      safeSetStorage("dairy_erp_gs_url", url);
      safeSetStorage("dairy_erp_gs_auto", autoSync ? "true" : "false");
      updateSyncBadge();
      if (url) {
        // V31.26.0 EMPTY-SHEET PROTECTION: Always PULL from Google Sheet first when saving URL!
        pullFromGoogleSheet(false);
      } else {
        showToast(getCurrentLang() === "en" ? "Sync settings saved (Local mode)" : "सेटिंग्स सेव हो गईं (Local मोड)", "⚙️");
      }
    }

    let syncTimer = null;
    function triggerAutoSync(data) {
      const cfg = getSyncConfig();
      if (!cfg.url || !cfg.autoSync) return;
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => pushAllToGoogleSheet(data, true), 400);
    }

    window._dairyCloudHydrated = window._dairyCloudHydrated || false;
    async function pushAllToGoogleSheet(dataArg = null, silent = false) {
      const cfg = getSyncConfig();
      if (!cfg.url) {
        if (!silent) openSyncModal();
        return;
      }
      const raw = dataArg || getAppData();
      // V31.26.0 PERMANENT EMPTY-SHEET PROTECTION: Never push blank/unhydrated local data over Google Sheet!
      const coreCount =
        (Array.isArray(raw.members) ? raw.members.length : 0) +
        (Array.isArray(raw.milkCollections) ? raw.milkCollections.length : 0) +
        (Array.isArray(raw.productSales) ? raw.productSales.length : 0) +
        (Array.isArray(raw.buyers) ? raw.buyers.length : 0) +
        (Array.isArray(raw.onlineOrders) ? raw.onlineOrders.length : 0);
      if (coreCount === 0 || (silent && !window._dairyCloudHydrated)) {
        console.warn("V31.26.0 Empty-Sync Guard: Blocked pushAllToGoogleSheet (coreCount=" + coreCount + ", hydrated=" + window._dairyCloudHydrated + "). Pull first!");
        if (!silent && typeof showToast === "function") {
          showToast("🛡️ Empty-Sheet Guard: Pehle Pull from Google Sheet karein!", "🛡️");
        }
        return;
      }
      const lang = getCurrentLang();
      const data = {
        lang: lang,
        members: (raw.members || []).map(m => ({
          ...m,
          name: trData(m.name),
          village: trData(m.village),
          milkType: trData(m.milkType),
          parentLedgerId: m.parentLedgerId || "LH-PURC",
          closingBalance: computeMemberClosingBalance(m.id, raw),
          createdAt: m.createdAt || getNowISTString(),
          updatedAt: getNowISTString()
        })),
        milkCollections: (raw.milkCollections || []).map(c => ({ ...c, shift: trData(c.shift), milkType: trData(c.milkType) })),
        productSales: (raw.productSales || []).map(s => ({
          ...s,
          customer: trData(s.customer),
          productName: trData(s.productName),
          payment: trData(s.payment),
          parentLedgerId: s.parentLedgerId || "LH-SALES",
          mode: s.mode || "In-house",
          closingBalance: computeProductSaleDue(s),
          updatedAt: getNowISTString()
        })),
        salesItems: (raw.products || []).map(p => ({
          id: p.id || "",
          Catagory: p.category || "General",
          productName: trData(p.name),
          Unit_KG_ML: p.unit || "Unit",
          qty: p.stock || 0,
          Sale_rate: p.rate || 0,
          Description: p.description || "",
          Image_URL: p.imageUrl || "",
          In_Stock: p.inStock === false ? "false" : "true"
        })),
        memberPayments: raw.memberPayments || [],
        storeSettings: getStoreSettings(),
        buyers: raw.buyers || [],
        onlineOrders: (raw.onlineOrders || []).map(o => ({
          ...o,
          parentLedgerId: o.parentLedgerId || "LH-SALES",
          closingBalance: computeOnlineOrderDue(o),
          updatedAt: getNowISTString()
        })),
        subscriptions: raw.subscriptions || [],
        ledgerHeads: (function() {
          const liveBals = computeAccountBalances();
          const nowIst = getNowISTString();
          const defaults = ["LH-SALES","ACC-CASH","ACC-BANK1","ACC-WAL1","LH-FEED","LH-PETROL","LH-SALARY","LH-ELEC","LH-OTHERINC","LH-LOAN","LH-0229","LH-CREDIT-REC","LH-PURC"];
          return getLedgerHeads().map(lh => ({
            ...lh,
            parentLedgerId: lh.parentLedgerId || "-",
            isDefault: lh.isDefault || (defaults.includes(lh.id) ? "TRUE" : "FALSE"),
            closingBalance: Number((liveBals[lh.id] !== undefined ? liveBals[lh.id] : (parseFloat(lh.openingBalance) || 0)).toFixed(2)),
            createdAt: lh.createdAt || nowIst,
            updatedAt: nowIst
          }));
        })(),
        journalEntries: getJournalEntries(),
        staffDirectory: raw.staffDirectory || [],
        staffAttendance: raw.staffAttendance || [],
        staffPayroll: raw.staffPayroll || [],
        supportTickets: raw.supportTickets || [],
        riderCashDeposits: raw.riderCashDeposits || []
      };
      window._isAdminPushing = true;
      window._adminPushLockUntil = Date.now() + 3000;
      updateSyncBadge("syncing");
      try {
        const resPush = await fetch(cfg.url, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "syncAll", lang: lang, data: data })
        });
        try {
          const pJson = await resPush.json();
          if (pJson && pJson.version && typeof lastKnownAdminSheetVersion !== "undefined") {
            lastKnownAdminSheetVersion = String(pJson.version);
          }
        } catch (parseErr) {}
        window._adminPushLockUntil = Date.now() + 2500;
        updateSyncBadge("synced");
        if (!silent) {
          showToast(getCurrentLang() === "en" ? "Data synced to Google Sheet!" : "डेटा Google Sheet में सिंक हो गया!", "✅");
        }
      } catch (err) {
        if (window.FastgrowOfflineVault && window.FastgrowOfflineVault.isUnlocked("erp")) {
          window.FastgrowOfflineVault.enqueue("erp", "syncAll", { lang: lang, data: data }, "erp_syncAll_latest")
            .then(function(qRes) {
              if (qRes && qRes.queued) {
                updateSyncBadge("syncing");
                showToast(getCurrentLang() === "en" ? "🟠 Offline: Saved encrypted in Vault (auto-sync on internet)." : "🟠 ऑफलाइन: डेटा सुरक्षित सेव हुआ (इंटरनेट आते ही ऑटो-सिंक होगा)।", "🔐");
              }
            }).catch(function(){});
        } else {
          updateSyncBadge("error");
          if (!silent) {
            showToast(getCurrentLang() === "en" ? "Sync failed. Check URL/internet." : "सिंक विफल रहा। URL व इंटरनेट जांचें।", "⚠️");
          }
        }
      } finally {
        window._isAdminPushing = false;
      }
    }

    async function pullFromGoogleSheet(silent = false) {
      const cfg = getSyncConfig();
      if (!cfg.url) {
        showConfirmModal(getCurrentLang() === "en" ? "Please save your Google Apps Script URL first." : "कृपया पहले अपनी Google Apps Script URL सेव करें।", true);
        return;
      }
      updateSyncBadge("syncing");
      try {
        const sep = cfg.url.includes("?") ? "&" : "?";
        const res = await fetch(`${cfg.url}${sep}action=getAll&_t=${Date.now()}`, { cache: "no-store" });
        const json = await res.json();
        if (json && json.status === "success" && json.data) {
          window._dairyCloudHydrated = true;
          if (window.adminV3124) {
            if (Array.isArray(json.data.serviceLocations) && json.data.serviceLocations.length) { window.adminV3124.serviceLocations = json.data.serviceLocations; if (typeof populateHrmStaffHubDropdown === "function") populateHrmStaffHubDropdown(); }
            if (Array.isArray(json.data.deliveryCalendar)) window.adminV3124.deliveryCalendar = json.data.deliveryCalendar;
            if (Array.isArray(json.data.storeHolidays)) window.adminV3124.storeHolidays = json.data.storeHolidays;
            if (Array.isArray(json.data.walletTransactions)) window.adminV3124.walletTransactions = json.data.walletTransactions;
          }
          const current = getAppData();
          if (Array.isArray(json.data.members) && json.data.members.length > 0) current.members = json.data.members;
          if (Array.isArray(json.data.milkCollections) && json.data.milkCollections.length > 0) {
            current.milkCollections = json.data.milkCollections.map((c, idx) => ({
              ...c,
              id: c.id || (Date.now() + idx),
              qty: parseFloat(c.qty) || 0,
              fat: parseFloat(c.fat) || 0,
              snf: parseFloat(c.snf) || 0,
              rate: parseFloat(c.rate) || 0,
              total: parseFloat(c.total) || 0
            }));
          }
          if (Array.isArray(json.data.productSales) && json.data.productSales.length > 0) {
            current.productSales = json.data.productSales.map(s => ({
              ...s,
              qty: parseFloat(s.qty) || 0,
              rate: parseFloat(s.rate) || 0,
              total: parseFloat(s.total) || 0
            }));
          }
          if (Array.isArray(json.data.memberPayments)) {
            current.memberPayments = json.data.memberPayments.map((p, idx) => ({
              id: p.id || ("PAY-" + idx),
              memberId: String(p.memberId || ""),
              date: String(p.date || "").slice(0, 10),
              amount: parseFloat(p.amount) || 0,
              paymentMode: String(p.paymentMode || ""),
              accountId: String(p.accountId || "")
            }));
          }
          if (Array.isArray(json.data.salesItems) && json.data.salesItems.length > 0) {
            current.products = json.data.salesItems
              .filter(item => item.productName || item.name)
              .map((item, idx) => {
                const pName = String(item.productName || item.name || "").trim();
                const cat = String(item.Catagory || item.Category || item.category || "").trim();
                const unit = String(item.Unit_KG_ML || item.unit || "Unit").trim();
                const stock = parseFloat(item.qty) || 0;
                const saleRate = parseFloat(item.Sale_rate !== undefined && item.Sale_rate !== "" ? item.Sale_rate : item.rate) || 0;
                const low = (cat + " " + pName).toLowerCase();
                let icon = "📦";
                if (low.includes("milk") || low.includes("दूध")) icon = "🥛";
                else if (low.includes("ghee") || low.includes("घी")) icon = "🧈";
                else if (low.includes("paneer") || low.includes("पनीर")) icon = "🧀";
                else if (low.includes("curd") || low.includes("dahi") || low.includes("दही")) icon = "🥣";
                else if (low.includes("butter") || low.includes("chaas") || low.includes("छाछ")) icon = "🍶";
                else if (low.includes("khoya") || low.includes("mawa") || low.includes("sweet")) icon = "🧆";
                return {
                  id: String(item.id || ("SI-" + (idx + 1))),
                  category: cat,
                  name: pName,
                  unit: unit,
                  rate: saleRate,
                  icon: icon,
                  stock: stock,
                  description: String(item.Description || item.description || "").trim(),
                  imageUrl: String(item.Image_URL || "").trim(),
                  inStock: String(item.In_Stock || "true").toLowerCase() !== "false"
                };
              });
          }
          if (json.data.storeSettings && Object.keys(json.data.storeSettings).length > 0) {
            safeSetStorage("dairy_erp_store_settings", JSON.stringify({ ...getStoreSettings(), ...json.data.storeSettings }));
          }
          if (Array.isArray(json.data.buyers)) current.buyers = json.data.buyers;
          if (Array.isArray(json.data.onlineOrders)) current.onlineOrders = json.data.onlineOrders;
          if (Array.isArray(json.data.subscriptions)) current.subscriptions = json.data.subscriptions;
          if (Array.isArray(json.data.ledgerHeads) && json.data.ledgerHeads.length > 0) {
            safeSetStorage("dairy_erp_ledger_heads", JSON.stringify(json.data.ledgerHeads));
          }
          if (Array.isArray(json.data.journalEntries)) {
            safeSetStorage("dairy_erp_journal_entries", JSON.stringify(json.data.journalEntries));
          }
          if (Array.isArray(json.data.staffDirectory)) current.staffDirectory = json.data.staffDirectory;
          if (Array.isArray(json.data.staffAttendance)) current.staffAttendance = json.data.staffAttendance;
          if (Array.isArray(json.data.staffPayroll)) current.staffPayroll = json.data.staffPayroll;
          if (Array.isArray(json.data.supportTickets)) {
            const existing = Array.isArray(current.supportTickets) ? current.supportTickets : [];
            const localMap = new Map(existing.map(t => [String(t.id), t]));
            const merged = json.data.supportTickets.map(st => {
              const loc = localMap.get(String(st.id));
              if (!loc) return st;
              let locMsgs = [], srvMsgs = [];
              try { locMsgs = typeof loc.messagesJson === "string" ? JSON.parse(loc.messagesJson) : (loc.messagesJson || []); } catch (e) {}
              try { srvMsgs = typeof st.messagesJson === "string" ? JSON.parse(st.messagesJson) : (st.messagesJson || []); } catch (e) {}
              const locTime = new Date(loc.updatedAt || 0).getTime() || 0;
              const srvTime = new Date(st.updatedAt || 0).getTime() || 0;
              if (srvMsgs.length > locMsgs.length || srvTime >= locTime) return st;
              return loc;
            });
            const srvIds = new Set(json.data.supportTickets.map(t => String(t.id)));
            const localOnlyT = existing.filter(t => !srvIds.has(String(t.id)));
            current.supportTickets = [...localOnlyT, ...merged];
          }
          safeSetStorage("dairy_erp_data", JSON.stringify(current));
          initApp();
          if (typeof renderSupportTab === "function") renderSupportTab();
          const supModal = document.getElementById("supportDetailModal");
          if (supModal && supModal.classList.contains("open") && typeof activeSupportTicketId !== "undefined" && activeSupportTicketId && typeof openSupportTicketModal === "function") {
            openSupportTicketModal(activeSupportTicketId, true);
          }
          updateSyncBadge("synced");
          if (!silent) showToast(getCurrentLang() === "en" ? "Data loaded from Google Sheet!" : "Google Sheet से डेटा लोड हो गया!", "⬇️");
        } else {
          updateSyncBadge("error");
        }
      } catch (err) {
        updateSyncBadge("error");
        if (!silent) showToast(getCurrentLang() === "en" ? "Could not pull from Google Sheet." : "Google Sheet से डेटा नहीं आ सका।", "⚠️");
      }
    }

    // --- SAMPLE INITIAL DATA ---
    const initialData = {
      members: [
        { id: "M-101", name: "रामेश्वर चौधरी", phone: "9829012345", village: "श्यामपुरा", milkType: "Cow & Buffalo", bank: "SBI - 30491823901" },
        { id: "M-102", name: "मुकेश जाट", phone: "9414056789", village: "हरिपुरा", milkType: "Buffalo Only", bank: "PNB - 49201928371" },
        { id: "M-103", name: "सुनीता देवी", phone: "9785023412", village: "गोविंदगढ़", milkType: "Cow Only", bank: "UPI - sunita@upi" },
        { id: "M-104", name: "कन्हैया लाल शर्मा", phone: "9166044556", village: "श्यामपुरा", milkType: "Cow & Buffalo", bank: "BOB - 19283746501" },
        { id: "M-105", name: "बलवीर सिंह", phone: "9602077889", village: "रामपुर", milkType: "Buffalo Only", bank: "SBI - 48201948291" }
      ],
      products: [
        { id: "P-1", name: "ताज़ा गाय का दूध (Cow Milk)", unit: "Ltr", rate: 55, icon: "🥛", stock: 120 },
        { id: "P-2", name: "ताज़ा भैंस का दूध (Buff Milk)", unit: "Ltr", rate: 70, icon: "🥛", stock: 95 },
        { id: "P-3", name: "देसी घी (Desi Cow Ghee)", unit: "Kg", rate: 650, icon: "🧈", stock: 35 },
        { id: "P-4", name: "ताज़ा पनीर (Fresh Paneer)", unit: "Kg", rate: 360, icon: "🧀", stock: 25 },
        { id: "P-5", name: "मीठा / सादा दही (Curd/Dahi)", unit: "Kg", rate: 70, icon: "🥣", stock: 40 },
        { id: "P-6", name: "मसाला छाछ (Butter Milk)", unit: "Ltr", rate: 30, icon: "🍶", stock: 60 },
        { id: "P-7", name: "शुद्ध मावा / खोया (Khoya)", unit: "Kg", rate: 380, icon: "🧆", stock: 18 }
      ],
      milkCollections: [
        { id: 1, date: "2026-10-05", shift: "Morning (सुबह)", memberId: "M-101", milkType: "Cow (गाय)", qty: 15.0, fat: 4.2, snf: 8.5, rate: 39.80, total: 597.00 },
        { id: 2, date: "2026-10-05", shift: "Morning (सुबह)", memberId: "M-102", milkType: "Buffalo (भैंस)", qty: 20.0, fat: 6.8, snf: 9.0, rate: 56.40, total: 1128.00 },
        { id: 3, date: "2026-10-05", shift: "Evening (शाम)", memberId: "M-101", milkType: "Cow (गाय)", qty: 14.5, fat: 4.1, snf: 8.4, rate: 38.90, total: 564.05 },
        { id: 4, date: "2026-10-06", shift: "Morning (सुबह)", memberId: "M-103", milkType: "Cow (गाय)", qty: 12.0, fat: 4.5, snf: 8.6, rate: 41.50, total: 498.00 },
        { id: 5, date: "2026-10-06", shift: "Morning (सुबह)", memberId: "M-104", milkType: "Cow (गाय)", qty: 18.0, fat: 4.0, snf: 8.3, rate: 37.80, total: 680.40 },
        { id: 6, date: "2026-10-06", shift: "Evening (शाम)", memberId: "M-105", milkType: "Buffalo (भैंस)", qty: 22.0, fat: 7.2, snf: 9.1, rate: 59.20, total: 1302.40 },
        { id: 7, date: "2026-10-07", shift: "Morning (सुबह)", memberId: "M-101", milkType: "Cow (गाय)", qty: 16.0, fat: 4.3, snf: 8.5, rate: 40.20, total: 643.20 },
        { id: 8, date: "2026-10-07", shift: "Morning (सुबह)", memberId: "M-102", milkType: "Buffalo (भैंस)", qty: 19.5, fat: 6.9, snf: 9.0, rate: 57.00, total: 1111.50 }
      ],
      productSales: [
        { id: "S-101", date: "2026-10-05", customer: "होटल राज पैलेस", productId: "P-4", productName: "ताज़ा पनीर (Fresh Paneer)", qty: 5.0, rate: 360, total: 1800, payment: "ऑनलाइन UPI" },
        { id: "S-102", date: "2026-10-06", customer: "दिनेश स्वीट्स", productId: "P-3", productName: "देसी घी (Desi Cow Ghee)", qty: 3.0, rate: 650, total: 1950, payment: "नकद (Cash)" },
        { id: "S-103", date: "2026-10-07", customer: "स्थानीय ग्राहक", productId: "P-1", productName: "ताज़ा गाय का दूध (Cow Milk)", qty: 10.0, rate: 55, total: 550, payment: "नकद (Cash)" },
        { id: "S-104", date: "2026-10-07", customer: "शर्मा कैफ़े", productId: "P-5", productName: "मीठा / सादा दही (Curd/Dahi)", qty: 8.0, rate: 70, total: 560, payment: "ऑनलाइन UPI" }
      ]
    };

    // Initialize or load from LocalStorage
    function getAppData() {
      const stored = safeGetStorage("dairy_erp_data");
      if (!stored) {
        safeSetStorage("dairy_erp_data", JSON.stringify(initialData));
        return JSON.parse(JSON.stringify(initialData));
      }
      try {
        return JSON.parse(stored);
      } catch (e) {
        return JSON.parse(JSON.stringify(initialData));
      }
    }

    function saveAppData(data) {
      safeSetStorage("dairy_erp_data", JSON.stringify(data));
      triggerAutoSync(data);
    }

    async function resetToDemoData() {
      const msg = getCurrentLang() === "en"
        ? "Reset all records back to default demo data?"
        : "क्या आप वाकई सभी रिकॉर्ड्स को डिफ़ॉल्ट डेमो डेटा पर रीसेट करना चाहते हैं?";
      if (await showConfirmModal(msg)) {
        safeSetStorage("dairy_erp_data", JSON.stringify(initialData));
        triggerAutoSync(initialData);
        showToast(getCurrentLang() === "en" ? "Demo data reset successfully!" : "डेमो डेटा सफलतापूर्वक रीसेट किया गया!", "🔄");
        initApp();
      }
    }

    function exportDataToJSON() {
      const data = getAppData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `dairy_erp_backup_${new Date().toISOString().slice(0,10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(getCurrentLang()==="en" ? "Backup file downloaded!" : "बैकअप फ़ाइल डाउनलोड हो गई है!", "💾");
    }

    function showToast(msg, icon = "✅") {
      const toast = document.getElementById("toast");
      document.getElementById("toastMsg").innerText = msg;
      document.getElementById("toastIcon").innerText = icon;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3200);
    }

    // --- NAVIGATION TABS ---
    function switchTab(tabId) {
      document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach(pane => pane.classList.remove("active"));

      const targetPane = document.getElementById(`tab-${tabId}`);
      if (targetPane) targetPane.classList.add("active");

      // Update sidebar active class
      const navLinks = {
        'dashboard': 0, 'purchase': 1, 'store': 2, 'members': 3, 'statement': 4, 'reports': 5, 'calculator': 6, 'sales-items': 7, 'online-orders': 8, 'accounts': 9, 'hrm': 10, 'support': 11
      };
      const items = document.querySelectorAll(".nav-item");
      if (items[navLinks[tabId]]) items[navLinks[tabId]].classList.add("active");

      currentTab = tabId;
      const dict = i18n[getCurrentLang()] || i18n.hi;
      document.getElementById("pageHeading").innerText = (dict.headings && dict.headings[tabId]) || 'Dairy Mitra';

      if (tabId === 'dashboard') renderDashboard();
      if (typeof refreshSupportBadge === "function") refreshSupportBadge();
      if (tabId === 'purchase') renderPurchaseTab();
      if (tabId === 'store') renderStoreTab();
      if (tabId === 'members') renderMembersTable();
      if (tabId === 'statement') renderStatementTab();
      if (tabId === 'reports') generatePeriodicReports();
      if (tabId === 'calculator') renderCalculatorTab();
      if (tabId === 'sales-items') renderSalesItemsTab();
      if (tabId === 'online-orders') renderOnlineOrdersTab();
      if (tabId === 'accounts') renderAccountsTab();
      if (tabId === 'hrm' && typeof renderHrmTab === 'function') renderHrmTab();
      if (tabId === 'settings') renderSettingsTab();
      if (typeof syncMobileAppNavState === 'function') syncMobileAppNavState(tabId);
    }

    // --- UNIFIED MILK RATE CALCULATOR & PURCHASE FORMULA ---
    const defaultRateConfig = {
      cow: { fatRate: 6, snfRate: 2 },
      buffalo: { fatRate: 6.5, snfRate: 2.2 }
    };

    function getRateConfig() {
      const stored = safeGetStorage("dairy_erp_rate_config");
      if (!stored) return JSON.parse(JSON.stringify(defaultRateConfig));
      try {
        const parsed = JSON.parse(stored);
        return {
          cow: {
            fatRate: parseFloat(parsed?.cow?.fatRate) || 6,
            snfRate: parseFloat(parsed?.cow?.snfRate) || 2
          },
          buffalo: {
            fatRate: parseFloat(parsed?.buffalo?.fatRate) || 6.5,
            snfRate: parseFloat(parsed?.buffalo?.snfRate) || 2.2
          }
        };
      } catch (e) {
        return JSON.parse(JSON.stringify(defaultRateConfig));
      }
    }

    function saveRateConfig(cfg) {
      safeSetStorage("dairy_erp_rate_config", JSON.stringify(cfg));
    }

    let activeCalcType = "cow";
    function setCalcMilkType(type) {
      activeCalcType = type;
      document.getElementById("calcTypeCowBtn").classList.toggle("active", type === "cow");
      document.getElementById("calcTypeBuffBtn").classList.toggle("active", type === "buffalo");
      const cfg = getRateConfig();
      const rates = cfg[type] || cfg.cow;
      document.getElementById("toolFatRate").value = rates.fatRate;
      document.getElementById("toolSnfRate").value = rates.snfRate;
      updateCalculatorTool();
    }

    function renderCalculatorTab() {
      setCalcMilkType(activeCalcType);
    }

    function saveAndRunCalculatorTool() {
      const cfg = getRateConfig();
      const fatRate = parseFloat(document.getElementById("toolFatRate").value) || 0;
      const snfRate = parseFloat(document.getElementById("toolSnfRate").value) || 0;
      cfg[activeCalcType] = { fatRate, snfRate };
      saveRateConfig(cfg);
      updateCalculatorTool();
      calculateRate();
      if (typeof renderSalesItemsTab === 'function') renderSalesItemsTab();
    }

    function updateCalculatorTool() {
      const fat = parseFloat(document.getElementById("toolFatPct").value) || 0;
      const snf = parseFloat(document.getElementById("toolSnfPct").value) || 0;
      const fatRate = parseFloat(document.getElementById("toolFatRate").value) || 0;
      const snfRate = parseFloat(document.getElementById("toolSnfRate").value) || 0;
      const qty = parseFloat(document.getElementById("toolQtyLtr").value) || 0;

      const ratePerLitre = (fat * fatRate) + (snf * snfRate);
      const totalAmount = qty * ratePerLitre;

      document.getElementById("toolRatePerLitre").innerText = `₹${ratePerLitre.toFixed(2)}`;
      document.getElementById("toolTotalAmount").innerText = `₹${totalAmount.toFixed(2)}`;
    }

    function applyCalcToPurchase() {
      saveAndRunCalculatorTool();
      const fat = document.getElementById("toolFatPct").value;
      const snf = document.getElementById("toolSnfPct").value;
      const qty = document.getElementById("toolQtyLtr").value;
      switchTab("purchase");
      document.getElementById("entryMilkType").value = activeCalcType === "cow" ? "Cow (गाय)" : "Buffalo (भैंस)";
      document.getElementById("entryFat").value = fat;
      document.getElementById("entrySnf").value = snf;
      document.getElementById("entryQty").value = qty;
      calculateRate();
      if (typeof renderSalesItemsTab === 'function') renderSalesItemsTab();
      showToast(getCurrentLang() === "en" ? "Calculator values applied to Milk Purchase!" : "कैलकुलेटर का मान दूध खरीद में लागू हो गया!", "🧮");
    }

    // Connected to Milk Rate Calculator: Rate = (Fat % * Fat Rate) + (SNF % * SNF Rate)
    function calculateRate() {
      const type = document.getElementById("entryMilkType").value;
      const qty = parseFloat(document.getElementById("entryQty").value) || 0;
      const fat = parseFloat(document.getElementById("entryFat").value) || 0;
      const snf = parseFloat(document.getElementById("entrySnf").value) || 0;

      const cfg = getRateConfig();
      const isCow = type.includes("Cow");
      const rates = isCow ? cfg.cow : cfg.buffalo;

      const badgeTextEl = document.getElementById("purchaseFormulaText");
      if (badgeTextEl) {
        badgeTextEl.innerText = `Fat×₹${rates.fatRate} + SNF×₹${rates.snfRate}`;
      }

      let rate = 0;
      if (fat > 0 || snf > 0) {
        rate = (fat * rates.fatRate) + (snf * rates.snfRate);
      }

      const total = qty * rate;
      document.getElementById("calcRateDisplay").innerText = `₹${rate.toFixed(2)}`;
      document.getElementById("calcTotalDisplay").innerText = `₹${total.toFixed(2)}`;
      return { rate: parseFloat(rate.toFixed(2)), total: parseFloat(total.toFixed(2)) };
    }

    // --- MILK ENTRY HANDLER ---
    function handleMilkEntrySubmit(e) {
      e.preventDefault();
      const date = document.getElementById("entryDate").value;
      const shift = document.getElementById("entryShift").value;
      const memberId = document.getElementById("entryMember").value;
      const milkType = document.getElementById("entryMilkType").value;
      const qty = parseFloat(document.getElementById("entryQty").value);
      const fat = parseFloat(document.getElementById("entryFat").value);
      const snf = parseFloat(document.getElementById("entrySnf").value);

      if (!memberId) {
        showConfirmModal(getCurrentLang() === "en" ? "Please select a member!" : "कृपया सदस्य चुनें!", true);
        return;
      }

      const calc = calculateRate();
      const data = getAppData();
      const newEntry = {
        id: Date.now(),
        date,
        shift,
        memberId,
        milkType,
        qty,
        fat,
        snf,
        rate: calc.rate,
        total: calc.total
      };

      data.milkCollections.unshift(newEntry);
      saveAppData(data);

      const savedMsg = getCurrentLang()==="en"
        ? `Milk entry saved! Total: ₹${calc.total}`
        : `दूध संकलन एंट्री सुरक्षित! कुल: ₹${calc.total}`;
      showToast(savedMsg, "🥛");

      // V31.26.0: Popup-blocker-safe WhatsApp Slip trigger + Auto Google Drive PDF Link
      const sf = getStoreSettings();
      if (String(sf.waAutoMilkSlip) !== "false") {
        const memObj = (data.members || []).find(mem => String(mem.id) === String(memberId)) || { name: memberId, phone: "" };
        const waPhone = formatWaPhoneNumber(memObj.phone, sf.waCountryCode || "91");
        const cfgSync = (typeof getSyncConfig === "function") ? getSyncConfig() : { url: "" };
        const wantPdf = String(sf.waAttachPdfLink) !== "false" && Boolean(cfgSync && cfgSync.url);
        if (!waPhone) {
          showToast("⚠️ Farmer mobile number missing — WhatsApp slip skipped.", "📵");
          if (typeof showAdminOkPopup === "function") {
            showAdminOkPopup(`${savedMsg} (Mobile missing — WhatsApp slip skipped)`);
          }
        } else {
          const waText = buildMilkSlipWhatsAppText(newEntry, memObj, sf, newEntry.pdfUrl || "");
          const waUrl = buildWaUrl(waPhone, waText);
          if (sf.waMilkTriggerMode === "direct" && !wantPdf) {
            window.open(waUrl, "_blank", "noopener,noreferrer");
            if (typeof showAdminOkPopup === "function") {
              showAdminOkPopup(`${savedMsg} — WhatsApp Slip opened!`, {
                waUrl,
                waLabel: "💬 Re-Open WhatsApp Slip"
              });
            }
          } else {
            if (typeof showAdminOkPopup === "function") {
              showAdminOkPopup(`${savedMsg} — Tap below to send slip to ${memObj.name || memberId}.`, {
                waUrl,
                waLabel: wantPdf ? "💬 Send Text Slip Now (PDF Loading...)" : "💬 Send WhatsApp Slip",
                pdfPending: wantPdf
              });
            }
            if (wantPdf && typeof requestSlipPdfLinkAsync === "function") {
              requestSlipPdfLinkAsync({ slipType: "milk", entry: newEntry, member: memObj }).then(res => {
                if (res && res.pdfUrl) {
                  const latest = getAppData();
                  const rec = (latest.milkCollections || []).find(x => String(x.id) === String(newEntry.id));
                  if (rec) {
                    rec.pdfUrl = res.pdfUrl;
                    saveAppData(latest);
                  }
                  const waWithPdf = buildWaUrl(waPhone, buildMilkSlipWhatsAppText(newEntry, memObj, sf, res.pdfUrl));
                  if (typeof attachPdfLinkToOkPopup === "function") {
                    attachPdfLinkToOkPopup({
                      waUrl: waWithPdf,
                      waLabel: "💬 Send WhatsApp Slip + 📄 PDF Link",
                      pdfUrl: res.pdfUrl,
                      statusText: "✅ Google Drive PDF Link Ready!"
                    });
                  }
                } else if (typeof attachPdfLinkToOkPopup === "function") {
                  attachPdfLinkToOkPopup({
                    waUrl,
                    waLabel: "💬 Send WhatsApp Slip",
                    statusText: "ℹ️ PDF link unavailable (offline/permission) — Text slip ready."
                  });
                }
              });
            }
          }
        }
      }

      document.getElementById("entryQty").value = "";
      document.getElementById("entryFat").value = "";
      document.getElementById("entrySnf").value = "";
      calculateRate();
      if (typeof renderSalesItemsTab === 'function') renderSalesItemsTab();
      renderMilkEntriesTable();
    }

    async function deleteMilkEntry(id) {
      const msg = getCurrentLang() === "en" ? "Delete this milk collection entry?" : "क्या आप इस प्रविष्टि को हटाना चाहते हैं?";
      if (await showConfirmModal(msg)) {
        const data = getAppData();
        data.milkCollections = data.milkCollections.filter(c => c.id !== id);
        saveAppData(data);
        renderMilkEntriesTable();
        showToast(getCurrentLang() === "en" ? "Entry deleted" : "प्रविष्टि हटा दी गई", "🗑️");
      }
    }

    // --- PRODUCT SALES HANDLER ---
    function onProductSelectChange() {
      const pid = document.getElementById("saleProduct").value;
      const data = getAppData();
      const prod = data.products.find(p => p.id === pid);
      if (prod) {
        document.getElementById("saleRate").value = prod.rate > 0 ? prod.rate : "";
        const qtyInput = document.getElementById("saleQty");
        if (!qtyInput.value || parseFloat(qtyInput.value) <= 0) {
          qtyInput.value = "1";
        }
        calcProductTotal();
      }
    }

    function calcProductTotal() {
      const rate = parseFloat(document.getElementById("saleRate").value) || 0;
      const qty = parseFloat(document.getElementById("saleQty").value) || 0;
      const total = rate * qty;
      document.getElementById("saleTotalDisplay").innerText = `₹${total.toFixed(2)}`;
      return total;
    }

    function handleProductSaleSubmit(e) {
      e.preventDefault();
      const date = document.getElementById("saleDate").value;
      const customer = document.getElementById("saleCustomer").value;
      const productId = document.getElementById("saleProduct").value;
      const rate = parseFloat(document.getElementById("saleRate").value);
      const qty = parseFloat(document.getElementById("saleQty").value);
      const payment = document.getElementById("salePaymentMode").value;

      const data = getAppData();
      const prod = data.products.find(p => p.id === productId);
      if (!prod) return;

      const total = rate * qty;
      const newSale = {
        id: "S-" + Math.floor(100 + Math.random() * 900),
        date,
        customer,
        productId,
        productName: prod.unit ? `${prod.name} (${prod.unit})` : prod.name,
        qty,
        rate,
        total,
        payment
      };

      data.productSales.unshift(newSale);
      saveAppData(data);

      showToast(getCurrentLang()==="en" ? `Product sale recorded! Total: ₹${total}` : `उत्पाद बिक्री बिल जनरेट! कुल: ₹${total}`, "🛒");
      document.getElementById("saleCustomer").value = "";
      document.getElementById("saleQty").value = "1";
      calcProductTotal();
      renderProductSalesTable();
    }

    async function deleteProductSale(id) {
      const msg = getCurrentLang() === "en" ? "Delete this product sale record?" : "क्या आप इस बिक्री रिकॉर्ड को हटाना चाहते हैं?";
      if (await showConfirmModal(msg)) {
        const data = getAppData();
        data.productSales = data.productSales.filter(s => s.id !== id);
        saveAppData(data);
        renderProductSalesTable();
        showToast(getCurrentLang() === "en" ? "Sale record deleted" : "बिक्री रिकॉर्ड हटाया गया", "🗑️");
      }
    }

    // --- MEMBER HANDLER (ADD & EDIT) ---
    function getNowISTString() {
      const dt = new Date();
      const parts = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(dt);
      const get = (t) => (parts.find(p => p.type === t) || {}).value || "00";
      const hh = get("hour") === "24" ? "00" : get("hour");
      return `${get("year")}-${get("month")}-${get("day")} ${hh}:${get("minute")}`;
    }

    function computeMemberClosingBalance(memberId, appData) {
      const mid = String(memberId || "");
      const milkTotal = (appData.milkCollections || [])
        .filter(c => String(c.memberId) === mid)
        .reduce((s, c) => s + (parseFloat(c.total) || 0), 0);
      const payTotal = (appData.memberPayments || [])
        .filter(p => String(p.memberId) === mid)
        .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
      return Number((milkTotal - payTotal).toFixed(2));
    }

    function handleAddMember(e) {
      e.preventDefault();
      const oldId = document.getElementById("editMemberOldId").value.trim();
      const code = document.getElementById("memberCode").value.trim().toUpperCase();
      const name = document.getElementById("memberName").value.trim();
      const phone = document.getElementById("memberPhone").value.trim();
      const village = document.getElementById("memberVillage").value.trim();
      const milkType = document.getElementById("memberMilkPref").value;
      const bank = document.getElementById("memberBank").value.trim();

      const data = getAppData();
      if (oldId) {
        if (code !== oldId && data.members.some(m => m.id === code)) {
          showConfirmModal(getCurrentLang() === "en" ? "Member code already exists! Please enter a different code." : "यह सदस्य कोड पहले से मौजूद है! कृपया दूसरा कोड डालें।", true);
          return;
        }
        const idx = data.members.findIndex(m => m.id === oldId);
        if (idx !== -1) {
          const prevMem = data.members[idx] || {};
          const nowIst = getNowISTString();
          data.members[idx] = {
            ...prevMem,
            id: code, name, phone, village, milkType, bank,
            parentLedgerId: prevMem.parentLedgerId || "LH-PURC",
            closingBalance: computeMemberClosingBalance(code, data),
            createdAt: prevMem.createdAt || nowIst,
            updatedAt: nowIst
          };
          if (code !== oldId) {
            (data.milkCollections || []).forEach(c => { if (c.memberId === oldId) c.memberId = code; });
            (data.memberPayments || []).forEach(p => { if (p.memberId === oldId) p.memberId = code; });
          }
        }
        saveAppData(data);
        showToast(getCurrentLang()==="en" ? `Member ${name} updated!` : `सदस्य ${name} अपडेट हो गया!`, "✏️");
        cancelMemberEdit();
      } else {
        if (data.members.some(m => m.id === code)) {
          showConfirmModal(getCurrentLang() === "en" ? "Member code already exists! Please enter a new code." : "यह सदस्य कोड पहले से मौजूद है! कृपया नया कोड डालें।", true);
          return;
        }
        const nowIstNew = getNowISTString();
        data.members.push({
          id: code, name, phone, village, milkType, bank,
          parentLedgerId: "LH-PURC",
          closingBalance: 0,
          createdAt: nowIstNew,
          updatedAt: nowIstNew
        });
        saveAppData(data);
        showToast(getCurrentLang()==="en" ? `Member ${name} registered!` : `सदस्य ${name} सफलतापूर्वक पंजीकृत!`, "👤");
        document.getElementById("addMemberForm").reset();
      }

      renderMembersTable();
      populateMemberDropdowns();
      renderDashboard();
      if (typeof refreshSupportBadge === "function") refreshSupportBadge();
    }

    function editMember(mid) {
      const data = getAppData();
      const m = data.members.find(mem => mem.id === mid);
      if (!m) return;

      document.getElementById("editMemberOldId").value = m.id;
      document.getElementById("memberCode").value = m.id;
      document.getElementById("memberName").value = m.name || "";
      document.getElementById("memberPhone").value = m.phone || "";
      document.getElementById("memberVillage").value = m.village || "";
      document.getElementById("memberMilkPref").value = m.milkType || "Cow & Buffalo";
      document.getElementById("memberBank").value = m.bank || "";

      const dict = i18n[getCurrentLang()] || i18n.en;
      document.getElementById("memberFormTitle").innerText = dict.editMemberCardTitle;
      document.getElementById("saveMemberBtn").innerText = dict.btnUpdateMember;
      document.getElementById("cancelMemberEditBtn").style.display = "inline-flex";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function cancelMemberEdit() {
      document.getElementById("addMemberForm").reset();
      document.getElementById("editMemberOldId").value = "";
      const dict = i18n[getCurrentLang()] || i18n.en;
      document.getElementById("memberFormTitle").innerText = dict.addMemberCardTitle;
      document.getElementById("saveMemberBtn").innerText = dict.btnRegisterMember;
      document.getElementById("cancelMemberEditBtn").style.display = "none";
    }

    
    // --- SALES ITEMS & CATEGORY MANAGEMENT ---
    function getCategories(data) {
      const defaults = ["Milk", "Ghee", "Paneer", "Curd", "Sweets"];
      const list = Array.isArray(data.categories) ? [...data.categories] : [...defaults];
      (data.products || []).forEach(p => {
        if (p.category && !list.includes(p.category)) list.push(p.category);
      });
      return list;
    }

    function pickProductIcon(cat, name) {
      const low = ((cat || "") + " " + (name || "")).toLowerCase();
      if (low.includes("milk") || low.includes("दूध")) return "🥛";
      if (low.includes("ghee") || low.includes("घी")) return "🧈";
      if (low.includes("paneer") || low.includes("पनीर")) return "🧀";
      if (low.includes("curd") || low.includes("dahi") || low.includes("दही")) return "🥣";
      if (low.includes("butter") || low.includes("chaas") || low.includes("छाछ")) return "🍶";
      if (low.includes("khoya") || low.includes("mawa") || low.includes("sweet")) return "🧆";
      return "📦";
    }

    function renderSalesItemsTab() {
      const data = getAppData();
      const categories = getCategories(data);
      const isEn = getCurrentLang() === "en";

      // Render Category Chips
      const chipsEl = document.getElementById("categoryChipsList");
      if (chipsEl) {
        chipsEl.innerHTML = "";
        categories.forEach(cat => {
          const chip = document.createElement("span");
          chip.className = "cat-chip";
          chip.innerHTML = `
            <span>${cat}</span>
            <button type="button" title="Edit" onclick="editCategory('${cat.replace(/'/g, "\\'")}')">✏️</button>
            <button type="button" title="Delete" onclick="deleteCategory('${cat.replace(/'/g, "\\'")}')">🗑️</button>
          `;
          chipsEl.appendChild(chip);
        });
      }

      // Populate Category Dropdown in Sales Item Form
      const catSel = document.getElementById("itemCategorySelect");
      if (catSel) {
        const prevCat = catSel.value;
        catSel.innerHTML = `<option value="">${isEn ? "-- Select Category --" : "-- श्रेणी चुनें --"}</option>`;
        categories.forEach(cat => {
          catSel.innerHTML += `<option value="${cat}">${cat}</option>`;
        });
        if (prevCat && categories.includes(prevCat)) catSel.value = prevCat;
      }

      // Render Sales Items Table
      const tbody = document.getElementById("salesItemsTbody");
      if (!tbody) return;
      const q = (document.getElementById("searchSalesItemInput")?.value || "").toLowerCase();
      const filtered = (data.products || []).filter(p =>
        (p.name || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q)
      );

      tbody.innerHTML = "";
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: #64748b; padding: 20px;">${isEn ? "No items found." : "कोई आइटम नहीं मिला।"}</td></tr>`;
        return;
      }

      filtered.forEach(p => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${p.icon || "📦"} ${trData(p.name)}</strong></td>
          <td><span class="badge badge-blue">${p.category || "General"}</span></td>
          <td>${p.unit || "-"}</td>
          <td>${p.stock || 0}</td>
          <td><strong style="color: var(--secondary);">₹${parseFloat(p.rate || 0).toFixed(2)}</strong></td>
          <td><small style="color: var(--text-muted);">${p.description || "-"}</small></td>
          <td style="white-space: nowrap;">
            <button type="button" class="btn btn-outline btn-sm" style="padding: 4px 8px;" title="${isEn ? "Copy Shop Product Link" : "प्रोडक्ट लिंक कॉपी करें"}" onclick="copyShopProductLink('${p.id}')">🔗</button>
            <button type="button" class="btn btn-outline btn-sm" style="padding: 4px 8px;" onclick="editSalesItem('${p.id}')">✏️ ${isEn ? "Edit" : "बदलें"}</button>
            <button type="button" class="btn btn-outline btn-sm" style="color: var(--danger); padding: 4px 8px;" onclick="deleteSalesItem('${p.id}')">🗑️</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function handleSaveCategory(e) {
      e.preventDefault();
      const newName = document.getElementById("categoryNameInput").value.trim();
      const oldName = document.getElementById("editCategoryOldName").value.trim();
      if (!newName) return;

      const data = getAppData();
      const categories = getCategories(data);

      if (oldName) {
        const idx = categories.indexOf(oldName);
        if (idx !== -1) categories[idx] = newName;
        (data.products || []).forEach(p => {
          if (p.category === oldName) p.category = newName;
        });
        showToast(getCurrentLang() === "en" ? `Category updated to ${newName}` : `श्रेणी अपडेट हो गई: ${newName}`, "🏷️");
      } else {
        if (categories.some(c => c.toLowerCase() === newName.toLowerCase())) {
          showConfirmModal(getCurrentLang() === "en" ? "Category already exists!" : "यह श्रेणी पहले से मौजूद है!", true);
          return;
        }
        categories.push(newName);
        showToast(getCurrentLang() === "en" ? `Category ${newName} added!` : `श्रेणी ${newName} जोड़ी गई!`, "🏷️");
      }

      data.categories = categories;
      saveAppData(data);
      cancelCategoryEdit();
      renderSalesItemsTab();
    }

    function editCategory(catName) {
      document.getElementById("editCategoryOldName").value = catName;
      document.getElementById("categoryNameInput").value = catName;
      const dict = i18n[getCurrentLang()] || i18n.hi;
      document.getElementById("saveCategoryBtn").innerText = dict.btnUpdateCategory;
      document.getElementById("cancelCategoryEditBtn").style.display = "inline-flex";
    }

    function cancelCategoryEdit() {
      document.getElementById("editCategoryOldName").value = "";
      document.getElementById("categoryNameInput").value = "";
      const dict = i18n[getCurrentLang()] || i18n.hi;
      document.getElementById("saveCategoryBtn").innerText = dict.btnAddCategory;
      document.getElementById("cancelCategoryEditBtn").style.display = "none";
    }

    async function deleteCategory(catName) {
      const msg = getCurrentLang() === "en" ? `Delete category "${catName}"?` : `क्या आप श्रेणी "${catName}" हटाना चाहते हैं?`;
      if (await showConfirmModal(msg)) {
        const data = getAppData();
        data.categories = getCategories(data).filter(c => c !== catName);
        saveAppData(data);
        renderSalesItemsTab();
        showToast(getCurrentLang() === "en" ? "Category deleted" : "श्रेणी हटा दी गई", "🗑️");
      }
    }

    function handleSaveSalesItem(e) {
      e.preventDefault();
      const editId = document.getElementById("editItemId").value.trim();
      const name = document.getElementById("itemNameInput").value.trim();
      const category = document.getElementById("itemCategorySelect").value.trim() || "General";
      const unit = document.getElementById("itemUnitInput").value.trim() || "Unit";
      const stock = parseFloat(document.getElementById("itemStockInput").value) || 0;
      const rate = parseFloat(document.getElementById("itemRateInput").value) || 0;
      const description = document.getElementById("itemDescInput").value.trim();
      const imageUrl = (document.getElementById("itemImageInput")?.value || "").trim();
      const inStock = (document.getElementById("itemInStockInput")?.value || "true") !== "false";

      const data = getAppData();
      data.categories = getCategories(data);
      if (!data.categories.includes(category)) data.categories.push(category);
      const icon = pickProductIcon(category, name);

      if (editId) {
        const idx = (data.products || []).findIndex(p => p.id === editId);
        if (idx !== -1) {
          data.products[idx] = { ...data.products[idx], name, category, unit, stock, rate, description, imageUrl, inStock, icon };
        }
        showToast(getCurrentLang() === "en" ? `Item "${name}" updated!` : `आइटम "${name}" अपडेट हो गया!`, "📦");
      } else {
        const newId = "SI-" + Date.now().toString().slice(-4);
        data.products.push({ id: newId, name, category, unit, stock, rate, description, imageUrl, inStock, icon });
        showToast(getCurrentLang() === "en" ? `Item "${name}" added!` : `आइटम "${name}" जोड़ा गया!`, "📦");
      }

      saveAppData(data);
      cancelSalesItemEdit();
      renderSalesItemsTab();
      renderStoreTab();
      renderDashboard();
      if (typeof refreshSupportBadge === "function") refreshSupportBadge();
    }

    function editSalesItem(itemId) {
      const data = getAppData();
      const item = (data.products || []).find(p => p.id === itemId);
      if (!item) return;

      document.getElementById("editItemId").value = item.id;
      document.getElementById("itemNameInput").value = item.name || "";
      document.getElementById("itemCategorySelect").value = item.category || "";
      document.getElementById("itemUnitInput").value = item.unit || "";
      document.getElementById("itemStockInput").value = item.stock || 0;
      document.getElementById("itemRateInput").value = item.rate || 0;
      document.getElementById("itemDescInput").value = item.description || "";
      if (document.getElementById("itemImageInput")) document.getElementById("itemImageInput").value = item.imageUrl || "";
      if (document.getElementById("itemInStockInput")) document.getElementById("itemInStockInput").value = item.inStock === false ? "false" : "true";

      const dict = i18n[getCurrentLang()] || i18n.hi;
      document.getElementById("salesItemFormTitle").innerText = dict.salesItemFormEditTitle;
      document.getElementById("saveItemBtn").innerText = dict.btnUpdateItem;
      document.getElementById("cancelItemEditBtn").style.display = "inline-flex";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function cancelSalesItemEdit() {
      document.getElementById("salesItemForm").reset();
      document.getElementById("editItemId").value = "";
      const dict = i18n[getCurrentLang()] || i18n.hi;
      document.getElementById("salesItemFormTitle").innerText = dict.salesItemFormAddTitle;
      document.getElementById("saveItemBtn").innerText = dict.btnSaveItem;
      document.getElementById("cancelItemEditBtn").style.display = "none";
    }

    async function deleteSalesItem(itemId) {
      const msg = getCurrentLang() === "en" ? "Delete this sales item?" : "क्या आप इस बिक्री आइटम को हटाना चाहते हैं?";
      if (await showConfirmModal(msg)) {
        const data = getAppData();
        data.products = (data.products || []).filter(p => p.id !== itemId);
        saveAppData(data);
        renderSalesItemsTab();
        renderStoreTab();
        renderDashboard();
      if (typeof refreshSupportBadge === "function") refreshSupportBadge();
        showToast(getCurrentLang() === "en" ? "Item deleted" : "आइटम हटा दिया गया", "🗑️");
      }
    }

    // --- RENDER FUNCTIONS ---
    function renderDashboard() {
      const data = getAppData();

      let totalLiters = 0;
      let totalPayout = 0;
      data.milkCollections.forEach(c => {
        totalLiters += c.qty;
        totalPayout += c.total;
      });

      let totalSales = 0;
      data.productSales.forEach(s => {
        totalSales += s.total;
      });

      document.getElementById("dashTotalLiters").innerText = `${totalLiters.toFixed(1)} Ltr`;
      document.getElementById("dashTotalPayout").innerText = `₹${Math.round(totalPayout).toLocaleString('en-IN')}`;
      document.getElementById("dashTotalSales").innerText = `₹${Math.round(totalSales).toLocaleString('en-IN')}`;
      document.getElementById("dashTotalMembers").innerText = data.members.length;

      // Recent collections table
      const tbody = document.getElementById("recentCollectionsTbody");
      tbody.innerHTML = "";
      const recent = data.milkCollections.slice(0, 6);
      if (recent.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: #64748b;">${getCurrentLang()==="en"?"No entries available.":"कोई प्रविष्टि उपलब्ध नहीं है।"}</td></tr>`;
      } else {
        recent.forEach(c => {
          const m = data.members.find(mem => mem.id === c.memberId) || { name: c.memberId };
          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td>${c.date}</td>
            <td><span class="badge ${c.shift.includes('Morning') ? 'badge-blue' : 'badge-green'}">${trData(c.shift)}</span></td>
            <td><strong>${trData(m.name)}</strong> <small style="color: #64748b;">(${c.memberId})</small></td>
            <td>${trData(c.milkType)}</td>
            <td><strong>${c.qty} L</strong></td>
            <td>${c.fat}%</td>
            <td>₹${c.rate}</td>
            <td><strong>₹${c.total.toFixed(2)}</strong></td>
          `;
          tbody.appendChild(tr);
        });
      }

      // Quick products list
      const qpList = document.getElementById("quickProductList");
      qpList.innerHTML = "";
      data.products.slice(0, 5).forEach(p => {
        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.alignItems = "center";
        row.style.justifyContent = "space-between";
        row.style.padding = "8px 0";
        row.style.borderBottom = "1px solid var(--border)";
        row.innerHTML = `
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 1.4rem;">${p.icon}</span>
            <div>
              <div style="font-weight: 600; font-size: 0.9rem;">${trData(p.name)}</div>
              <small style="color: #64748b;">${getCurrentLang()==="en"?"Per":"प्रति"} ${p.unit}</small>
            </div>
          </div>
          <strong style="color: var(--secondary); font-size: 1rem;">₹${p.rate}</strong>
        `;
        qpList.appendChild(row);
      });
    }

    function renderPurchaseTab() {
      populateMemberDropdowns();
      const today = new Date().toISOString().slice(0, 10);
      document.getElementById("entryDate").value = today;
      calculateRate();
      if (typeof renderSalesItemsTab === 'function') renderSalesItemsTab();
      renderMilkEntriesTable();
    }

    function populateMemberDropdowns() {
      const data = getAppData();
      const entrySelect = document.getElementById("entryMember");
      const stmtSelect = document.getElementById("stmtMemberSelect");

      const currEntryVal = entrySelect.value;
      const currStmtVal = stmtSelect.value;

      const selPlaceholder = getCurrentLang()==="en" ? "-- Select Member --" : "-- सदस्य चुनें --";
      entrySelect.innerHTML = `<option value="">${selPlaceholder}</option>`;
      stmtSelect.innerHTML = `<option value="">${selPlaceholder}</option>`;

      data.members.forEach(m => {
        const opt = `<option value="${m.id}">${m.id} - ${trData(m.name)} (${trData(m.village)})</option>`;
        entrySelect.innerHTML += opt;
        stmtSelect.innerHTML += opt;
      });

      if (currEntryVal) entrySelect.value = currEntryVal;
      if (currStmtVal) stmtSelect.value = currStmtVal;
    }

    function onMemberSelectChange() {
      const mid = document.getElementById("entryMember").value;
      const data = getAppData();
      const m = data.members.find(mem => mem.id === mid);
      if (m) {
        if (m.milkType === "Cow Only") document.getElementById("entryMilkType").value = "Cow (गाय)";
        if (m.milkType === "Buffalo Only") document.getElementById("entryMilkType").value = "Buffalo (भैंस)";
        calculateRate();
      if (typeof renderSalesItemsTab === 'function') renderSalesItemsTab();
      }
    }

    function renderMilkEntriesTable() {
      const data = getAppData();
      const tbody = document.getElementById("milkEntriesTbody");
      const q = (document.getElementById("searchCollectionInput")?.value || "").toLowerCase();

      tbody.innerHTML = "";
      const filtered = data.milkCollections.filter(c => {
        const m = data.members.find(mem => mem.id === c.memberId) || { name: "" };
        return c.memberId.toLowerCase().includes(q) || m.name.toLowerCase().includes(q) || c.date.includes(q);
      });

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="10" style="text-align: center; color: #64748b; padding: 20px;">${getCurrentLang()==="en"?"No entries found.":"कोई प्रविष्टि नहीं मिली।"}</td></tr>`;
        return;
      }

      filtered.forEach(c => {
        const m = data.members.find(mem => mem.id === c.memberId) || { name: c.memberId };
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${c.date}</td>
          <td><span class="badge ${c.shift.includes('Morning') ? 'badge-blue' : 'badge-green'}">${trData(c.shift)}</span></td>
          <td><strong>${trData(m.name)}</strong> <small style="color: #64748b;">(${c.memberId})</small></td>
          <td>${trData(c.milkType)}</td>
          <td><strong>${c.qty}</strong></td>
          <td>${c.fat}%</td>
          <td>${c.snf}%</td>
          <td>₹${c.rate}</td>
          <td><strong style="color: var(--secondary);">₹${c.total.toFixed(2)}</strong></td>
          <td>
            <button class="btn btn-outline btn-sm" style="color: var(--danger); padding: 4px 8px;" onclick="deleteMilkEntry(${c.id})">${getCurrentLang()==="en"?"Delete":"हटाएं"}</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function renderStoreTab() {
      const data = getAppData();
      const today = new Date().toISOString().slice(0, 10);
      document.getElementById("saleDate").value = today;

      // Populate product dropdown (preserving selection if any)
      const sel = document.getElementById("saleProduct");
      const prevSel = sel.value;
      sel.innerHTML = `<option value="">${getCurrentLang()==="en"?"-- Select Product --":"-- उत्पाद चुनें --"}</option>`;
      data.products.forEach(p => {
        const unitLabel = p.unit ? ` [${p.unit}]` : "";
        const rateLabel = p.rate > 0 ? ` - ₹${p.rate}` : "";
        sel.innerHTML += `<option value="${p.id}">${p.icon} ${trData(p.name)}${unitLabel}${rateLabel}</option>`;
      });
      if (prevSel && data.products.some(p => p.id === prevSel)) {
        sel.value = prevSel;
      }

      // Product cards grid
      const grid = document.getElementById("productCatalogGrid");
      grid.innerHTML = "";
      data.products.forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";
        const catBadge = p.category ? `<div style="font-size:0.72rem; color:#64748b; margin-bottom:4px;">${p.category} • Stock: ${p.stock || 0}</div>` : "";
        card.innerHTML = `
          <div class="product-icon">${p.icon}</div>
          <div class="product-title">${trData(p.name)}</div>
          ${catBadge}
          <div class="product-price">₹${p.rate} <small style="font-size: 0.75rem; color: #64748b;">/ ${p.unit}</small></div>
          <button class="btn btn-outline btn-sm" onclick="quickSelectProduct('${p.id}')">${getCurrentLang()==="en"?"🛒 Add Sale":"🛒 बिक्री जोड़ें"}</button>
        `;
        grid.appendChild(card);
      });

      renderProductSalesTable();
    }

    function quickSelectProduct(pid) {
      document.getElementById("saleProduct").value = pid;
      onProductSelectChange();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderProductSalesTable() {
      const data = getAppData();
      const tbody = document.getElementById("productSalesTbody");
      tbody.innerHTML = "";

      if (data.productSales.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align: center; color: #64748b; padding: 20px;">${getCurrentLang()==="en"?"No sales records yet.":"कोई बिक्री रिकॉर्ड नहीं है।"}</td></tr>`;
        return;
      }

      data.productSales.forEach(s => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${s.date}</td>
          <td><strong>${s.id}</strong></td>
          <td>${trData(s.customer)}</td>
          <td>${trData(s.productName)}</td>
          <td><strong>${s.qty}</strong></td>
          <td>₹${s.rate}</td>
          <td><strong style="color: var(--secondary);">₹${s.total.toFixed(2)}</strong></td>
          <td><span class="badge badge-blue">${trData(s.payment)}</span></td>
          <td>
            <button class="btn btn-outline btn-sm" style="color: var(--danger); padding: 4px 8px;" onclick="deleteProductSale('${s.id}')">${getCurrentLang()==="en"?"Delete":"हटाएं"}</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function renderMembersTable() {
      const data = getAppData();
      const tbody = document.getElementById("membersTbody");
      const q = (document.getElementById("searchMemberInput")?.value || "").toLowerCase();

      tbody.innerHTML = "";
      const filtered = data.members.filter(m => 
        m.name.toLowerCase().includes(q) || m.id.toLowerCase().includes(q) || m.village.toLowerCase().includes(q)
      );

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: #64748b; padding: 20px;">${getCurrentLang()==="en"?"No members found.":"कोई सदस्य नहीं मिला।"}</td></tr>`;
        return;
      }

      filtered.forEach(m => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${m.id}</strong></td>
          <td>${trData(m.name)}</td>
          <td>${m.phone}</td>
          <td>${trData(m.village)}</td>
          <td><span class="badge badge-blue">${trData(m.milkType)}</span></td>
          <td><small>${m.bank || '-'}</small></td>
          <td>
            <button type="button" class="btn btn-outline btn-sm" style="padding: 4px 10px;" title="${getCurrentLang()==="en"?"Edit Member":"सदस्य संपादित करें"}" onclick="editMember('${m.id}')">✏️</button>
          </td>
          <td>
            <button class="btn btn-primary btn-sm" onclick="viewMemberStatement('${m.id}')">${getCurrentLang()==="en"?"📜 Statement":"📜 स्टेटमेंट"}</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function viewMemberStatement(mid) {
      switchTab('statement');
      document.getElementById("stmtMemberSelect").value = mid;
      generateMemberStatement();
    }

    // --- STATEMENT GENERATION & MEMBER PAYMENTS ---
    function renderStatementTab() {
      populateMemberDropdowns();
      const today = new Date().toISOString().slice(0, 10);
      document.getElementById("stmtIssueDate").innerText = today;
      const paidDateEl = document.getElementById("stmtPaidDate");
      if (paidDateEl && !paidDateEl.value) paidDateEl.value = today;
      if (document.getElementById("stmtMemberSelect").value) {
        generateMemberStatement();
      }
    }

    function saveMemberPayment() {
      const mid = document.getElementById("stmtMemberSelect").value;
      const date = document.getElementById("stmtPaidDate").value;
      const amount = parseFloat(document.getElementById("stmtPaidAmount").value);
      const isEn = getCurrentLang() === "en";

      if (!mid) {
        showConfirmModal(isEn ? "Please select a member first!" : "कृपया पहले सदस्य चुनें!", true);
        return;
      }
      if (!date) {
        showConfirmModal(isEn ? "Please select payment date!" : "कृपया भुगतान तिथि चुनें!", true);
        return;
      }
      if (isNaN(amount) || amount <= 0) {
        showConfirmModal(isEn ? "Please enter a valid paid amount!" : "कृपया सही भुगतान राशि दर्ज करें!", true);
        return;
      }

      const data = getAppData();
      if (!Array.isArray(data.memberPayments)) data.memberPayments = [];
      data.memberPayments.unshift({
        id: "PAY-" + Date.now(),
        memberId: mid,
        date: date,
        amount: parseFloat(amount.toFixed(2))
      });
      saveAppData(data);
      document.getElementById("stmtPaidAmount").value = "";
      generateMemberStatement();
      showToast(isEn ? `Payment of ₹${amount.toFixed(2)} saved!` : `₹${amount.toFixed(2)} भुगतान सुरक्षित किया गया!`, "💰");
    }

    function saveAndPrintMemberSlip() {
      const mid = document.getElementById("stmtMemberSelect").value;
      const date = document.getElementById("stmtPaidDate").value;
      const rawAmt = document.getElementById("stmtPaidAmount").value.trim();
      const amount = parseFloat(rawAmt);
      const isEn = getCurrentLang() === "en";

      if (!mid) {
        showConfirmModal(isEn ? "Please select a member first!" : "कृपया पहले सदस्य चुनें!", true);
        return;
      }

      if (rawAmt !== "" && !isNaN(amount) && amount > 0) {
        if (!date) {
          showConfirmModal(isEn ? "Please select payment date!" : "कृपया भुगतान तिथि चुनें!", true);
          return;
        }
        const data = getAppData();
        if (!Array.isArray(data.memberPayments)) data.memberPayments = [];
        data.memberPayments.unshift({
          id: "PAY-" + Date.now(),
          memberId: mid,
          date: date,
          amount: parseFloat(amount.toFixed(2))
        });
        saveAppData(data);
        document.getElementById("stmtPaidAmount").value = "";
        generateMemberStatement();
        showToast(isEn ? `Payment of ₹${amount.toFixed(2)} saved!` : `₹${amount.toFixed(2)} भुगतान सुरक्षित किया गया!`, "💰");
      }

      setTimeout(() => { downloadMemberPdfSlip(); }, 150);
    }

    async function deleteMemberPayment(payId) {
      const isEn = getCurrentLang() === "en";
      if (await showConfirmModal(isEn ? "Delete this payment entry?" : "क्या आप इस भुगतान प्रविष्टि को हटाना चाहते हैं?")) {
        const data = getAppData();
        data.memberPayments = (data.memberPayments || []).filter(p => String(p.id) !== String(payId));
        saveAppData(data);
        generateMemberStatement();
        showToast(isEn ? "Payment deleted" : "भुगतान हटाया गया", "🗑️");
      }
    }

    function downloadMemberSlip() {
      downloadMemberPdfSlip();
    }

    function downloadMemberPdfSlip() {
      const mid = document.getElementById("stmtMemberSelect").value;
      const isEn = getCurrentLang() === "en";
      if (!mid) {
        showConfirmModal(isEn ? "Please select a member first!" : "कृपया पहले सदस्य चुनें!", true);
        return;
      }

      const memberName = document.getElementById("stmtMemberName").innerText || mid;
      const village = document.getElementById("stmtMemberVillage").innerText || "-";
      const bank = document.getElementById("stmtMemberBank").innerText || "-";
      const issueDate = document.getElementById("stmtIssueDate").innerText || "-";
      const cycleRange = document.getElementById("stmtCycleRange").innerText || "-";
      const totalQty = document.getElementById("stmtTotalQty").innerText || "0 Ltr";
      const avgFat = document.getElementById("stmtAvgFat").innerText || "0%";
      const avgSnf = document.getElementById("stmtAvgSnf").innerText || "0%";
      const totalAmt = document.getElementById("stmtTotalAmount").innerText || "₹0.00";
      const totalPaid = document.getElementById("stmtTotalPaid").innerText || "₹0.00";
      const balanceDue = document.getElementById("stmtBalanceDue").innerText || "₹0.00";

      const rows = [];
      document.querySelectorAll("#stmtTableBody tr").forEach(tr => {
        const tds = tr.querySelectorAll("td");
        if (tds.length >= 9) {
          rows.push(Array.from(tds).map(td => td.innerText.replace("🗑️", "").trim()));
        }
      });

      const canvas = document.createElement("canvas");
      const W = 1240;
      const rowH = 38;
      const headerH = 390;
      const footerH = 150;
      const H = Math.max(1754, headerH + (rows.length + 2) * rowH + footerH);
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = "#1e3a8a";
      ctx.fillRect(40, 40, W - 80, 120);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 32px Arial, sans-serif";
      ctx.fillText(isEn ? "Dairy Mitra - Member Milk Payment Slip" : "डेयरी मित्र - सदस्य दूध भुगतान पर्ची", 70, 95);
      ctx.font = "18px Arial, sans-serif";
      ctx.fillStyle = "#dbeafe";
      ctx.fillText("Smart Dairy Milk Producer Statement & Passbook", 70, 130);

      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.font = "18px Arial, sans-serif";
      ctx.fillText((isEn ? "Issue Date: " : "जारी तिथि: ") + issueDate, W - 70, 92);
      ctx.fillText((isEn ? "Cycle: " : "चक्र: ") + cycleRange, W - 70, 126);
      ctx.textAlign = "left";

      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(40, 160, W - 80, 195);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(40, 160, W - 80, 195);

      const drawInfo = (lbl, val, x, y, valColor = "#0f172a") => {
        ctx.fillStyle = "#64748b";
        ctx.font = "bold 14px Arial, sans-serif";
        ctx.fillText(lbl, x, y);
        ctx.fillStyle = valColor;
        ctx.font = "bold 20px Arial, sans-serif";
        ctx.fillText(String(val).slice(0, 26), x, y + 26);
      };

      drawInfo(isEn ? "MEMBER CODE" : "सदस्य कोड", mid, 65, 192);
      drawInfo(isEn ? "MEMBER NAME" : "सदस्य नाम", memberName, 340, 192);
      drawInfo(isEn ? "VILLAGE" : "गाँव", village, 650, 192);
      drawInfo(isEn ? "BANK / UPI" : "बैंक / UPI", bank, 930, 192);

      drawInfo(isEn ? "TOTAL MILK QTY" : "कुल दूध मात्रा", totalQty, 65, 258, "#1e40af");
      drawInfo(isEn ? "AVG FAT %" : "औसत फैट %", avgFat, 340, 258);
      drawInfo(isEn ? "AVG SNF %" : "औसत SNF %", avgSnf, 650, 258);
      drawInfo(isEn ? "TOTAL PAYABLE" : "कुल देय राशि", totalAmt, 930, 258, "#059669");

      drawInfo(isEn ? "TOTAL PAID" : "कुल भुगतान", totalPaid, 65, 322, "#1e40af");
      drawInfo(isEn ? "BALANCE DUE" : "शेष राशि", balanceDue, 340, 322, "#dc2626");

      let y = 385;
      const cols = [
        { label: isEn ? "DATE" : "तारीख", x: 52 },
        { label: isEn ? "SHIFT" : "शिफ्ट", x: 185 },
        { label: isEn ? "TYPE" : "प्रकार", x: 300 },
        { label: isEn ? "QTY(L)" : "मात्रा", x: 400 },
        { label: isEn ? "FAT%" : "फैट%", x: 495 },
        { label: isEn ? "SNF%" : "SNF%", x: 585 },
        { label: isEn ? "RATE" : "दर", x: 675 },
        { label: isEn ? "TOTAL AMT" : "कुल राशि", x: 810 },
        { label: isEn ? "PAID AMT" : "भुगतान", x: 990 }
      ];

      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(40, y, W - 80, rowH);
      ctx.fillStyle = "#334155";
      ctx.font = "bold 15px Arial, sans-serif";
      cols.forEach(c => ctx.fillText(c.label, c.x, y + 25));
      y += rowH;

      ctx.font = "16px Arial, sans-serif";
      rows.forEach((r, idx) => {
        ctx.fillStyle = r[1].toLowerCase().includes("paid") || r[1].includes("भुगतान") ? "#f0fdf4" : (idx % 2 === 0 ? "#ffffff" : "#f8fafc");
        ctx.fillRect(40, y, W - 80, rowH);
        ctx.strokeStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.moveTo(40, y + rowH);
        ctx.lineTo(W - 40, y + rowH);
        ctx.stroke();

        cols.forEach((c, ci) => {
          ctx.fillStyle = ci === 8 && r[ci] !== "-" ? "#1e40af" : (ci === 7 && r[ci] !== "-" ? "#059669" : "#0f172a");
          ctx.font = (ci === 7 || ci === 8) ? "bold 16px Arial, sans-serif" : "16px Arial, sans-serif";
          ctx.fillText(String(r[ci] || "-").slice(0, 15), c.x, y + 25);
        });
        y += rowH;
      });

      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(40, y, W - 80, rowH + 4);
      ctx.strokeStyle = "#94a3b8";
      ctx.strokeRect(40, y, W - 80, rowH + 4);
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 17px Arial, sans-serif";
      ctx.fillText(isEn ? "TOTAL" : "कुल योग", 52, y + 27);
      ctx.fillText(totalQty, 400, y + 27);
      ctx.fillStyle = "#059669";
      ctx.fillText(totalAmt, 810, y + 27);
      ctx.fillStyle = "#1e40af";
      ctx.fillText(totalPaid, 990, y + 27);

      const fy = y + 85;
      ctx.fillStyle = "#64748b";
      ctx.font = "15px Arial, sans-serif";
      ctx.fillText(isEn ? "* Computer-generated slip. Contact dairy operator for any discrepancies." : "* यह पर्ची कंप्यूटर जनरेटेड है। किसी भी विसंगति पर डेयरी संचालक से संपर्क करें।", 45, fy);
      ctx.strokeStyle = "#64748b";
      ctx.beginPath();
      ctx.moveTo(W - 260, fy - 18);
      ctx.lineTo(W - 50, fy - 18);
      ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 16px Arial, sans-serif";
      ctx.fillText(isEn ? "Dairy Operator Signature" : "डेयरी संचालक हस्ताक्षर", W - 250, fy + 6);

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
      a.download = `Member_Slip_${mid}_${new Date().toISOString().slice(0,10)}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(isEn ? "PDF slip downloaded!" : "PDF स्लिप डाउनलोड हो गई!", "📥");
    }

    function buildPdfFromCanvas(canvas, filename) {
      const W = canvas.width;
      const H = canvas.height;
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
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }

    function downloadAllMembersOutstandingPdf() {
      const data = getAppData();
      const isEn = getCurrentLang() === "en";
      const period = document.getElementById("stmtPeriod").value;

      let startDate = new Date();
      let endDate = new Date();
      let labelRange = "";
      if (period === "week") {
        startDate.setDate(endDate.getDate() - 7);
        labelRange = isEn ? "Weekly (Last 7 Days)" : "साप्ताहिक (अंतिम 7 दिन)";
      } else if (period === "cycle10") {
        startDate.setDate(endDate.getDate() - 10);
        labelRange = isEn ? "10-Day Billing Cycle" : "10-दिवसीय चक्र";
      } else if (period === "month") {
        startDate = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
        labelRange = (isEn ? "Month: " : "माह: ") + endDate.toLocaleString(isEn ? 'en-US' : 'hi-IN', { month: 'long', year: 'numeric' });
      } else if (period === "year") {
        startDate = new Date(endDate.getFullYear(), 0, 1);
        labelRange = (isEn ? "Year: " : "वर्ष: ") + endDate.getFullYear();
      } else if (period === "custom") {
        const sStr = document.getElementById("stmtStartDate").value;
        const eStr = document.getElementById("stmtEndDate").value;
        if (sStr) startDate = new Date(sStr);
        if (eStr) endDate = new Date(eStr);
        labelRange = isEn ? `${sStr || 'Start'} to ${eStr || 'Today'}` : `${sStr || 'प्रारंभ'} से ${eStr || 'आज'}`;
      }

      const startISO = startDate.toISOString().slice(0, 10);
      const endISO = endDate.toISOString().slice(0, 10);

      let grandQty = 0, grandPayable = 0, grandPaid = 0, grandOutstanding = 0;
      const summaryRows = (data.members || []).map(m => {
        const cols = (data.milkCollections || []).filter(c => {
          const d = String(c.date || "").slice(0, 10);
          return c.memberId === m.id && d >= startISO && d <= endISO;
        });
        const pays = (data.memberPayments || []).filter(p => {
          const d = String(p.date || "").slice(0, 10);
          return p.memberId === m.id && d >= startISO && d <= endISO;
        });
        const qty = cols.reduce((s, c) => s + (parseFloat(c.qty) || 0), 0);
        const payable = cols.reduce((s, c) => s + (parseFloat(c.total) || 0), 0);
        const paid = pays.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
        const outstanding = payable - paid;

        grandQty += qty;
        grandPayable += payable;
        grandPaid += paid;
        grandOutstanding += outstanding;

        return {
          id: m.id,
          name: trData(m.name),
          village: trData(m.village),
          qty,
          payable,
          paid,
          outstanding
        };
      });

      const canvas = document.createElement("canvas");
      const W = 1240;
      const rowH = 42;
      const headerH = 290;
      const footerH = 140;
      const H = Math.max(1754, headerH + (summaryRows.length + 3) * rowH + footerH);
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, W, H);

      // Header Banner
      ctx.fillStyle = "#1e3a8a";
      ctx.fillRect(40, 40, W - 80, 115);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 32px Arial, sans-serif";
      ctx.fillText(isEn ? "Dairy Mitra - All Members Outstanding Report" : "डेयरी मित्र - सभी सदस्यों की बकाया राशि रिपोर्ट", 70, 92);
      ctx.font = "18px Arial, sans-serif";
      ctx.fillStyle = "#dbeafe";
      ctx.fillText(isEn ? "Member-wise Payable, Paid & Balance Summary" : "सदस्यवार देय, भुगतान और बकाया विवरण", 70, 126);

      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.font = "17px Arial, sans-serif";
      ctx.fillText((isEn ? "Date: " : "तिथि: ") + new Date().toLocaleDateString(isEn ? "en-IN" : "hi-IN"), W - 70, 90);
      ctx.fillText((isEn ? "Period: " : "अवधि: ") + labelRange, W - 70, 124);
      ctx.textAlign = "left";

      // KPI Summary Strip
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(40, 165, W - 80, 90);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(40, 165, W - 80, 90);

      const drawKpi = (lbl, val, x, color = "#0f172a") => {
        ctx.fillStyle = "#64748b";
        ctx.font = "bold 14px Arial, sans-serif";
        ctx.fillText(lbl, x, 195);
        ctx.fillStyle = color;
        ctx.font = "bold 24px Arial, sans-serif";
        ctx.fillText(val, x, 230);
      };
      drawKpi(isEn ? "TOTAL MEMBERS" : "कुल सदस्य", String(summaryRows.length), 65);
      drawKpi(isEn ? "TOTAL MILK (LTR)" : "कुल दूध (लीटर)", grandQty.toFixed(1) + " Ltr", 290, "#1e40af");
      drawKpi(isEn ? "TOTAL PAYABLE" : "कुल देय राशि", "₹" + grandPayable.toFixed(2), 540, "#059669");
      drawKpi(isEn ? "TOTAL PAID" : "कुल भुगतान", "₹" + grandPaid.toFixed(2), 780, "#1e40af");
      drawKpi(isEn ? "TOTAL OUTSTANDING" : "कुल बकाया राशि", "₹" + grandOutstanding.toFixed(2), 1000, "#dc2626");

      // Table Header
      let y = 285;
      const cols = [
        { label: isEn ? "CODE" : "कोड", x: 55 },
        { label: isEn ? "MEMBER NAME" : "सदस्य का नाम", x: 165 },
        { label: isEn ? "VILLAGE" : "गाँव", x: 430 },
        { label: isEn ? "QTY (LTR)" : "मात्रा (L)", x: 610 },
        { label: isEn ? "PAYABLE (₹)" : "देय राशि (₹)", x: 745 },
        { label: isEn ? "PAID (₹)" : "भुगतान (₹)", x: 905 },
        { label: isEn ? "OUTSTANDING (₹)" : "बकाया (₹)", x: 1055 }
      ];

      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(40, y, W - 80, rowH);
      ctx.fillStyle = "#334155";
      ctx.font = "bold 15px Arial, sans-serif";
      cols.forEach(c => ctx.fillText(c.label, c.x, y + 27));
      y += rowH;

      // Table Rows
      summaryRows.forEach((r, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? "#ffffff" : "#f8fafc";
        ctx.fillRect(40, y, W - 80, rowH);
        ctx.strokeStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.moveTo(40, y + rowH);
        ctx.lineTo(W - 40, y + rowH);
        ctx.stroke();

        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 16px Arial, sans-serif";
        ctx.fillText(r.id, cols[0].x, y + 27);
        ctx.font = "16px Arial, sans-serif";
        ctx.fillText(String(r.name).slice(0, 24), cols[1].x, y + 27);
        ctx.fillText(String(r.village).slice(0, 16), cols[2].x, y + 27);
        ctx.fillText(r.qty.toFixed(1), cols[3].x, y + 27);

        ctx.fillStyle = "#059669";
        ctx.font = "bold 16px Arial, sans-serif";
        ctx.fillText("₹" + r.payable.toFixed(2), cols[4].x, y + 27);

        ctx.fillStyle = "#1e40af";
        ctx.fillText("₹" + r.paid.toFixed(2), cols[5].x, y + 27);

        ctx.fillStyle = r.outstanding > 0 ? "#dc2626" : "#059669";
        ctx.fillText("₹" + r.outstanding.toFixed(2), cols[6].x, y + 27);
        y += rowH;
      });

      // Grand Total Row
      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(40, y, W - 80, rowH + 4);
      ctx.strokeStyle = "#94a3b8";
      ctx.strokeRect(40, y, W - 80, rowH + 4);

      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 17px Arial, sans-serif";
      ctx.fillText(isEn ? "GRAND TOTAL" : "कुल योग", cols[0].x, y + 28);
      ctx.fillText(grandQty.toFixed(1) + " L", cols[3].x, y + 28);
      ctx.fillStyle = "#059669";
      ctx.fillText("₹" + grandPayable.toFixed(2), cols[4].x, y + 28);
      ctx.fillStyle = "#1e40af";
      ctx.fillText("₹" + grandPaid.toFixed(2), cols[5].x, y + 28);
      ctx.fillStyle = "#dc2626";
      ctx.fillText("₹" + grandOutstanding.toFixed(2), cols[6].x, y + 28);

      // Footer
      const fy = y + 85;
      ctx.fillStyle = "#64748b";
      ctx.font = "15px Arial, sans-serif";
      ctx.fillText(isEn ? "* Computer-generated report. Dairy Mitra ERP." : "* यह रिपोर्ट कंप्यूटर जनरेटेड है। डेयरी मित्र ERP।", 45, fy);
      ctx.strokeStyle = "#64748b";
      ctx.beginPath();
      ctx.moveTo(W - 260, fy - 18);
      ctx.lineTo(W - 50, fy - 18);
      ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 16px Arial, sans-serif";
      ctx.fillText(isEn ? "Dairy Operator Signature" : "डेयरी संचालक हस्ताक्षर", W - 250, fy + 6);

      buildPdfFromCanvas(canvas, `All_Members_Outstanding_${new Date().toISOString().slice(0,10)}.pdf`);
      showToast(isEn ? "All members outstanding PDF downloaded!" : "सभी सदस्यों की बकाया PDF डाउनलोड हो गई!", "📥");
    }

    function onStmtPeriodChange() {
      const period = document.getElementById("stmtPeriod").value;
      const isCustom = period === "custom";
      document.getElementById("stmtCustomStartGroup").style.display = isCustom ? "flex" : "none";
      document.getElementById("stmtCustomEndGroup").style.display = isCustom ? "flex" : "none";
      generateMemberStatement();
    }

    function generateMemberStatement() {
      const mid = document.getElementById("stmtMemberSelect").value;
      const period = document.getElementById("stmtPeriod").value;
      const data = getAppData();

      const member = data.members.find(m => m.id === mid);
      if (!member) {
        document.getElementById("stmtMemberCode").innerText = "-";
        document.getElementById("stmtMemberName").innerText = "-";
        document.getElementById("stmtMemberVillage").innerText = "-";
        document.getElementById("stmtMemberBank").innerText = "-";
        document.getElementById("stmtTotalQty").innerText = "0 Ltr";
        document.getElementById("stmtAvgFat").innerText = "0.0 %";
        document.getElementById("stmtAvgSnf").innerText = "0.0 %";
        document.getElementById("stmtTotalAmount").innerText = "₹0.00";
        document.getElementById("stmtTotalPaid").innerText = "₹0.00";
        document.getElementById("stmtBalanceDue").innerText = "₹0.00";
        document.getElementById("stmtTableBody").innerHTML = `
          <tr><td colspan="9" style="text-align: center; color: #64748b; padding: 24px;">${getCurrentLang()==="en"?"Please select a member from the dropdown above":"कृपया ऊपर दिए गए ड्रॉपडाउन से सदस्य चुनें"}</td></tr>
        `;
        document.getElementById("stmtTableFoot").innerHTML = "";
        return;
      }

      document.getElementById("stmtMemberCode").innerText = member.id;
      document.getElementById("stmtMemberName").innerText = trData(member.name);
      document.getElementById("stmtMemberVillage").innerText = trData(member.village);
      document.getElementById("stmtMemberBank").innerText = member.bank || trData('उपलब्ध नहीं');
      document.getElementById("stmtIssueDate").innerText = new Date().toLocaleDateString(getCurrentLang()==='en'?'en-IN':'hi-IN');

      // Date filtering logic
      let startDate = new Date();
      let endDate = new Date();
      let labelRange = "";

      const isEn = getCurrentLang() === "en";
      if (period === "week") {
        startDate.setDate(endDate.getDate() - 7);
        labelRange = isEn ? "Weekly Billing (Last 7 Days)" : "साप्ताहिक बिलिंग (अंतिम 7 दिन)";
      } else if (period === "cycle10") {
        startDate.setDate(endDate.getDate() - 10);
        labelRange = isEn ? "10-Day Billing Cycle" : "10-दिवसीय चक्र (10-Day Cycle)";
      } else if (period === "month") {
        startDate = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
        labelRange = (isEn ? "Month: " : "माह: ") + endDate.toLocaleString(isEn ? 'en-US' : 'hi-IN', { month: 'long', year: 'numeric' });
      } else if (period === "year") {
        startDate = new Date(endDate.getFullYear(), 0, 1);
        labelRange = (isEn ? "Year: " : "वर्ष: ") + endDate.getFullYear();
      } else if (period === "custom") {
        const sStr = document.getElementById("stmtStartDate").value;
        const eStr = document.getElementById("stmtEndDate").value;
        if (sStr) startDate = new Date(sStr);
        if (eStr) endDate = new Date(eStr);
        labelRange = isEn ? `${sStr || 'Start'} to ${eStr || 'Today'}` : `${sStr || 'प्रारंभ'} से ${eStr || 'आज'}`;
      }

      document.getElementById("stmtCycleRange").innerText = labelRange;

      const startISO = startDate.toISOString().slice(0, 10);
      const endISO = endDate.toISOString().slice(0, 10);

      // Filter collections & payments for this member
      const memberCollections = data.milkCollections.filter(c => {
        return c.memberId === mid && c.date >= startISO && c.date <= endISO;
      });
      const memberPayments = (data.memberPayments || []).filter(p => {
        return p.memberId === mid && p.date >= startISO && p.date <= endISO;
      });

      let totalQty = 0;
      let totalAmount = 0;
      let totalPaid = 0;
      let weightedFatSum = 0;
      let weightedSnfSum = 0;

      const combinedRows = [
        ...memberCollections.map(c => ({ rowType: "collection", date: c.date, item: c })),
        ...memberPayments.map(p => ({ rowType: "payment", date: p.date, item: p }))
      ].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

      const tbody = document.getElementById("stmtTableBody");
      const tfoot = document.getElementById("stmtTableFoot");
      tbody.innerHTML = "";

      const dict = i18n[getCurrentLang()] || i18n.hi;
      if (combinedRows.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align: center; color: #64748b; padding: 24px;">${getCurrentLang()==="en"?"No milk or payment entries in this selected period.":"इस चुनी गई अवधि में कोई प्रविष्टि उपलब्ध नहीं है।"}</td></tr>`;
        tfoot.innerHTML = "";
      } else {
        combinedRows.forEach(entry => {
          const tr = document.createElement("tr");
          if (entry.rowType === "collection") {
            const c = entry.item;
            totalQty += c.qty;
            totalAmount += c.total;
            weightedFatSum += (c.fat * c.qty);
            weightedSnfSum += (c.snf * c.qty);
            tr.innerHTML = `
              <td>${String(c.date || '').slice(0, 10)}</td>
              <td><span class="badge ${c.shift.includes('Morning') ? 'badge-blue' : 'badge-green'}">${trData(c.shift)}</span></td>
              <td>${trData(c.milkType)}</td>
              <td><strong>${c.qty.toFixed(1)}</strong></td>
              <td>${c.fat.toFixed(1)}%</td>
              <td>${c.snf.toFixed(1)}%</td>
              <td>₹${c.rate.toFixed(2)}</td>
              <td><strong>₹${c.total.toFixed(2)}</strong></td>
              <td style="color: #94a3b8;">-</td>
            `;
          } else {
            const p = entry.item;
            totalPaid += p.amount;
            tr.style.background = "#f0fdf4";
            tr.innerHTML = `
              <td>${p.date}</td>
              <td><span class="badge badge-green">${dict.badgePaid}</span></td>
              <td>-</td>
              <td>-</td>
              <td>-</td>
              <td>-</td>
              <td>-</td>
              <td style="color: #94a3b8;">-</td>
              <td>
                <strong style="color: var(--primary);">₹${p.amount.toFixed(2)}</strong>
                <button type="button" class="btn btn-outline btn-sm no-print" style="color: var(--danger); padding: 2px 6px; margin-left: 6px;" onclick="deleteMemberPayment('${p.id}')">🗑️</button>
              </td>
            `;
          }
          tbody.appendChild(tr);
        });

        tfoot.innerHTML = `
          <tr>
            <td colspan="3">${dict.lblTotalsRow}</td>
            <td>${totalQty.toFixed(1)} Ltr</td>
            <td colspan="3"></td>
            <td style="color: var(--secondary);">₹${totalAmount.toFixed(2)}</td>
            <td style="color: var(--primary);">₹${totalPaid.toFixed(2)}</td>
          </tr>
        `;
      }

      const avgFat = totalQty > 0 ? (weightedFatSum / totalQty).toFixed(2) : "0.00";
      const avgSnf = totalQty > 0 ? (weightedSnfSum / totalQty).toFixed(2) : "0.00";
      const balanceDue = totalAmount - totalPaid;

      document.getElementById("stmtTotalQty").innerText = `${totalQty.toFixed(1)} Ltr`;
      document.getElementById("stmtAvgFat").innerText = `${avgFat} %`;
      document.getElementById("stmtAvgSnf").innerText = `${avgSnf} %`;
      document.getElementById("stmtTotalAmount").innerText = `₹${totalAmount.toFixed(2)}`;
      document.getElementById("stmtTotalPaid").innerText = `₹${totalPaid.toFixed(2)}`;
      document.getElementById("stmtBalanceDue").innerText = `₹${balanceDue.toFixed(2)}`;
    }

    // --- REPORTS GENERATION ---
    function generatePeriodicReports() {
      const periodDays = document.getElementById("reportPeriodSelect").value;
      const data = getAppData();

      const cutoffDate = new Date();
      if (periodDays !== "all") {
        cutoffDate.setDate(cutoffDate.getDate() - parseInt(periodDays));
      } else {
        cutoffDate.setTime(0);
      }
      const cutoffISO = cutoffDate.toISOString().slice(0, 10);

      const filteredCollections = data.milkCollections.filter(c => c.date >= cutoffISO);
      const filteredSales = data.productSales.filter(s => s.date >= cutoffISO);

      let totalMilk = 0;
      let cowMilk = 0;
      let buffMilk = 0;
      let purchaseCost = 0;

      const memberPurchases = {};

      filteredCollections.forEach(c => {
        totalMilk += c.qty;
        purchaseCost += c.total;
        if (c.milkType.includes("Cow")) cowMilk += c.qty;
        else buffMilk += c.qty;

        if (!memberPurchases[c.memberId]) memberPurchases[c.memberId] = { qty: 0, amount: 0 };
        memberPurchases[c.memberId].qty += c.qty;
        memberPurchases[c.memberId].amount += c.total;
      });

      let salesIncome = 0;
      const prodStats = {};

      filteredSales.forEach(s => {
        salesIncome += s.total;
        if (!prodStats[s.productName]) prodStats[s.productName] = { qty: 0, amount: 0 };
        prodStats[s.productName].qty += s.qty;
        prodStats[s.productName].amount += s.total;
      });

      const avgRate = totalMilk > 0 ? (purchaseCost / totalMilk).toFixed(2) : 0;
      const netCash = salesIncome - purchaseCost;

      document.getElementById("repTotalLiters").innerText = `${totalMilk.toFixed(1)} L`;
      document.getElementById("repCowBuffRatio").innerText = getCurrentLang()==="en" ? `Cow: ${cowMilk.toFixed(1)}L | Buffalo: ${buffMilk.toFixed(1)}L` : `गाय: ${cowMilk.toFixed(1)}L | भैंस: ${buffMilk.toFixed(1)}L`;
      document.getElementById("repPurchaseCost").innerText = `₹${Math.round(purchaseCost).toLocaleString('en-IN')}`;
      document.getElementById("repAvgRate").innerText = `₹${avgRate}/L`;
      document.getElementById("repSalesIncome").innerText = `₹${Math.round(salesIncome).toLocaleString('en-IN')}`;
      document.getElementById("repSalesCount").innerText = filteredSales.length;

      const netEl = document.getElementById("repNetProfit");
      netEl.innerText = `${netCash >= 0 ? '+' : ''}₹${Math.round(netCash).toLocaleString('en-IN')}`;
      netEl.style.color = netCash >= 0 ? "var(--secondary)" : "var(--danger)";

      // Top Suppliers
      const topTbody = document.getElementById("repTopMembersTbody");
      topTbody.innerHTML = "";
      const sortedMembers = Object.keys(memberPurchases)
        .map(mid => ({ id: mid, ...memberPurchases[mid] }))
        .sort((a,b) => b.qty - a.qty);

      if (sortedMembers.length === 0) {
        topTbody.innerHTML = `<tr><td colspan="3" style="text-align: center; color: #64748b; padding: 12px;">${getCurrentLang()==="en"?"No data available":"डेटा उपलब्ध नहीं है"}</td></tr>`;
      } else {
        sortedMembers.slice(0, 5).forEach(item => {
          const m = data.members.find(mem => mem.id === item.id) || { name: item.id };
          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td><strong>${trData(m.name)}</strong> <small style="color: #64748b;">(${item.id})</small></td>
            <td>${item.qty.toFixed(1)} L</td>
            <td><strong>₹${item.amount.toFixed(2)}</strong></td>
          `;
          topTbody.appendChild(tr);
        });
      }

      // Productwise sales
      const prodTbody = document.getElementById("repProductSalesTbody");
      prodTbody.innerHTML = "";
      const sortedProds = Object.keys(prodStats)
        .map(pName => ({ name: pName, ...prodStats[pName] }))
        .sort((a,b) => b.amount - a.amount);

      if (sortedProds.length === 0) {
        prodTbody.innerHTML = `<tr><td colspan="3" style="text-align: center; color: #64748b; padding: 12px;">${getCurrentLang()==="en"?"No data available":"डेटा उपलब्ध नहीं है"}</td></tr>`;
      } else {
        sortedProds.forEach(item => {
          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td><strong>${trData(item.name)}</strong></td>
            <td>${item.qty} ${getCurrentLang()==="en"?"units":"इकाई"}</td>
            <td><strong style="color: var(--secondary);">₹${item.amount.toFixed(2)}</strong></td>
          `;
          prodTbody.appendChild(tr);
        });
      }
    }

    function exportReportToCSV() {
      const data = getAppData();
      const bounds = typeof getReportDateBounds === "function" ? getReportDateBounds() : { from: "1970-01-01", to: "2099-12-31", label: "All" };
      const inRange = d => {
        const ds = String(d || "").slice(0, 10);
        return ds >= bounds.from && ds <= bounds.to;
      };
      const mod = typeof activeReportModule !== "undefined" ? activeReportModule : "all";
      const esc = v => '"' + String(v === undefined || v === null ? "" : v).replace(/"/g, '""') + '"';
      let csvRows = [];
      let filePrefix = "dairy_report";

      if (mod === "milk") {
        filePrefix = "milk_purchase_report";
        csvRows.push(["Date", "Shift", "Member Code", "Milk Type", "Qty_Ltr", "Fat_%", "SNF_%", "Rate_INR", "Total_INR"].join(","));
        (data.milkCollections || []).filter(c => inRange(c.date)).forEach(c => {
          csvRows.push([c.date, esc(trData(c.shift)), c.memberId, esc(trData(c.milkType)), c.qty, c.fat, c.snf, c.rate, c.total].join(","));
        });
      } else if (mod === "inhouse") {
        filePrefix = "inhouse_counter_report";
        csvRows.push(["Date", "Bill No", "Customer", "Product", "Qty", "Rate_INR", "Total_INR", "Payment"].join(","));
        (data.productSales || []).filter(s => inRange(s.date)).forEach(s => {
          csvRows.push([s.date, esc(s.id), esc(trData(s.customer)), esc(trData(s.productName)), s.qty, s.rate, s.total, esc(trData(s.payment))].join(","));
        });
      } else if (mod === "online") {
        filePrefix = "online_orders_subscriptions_report";
        csvRows.push(["Record_Type", "ID", "Date", "Buyer", "Phone", "Details", "Slot", "Payment", "Total_INR", "Status"].join(","));
        (data.onlineOrders || []).filter(o => inRange(o.date)).forEach(o => {
          csvRows.push(["Order", esc(o.id), esc(o.date), esc(o.buyerName), esc(o.buyerPhone), esc(o.address), esc(o.slot), esc(o.paymentMode), o.total, esc(o.status)].join(","));
        });
        (data.subscriptions || []).forEach(s => {
          csvRows.push(["Subscription", esc(s.id), esc(String(s.createdAt||"").slice(0,10)), esc(s.buyerName), esc(s.buyerPhone), esc(`${s.productName} x${s.qty} ${s.unit||""} (${s.frequency||"Daily"})`), esc(s.slot), "-", s.rate, esc(s.status)].join(","));
        });
      } else if (mod === "accounts") {
        filePrefix = "accounts_journal_report";
        csvRows.push(["Date", "Voucher No", "Type", "Ledger Head", "Cash/Bank/Wallet", "Amount_INR", "Party", "Narration"].join(","));
        getJournalEntries().filter(e => inRange(e.date)).forEach(e => {
          csvRows.push([e.date, esc(e.voucherNo), esc(e.type), esc(e.ledgerName), esc(e.accountName), e.amount, esc(e.party), esc(e.narration)].join(","));
        });
      } else {
        filePrefix = "combined_pnl_report";
        const milkCost = (data.milkCollections || []).filter(c => inRange(c.date)).reduce((a, b) => a + (parseFloat(b.total)||0), 0);
        const inhouseRev = (data.productSales || []).filter(s => inRange(s.date)).reduce((a, b) => a + (parseFloat(b.total)||0), 0);
        const onlineRev = (data.onlineOrders || []).filter(o => inRange(o.date) && o.status === "Delivered").reduce((a, b) => a + (parseFloat(b.total)||0), 0);
        const entries = getJournalEntries().filter(e => inRange(e.date));
        const jExp = entries.filter(e => e.type === "Expense").reduce((a, b) => a + (parseFloat(b.amount)||0), 0);
        const jRec = entries.filter(isTrueIncomeReceiptEntry).reduce((a, b) => a + (parseFloat(b.amount)||0), 0);
        const net = (inhouseRev + onlineRev + jRec) - (milkCost + jExp);
        csvRows.push(["Period", "InHouse_Sales_INR", "Online_Delivered_INR", "Journal_Receipts_INR", "Milk_Purchase_INR", "Journal_Expenses_INR", "Combined_Net_Profit_INR"].join(","));
        csvRows.push([esc(bounds.label), inhouseRev.toFixed(2), onlineRev.toFixed(2), jRec.toFixed(2), milkCost.toFixed(2), jExp.toFixed(2), net.toFixed(2)].join(","));
      }

      const newlineChar = String.fromCharCode(10);
      const csv = csvRows.join(newlineChar);
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${filePrefix}_${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(getCurrentLang()==="en"?"Module CSV report downloaded!":"मॉड्यूल CSV रिपोर्ट डाउनलोड हो गई!", "📥");
    }

    // --- V31.26.0: STRONG SHA-256 PASSCODE LOCK, 5-TRY / 15-MIN LOCKOUT & SECURITY AUDIT LOG ---
    const DEFAULT_ADMIN_SHA256 = "SHA256:b388cb95df5d049f6da200a115b8ad7fb9499fe04a2a1ddc811e3a96bf86054a";
    const SEC_MAX_ATTEMPTS = 5;
    const SEC_LOCKOUT_MS = 15 * 60 * 1000;
    let _passcodeLockTimer = null;

    const DEFAULT_ADMINS = [
      { id: "ADM-1", name: "Dairy Admin", role: "Owner / Admin", passcodeHash: DEFAULT_ADMIN_SHA256 }
    ];

    // Pure-JS SHA-256 fallback (used when crypto.subtle is unavailable on non-HTTPS/file://)
    function sha256FallbackHex(ascii) {
      function rightRotate(value, amount) {
        return (value >>> amount) | (value << (32 - amount));
      }
      const mathPow = Math.pow;
      const maxWord = mathPow(2, 32);
      let result = "";
      const words = [];
      const utf8 = unescape(encodeURIComponent(String(ascii || "")));
      const asciiBitLength = utf8.length * 8;
      const hash = [];
      const k = [];
      let primeCounter = 0;
      const isComposite = {};
      for (let candidate = 2; primeCounter < 64; candidate++) {
        if (!isComposite[candidate]) {
          for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
          hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
          k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
        }
      }
      const padded = utf8 + "\x80";
      let padLen = padded.length;
      while (padLen % 64 - 56) padLen++;
      const fullStr = padded + "\x00".repeat(padLen - padded.length);
      for (let i = 0; i < fullStr.length; i++) {
        const j = fullStr.charCodeAt(i);
        words[i >> 2] |= j << ((3 - i) % 4) * 8;
      }
      words[words.length] = ((asciiBitLength / maxWord) | 0);
      words[words.length] = (asciiBitLength | 0);
      for (let j = 0; j < words.length;) {
        const w = words.slice(j, j += 16);
        const oldHash = hash.slice(0);
        for (let i = 0; i < 64; i++) {
          const w15 = w[i - 15], w2 = w[i - 2];
          const a = hash[0], e = hash[4];
          const temp1 = hash[7]
            + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
            + ((e & hash[5]) ^ ((~e) & hash[6]))
            + k[i]
            + (w[i] = (i < 16) ? w[i] : (
              w[i - 16]
              + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
              + w[i - 7]
              + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
            ) | 0);
          const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
            + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
          hash.unshift((temp1 + temp2) | 0);
          hash[4] = (hash[4] + temp1) | 0;
          hash.pop();
        }
        for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
      }
      for (let i = 0; i < 8; i++) {
        for (let j = 3; j + 1; j--) {
          const b = (hash[i] >> (j * 8)) & 255;
          result += ((b < 16) ? "0" : "") + b.toString(16);
        }
      }
      return result;
    }

    async function sha256Hex(str) {
      const text = String(str || "");
      try {
        if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
          const buf = new TextEncoder().encode(text);
          const digest = await crypto.subtle.digest("SHA-256", buf);
          return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
        }
      } catch (e) {}
      return sha256FallbackHex(text);
    }

    async function toSha256Hash(raw) {
      const s = String(raw || "").trim();
      if (/^SHA256:[a-f0-9]{64}$/i.test(s)) return "SHA256:" + s.slice(7).toLowerCase();
      return "SHA256:" + (await sha256Hex(s));
    }

    function isStrongPasscode(raw) {
      const s = String(raw || "");
      if (s.length < 8 || s.length > 32) return false;
      return /[A-Za-z]/.test(s) && /[0-9]/.test(s) && /[^A-Za-z0-9\s]/.test(s);
    }

    function togglePasscodeVisibility(inputId, btn) {
      const inp = document.getElementById(inputId);
      if (!inp) return;
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      if (btn) btn.textContent = show ? "🙈" : "👁️";
    }

    function getActiveGsUrl() {
      return (typeof getSyncConfig === "function" && getSyncConfig().url) ? getSyncConfig().url : (typeof DEFAULT_GS_URL !== "undefined" ? DEFAULT_GS_URL : "");
    }

    function getAdminUsers() {
      const stored = safeGetStorage("dairy_erp_admins");
      if (!stored) {
        safeSetStorage("dairy_erp_admins", JSON.stringify(DEFAULT_ADMINS));
        return JSON.parse(JSON.stringify(DEFAULT_ADMINS));
      }
      try {
        const list = JSON.parse(stored);
        if (!Array.isArray(list) || list.length === 0) return JSON.parse(JSON.stringify(DEFAULT_ADMINS));
        let mutated = false;
        const normalized = list.map(a => {
          if (a.passcodeHash && /^SHA256:[a-f0-9]{64}$/i.test(a.passcodeHash)) {
            return { id: a.id, name: a.name, role: a.role, passcodeHash: "SHA256:" + a.passcodeHash.slice(7).toLowerCase() };
          }
          mutated = true;
          // Migrate legacy 4-digit default "2026" to V31.26.0 strong default hash; hash any other custom legacy code
          const hash = (String(a.passcode || "") === "2026" || !a.passcode)
            ? DEFAULT_ADMIN_SHA256
            : ("SHA256:" + sha256FallbackHex(String(a.passcode)));
          return { id: a.id || "ADM-1", name: a.name || "Dairy Admin", role: a.role || "Owner / Admin", passcodeHash: hash };
        });
        if (mutated) safeSetStorage("dairy_erp_admins", JSON.stringify(normalized));
        return normalized;
      } catch (e) {
        return JSON.parse(JSON.stringify(DEFAULT_ADMINS));
      }
    }

    function saveAdminUsers(list) {
      const clean = (Array.isArray(list) ? list : []).map(a => ({
        id: a.id,
        name: a.name,
        role: a.role,
        passcodeHash: a.passcodeHash
      }));
      safeSetStorage("dairy_erp_admins", JSON.stringify(clean));
    }

    function getLocalLockState() {
      try {
        const raw = safeGetStorage("dairy_erp_lock_state");
        if (!raw) return { count: 0, lockUntil: 0 };
        const parsed = JSON.parse(raw);
        return { count: Number(parsed.count || 0), lockUntil: Number(parsed.lockUntil || 0) };
      } catch (e) {
        return { count: 0, lockUntil: 0 };
      }
    }

    function saveLocalLockState(state) {
      safeSetStorage("dairy_erp_lock_state", JSON.stringify(state || { count: 0, lockUntil: 0 }));
    }

    function formatLockCountdown(ms) {
      const totalSec = Math.max(1, Math.ceil(ms / 1000));
      const m = Math.floor(totalSec / 60);
      const s = totalSec % 60;
      return `${m}m ${String(s).padStart(2, "0")}s`;
    }

    function stopPasscodeLockCountdown() {
      if (_passcodeLockTimer) {
        clearInterval(_passcodeLockTimer);
        _passcodeLockTimer = null;
      }
      const btn = document.getElementById("unlockSubmitBtn");
      const inp = document.getElementById("unlockPasscodeInput");
      if (btn) btn.disabled = false;
      if (inp) inp.disabled = false;
    }

    function startPasscodeLockCountdown(lockUntilMs) {
      stopPasscodeLockCountdown();
      const errEl = document.getElementById("passcodeErrorMsg");
      const btn = document.getElementById("unlockSubmitBtn");
      const inp = document.getElementById("unlockPasscodeInput");
      const tick = () => {
        const rem = lockUntilMs - Date.now();
        if (rem <= 0) {
          stopPasscodeLockCountdown();
          saveLocalLockState({ count: 0, lockUntil: 0 });
          if (errEl) errEl.innerText = "";
          if (inp) inp.focus();
          return;
        }
        if (btn) btn.disabled = true;
        if (inp) inp.disabled = true;
        if (errEl) errEl.innerText = `🔒 Too many wrong attempts (5/5). Try again in ${formatLockCountdown(rem)}`;
      };
      tick();
      _passcodeLockTimer = setInterval(tick, 1000);
    }

    function checkPasscodeLock() {
      let unlocked = false;
      try {
        unlocked = sessionStorage.getItem("dairy_erp_unlocked") === "true";
      } catch (e) {}
      const overlay = document.getElementById("passcodeOverlay");
      if (overlay) {
        if (!unlocked) {
          overlay.classList.add("open");
          const lockState = getLocalLockState();
          if (lockState.lockUntil && lockState.lockUntil > Date.now()) {
            startPasscodeLockCountdown(lockState.lockUntil);
          } else {
            stopPasscodeLockCountdown();
            setTimeout(() => {
              const inp = document.getElementById("unlockPasscodeInput");
              if (inp) inp.focus();
            }, 100);
          }
        } else {
          const idleMins = getIdleLockMinutes();
          let lastAct = 0;
          try { lastAct = parseInt(sessionStorage.getItem(IDLE_LAST_ACTIVITY_KEY) || "0", 10) || 0; } catch (e) {}
          if (idleMins > 0 && lastAct > 0 && (Date.now() - lastAct) >= idleMins * 60 * 1000) {
            lockAppNow("idle", idleMins);
            return;
          }
          stopPasscodeLockCountdown();
          overlay.classList.remove("open");
          recordAdminActivity(true);
          initAdminIdleAutoLock();
        }
      }
    }

    async function handlePasscodeUnlock(e) {
      e.preventDefault();
      const inp = document.getElementById("unlockPasscodeInput");
      const errEl = document.getElementById("passcodeErrorMsg");
      const btn = document.getElementById("unlockSubmitBtn");
      const code = (inp.value || "").trim();
      const isEn = getCurrentLang() === "en";

      const localLock = getLocalLockState();
      if (localLock.lockUntil && localLock.lockUntil > Date.now()) {
        startPasscodeLockCountdown(localLock.lockUntil);
        return;
      }

      if (!code || code.length < 8) {
        errEl.innerText = isEn
          ? "Passcode must be at least 8 characters (letters, numbers & symbol)."
          : "पासकोड कम से कम 8 अक्षरों का (अक्षर, अंक और विशेष चिह्न) होना चाहिए।";
        return;
      }

      const providedHash = await toSha256Hash(code);
      const gsUrl = getActiveGsUrl();
      let matched = null;
      let serverHandled = false;

      if (gsUrl) {
        if (btn) { btn.disabled = true; btn.innerText = isEn ? "🔐 Verifying..." : "🔐 जाँच हो रही है..."; }
        try {
          const resp = await fetch(gsUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "verifyAdminPasscode", passcodeHash: providedHash })
          });
          const res = await resp.json();
          const isUnknownAction = res && res.status === "error" && /unknown action/i.test(String(res.message || ""));
          if (isUnknownAction) {
            console.warn("Apps Script deployment does not have verifyAdminPasscode yet — syncing Store_Settings & verifying via local SHA-256.");
            try {
              const gResp = await fetch(`${gsUrl}?action=getAll&_t=${Date.now()}`);
              const gJson = await gResp.json();
              const rawAdmins = gJson && gJson.data && gJson.data.storeSettings && gJson.data.storeSettings.adminPasscodesJson;
              if (rawAdmins) {
                const parsedAdmins = typeof rawAdmins === "string" ? JSON.parse(rawAdmins) : rawAdmins;
                if (Array.isArray(parsedAdmins) && parsedAdmins.length > 0) saveAdminUsers(parsedAdmins);
              }
            } catch (syncErr) {}
          } else if (res && (res.status === "success" || res.status === "error")) {
            serverHandled = true;
            if (res.status === "success" && res.admin) {
              matched = res.admin;
              if (Array.isArray(res.admins) && res.admins.length > 0) {
                saveAdminUsers(res.admins);
              }
            } else {
              if (res.locked && res.lockUntil) {
                saveLocalLockState({ count: SEC_MAX_ATTEMPTS, lockUntil: Number(res.lockUntil) });
                startPasscodeLockCountdown(Number(res.lockUntil));
              } else {
                saveLocalLockState({ count: Number(res.attemptsUsed || 1), lockUntil: 0 });
                errEl.innerText = res.message || (isEn ? "Incorrect passcode!" : "गलत पासकोड!");
              }
              inp.value = "";
              if (!res.locked) inp.focus();
            }
          }
        } catch (netErr) {
          console.warn("Server passcode verify unavailable, falling back to local hash:", netErr);
        } finally {
          const dict = i18n[getCurrentLang()] || i18n.en;
          if (btn) {
            btn.innerText = dict.btnUnlock || "🔓 Unlock & Enter";
            const st = getLocalLockState();
            if (!(st.lockUntil && st.lockUntil > Date.now())) btn.disabled = false;
          }
        }
      }

      if (!serverHandled) {
        const admins = getAdminUsers();
        matched = admins.find(a => String(a.passcodeHash || "").toLowerCase() === providedHash.toLowerCase()) || null;
        if (!matched) {
          const nextCount = (localLock.count || 0) + 1;
          if (nextCount >= SEC_MAX_ATTEMPTS) {
            const lockUntil = Date.now() + SEC_LOCKOUT_MS;
            saveLocalLockState({ count: nextCount, lockUntil });
            startPasscodeLockCountdown(lockUntil);
          } else {
            saveLocalLockState({ count: nextCount, lockUntil: 0 });
            const left = SEC_MAX_ATTEMPTS - nextCount;
            errEl.innerText = isEn
              ? `Incorrect passcode! (${nextCount}/${SEC_MAX_ATTEMPTS} attempts — ${left} left before 15m lock)`
              : `गलत पासकोड! (${nextCount}/${SEC_MAX_ATTEMPTS} प्रयास — 15 मिनट लॉक से पहले ${left} शेष)`;
          }
          inp.value = "";
          if (nextCount < SEC_MAX_ATTEMPTS) inp.focus();
          return;
        }
      }

      if (!matched) return;

      stopPasscodeLockCountdown();
      saveLocalLockState({ count: 0, lockUntil: 0 });
      errEl.innerText = "";
      inp.value = "";
      try {
        sessionStorage.setItem("dairy_erp_unlocked", "true");
        sessionStorage.setItem("dairy_erp_active_admin", matched.name);
        sessionStorage.setItem("dairy_erp_active_admin_id", matched.id || "ADM-1");
      } catch (err) {}
      document.getElementById("passcodeOverlay").classList.remove("open");
      recordAdminActivity(true);
      initAdminIdleAutoLock();
      if (window.FastgrowOfflineVault) {
        window.FastgrowOfflineVault.unlock(code, "erp").then(function(ok) {
          if (ok) window.FastgrowOfflineVault.flushQueue("erp");
        });
      }
      showToast(isEn ? `Welcome, ${matched.name} (${matched.role})!` : `स्वागत है, ${matched.name} (${matched.role})!`, "👋");
    }

    // --- V31.26.0: ADMIN IDLE AUTO-LOCK (SLEEP & TAB-SWITCH PROOF + 30S WARNING) ---
    const IDLE_LOCK_MINUTES_KEY = "dairy_erp_idle_lock_min";
    const IDLE_LAST_ACTIVITY_KEY = "dairy_erp_last_activity";
    const IDLE_WARNING_MS = 30 * 1000;
    let _lastAdminActivityAt = Date.now();
    let _lastActivityThrottleAt = 0;
    let _idleWarned30s = false;
    let _idleLockInterval = null;
    let _idleLockInitialized = false;

    function getIdleLockMinutes() {
      const raw = safeGetStorage(IDLE_LOCK_MINUTES_KEY, "10");
      const n = parseInt(raw, 10);
      if (isNaN(n) || n < 0) return 10;
      return n;
    }

    function setIdleLockMinutes(mins) {
      const n = parseInt(mins, 10);
      const clean = (!isNaN(n) && n >= 0) ? n : 10;
      safeSetStorage(IDLE_LOCK_MINUTES_KEY, String(clean));
      _idleWarned30s = false;
      if (window.FastgrowOfflineVault) window.FastgrowOfflineVault.lock("erp");
      recordAdminActivity(true);
      const sel = document.getElementById("adminIdleLockMinutes");
      if (sel) sel.value = String(clean);
      return clean;
    }

    function handleIdleLockMinutesChange(val) {
      const mins = setIdleLockMinutes(val);
      const isEn = getCurrentLang() === "en";
      if (mins === 0) {
        showToast(isEn ? "Idle Auto-Lock disabled." : "आइडल ऑटो-लॉक बंद कर दिया गया।", "🔓");
      } else {
        showToast(isEn ? `Idle Auto-Lock set to ${mins} min.` : `आइडल ऑटो-लॉक ${mins} मिनट पर सेट किया गया।`, "⏱️");
      }
    }

    function isAdminCurrentlyUnlocked() {
      try {
        if (sessionStorage.getItem("dairy_erp_unlocked") !== "true") return false;
      } catch (e) {
        return false;
      }
      const overlay = document.getElementById("passcodeOverlay");
      if (overlay && overlay.classList && overlay.classList.contains("open")) return false;
      return true;
    }

    function recordAdminActivity(force = false) {
      const now = Date.now();
      if (!force && (now - _lastActivityThrottleAt) < 1000) return;
      _lastActivityThrottleAt = now;
      _lastAdminActivityAt = now;
      _idleWarned30s = false;
      try { sessionStorage.setItem(IDLE_LAST_ACTIVITY_KEY, String(now)); } catch (e) {}
    }

    function checkAdminIdleTimeout(nowOverride) {
      const mins = getIdleLockMinutes();
      if (mins <= 0 || !isAdminCurrentlyUnlocked()) {
        return { locked: false, warned: false, remainingMs: null };
      }
      const now = typeof nowOverride === "number" ? nowOverride : Date.now();
      let lastTs = _lastAdminActivityAt;
      try {
        const stored = parseInt(sessionStorage.getItem(IDLE_LAST_ACTIVITY_KEY) || "0", 10);
        if (stored > lastTs) lastTs = stored;
      } catch (e) {}
      if (!lastTs) {
        lastTs = now;
        _lastAdminActivityAt = now;
      }
      const limitMs = mins * 60 * 1000;
      const elapsed = now - lastTs;
      const remaining = limitMs - elapsed;

      if (remaining <= 0) {
        lockAppNow("idle", mins);
        return { locked: true, warned: false, remainingMs: 0 };
      }
      if (remaining <= IDLE_WARNING_MS && !_idleWarned30s) {
        _idleWarned30s = true;
        const isEn = typeof getCurrentLang === "function" ? getCurrentLang() === "en" : true;
        if (typeof showToast === "function") {
          showToast(
            isEn
              ? "No activity — auto-locking in 30s (click anywhere to stay logged in)"
              : "कोई गतिविधि नहीं — 30 सेकंड में ऑटो-लॉक हो जाएगा (लॉगिन रहने के लिए कहीं भी क्लिक करें)",
            "⏳"
          );
        }
        return { locked: false, warned: true, remainingMs: remaining };
      }
      return { locked: false, warned: false, remainingMs: remaining };
    }

    function initAdminIdleAutoLock() {
      if (_idleLockInitialized) return;
      _idleLockInitialized = true;
      const onActivity = () => {
        if (isAdminCurrentlyUnlocked()) recordAdminActivity(false);
      };
      ["mousedown", "keydown", "touchstart", "scroll", "pointerdown"].forEach(ev => {
        try { window.addEventListener(ev, onActivity, { passive: true }); } catch (e) {}
      });
      try {
        document.addEventListener("visibilitychange", () => {
          if (!document.hidden) checkAdminIdleTimeout();
        });
      } catch (e) {}
      try {
        window.addEventListener("focus", () => { checkAdminIdleTimeout(); });
      } catch (e) {}
      if (_idleLockInterval) clearInterval(_idleLockInterval);
      _idleLockInterval = setInterval(() => { checkAdminIdleTimeout(); }, 1000);
    }

    function lockAppNow(reason = "manual", idleMins = null) {
      try {
        sessionStorage.removeItem("dairy_erp_unlocked");
        sessionStorage.removeItem(IDLE_LAST_ACTIVITY_KEY);
      } catch (e) {}
      _idleWarned30s = false;
      const errEl = document.getElementById("passcodeErrorMsg");
      if (errEl) {
        if (reason === "idle") {
          const mins = idleMins || getIdleLockMinutes() || 10;
          const isEn = typeof getCurrentLang === "function" ? getCurrentLang() === "en" : true;
          errEl.innerText = isEn
            ? `🔒 Auto-locked after ${mins} min of inactivity.`
            : `🔒 ${mins} मिनट की निष्क्रियता के बाद ऑटो-लॉक हो गया।`;
        } else {
          errEl.innerText = "";
        }
      }
      const inp = document.getElementById("unlockPasscodeInput");
      if (inp) inp.value = "";
      const overlay = document.getElementById("passcodeOverlay");
      if (overlay) overlay.classList.add("open");
    }

    // --- V31.26.0: ADMIN DIRECT SHOP PRODUCT LINK HELPER ---
    function buildAdminShopProductUrl(itemId) {
      const encoded = encodeURIComponent(String(itemId || "").trim());
      try {
        const loc = window.location;
        if (loc && loc.hostname && loc.hostname.toLowerCase().includes("fastgrow.online")) {
          return `https://fastgrow.online/shop?product=${encoded}`;
        }
        if (loc && loc.origin && loc.origin !== "null" && loc.protocol && loc.protocol.startsWith("http")) {
          const basePath = (loc.pathname || "/").replace(/index\.html$/i, "");
          const sep = basePath.endsWith("/") ? "" : "/";
          return `${loc.origin}${basePath}${sep}shop/?product=${encoded}`;
        }
      } catch (e) {}
      return `https://fastgrow.online/shop?product=${encoded}`;
    }

    async function copyShopProductLink(itemId) {
      const data = getAppData();
      const prod = (data.products || []).find(p => String(p.id) === String(itemId));
      const url = buildAdminShopProductUrl(itemId);
      const isEn = getCurrentLang() === "en";
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
          copied = true;
        }
      } catch (e) {}
      if (!copied) {
        try {
          const ta = document.createElement("textarea");
          ta.value = url;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          copied = true;
        } catch (e) {}
      }
      const label = prod ? prod.name : itemId;
      if (copied) {
        showToast(isEn ? `Product link copied for ${label}!` : `${label} का शॉप लिंक कॉपी हो गया!`, "🔗");
      } else {
        showConfirmModal((isEn ? "Copy this product link:\n" : "यह प्रोडक्ट लिंक कॉपी करें:\n") + url, true);
      }
      return url;
    }

    async function syncAdminsToSheet(admins, detail) {
      const gsUrl = getActiveGsUrl();
      if (!gsUrl) return;
      let actorName = "Dairy Admin";
      let actorId = "ADM-1";
      try {
        actorName = sessionStorage.getItem("dairy_erp_active_admin") || actorName;
        actorId = sessionStorage.getItem("dairy_erp_active_admin_id") || actorId;
      } catch (e) {}
      try {
        await fetch(gsUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "saveAdminPasscodes",
            admins,
            actorName,
            actorId,
            detail
          })
        });
      } catch (err) {
        console.warn("syncAdminsToSheet failed:", err);
      }
    }

    function maskSha256Badge(hash) {
      const s = String(hash || "");
      if (s.length > 20) return s.slice(0, 13) + "…" + s.slice(-6);
      return "SHA256:••••";
    }

    function renderSettingsTab() {
      const admins = getAdminUsers();
      const tbody = document.getElementById("adminPasscodesTbody");
      if (!tbody) return;
      const isEn = getCurrentLang() === "en";
      tbody.innerHTML = "";
      admins.forEach(a => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${a.name}</strong></td>
          <td><span class="badge badge-blue">${a.role}</span></td>
          <td><code style="font-size:0.78rem; color:#0f766e;">🔒 ${maskSha256Badge(a.passcodeHash)}</code></td>
          <td style="white-space: nowrap;">
            <button type="button" class="btn btn-outline btn-sm" style="padding: 4px 8px;" onclick="editAdminPasscode('${a.id}')">✏️ ${isEn ? "Edit" : "बदलें"}</button>
            <button type="button" class="btn btn-outline btn-sm" style="color: var(--danger); padding: 4px 8px;" onclick="deleteAdminPasscode('${a.id}')">🗑️</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
      const idleSel = document.getElementById("adminIdleLockMinutes");
      if (idleSel) idleSel.value = String(getIdleLockMinutes());
      loadSecurityAuditLog();
    }

    async function loadSecurityAuditLog() {
      const tbody = document.getElementById("securityAuditLogTbody");
      if (!tbody) return;
      const gsUrl = getActiveGsUrl();
      if (!gsUrl) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:14px;">Connect Google Sheet URL to view live Security_Audit_Log.</td></tr>`;
        return;
      }
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:14px;">⏳ Loading Security_Audit_Log...</td></tr>`;
      try {
        const res = await fetch(gsUrl + "?action=getSecurityAuditLog&limit=80&_t=" + Date.now());
        const json = await res.json();
        if (!json || json.status !== "success") {
          throw new Error((json && json.message) || "Failed to load audit log");
        }
        const logs = Array.isArray(json.logs) ? json.logs : [];
        if (logs.length === 0) {
          tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:16px;">No security events logged yet.</td></tr>`;
          return;
        }
        tbody.innerHTML = "";
        logs.forEach(row => {
          const st = String(row.status || "").toUpperCase();
          const badgeClass = st === "SUCCESS" ? "badge-green" : (st === "LOCKED" || st === "BLOCKED" || st === "FAILED" ? "badge-red" : "badge-blue");
          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td style="white-space:nowrap; font-size:0.8rem;">${row.timestamp || ""}</td>
            <td><span class="badge ${row.actorRole === "RIDER" ? "badge-amber" : "badge-blue"}">${row.actorRole || ""}</span></td>
            <td style="font-size:0.8rem;"><code>${row.actorId || ""}</code></td>
            <td><strong>${row.actorName || ""}</strong></td>
            <td style="font-size:0.8rem;"><code>${row.action || ""}</code></td>
            <td><span class="badge ${badgeClass}">${st}</span></td>
            <td style="font-size:0.8rem;">${row.detail || ""}</td>
          `;
          tbody.appendChild(tr);
        });
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--danger); padding:14px;">⚠️ Could not load Security_Audit_Log: ${err.message || err}</td></tr>`;
      }
    }

    async function handleSaveAdminPasscode(e) {
      e.preventDefault();
      const editId = document.getElementById("editAdminId").value.trim();
      const name = document.getElementById("adminNameInput").value.trim();
      const role = document.getElementById("adminRoleInput").value.trim();
      const passcode = document.getElementById("adminPasscodeInput").value.trim();
      const isEn = getCurrentLang() === "en";

      const admins = getAdminUsers();
      if (editId) {
        const idx = admins.findIndex(a => a.id === editId);
        if (idx === -1) return;
        let nextHash = admins[idx].passcodeHash;
        if (passcode) {
          if (!isStrongPasscode(passcode)) {
            showConfirmModal(
              isEn
                ? "Passcode must be 8–32 characters with at least 1 letter, 1 number, and 1 special character (e.g. @ # $ !)."
                : "पासकोड 8–32 अक्षरों का होना चाहिए जिसमें कम से कम 1 अक्षर, 1 अंक और 1 विशेष चिह्न (@ # $ !) हो।",
              true
            );
            return;
          }
          nextHash = await toSha256Hash(passcode);
        }
        admins[idx] = { id: admins[idx].id, name, role, passcodeHash: nextHash };
        saveAdminUsers(admins);
        await syncAdminsToSheet(admins, `Updated admin ${name} (${role})`);
        showToast(isEn ? `Admin "${name}" updated (SHA-256)!` : `एडमिन "${name}" अपडेट हो गया (SHA-256)!`, "🔐");
        cancelAdminEdit();
      } else {
        if (!isStrongPasscode(passcode)) {
          showConfirmModal(
            isEn
              ? "Passcode must be 8–32 characters with at least 1 letter, 1 number, and 1 special character (e.g. @ # $ !)."
              : "पासकोड 8–32 अक्षरों का होना चाहिए जिसमें कम से कम 1 अक्षर, 1 अंक और 1 विशेष चिह्न (@ # $ !) हो।",
            true
          );
          return;
        }
        const passcodeHash = await toSha256Hash(passcode);
        admins.push({
          id: "ADM-" + Date.now().toString().slice(-4),
          name,
          role,
          passcodeHash
        });
        saveAdminUsers(admins);
        await syncAdminsToSheet(admins, `Added admin ${name} (${role})`);
        showToast(isEn ? `Admin "${name}" added (SHA-256)!` : `एडमिन "${name}" जोड़ा गया (SHA-256)!`, "🔐");
        document.getElementById("adminPasscodeForm").reset();
      }
      renderSettingsTab();
    }

    function editAdminPasscode(adminId) {
      const admins = getAdminUsers();
      const a = admins.find(item => item.id === adminId);
      if (!a) return;
      document.getElementById("editAdminId").value = a.id;
      document.getElementById("adminNameInput").value = a.name || "";
      document.getElementById("adminRoleInput").value = a.role || "Owner / Admin";
      const passInp = document.getElementById("adminPasscodeInput");
      passInp.value = "";
      passInp.required = false;
      passInp.placeholder = "Leave blank to keep existing passcode";

      const dict = i18n[getCurrentLang()] || i18n.en;
      document.getElementById("adminFormTitle").innerText = dict.adminMgrEditTitle;
      document.getElementById("saveAdminBtn").innerText = dict.btnUpdateAdmin;
      document.getElementById("cancelAdminEditBtn").style.display = "inline-flex";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function cancelAdminEdit() {
      document.getElementById("adminPasscodeForm").reset();
      document.getElementById("editAdminId").value = "";
      const passInp = document.getElementById("adminPasscodeInput");
      if (passInp) {
        passInp.required = true;
        passInp.placeholder = "e.g. Strong@1234";
      }
      const dict = i18n[getCurrentLang()] || i18n.en;
      document.getElementById("adminFormTitle").innerText = dict.adminMgrTitle;
      document.getElementById("saveAdminBtn").innerText = dict.btnSaveAdmin;
      document.getElementById("cancelAdminEditBtn").style.display = "none";
    }

    async function deleteAdminPasscode(adminId) {
      const admins = getAdminUsers();
      const isEn = getCurrentLang() === "en";
      if (admins.length <= 1) {
        showConfirmModal(isEn ? "At least one admin passcode must remain!" : "कम से कम एक एडमिन पासकोड रहना आवश्यक है!", true);
        return;
      }
      if (await showConfirmModal(isEn ? "Delete this admin passcode?" : "क्या आप इस एडमिन पासकोड को हटाना चाहते हैं?")) {
        const target = admins.find(a => a.id === adminId);
        const updated = admins.filter(a => a.id !== adminId);
        saveAdminUsers(updated);
        await syncAdminsToSheet(updated, `Deleted admin ${(target && target.name) || adminId}`);
        showToast(isEn ? "Admin passcode deleted." : "एडमिन पासकोड हटा दिया गया।", "🗑️");
        renderSettingsTab();
      }
    }

    // --- INITIALIZE APPLICATION ---
    let hasInitialPulled = false;
    function initApp() {
      setLanguage(getCurrentLang());
      updateSyncBadge();
      checkPasscodeLock();
      if (typeof initMobileShopAdminLayout === "function") initMobileShopAdminLayout();
      if (!hasInitialPulled) {
        hasInitialPulled = true;
        const cfg = getSyncConfig();
        if (cfg.url && cfg.autoSync) {
          pullFromGoogleSheet(true);
        }
      }
    }

    
    // --- STOREFRONT SETTINGS CONTROL ---
    const DEFAULT_STORE_SETTINGS = {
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
      waAutoMilkSlip: "true",
      waMilkTriggerMode: "popup",
      waAutoSaleBill: "false",
      waCountryCode: "91",
      waSlipLang: "hinglish",
      waFooterNote: "Dhanyawad — Dairy Mitra Fresh",
      waAttachPdfLink: "true",
      emailNewOrderAlert: "true",
      enableLottieLoader: "true",
      lottieDriveUrl: "",
      loaderText: "Pure Farm Milk Loading...",
      themePreset: "royal-blue",
      themePrimary: "#1e40af",
      themeSecondary: "#059669",
      themeBg: "#f8fafc",
      themeHeaderBg: "#ffffff",
      orderCutoffTime: "21:00",
      advanceOrderDays: "7",
      gpsRadiusEnabled: "true",
      gpsRadiusKm: "35",
      enableCod: "false"
    };

    function setSettingsSubTab(tab) {
      const admPanel = document.getElementById("settingsAdminPanel");
      const shopPanel = document.getElementById("settingsShopPanel");
      if (admPanel) admPanel.style.display = tab === "admin" ? "block" : "none";
      if (shopPanel) shopPanel.style.display = tab === "shop" ? "block" : "none";
      document.querySelectorAll("#settingsSubTabs .sub-tab-btn").forEach((b, i) => {
        b.classList.toggle("active", (i === 0 && tab === "admin") || (i === 1 && tab === "shop"));
      });
    }

    function getStoreSettings() {
      const s = safeGetStorage("dairy_erp_store_settings");
      if (!s) return { ...DEFAULT_STORE_SETTINGS };
      try { return { ...DEFAULT_STORE_SETTINGS, ...JSON.parse(s) }; } catch (e) { return { ...DEFAULT_STORE_SETTINGS }; }
    }

    function loadStorefrontSettingsForm() {
      const sf = getStoreSettings();
      if (!document.getElementById("sfDairyName")) return;
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ""; };
      setVal("sfDairyName", sf.dairyName);
      setVal("sfHeaderTagline", sf.headerTagline);
      setVal("sfLogoUrl", sf.logoUrl);
      setVal("sfAnnouncement", sf.announcement);
      setVal("sfHeroTitle", sf.heroTitle);
      setVal("sfHeroSubtitle", sf.heroSubtitle);
      setVal("sfHeroImg1", sf.heroImg1);
      setVal("sfHeroImg2", sf.heroImg2);
      setVal("sfHeroImg3", sf.heroImg3);
      setVal("sfFooterText", sf.footerText);
      setVal("sfAboutText", sf.aboutText);
      setVal("sfContactPhone", sf.contactPhone);
      setVal("sfContactEmail", sf.contactEmail);
      setVal("sfStoreAddress", sf.storeAddress);
      setVal("sfMapUrl", sf.mapUrl);
      setVal("sfFssaiNo", sf.fssaiNo);
      setVal("sfGstNo", sf.gstNo);
      setVal("sfReturnPolicy", sf.returnPolicy);
      setVal("sfTermsConditions", sf.termsConditions);
      setVal("sfPrivacyPolicy", sf.privacyPolicy);
      setVal("sfWhatsapp", sf.whatsapp);
      setVal("sfUpiId", sf.upiId);
      setVal("sfMorningSlot", sf.morningSlot);
      setVal("sfEveningSlot", sf.eveningSlot);
      setVal("sfMinOrder", sf.minOrder || "0");
      setVal("sfDeliveryFee", sf.deliveryFee || "0");
      setVal("sfFreeAbove", sf.freeDeliveryAbove || "300");
      setVal("sfCoupons", sf.coupons);
      setVal("sfSubDailyDays", sf.subDailyDays || "30");
      setVal("sfSubDailyDisc", sf.subDailyDisc !== undefined ? sf.subDailyDisc : "10");
      setVal("sfSubAltDays", sf.subAltDays || "15");
      setVal("sfSubAltDisc", sf.subAltDisc !== undefined ? sf.subAltDisc : "5");
      setVal("sfSubWeekendDays", sf.subWeekendDays || "8");
      setVal("sfSubWeekendDisc", sf.subWeekendDisc !== undefined ? sf.subWeekendDisc : "5");
      document.getElementById("sfToggleSubs").checked = String(sf.enableSubscriptions) !== "false";
      document.getElementById("sfToggleUpi").checked = String(sf.enableUpiQr) !== "false";
      document.getElementById("sfToggleKhata").checked = String(sf.enableKhata) !== "false";
      document.getElementById("sfToggleCoupons").checked = String(sf.enableCoupons) !== "false";
      document.getElementById("sfToggleWa").checked = String(sf.enableWhatsapp) !== "false";
      if (document.getElementById("sfToggleHeroTheme")) document.getElementById("sfToggleHeroTheme").checked = String(sf.enableHeroTheme) !== "false";
      if (document.getElementById("sfToggleSubPrepaid")) document.getElementById("sfToggleSubPrepaid").checked = String(sf.enableSubPrepaid) !== "false";
      if (document.getElementById("sfWaAutoMilkSlip")) document.getElementById("sfWaAutoMilkSlip").checked = String(sf.waAutoMilkSlip) !== "false";
      if (document.getElementById("sfWaAutoSaleBill")) document.getElementById("sfWaAutoSaleBill").checked = String(sf.waAutoSaleBill) === "true";
      if (document.getElementById("sfWaAttachPdfLink")) document.getElementById("sfWaAttachPdfLink").checked = String(sf.waAttachPdfLink) !== "false";
      if (document.getElementById("sfEmailNewOrderAlert")) document.getElementById("sfEmailNewOrderAlert").checked = String(sf.emailNewOrderAlert) !== "false";
      setVal("sfWaMilkTriggerMode", sf.waMilkTriggerMode || "popup");
      setVal("sfWaCountryCode", sf.waCountryCode || "91");
      setVal("sfWaSlipLang", sf.waSlipLang || "hinglish");
      setVal("sfWaFooterNote", sf.waFooterNote !== undefined ? sf.waFooterNote : "Dhanyawad — Dairy Mitra Fresh");
      if (document.getElementById("sfEnableLottieLoader")) document.getElementById("sfEnableLottieLoader").checked = String(sf.enableLottieLoader) !== "false";
      setVal("sfLottieDriveUrl", sf.lottieDriveUrl || "");
      setVal("sfLoaderText", sf.loaderText || "Pure Farm Milk Loading...");
      setVal("sfThemePreset", sf.themePreset || "royal-blue");
      setVal("sfThemePrimary", normalizeAdminHex(sf.themePrimary, "#1e40af"));
      setVal("sfThemeSecondary", normalizeAdminHex(sf.themeSecondary, "#059669"));
      setVal("sfThemeBg", normalizeAdminHex(sf.themeBg, "#f8fafc"));
      setVal("sfThemeHeaderBg", normalizeAdminHex(sf.themeHeaderBg, "#ffffff"));
      setVal("sfOrderCutoffTime", sf.orderCutoffTime || "21:00");
      setVal("sfAdvanceOrderDays", sf.advanceOrderDays || "7");
      setVal("sfGpsRadiusKm", String(sf.gpsRadiusKm || "35"));
      if (document.getElementById("sfGpsRadiusEnabled")) document.getElementById("sfGpsRadiusEnabled").checked = String(sf.gpsRadiusEnabled || "true").toLowerCase() !== "false";
      if (document.getElementById("sfEnableCod")) document.getElementById("sfEnableCod").checked = String(sf.enableCod || "false").toLowerCase() === "true";
      updateAdminThemeLivePreview();
    }

    function saveStorefrontSettings() {
      const getVal = (id, fb = "") => (document.getElementById(id)?.value || "").trim() || fb;
      const prevSf = getStoreSettings();
      const sf = {
        ...prevSf,
        dairyName: getVal("sfDairyName", "Dairy Mitra Fresh"),
        headerTagline: getVal("sfHeaderTagline", "100% Pure Farm Fresh Dairy"),
        logoUrl: getVal("sfLogoUrl", ""),
        announcement: getVal("sfAnnouncement", ""),
        heroTitle: getVal("sfHeroTitle", "Pure Farm-Fresh A2 Milk"),
        heroSubtitle: getVal("sfHeroSubtitle", "From free-grazing Gir cows straight to your glass every morning."),
        heroImg1: getVal("sfHeroImg1", ""),
        heroImg2: getVal("sfHeroImg2", ""),
        heroImg3: getVal("sfHeroImg3", ""),
        footerText: getVal("sfFooterText", "© 2026 Dairy Mitra Fresh. All rights reserved."),
        aboutText: getVal("sfAboutText", ""),
        contactPhone: getVal("sfContactPhone", ""),
        contactEmail: getVal("sfContactEmail", ""),
        storeAddress: getVal("sfStoreAddress", ""),
        mapUrl: getVal("sfMapUrl", ""),
        fssaiNo: getVal("sfFssaiNo", ""),
        gstNo: getVal("sfGstNo", ""),
        returnPolicy: getVal("sfReturnPolicy", ""),
        termsConditions: getVal("sfTermsConditions", ""),
        privacyPolicy: getVal("sfPrivacyPolicy", ""),
        whatsapp: getVal("sfWhatsapp", ""),
        upiId: getVal("sfUpiId", ""),
        morningSlot: getVal("sfMorningSlot", "Morning (6:00 AM - 9:00 AM)"),
        eveningSlot: getVal("sfEveningSlot", "Evening (5:00 PM - 8:00 PM)"),
        minOrder: document.getElementById("sfMinOrder").value || "0",
        deliveryFee: document.getElementById("sfDeliveryFee").value || "0",
        freeDeliveryAbove: document.getElementById("sfFreeAbove").value || "300",
        coupons: getVal("sfCoupons", ""),
        subDailyDays: document.getElementById("sfSubDailyDays")?.value || "30",
        subDailyDisc: document.getElementById("sfSubDailyDisc")?.value || "0",
        subAltDays: document.getElementById("sfSubAltDays")?.value || "15",
        subAltDisc: document.getElementById("sfSubAltDisc")?.value || "0",
        subWeekendDays: document.getElementById("sfSubWeekendDays")?.value || "8",
        subWeekendDisc: document.getElementById("sfSubWeekendDisc")?.value || "0",
        enableSubscriptions: document.getElementById("sfToggleSubs").checked ? "true" : "false",
        enableUpiQr: document.getElementById("sfToggleUpi").checked ? "true" : "false",
        enableKhata: document.getElementById("sfToggleKhata").checked ? "true" : "false",
        enableCoupons: document.getElementById("sfToggleCoupons").checked ? "true" : "false",
        enableWhatsapp: document.getElementById("sfToggleWa").checked ? "true" : "false",
        enableHeroTheme: document.getElementById("sfToggleHeroTheme")?.checked ? "true" : "false",
        enableSubPrepaid: document.getElementById("sfToggleSubPrepaid")?.checked ? "true" : "false",
        waAutoMilkSlip: document.getElementById("sfWaAutoMilkSlip")?.checked ? "true" : "false",
        waAutoSaleBill: document.getElementById("sfWaAutoSaleBill")?.checked ? "true" : "false",
        waMilkTriggerMode: getVal("sfWaMilkTriggerMode", "popup"),
        waCountryCode: (getVal("sfWaCountryCode", "91").replace(/\D/g, "") || "91"),
        waSlipLang: getVal("sfWaSlipLang", "hinglish"),
        waFooterNote: (document.getElementById("sfWaFooterNote")?.value || "").trim(),
        waAttachPdfLink: document.getElementById("sfWaAttachPdfLink")?.checked ? "true" : "false",
        emailNewOrderAlert: document.getElementById("sfEmailNewOrderAlert")?.checked ? "true" : "false",
        enableLottieLoader: document.getElementById("sfEnableLottieLoader")?.checked ? "true" : "false",
        lottieDriveUrl: (document.getElementById("sfLottieDriveUrl")?.value || "").trim(),
        loaderText: getVal("sfLoaderText", "Pure Farm Milk Loading..."),
        themePreset: getVal("sfThemePreset", "royal-blue"),
        themePrimary: normalizeAdminHex(document.getElementById("sfThemePrimary")?.value, "#1e40af"),
        themeSecondary: normalizeAdminHex(document.getElementById("sfThemeSecondary")?.value, "#059669"),
        themeBg: normalizeAdminHex(document.getElementById("sfThemeBg")?.value, "#f8fafc"),
        themeHeaderBg: normalizeAdminHex(document.getElementById("sfThemeHeaderBg")?.value, "#ffffff"),
        orderCutoffTime: getVal("sfOrderCutoffTime", "21:00"),
        advanceOrderDays: String(parseInt(document.getElementById("sfAdvanceOrderDays")?.value || "7", 10) || 7),
        gpsRadiusEnabled: document.getElementById("sfGpsRadiusEnabled")?.checked ? "true" : "false",
        gpsRadiusKm: getVal("sfGpsRadiusKm", "35"),
        enableCod: document.getElementById("sfEnableCod")?.checked ? "true" : "false"
      };
      safeSetStorage("dairy_erp_store_settings", JSON.stringify(sf));
      triggerAutoSync(getAppData());
      showToast("Shop settings saved & synced to Storefront!", "🏪");
    }


    // ============================================================================
    // V31.26.0: BUYER THEME COLOR STUDIO + LOTTIE LOADER LIVE PREVIEW (ADMIN)
    // ============================================================================
    const BUYER_THEME_PRESETS = {
      "royal-blue":      { primary: "#1e40af", secondary: "#059669", bg: "#f8fafc", headerBg: "#ffffff" },
      "fresh-green":     { primary: "#15803d", secondary: "#10b981", bg: "#f0fdf4", headerBg: "#ffffff" },
      "festive-saffron": { primary: "#c2410c", secondary: "#d97706", bg: "#fffbeb", headerBg: "#ffffff" },
      "berry-rose":      { primary: "#be185d", secondary: "#e11d48", bg: "#fff1f2", headerBg: "#ffffff" },
      "dark-navy":       { primary: "#0f172a", secondary: "#0284c7", bg: "#f1f5f9", headerBg: "#ffffff" }
    };

    function normalizeAdminHex(val, fallback) {
      const s = String(val || "").trim();
      return /^#[0-9a-fA-F]{6}$/.test(s) ? s.toLowerCase() : fallback;
    }

    function getAdminContrastText(hex) {
      const h = normalizeAdminHex(hex, "#1e40af").slice(1);
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
      return yiq >= 155 ? "#0f172a" : "#ffffff";
    }

    function darkenAdminHex(hex, factor = 0.82) {
      const h = normalizeAdminHex(hex, "#1e40af").slice(1);
      const r = Math.max(0, Math.min(255, Math.round(parseInt(h.slice(0, 2), 16) * factor)));
      const g = Math.max(0, Math.min(255, Math.round(parseInt(h.slice(2, 4), 16) * factor)));
      const b = Math.max(0, Math.min(255, Math.round(parseInt(h.slice(4, 6), 16) * factor)));
      return "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("");
    }

    function applyAdminThemePreset(presetKey) {
      const p = BUYER_THEME_PRESETS[presetKey] || BUYER_THEME_PRESETS["royal-blue"];
      const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      setV("sfThemePreset", BUYER_THEME_PRESETS[presetKey] ? presetKey : "royal-blue");
      setV("sfThemePrimary", p.primary);
      setV("sfThemeSecondary", p.secondary);
      setV("sfThemeBg", p.bg);
      setV("sfThemeHeaderBg", p.headerBg);
      updateAdminThemeLivePreview();
    }

    function onAdminThemeColorInput() {
      const presetEl = document.getElementById("sfThemePreset");
      if (presetEl) presetEl.value = "custom";
      updateAdminThemeLivePreview();
    }

    function resetAdminBuyerTheme() {
      applyAdminThemePreset("royal-blue");
      if (typeof showToast === "function") showToast("Default Royal Milk Blue theme restored (Save to apply live)", "🎨");
    }

    function updateAdminThemeLivePreview() {
      const primary = normalizeAdminHex(document.getElementById("sfThemePrimary")?.value, "#1e40af");
      const secondary = normalizeAdminHex(document.getElementById("sfThemeSecondary")?.value, "#059669");
      const bg = normalizeAdminHex(document.getElementById("sfThemeBg")?.value, "#f8fafc");
      const headerBg = normalizeAdminHex(document.getElementById("sfThemeHeaderBg")?.value, "#ffffff");
      const activePreset = document.getElementById("sfThemePreset")?.value || "royal-blue";

      const setTxt = (id, t) => { const el = document.getElementById(id); if (el) el.innerText = t; };
      setTxt("sfThemePrimaryHex", primary);
      setTxt("sfThemeSecondaryHex", secondary);
      setTxt("sfThemeBgHex", bg);
      setTxt("sfThemeHeaderBgHex", headerBg);

      document.querySelectorAll("#adminThemePresetGrid .theme-preset-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-preset") === activePreset);
      });

      const prevBar = document.getElementById("adminThemePrevBar");
      const prevHeader = document.getElementById("adminThemePrevHeader");
      const prevBadge = document.getElementById("adminThemePrevBadge");
      const prevBody = document.getElementById("adminThemePrevBody");
      const prevBtn = document.getElementById("adminThemePrevBtn");

      if (prevBar) {
        prevBar.style.background = `linear-gradient(90deg, ${darkenAdminHex(primary, 0.82)}, ${secondary})`;
        prevBar.style.color = getAdminContrastText(primary);
      }
      if (prevHeader) {
        prevHeader.style.background = headerBg;
        prevHeader.style.color = getAdminContrastText(headerBg);
      }
      if (prevBadge) {
        prevBadge.style.background = secondary;
        prevBadge.style.color = getAdminContrastText(secondary);
      }
      if (prevBody) {
        prevBody.style.background = bg;
      }
      if (prevBtn) {
        prevBtn.style.background = primary;
        prevBtn.style.color = getAdminContrastText(primary);
      }
    }

    let _adminLottieAnim = null;

    function resetAdminLottieDefault() {
      const urlEl = document.getElementById("sfLottieDriveUrl");
      const txtEl = document.getElementById("sfLoaderText");
      const chkEl = document.getElementById("sfEnableLottieLoader");
      if (urlEl) urlEl.value = "";
      if (txtEl) txtEl.value = "Pure Farm Milk Loading...";
      if (chkEl) chkEl.checked = true;
      previewAdminLottieLoader();
    }

    async function previewAdminLottieLoader() {
      const box = document.getElementById("adminLottiePreviewBox");
      const stage = document.getElementById("adminLottiePreviewStage");
      const status = document.getElementById("adminLottiePreviewStatus");
      if (!box || !stage) return;
      box.style.display = "block";
      if (status) status.innerText = "Loading Lottie JSON...";

      const rawUrl = (document.getElementById("sfLottieDriveUrl")?.value || "").trim();
      let animData = null;

      try {
        if (!rawUrl) {
          const r = await fetch("../assets/cow-drink-milk.json");
          if (!r.ok) throw new Error("Built-in cow-drink-milk.json not found");
          animData = await r.json();
        } else if (/drive\.google\.com|^[A-Za-z0-9_-]{20,}$/i.test(rawUrl)) {
          const gsUrl = (typeof getSyncConfig === "function" && getSyncConfig().url) ? getSyncConfig().url : DEFAULT_GS_URL;
          const r = await fetch(gsUrl + "?action=getDriveJson&url=" + encodeURIComponent(rawUrl) + "&_t=" + Date.now());
          const j = await r.json();
          if (!j || j.status !== "success" || !j.data) {
            throw new Error((j && j.message) || "Google Drive JSON fetch failed");
          }
          animData = j.data;
        } else {
          const r = await fetch(rawUrl);
          if (!r.ok) throw new Error("HTTP " + r.status);
          animData = await r.json();
        }

        if (_adminLottieAnim) {
          try { _adminLottieAnim.destroy(); } catch (e) {}
          _adminLottieAnim = null;
        }
        stage.innerHTML = "";
        if (typeof lottie !== "undefined" && lottie.loadAnimation) {
          _adminLottieAnim = lottie.loadAnimation({
            container: stage,
            renderer: "svg",
            loop: true,
            autoplay: true,
            animationData: animData
          });
          if (status) status.innerText = rawUrl ? "✅ Custom Drive/URL Lottie loaded!" : "✅ Default Cow Drink Milk loaded!";
        } else {
          if (status) status.innerText = "⚠️ Lottie player script still loading, try again in 2 sec.";
        }
      } catch (err) {
        if (status) status.innerText = "❌ Preview failed: " + String(err.message || err);
      }
    }

    // Hook into renderSettingsTab
    const _origRenderSettingsTab = renderSettingsTab;
    renderSettingsTab = function() {
      _origRenderSettingsTab();
      loadStorefrontSettingsForm();
    };

    // --- ONLINE ORDERS, DELIVERY BOY & SUBSCRIPTIONS ---
    let activeOnlineSubTab = "orders";
    function setOnlineSubTab(tab) {
      activeOnlineSubTab = tab;
      document.querySelectorAll("#tab-online-orders .sub-tab-btn").forEach((b, i) => {
        const keys = ["orders", "delivery", "subscriptions", "buyers"];
        b.classList.toggle("active", keys[i] === tab);
      });
      document.getElementById("onlineOrdersPanel").style.display = (tab === "orders" || tab === "delivery") ? "block" : "none";
      document.getElementById("onlineSubscriptionsPanel").style.display = tab === "subscriptions" ? "block" : "none";
      document.getElementById("onlineBuyersPanel").style.display = tab === "buyers" ? "block" : "none";
      renderOnlineOrdersTab();
    }

    function statusClass(st) {
      if (st === "Confirmed") return "st-confirmed";
      if (st === "Out for Delivery") return "st-out";
      if (st === "Delivered") return "st-delivered";
      if (st === "Cancelled") return "st-cancelled";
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
          const tt = new Date(rawT);
          if (!isNaN(tt.getTime())) {
            tStr = new Intl.DateTimeFormat("en-IN", {
              timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true
            }).format(tt).toUpperCase();
          }
        } else {
          tStr = rawT;
        }
      }
      if (dStr && tStr) return `${dStr} • ${tStr}`;
      return dStr || tStr || "-";
    }

    function renderOnlineOrdersTab() {
      const data = getAppData();
      const orders = Array.isArray(data.onlineOrders) ? data.onlineOrders : [];
      const subs = Array.isArray(data.subscriptions) ? data.subscriptions : [];
      const buyers = Array.isArray(data.buyers) ? data.buyers : [];

      const statusFilter = document.getElementById("onlineStatusFilter")?.value || "all";
      const headingEl = document.getElementById("onlineOrdersHeading");
      if (headingEl) {
        headingEl.innerText = activeOnlineSubTab === "delivery"
          ? "🚚 Delivery Boy View (Confirmed & Out for Delivery)"
          : "Online Portal Orders (/shop/)";
      }

      const tbody = document.getElementById("onlineOrdersTbody");
      if (tbody) {
        let filtered = orders;
        if (activeOnlineSubTab === "delivery") {
          filtered = orders.filter(o => o.status === "Confirmed" || o.status === "Out for Delivery");
        } else if (statusFilter !== "all") {
          filtered = orders.filter(o => getLiveDisplayStatus(o) === statusFilter || o.status === statusFilter);
        }
        filtered = (typeof sortOrdersNewestFirst === "function") ? sortOrdersNewestFirst(filtered) : filtered.slice().reverse();
        tbody.innerHTML = "";
        if (filtered.length === 0) {
          tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:20px;">No online orders found.</td></tr>';
        } else {
          filtered.forEach(o => {
            let itemsList = [];
            try { itemsList = typeof o.itemsJson === "string" ? JSON.parse(o.itemsJson) : (o.itemsJson || []); } catch (e) {}
            const itemsSummary = itemsList.map(it => `${it.name} x${it.qty}`).join(", ") || "-";
            const gpsBtn = o.gpsLink ? `<a href="${o.gpsLink}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="padding:2px 8px;margin-top:4px;">📍 Map</a>` : "";
            const liveStatus = getLiveDisplayStatus(o);
            const waText = encodeURIComponent(`Hello ${o.buyerName}, your Dairy Mitra Order ${o.id} (₹${o.total}) status is now: ${liveStatus}.`);
            const cancelNote = (o.status === "Cancelled" && o.notReceivedReason) ? `<br><small style="color:#b91c1c;font-weight:600;">Reason: ${o.notReceivedReason}</small>` : "";
            const tr = document.createElement("tr");
            tr.innerHTML = `
              <td><strong>${o.id}</strong><br><small style="color:#64748b;">${formatOrderDateTimeIST(o.date, o.time)}</small></td>
              <td><strong>${o.buyerName || "-"}</strong><br><small>${o.buyerPhone || "-"}</small></td>
              <td><small>${itemsSummary}</small></td>
              <td><small>${o.slot || "-"}</small><br><span class="badge badge-blue">${o.paymentMode || "COD"}</span>${o.utrNote ? `<br><small>UTR: ${o.utrNote}</small>` : ""}</td>
              <td><small>${o.address || "-"}</small><br>${gpsBtn}</td>
              <td><strong style="color:var(--secondary);">₹${parseFloat(o.total || 0).toFixed(2)}</strong></td>
              <td>
                <select class="form-control" style="padding:4px 8px;font-size:0.82rem;" onchange="updateOnlineOrderStatus('${o.id}', this.value)">
                  ${["Pending","Confirmed","Near by Pickup","Pickup Done","On the Way","Near by Location","Out for Delivery","Delivered","Cancelled"].map(st => `<option value="${st}" ${liveStatus===st?"selected":""}>${st}</option>`).join("")}
                </select>${cancelNote}
              </td>
              <td style="white-space:nowrap;">
                <a href="https://wa.me/${String(o.buyerPhone||"").replace(/\D/g,"")}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="padding:4px 8px;">💬</a>
              </td>
            `;
            tbody.appendChild(tr);
          });
        }
      }

      // Subscriptions Panel
      const subTbody = document.getElementById("onlineSubsTbody");
      if (subTbody) {
        const today = new Date().toISOString().slice(0, 10);
        const activeSubs = subs.filter(s => s.status !== "Cancelled");
        const badge = document.getElementById("subDispatchSummaryBadge");
        if (badge) badge.innerText = `${activeSubs.length} Subscriptions`;
        subTbody.innerHTML = "";
        if (activeSubs.length === 0) {
          subTbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#64748b;padding:20px;">No subscriptions yet.</td></tr>';
        } else {
          activeSubs.forEach(s => {
            let paused = [];
            try { paused = typeof s.pausedDatesJson === "string" ? JSON.parse(s.pausedDatesJson) : (s.pausedDatesJson || []); } catch (e) {}
            const isPausedToday = paused.includes(today);
            const gpsBtn = s.gpsLink ? `<a href="${s.gpsLink}" target="_blank" rel="noopener noreferrer">📍 Map</a>` : "";
            const tr = document.createElement("tr");
            tr.innerHTML = `
              <td><strong>${s.id}</strong></td>
              <td><strong>${s.buyerName}</strong><br><small>${s.buyerPhone}</small></td>
              <td>${s.productName} (${s.unit || ""}) x <strong>${s.qty}</strong></td>
              <td>${s.frequency || "Daily"}<br><small>${s.slot || ""}</small></td>
              <td><small>${s.address || "-"}</small> ${gpsBtn}</td>
              <td><span class="status-pill ${isPausedToday ? "st-pending" : "st-delivered"}">${isPausedToday ? "Paused Today" : "Deliver Today"}</span></td>
              <td><button class="btn btn-outline btn-sm" onclick="toggleSubscriptionStatus('${s.id}')">${s.status === "Paused" ? "Resume" : "Pause"}</button></td>
            `;
            subTbody.appendChild(tr);
          });
        }
      }

      if (typeof renderRiderCashDepositsPanel === "function") {
        renderRiderCashDepositsPanel(data);
      }

      // Buyers & Khata Panel
      const buyerTbody = document.getElementById("onlineBuyersTbody");
      if (buyerTbody) {
        buyerTbody.innerHTML = "";
        if (buyers.length === 0) {
          buyerTbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#64748b;padding:20px;">No registered buyers yet.</td></tr>';
        } else {
          buyers.forEach(b => {
            const khataOrders = orders.filter(o => String(o.buyerId) === String(b.id) && String(o.paymentMode).includes("Khata") && o.status !== "Cancelled");
            const billed = khataOrders.reduce((sum, o) => sum + (parseFloat(o.total) || 0), 0);
            const paid = parseFloat(b.khataPaid) || 0;
            const bal = billed - paid;
            const tr = document.createElement("tr");
            tr.innerHTML = `
              <td><strong>${b.id}</strong></td>
              <td><strong>${b.name}</strong><br><small>${b.phone}</small></td>
              <td>
                <input type="checkbox" style="width:18px;height:18px;cursor:pointer;" ${String(b.allowKhata)==="true"?"checked":""} onchange="toggleBuyerKhata('${b.id}', this.checked)">
              </td>
              <td>₹${billed.toFixed(2)}</td>
              <td style="color:var(--primary);">₹${paid.toFixed(2)}</td>
              <td style="color:${bal>0?'var(--danger)':'var(--secondary)'};font-weight:700;">₹${bal.toFixed(2)}</td>
              <td style="white-space:nowrap;">
                <input type="number" step="0.01" min="1" id="khataPay_${b.id}" class="form-control" style="width:95px;display:inline-block;padding:4px 8px;" placeholder="₹ Amt">
                <button type="button" class="btn btn-primary btn-sm" onclick="recordBuyerKhataPayment('${b.id}')">Save</button>
              </td>
            `;
            buyerTbody.appendChild(tr);
          });
        }
      }
    }

    function updateOnlineOrderStatus(orderId, selectedStatus) {
      const data = getAppData();
      const idx = (data.onlineOrders || []).findIndex(o => String(o.id) === String(orderId));
      if (idx !== -1) {
        const liveStages = ["Near by Pickup", "Pickup Done", "On the Way", "Near by Location"];
        const ord = data.onlineOrders[idx];
        let colR = selectedStatus;
        let colW = ord.deliveryStage || "";
        if (liveStages.includes(selectedStatus)) {
          colR = "Out for Delivery";
          colW = selectedStatus;
        } else if (selectedStatus === "Delivered") {
          colR = "Delivered";
          colW = "Delivered";
        } else if (selectedStatus === "Cancelled") {
          colR = "Cancelled";
          colW = "Not Received";
        } else if (selectedStatus === "Pending" || selectedStatus === "Confirmed") {
          colW = "";
        }
        ord.status = colR;
        ord.deliveryStage = colW;
        saveAppData(data);
        renderOnlineOrdersTab();
        showToast(`✓ OK, Successfully! Order ${orderId} → ${selectedStatus}`, "✅");
        const cfg = getSyncConfig();
        if (cfg && cfg.enabled && cfg.url) {
          fetch(cfg.url, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "updateOrderStatus",
              orderId: orderId,
              status: colR,
              deliveryStage: colW
            })
          }).catch(() => {});
        }
      }
    }

    function toggleSubscriptionStatus(subId) {
      const data = getAppData();
      const idx = (data.subscriptions || []).findIndex(s => String(s.id) === String(subId));
      if (idx !== -1) {
        data.subscriptions[idx].status = data.subscriptions[idx].status === "Paused" ? "Active" : "Paused";
        saveAppData(data);
        renderOnlineOrdersTab();
      }
    }

    function toggleBuyerKhata(buyerId, allowed) {
      const data = getAppData();
      const idx = (data.buyers || []).findIndex(b => String(b.id) === String(buyerId));
      if (idx !== -1) {
        data.buyers[idx].allowKhata = allowed ? "true" : "false";
        saveAppData(data);
        showToast(`Monthly Khata ${allowed ? "Enabled" : "Disabled"}`, "📒");
      }
    }

    function recordBuyerKhataPayment(buyerId) {
      const inp = document.getElementById(`khataPay_${buyerId}`);
      const amt = parseFloat(inp?.value || "0");
      if (isNaN(amt) || amt <= 0) return;
      const data = getAppData();
      const idx = (data.buyers || []).findIndex(b => String(b.id) === String(buyerId));
      if (idx !== -1) {
        data.buyers[idx].khataPaid = (parseFloat(data.buyers[idx].khataPaid) || 0) + amt;
        saveAppData(data);
        renderOnlineOrdersTab();
        showToast(`Khata payment ₹${amt.toFixed(2)} recorded!`, "💰");
      }
    }

    // --- ACCOUNTS & JOURNAL MODULE ---
    const DEFAULT_LEDGER_HEADS = [
      { id: "ACC-CASH", name: "Cash in Hand", group: "Assets", accountType: "Cash", openingBalance: 0, accountNo: "" },
      { id: "ACC-BANK1", name: "SBI Dairy Current A/c", group: "Assets", accountType: "Bank", openingBalance: 0, accountNo: "SBI-3049" },
      { id: "ACC-WAL1", name: "PhonePe / UPI Wallet", group: "Assets", accountType: "Wallet", openingBalance: 0, accountNo: "dairy@ybl" },
      { id: "LH-FEED", name: "Cattle Feed & Fodder", group: "Expenses", accountType: "Ledger", openingBalance: 0, accountNo: "" },
      { id: "LH-PETROL", name: "Delivery Petrol & Transport", group: "Expenses", accountType: "Ledger", openingBalance: 0, accountNo: "" },
      { id: "LH-SALARY", name: "Staff Salary", group: "Expenses", accountType: "Ledger", openingBalance: 0, accountNo: "" },
      { id: "LH-ELEC", name: "Electricity & Chiller", group: "Expenses", accountType: "Ledger", openingBalance: 0, accountNo: "" },
      { id: "LH-SALES", name: "Dairy Counter & Online Sales", group: "Income", accountType: "Ledger", openingBalance: 0, accountNo: "" },
      { id: "LH-OTHERINC", name: "Other Dairy Income", group: "Income", accountType: "Ledger", openingBalance: 0, accountNo: "" },
      { id: "LH-LOAN", name: "Dairy Working Capital Loan", group: "Liabilities", accountType: "Ledger", openingBalance: 0, accountNo: "" },
      { id: "LH-SNDBT", name: "Sundry Debtors", group: "Assets", accountType: "Current Assets", openingBalance: 0, accountNo: "", parentLedgerId: "-" },
      { id: "LH-COD-RECV", name: "COD Collection Receivables", group: "Assets", accountType: "Current Assets", openingBalance: 0, accountNo: "EMP", parentLedgerId: "LH-SNDBT" },
      { id: "LH-CREDIT-REC", name: "Credit Buyer Recovery", group: "Assets", accountType: "Current Assets", openingBalance: 0, accountNo: "In-house C Sales", parentLedgerId: "LH-SNDBT" }
    ];

    function getLedgerHeads() {
      const s = safeGetStorage("dairy_erp_ledger_heads");
      if (!s) {
        safeSetStorage("dairy_erp_ledger_heads", JSON.stringify(DEFAULT_LEDGER_HEADS));
        return JSON.parse(JSON.stringify(DEFAULT_LEDGER_HEADS));
      }
      try {
        const arr = JSON.parse(s);
        if (Array.isArray(arr) && arr.length > 0) {
          if (!arr.some(h => h && h.id === "LH-SNDBT")) arr.push({ id: "LH-SNDBT", name: "Sundry Debtors", group: "Assets", accountType: "Current Assets", openingBalance: 0, accountNo: "", parentLedgerId: "-" });
          if (!arr.some(h => h && h.id === "LH-COD-RECV")) arr.push({ id: "LH-COD-RECV", name: "COD Collection Receivables", group: "Assets", accountType: "Current Assets", openingBalance: 0, accountNo: "EMP", parentLedgerId: "LH-SNDBT" });
          const credHead = arr.find(h => h && h.id === "LH-CREDIT-REC");
          if (!credHead) {
            arr.push({ id: "LH-CREDIT-REC", name: "Credit Buyer Recovery", group: "Assets", accountType: "Current Assets", openingBalance: 0, accountNo: "In-house C Sales", parentLedgerId: "LH-SNDBT" });
          } else {
            // V31.26.0: Keep LH-CREDIT-REC under Sundry Debtors (Assets / Current Assets) for zero double-count
            credHead.group = "Assets";
            credHead.accountType = "Current Assets";
            if (!credHead.parentLedgerId || credHead.parentLedgerId === "-") credHead.parentLedgerId = "LH-SNDBT";
          }
          return arr;
        }
        return JSON.parse(JSON.stringify(DEFAULT_LEDGER_HEADS));
      } catch (e) { return JSON.parse(JSON.stringify(DEFAULT_LEDGER_HEADS)); }
    }
    function saveLedgerHeads(list) {
      safeSetStorage("dairy_erp_ledger_heads", JSON.stringify(list));
      triggerAutoSync(getAppData());
    }

    function getJournalEntries() {
      const s = safeGetStorage("dairy_erp_journal_entries");
      if (!s) return [];
      try { const arr = JSON.parse(s); return Array.isArray(arr) ? arr : []; } catch (e) { return []; }
    }
    function saveJournalEntries(list) {
      safeSetStorage("dairy_erp_journal_entries", JSON.stringify(list));
      triggerAutoSync(getAppData());
    }

    let activeAccSubTab = "vouchers";
    function setAccountsSubTab(tab) {
      activeAccSubTab = tab;
      document.querySelectorAll("#tab-accounts .sub-tab-btn").forEach((b, i) => {
        const keys = ["vouchers", "wallets", "ledgers"];
        b.classList.toggle("active", keys[i] === tab);
      });
      document.getElementById("accVouchersPanel").style.display = tab === "vouchers" ? "block" : "none";
      document.getElementById("accWalletsPanel").style.display = tab === "wallets" ? "block" : "none";
      document.getElementById("accLedgersPanel").style.display = tab === "ledgers" ? "block" : "none";
      renderAccountsTab();
    }

    // V31.26.0: Self-healing filter that hides legacy ONLINE-ORD-xxxx (AUTO-xxxx) duplicates whenever a COD order already has JE-COD- / COD-DELIV- or is a COD order
    function filterOutLegacyCodDuplicateJes(entries) {
      const list = Array.isArray(entries) ? entries : [];
      const codOrderIds = new Set();
      list.forEach(e => {
        if (!e) return;
        const aRef = String(e.autoRef || "").trim();
        const idStr = String(e.id || "").trim();
        if (aRef.startsWith("COD-DELIV-")) codOrderIds.add(aRef.slice("COD-DELIV-".length));
        if (idStr.startsWith("JE-COD-")) codOrderIds.add(idStr.slice("JE-COD-".length));
      });
      if (typeof getAppData === "function") {
        const appData = getAppData() || {};
        (appData.onlineOrders || []).forEach(o => {
          if (!o || !o.id) return;
          const pm = String(o.paymentMode || o.paymentMethod || "").toLowerCase();
          if (pm.includes("cod") || pm.includes("cash on delivery")) {
            codOrderIds.add(String(o.id).trim());
          }
        });
      }
      if (codOrderIds.size === 0) return list;
      return list.filter(e => {
        if (!e) return false;
        const aRef = String(e.autoRef || "").trim();
        if (aRef.startsWith("ONLINE-")) {
          const oid = aRef.slice("ONLINE-".length).trim();
          if (codOrderIds.has(oid)) return false;
        }
        // Also catch legacy AUTO-xxxx where narration mentions "Online Order ORD-xxxxx" for a COD order
        const vch = String(e.voucherNo || "").trim();
        if (vch.startsWith("AUTO-") && String(e.accountId || "") === "ACC-CASH") {
          const m = String(e.narration || "").match(/ORD-[A-Za-z0-9-]+/);
          if (m && codOrderIds.has(m[0])) return false;
        }
        return true;
      });
    }

    function isTrueIncomeReceiptEntry(e) {
      if (!e || e.type !== "Receipt") return false;
      const aRef = String(e.autoRef || "");
      if (e.ledgerId === "LH-SALES" && (aRef.startsWith("INHOUSE-") || aRef.startsWith("ONLINE-") || aRef.startsWith("COD-DELIV-"))) return false;
      if (e.ledgerId === "LH-CREDIT-REC" || e.accountId === "LH-CREDIT-REC" || e.accountId === "LH-COD-RECV") return false;
      return true;
    }

    function isDebitNormalGroup(headObj) {
      if (!headObj) return true;
      const g = String(headObj.group || "").toLowerCase();
      const t = String(headObj.accountType || "").toLowerCase();
      if (t === "cash" || t === "bank" || t === "wallet") return true;
      if (g.includes("asset") || g.includes("expense") || g.includes("loss")) return true;
      return false; // Liabilities, Equity/Capital, Income/Revenue are Credit-normal
    }

    function postLedgerLeg(balances, headMap, ledgerId, side, amt) {
      if (balances[ledgerId] === undefined) return;
      const debitNormal = isDebitNormalGroup(headMap[ledgerId]);
      if (debitNormal) {
        balances[ledgerId] += (side === "DR" ? amt : -amt);
      } else {
        balances[ledgerId] += (side === "CR" ? amt : -amt);
      }
    }

    function computeProductSaleDue(sale) {
      const pm = String((sale && sale.payment) || "").toLowerCase();
      const isCredit = pm.includes("credit") || pm.includes("khata") || pm.includes("उधार");
      return isCredit ? Number((parseFloat(sale.total) || 0).toFixed(2)) : 0;
    }

    function computeOnlineOrderDue(ord) {
      const st = String((ord && ord.status) || "");
      if (st === "Cancelled") return 0;
      const pm = String((ord && ord.paymentMode) || "").toLowerCase();
      const isCod = pm.includes("cod") || pm.includes("cash");
      const isKhata = pm.includes("khata") || pm.includes("credit");
      const codPaid = String((ord && ord.codCollected) || "").toLowerCase() === "true";
      if (isCod && st === "Delivered" && codPaid) return 0;
      if (isCod || isKhata) return Number((parseFloat(ord.total) || 0).toFixed(2));
      return 0;
    }

    function computeAccountBalances() {
      const heads = getLedgerHeads();
      const entries = filterOutLegacyCodDuplicateJes(getJournalEntries());
      const balances = {};
      const headMap = {};
      heads.forEach(h => {
        balances[h.id] = parseFloat(h.openingBalance) || 0;
        headMap[h.id] = h;
      });
      // DEALER Double-Entry Rules: every voucher posts equal DR and CR legs
      entries.forEach(e => {
        const amt = parseFloat(e.amount) || 0;
        if (amt === 0) return;
        const aRef = String(e.autoRef || "");
        const skipLhSalesAuto = (e.ledgerId === "LH-SALES" && (aRef.startsWith("INHOUSE-") || aRef.startsWith("ONLINE-") || aRef.startsWith("COD-DELIV-")));
        if (e.type === "Expense" || e.type === "Contra") {
          if (!skipLhSalesAuto) postLedgerLeg(balances, headMap, e.ledgerId, "DR", amt);
          postLedgerLeg(balances, headMap, e.accountId, "CR", amt);
        } else if (e.type === "Receipt") {
          postLedgerLeg(balances, headMap, e.accountId, "DR", amt);
          if (!skipLhSalesAuto) postLedgerLeg(balances, headMap, e.ledgerId, "CR", amt);
        }
      });
      if (balances["LH-SALES"] !== undefined && typeof getAppData === "function") {
        const appData = getAppData() || {};
        const inhouseSum = (appData.productSales || []).reduce((s, ps) => s + (parseFloat(ps && ps.total) || 0), 0);
        const deliveredOnlineSum = (appData.onlineOrders || [])
          .filter(o => o && String(o.status || "") === "Delivered")
          .reduce((s, o) => s + (parseFloat(o.total) || 0), 0);
        balances["LH-SALES"] += (inhouseSum + deliveredOnlineSum);
      }
      return balances;
    }

    function formatJournalDateIST(val) {
      if (!val) return "-";
      const raw = String(val).trim();
      if (/^\d{4}-\d{2}-\d{2}T/.test(raw)) {
        const dt = new Date(raw);
        if (!isNaN(dt.getTime())) {
          const parts = new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata", day: "2-digit", month: "2-digit", year: "numeric"
          }).formatToParts(dt);
          const dd = (parts.find(p => p.type === "day") || {}).value || "";
          const mm = (parts.find(p => p.type === "month") || {}).value || "";
          const yy = (parts.find(p => p.type === "year") || {}).value || "";
          return dd && mm && yy ? `${dd}-${mm}-${yy}` : raw;
        }
      } else if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
        const p = raw.split("-");
        return `${p[2]}-${p[1]}-${p[0]}`;
      }
      return raw;
    }

    function onVoucherLedgerChange() {
      const ledId = document.getElementById("vLedger")?.value || "";
      const grp = document.getElementById("vStaffGroup");
      const sel = document.getElementById("vStaffSelect");
      if (!grp || !sel) return;
      const appData = typeof getAppData === "function" ? getAppData() : {};
      const staff = Array.isArray(appData.staffDirectory) ? appData.staffDirectory : [];
      const linked = staff.filter(s => {
        const pId = String(s.parentLedgerId || (ledId === "LH-SALARY" ? "LH-SALARY" : "")).trim();
        return ledId && pId === ledId;
      });
      if (linked.length > 0 && document.getElementById("vType")?.value !== "Contra") {
        sel.innerHTML = '<option value="">-- Select Staff (Optional) --</option>' +
          linked.map(s => `<option value="${s.id}" data-name="${String(s.name || "").replace(/"/g, "&quot;")}">${s.id} • ${s.name}${s.role ? " (" + s.role + ")" : ""}</option>`).join("");
        grp.style.display = "";
      } else {
        sel.innerHTML = "";
        grp.style.display = "none";
      }
    }

    function onVoucherStaffChange() {
      const sel = document.getElementById("vStaffSelect");
      const partyEl = document.getElementById("vParty");
      if (!sel || !partyEl) return;
      const sid = sel.value;
      if (!sid) return;
      const opt = sel.options[sel.selectedIndex];
      const name = opt ? (opt.getAttribute("data-name") || "") : "";
      partyEl.value = name ? `${sid} • ${name}` : sid;
    }

    function populateVoucherDropdowns() {
      const heads = getLedgerHeads();
      const type = document.getElementById("vType")?.value || "Expense";
      const ledSel = document.getElementById("vLedger");
      const accSel = document.getElementById("vAccount");
      const ledLbl = document.getElementById("vLedgerLabel");
      const accLbl = document.getElementById("vAccountLabel");
      if (!ledSel || !accSel) return;

      const payAccounts = heads.filter(h => h.accountType === "Cash" || h.accountType === "Bank" || h.accountType === "Wallet");
      const ledgers = heads.filter(h => h.accountType === "Ledger" || !h.accountType);

      accSel.innerHTML = payAccounts.map(a => `<option value="${a.id}">${a.name} (${a.accountType})</option>`).join("");
      if (type === "Contra") {
        ledLbl.innerText = "To Account (Deposit Into)";
        accLbl.innerText = "From Account (Transfer Out)";
        ledSel.innerHTML = payAccounts.map(a => `<option value="${a.id}">${a.name} (${a.accountType})</option>`).join("");
      } else {
        ledLbl.innerText = type === "Expense" ? "Expense / Ledger Head (Dr.)" : "Income / Ledger Head (Cr.)";
        accLbl.innerText = type === "Expense" ? "Paid From (Cash/Bank/Wallet Cr.)" : "Received In (Cash/Bank/Wallet Dr.)";
        ledSel.innerHTML = ledgers.map(l => `<option value="${l.id}">${l.name} (${l.group})</option>`).join("");
      }
      onVoucherLedgerChange();
    }

    function renderAccountsTab() {
      const heads = getLedgerHeads();
      const entries = getJournalEntries();
      const balances = computeAccountBalances();
      const today = new Date().toISOString().slice(0, 10);
      const vDateEl = document.getElementById("vDate");
      if (vDateEl && !vDateEl.value) vDateEl.value = today;

      populateVoucherDropdowns();

      // Top Balance Cards for Cash / Bank / Wallet
      const grid = document.getElementById("accountBalancesGrid");
      if (grid) {
        const payAccounts = heads.filter(h => h.accountType === "Cash" || h.accountType === "Bank" || h.accountType === "Wallet");
        grid.innerHTML = payAccounts.map(a => `
          <div class="kpi-card" style="--card-accent: ${a.accountType==='Cash'?'#10b981':(a.accountType==='Bank'?'#3b82f6':'#8b5cf6')};">
            <div class="kpi-label">${a.accountType}: ${a.name}</div>
            <div class="kpi-val">₹${(balances[a.id] || 0).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2})}</div>
            <div class="kpi-sub">${a.accountNo || "Live Closing Balance"}</div>
          </div>
        `).join("");
      }

      // Journal Table
      const q = (document.getElementById("searchVoucherInput")?.value || "").toLowerCase();
      const jTbody = document.getElementById("journalEntriesTbody");
      if (jTbody) {
        const filtered = entries.filter(e =>
          (e.ledgerName || "").toLowerCase().includes(q) ||
          (e.accountName || "").toLowerCase().includes(q) ||
          (e.party || "").toLowerCase().includes(q) ||
          (e.narration || "").toLowerCase().includes(q)
        );
        jTbody.innerHTML = filtered.length === 0
          ? '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:20px;">No journal entries yet.</td></tr>'
          : filtered.map(e => `
            <tr>
              <td>${formatJournalDateIST(e.date)}</td>
              <td><strong>${e.voucherNo}</strong></td>
              <td><span class="badge ${e.type==='Expense'?'badge-red':(e.type==='Receipt'?'badge-green':'badge-blue')}">${e.type}</span></td>
              <td><strong>${e.ledgerName}</strong></td>
              <td>${e.accountName}</td>
              <td><strong style="color:${e.type==='Expense'?'var(--danger)':'var(--secondary)'};">₹${parseFloat(e.amount).toFixed(2)}</strong></td>
              <td><small>${e.party || "-"} ${e.narration ? "• " + e.narration : ""}</small></td>
              <td style="white-space:nowrap;">
                <button type="button" class="btn btn-outline btn-sm" style="padding:4px 8px;" onclick="editJournalEntry('${e.id}')">✏️</button>
                <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);padding:4px 8px;" onclick="deleteJournalEntry('${e.id}')">🗑️</button>
              </td>
            </tr>
          `).join("");
      }

      // Cash/Bank/Wallet Master Table
      const wTbody = document.getElementById("accountsMasterTbody");
      if (wTbody) {
        const payAccounts = heads.filter(h => h.accountType === "Cash" || h.accountType === "Bank" || h.accountType === "Wallet");
        wTbody.innerHTML = payAccounts.map(a => `
          <tr>
            <td><strong>${a.name}</strong></td>
            <td><span class="badge badge-blue">${a.accountType}</span></td>
            <td>${a.accountNo || "-"}</td>
            <td>₹${parseFloat(a.openingBalance || 0).toFixed(2)}</td>
            <td><strong style="color:var(--secondary);">₹${(balances[a.id] || 0).toFixed(2)}</strong></td>
            <td style="white-space:nowrap;">
              <button type="button" class="btn btn-outline btn-sm" style="padding:4px 8px;" onclick="editAccountMaster('${a.id}')">✏️</button>
              <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);padding:4px 8px;" onclick="deleteLedgerHead('${a.id}')">🗑️</button>
            </td>
          </tr>
        `).join("");
      }

      // Ledger Heads Table
      const lTbody = document.getElementById("ledgerHeadsTbody");
      if (lTbody) {
        const ledgers = heads.filter(h => h.accountType === "Ledger" || !h.accountType);
        lTbody.innerHTML = ledgers.map(l => `
          <tr>
            <td><strong>${l.name}</strong></td>
            <td><span class="badge badge-blue">${l.group}</span></td>
            <td>₹${parseFloat(l.openingBalance || 0).toFixed(2)}</td>
            <td><strong>₹${(balances[l.id] || 0).toFixed(2)}</strong></td>
            <td style="white-space:nowrap;">
              <button type="button" class="btn btn-outline btn-sm" style="padding:4px 8px;" onclick="editLedgerHead('${l.id}')">✏️</button>
              <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);padding:4px 8px;" onclick="deleteLedgerHead('${l.id}')">🗑️</button>
            </td>
          </tr>
        `).join("");
      }
    }

    function handleSaveJournalEntry(e) {
      e.preventDefault();
      const editId = document.getElementById("editVoucherId").value.trim();
      const date = document.getElementById("vDate").value;
      const type = document.getElementById("vType").value;
      const ledgerId = document.getElementById("vLedger").value;
      const accountId = document.getElementById("vAccount").value;
      const amount = parseFloat(document.getElementById("vAmount").value) || 0;
      const party = document.getElementById("vParty").value.trim();
      const narration = document.getElementById("vNarration").value.trim();
      const staffId = document.getElementById("vStaffSelect")?.value || "";
      if (amount <= 0) return;

      const heads = getLedgerHeads();
      const ledgerObj = heads.find(h => h.id === ledgerId) || { name: ledgerId };
      const accObj = heads.find(h => h.id === accountId) || { name: accountId };
      const entries = getJournalEntries();

      if (editId) {
        const idx = entries.findIndex(x => x.id === editId);
        if (idx !== -1) {
          entries[idx] = { ...entries[idx], date, type, ledgerId, ledgerName: ledgerObj.name, accountId, accountName: accObj.name, amount, party, narration, staffId };
        }
        cancelVoucherEdit();
        showToast("Journal entry updated!", "✏️");
      } else {
        entries.unshift({
          id: "JE-" + Date.now(),
          date,
          voucherNo: "V-" + (entries.length + 101),
          type,
          ledgerId,
          ledgerName: ledgerObj.name,
          accountId,
          accountName: accObj.name,
          amount,
          party,
          narration,
          staffId
        });
        document.getElementById("vAmount").value = "";
        document.getElementById("vParty").value = "";
        document.getElementById("vNarration").value = "";
        showToast("Journal entry saved!", "📒");
      }
      saveJournalEntries(entries);
      renderAccountsTab();
    }

    function editJournalEntry(id) {
      const e = getJournalEntries().find(x => x.id === id);
      if (!e) return;
      document.getElementById("editVoucherId").value = e.id;
      document.getElementById("vDate").value = e.date;
      document.getElementById("vType").value = e.type;
      populateVoucherDropdowns();
      document.getElementById("vLedger").value = e.ledgerId;
      onVoucherLedgerChange();
      if (document.getElementById("vStaffSelect") && e.staffId) {
        document.getElementById("vStaffSelect").value = e.staffId;
      }
      document.getElementById("vAccount").value = e.accountId;
      document.getElementById("vAmount").value = e.amount;
      document.getElementById("vParty").value = e.party || "";
      document.getElementById("vNarration").value = e.narration || "";
      document.getElementById("voucherFormTitle").innerText = "Edit Journal Entry (" + e.voucherNo + ")";
      document.getElementById("saveVoucherBtn").innerText = "💾 Update Entry";
      document.getElementById("cancelVoucherEditBtn").style.display = "inline-flex";
    }

    function cancelVoucherEdit() {
      document.getElementById("journalVoucherForm").reset();
      document.getElementById("editVoucherId").value = "";
      document.getElementById("voucherFormTitle").innerText = "New Journal Entry (Expense Dr. / Receipt Cr. / Contra)";
      document.getElementById("saveVoucherBtn").innerText = "💾 Save Journal Entry";
      document.getElementById("cancelVoucherEditBtn").style.display = "none";
    }

    async function deleteJournalEntry(id) {
      if (await showConfirmModal("Delete this journal entry?")) {
        saveJournalEntries(getJournalEntries().filter(x => x.id !== id));
        renderAccountsTab();
        showToast("Journal entry deleted", "🗑️");
      }
    }

    function handleSaveAccountMaster(e) {
      e.preventDefault();
      const editId = document.getElementById("editAccountMasterId").value.trim();
      const name = document.getElementById("accMasterName").value.trim();
      const accountType = document.getElementById("accMasterType").value;
      const accountNo = document.getElementById("accMasterNo").value.trim();
      const openingBalance = parseFloat(document.getElementById("accMasterOpening").value) || 0;
      const heads = getLedgerHeads();
      if (editId) {
        const idx = heads.findIndex(h => h.id === editId);
        if (idx !== -1) heads[idx] = { ...heads[idx], name, accountType, accountNo, openingBalance, group: "Assets" };
        cancelAccountMasterEdit();
      } else {
        heads.push({ id: "ACC-" + Date.now().toString().slice(-4), name, group: "Assets", accountType, openingBalance, accountNo });
        document.getElementById("walletAccountForm").reset();
      }
      saveLedgerHeads(heads);
      renderAccountsTab();
      showToast("Account saved!", "🏦");
    }

    function editAccountMaster(id) {
      const a = getLedgerHeads().find(h => h.id === id);
      if (!a) return;
      document.getElementById("editAccountMasterId").value = a.id;
      document.getElementById("accMasterName").value = a.name;
      document.getElementById("accMasterType").value = a.accountType;
      document.getElementById("accMasterNo").value = a.accountNo || "";
      document.getElementById("accMasterOpening").value = a.openingBalance || 0;
      document.getElementById("saveAccountMasterBtn").innerText = "💾 Update Account";
      document.getElementById("cancelAccountMasterBtn").style.display = "inline-flex";
    }

    function cancelAccountMasterEdit() {
      document.getElementById("walletAccountForm").reset();
      document.getElementById("editAccountMasterId").value = "";
      document.getElementById("saveAccountMasterBtn").innerText = "💾 Save Account";
      document.getElementById("cancelAccountMasterBtn").style.display = "none";
    }

    function handleSaveLedgerHead(e) {
      e.preventDefault();
      const editId = document.getElementById("editLedgerHeadId").value.trim();
      const name = document.getElementById("lhName").value.trim();
      const group = document.getElementById("lhGroup").value;
      const openingBalance = parseFloat(document.getElementById("lhOpening").value) || 0;
      const heads = getLedgerHeads();
      if (editId) {
        const idx = heads.findIndex(h => h.id === editId);
        if (idx !== -1) {
          const prevLh = heads[idx] || {};
          const nowIstLh = getNowISTString();
          heads[idx] = {
            ...prevLh,
            name, group, openingBalance,
            parentLedgerId: prevLh.parentLedgerId || "-",
            isDefault: prevLh.isDefault || "FALSE",
            createdAt: prevLh.createdAt || nowIstLh,
            updatedAt: nowIstLh
          };
        }
        cancelLedgerHeadEdit();
      } else {
        const nowIstLhNew = getNowISTString();
        heads.push({
          id: "LH-" + Date.now().toString().slice(-4),
          name, group, accountType: "Ledger", openingBalance, accountNo: "",
          parentLedgerId: "-",
          isDefault: "FALSE",
          closingBalance: openingBalance,
          createdAt: nowIstLhNew,
          updatedAt: nowIstLhNew
        });
        document.getElementById("ledgerHeadForm").reset();
      }
      saveLedgerHeads(heads);
      renderAccountsTab();
      showToast("Ledger Head saved!", "📚");
    }

    function editLedgerHead(id) {
      const l = getLedgerHeads().find(h => h.id === id);
      if (!l) return;
      document.getElementById("editLedgerHeadId").value = l.id;
      document.getElementById("lhName").value = l.name;
      document.getElementById("lhGroup").value = l.group;
      document.getElementById("lhOpening").value = l.openingBalance || 0;
      document.getElementById("saveLedgerHeadBtn").innerText = "💾 Update Ledger Head";
      document.getElementById("cancelLedgerHeadBtn").style.display = "inline-flex";
    }

    function cancelLedgerHeadEdit() {
      document.getElementById("ledgerHeadForm").reset();
      document.getElementById("editLedgerHeadId").value = "";
      document.getElementById("saveLedgerHeadBtn").innerText = "💾 Save Ledger Head";
      document.getElementById("cancelLedgerHeadBtn").style.display = "none";
    }

    async function deleteLedgerHead(id) {
      const target = getLedgerHeads().find(h => h.id === id);
      if (target && (target.isDefault === true || String(target.isDefault || "").toUpperCase() === "TRUE")) {
        showToast(`"${target.name}" ek Default system ledger hai — ise delete nahi kar sakte.`, "🔒");
        return;
      }
      if (await showConfirmModal("Delete this ledger / account?")) {
        saveLedgerHeads(getLedgerHeads().filter(h => h.id !== id));
        renderAccountsTab();
        showToast("Deleted", "🗑️");
      }
    }

    // --- 5 MODULE-WISE REPORTS ---
    let activeReportModule = "all";
    function setReportModule(mod) {
      activeReportModule = mod;
      document.querySelectorAll("#reportModuleTabs .sub-tab-btn").forEach((b, i) => {
        const keys = ["all", "milk", "inhouse", "online", "accounts"];
        b.classList.toggle("active", keys[i] === mod);
      });
      generatePeriodicReports();
    }

    const _origGenReports = generatePeriodicReports;
    generatePeriodicReports = function() {
      _origGenReports();
      const mainKpi = document.getElementById("repMainKpiGrid");
      const mainTbl = document.getElementById("repMainTablesGrid");
      if (mainKpi) mainKpi.style.display = (activeReportModule === "online" || activeReportModule === "accounts") ? "none" : "grid";
      if (mainTbl) mainTbl.style.display = (activeReportModule === "online" || activeReportModule === "accounts") ? "none" : "grid";

      const extraPanel = document.getElementById("repExtraModulePanel");
      if (!extraPanel) return;
      const data = getAppData();
      const periodDays = document.getElementById("reportPeriodSelect").value;
      const cutoffDate = new Date();
      if (periodDays !== "all") cutoffDate.setDate(cutoffDate.getDate() - parseInt(periodDays));
      else cutoffDate.setTime(0);
      const cutoffISO = cutoffDate.toISOString().slice(0, 10);

      const onlineOrders = (data.onlineOrders || []).filter(o => (o.date || "") >= cutoffISO);
      const deliveredOnline = onlineOrders.filter(o => o.status === "Delivered");
      const onlineRev = deliveredOnline.reduce((s, o) => s + (parseFloat(o.total) || 0), 0);
      const entries = getJournalEntries().filter(e => (e.date || "") >= cutoffISO);
      const journalExp = entries.filter(e => e.type === "Expense").reduce((s, e) => s + (parseFloat(e.amount) || 0), 0);
      const journalRec = entries.filter(isTrueIncomeReceiptEntry).reduce((s, e) => s + (parseFloat(e.amount) || 0), 0);

      if (activeReportModule === "online") {
        extraPanel.style.display = "block";
        extraPanel.innerHTML = `
          <div class="card">
            <div class="card-header"><h3><span>🛒</span> <span>Module 3: Online Portal &amp; Subscription Breakdown</span></h3></div>
            <div class="card-body">
              <div class="kpi-grid">
                <div class="kpi-card"><div class="kpi-label">Total Online Orders</div><div class="kpi-val">${onlineOrders.length}</div></div>
                <div class="kpi-card" style="--card-accent:#10b981;"><div class="kpi-label">Delivered Revenue</div><div class="kpi-val">₹${onlineRev.toFixed(2)}</div></div>
                <div class="kpi-card" style="--card-accent:#f59e0b;"><div class="kpi-label">Pending / Active Orders</div><div class="kpi-val">${onlineOrders.filter(o=>o.status!=="Delivered"&&o.status!=="Cancelled").length}</div></div>
                <div class="kpi-card" style="--card-accent:#8b5cf6;"><div class="kpi-label">Active Subscriptions</div><div class="kpi-val">${(data.subscriptions||[]).filter(s=>s.status!=="Cancelled").length}</div></div>
              </div>
            </div>
          </div>`;
      } else if (activeReportModule === "accounts") {
        const balances = computeAccountBalances();
        const heads = getLedgerHeads();
        extraPanel.style.display = "block";
        extraPanel.innerHTML = `
          <div class="card">
            <div class="card-header"><h3><span>📒</span> <span>Module 4: Accounts, Cash/Bank/Wallet &amp; Group Summary</span></h3></div>
            <div class="card-body">
              <div class="kpi-grid">
                <div class="kpi-card" style="--card-accent:#ef4444;"><div class="kpi-label">Journal Expenses (Dr.)</div><div class="kpi-val">₹${journalExp.toFixed(2)}</div></div>
                <div class="kpi-card" style="--card-accent:#10b981;"><div class="kpi-label">Journal Receipts (Cr.)</div><div class="kpi-val">₹${journalRec.toFixed(2)}</div></div>
              </div>
              <div class="table-responsive">
                <table>
                  <thead><tr><th>Account / Ledger</th><th>Group</th><th>Type</th><th>Balance (₹)</th></tr></thead>
                  <tbody>
                    ${heads.map(h => `<tr><td><strong>${h.name}</strong></td><td>${h.group}</td><td>${h.accountType||"Ledger"}</td><td><strong>₹${(balances[h.id]||0).toFixed(2)}</strong></td></tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </div>`;
      } else if (activeReportModule === "all") {
        extraPanel.style.display = "block";
        const inhouseSales = (data.productSales || []).filter(s => s.date >= cutoffISO).reduce((a, b) => a + (parseFloat(b.total)||0), 0);
        const milkCost = (data.milkCollections || []).filter(c => c.date >= cutoffISO).reduce((a, b) => a + (parseFloat(b.total)||0), 0);
        const combinedNet = (inhouseSales + onlineRev + journalRec) - (milkCost + journalExp);
        extraPanel.innerHTML = `
          <div class="card">
            <div class="card-header"><h3><span>📊</span> <span>Module 5: Combined Business P&amp;L (In-House + Online + Accounts)</span></h3></div>
            <div class="card-body">
              <div class="kpi-grid" style="margin-bottom:0;">
                <div class="kpi-card" style="--card-accent:#10b981;"><div class="kpi-label">In-House + Online Revenue</div><div class="kpi-val">₹${(inhouseSales + onlineRev).toFixed(0)}</div><div class="kpi-sub">In-House: ₹${inhouseSales.toFixed(0)} | Online: ₹${onlineRev.toFixed(0)}</div></div>
                <div class="kpi-card" style="--card-accent:#ef4444;"><div class="kpi-label">Milk Purchase + Journal Exp</div><div class="kpi-val">₹${(milkCost + journalExp).toFixed(0)}</div><div class="kpi-sub">Milk: ₹${milkCost.toFixed(0)} | Exp: ₹${journalExp.toFixed(0)}</div></div>
                <div class="kpi-card" style="--card-accent:#3b82f6;"><div class="kpi-label">Combined Net Profit</div><div class="kpi-val" style="color:${combinedNet>=0?'var(--secondary)':'var(--danger)'};">₹${combinedNet.toFixed(0)}</div></div>
              </div>
            </div>
          </div>`;
      } else {
        extraPanel.style.display = "none";
      }
    };

    
    // --- IN-HOUSE COUNTER MULTI-ITEM CART ---
    let inhouseCart = [];
    function addInhouseCartItem(pidArg = null) {
      const pid = pidArg || document.getElementById("saleProduct").value;
      const data = getAppData();
      const prod = data.products.find(p => p.id === pid);
      if (!prod) {
        showToast(getCurrentLang() === "en" ? "Please select a product first!" : "कृपया पहले उत्पाद चुनें!", "⚠️");
        return;
      }
      const rate = pidArg ? (parseFloat(prod.rate) || 0) : (parseFloat(document.getElementById("saleRate").value) || parseFloat(prod.rate) || 0);
      const qty = pidArg ? 1 : (parseFloat(document.getElementById("saleQty").value) || 1);
      const ex = inhouseCart.find(c => c.productId === prod.id && c.rate === rate);
      if (ex) {
        ex.qty += qty;
      } else {
        inhouseCart.push({
          productId: prod.id,
          name: prod.unit ? `${prod.name} (${prod.unit})` : prod.name,
          rate,
          qty
        });
      }
      renderInhouseCart();
      showToast(`${trData(prod.name)} added to bill!`, "🛒");
    }

    function changeInhouseCartQty(idx, delta) {
      if (!inhouseCart[idx]) return;
      inhouseCart[idx].qty = Math.max(0, parseFloat((inhouseCart[idx].qty + delta).toFixed(2)));
      if (inhouseCart[idx].qty <= 0) inhouseCart.splice(idx, 1);
      renderInhouseCart();
    }

    function removeInhouseCartItem(idx) {
      inhouseCart.splice(idx, 1);
      renderInhouseCart();
    }

    function renderInhouseCart() {
      const box = document.getElementById("inhouseCartBox");
      const tbody = document.getElementById("inhouseCartTbody");
      const countEl = document.getElementById("inhouseCartCount");
      if (!box || !tbody) return;
      if (inhouseCart.length === 0) {
        box.style.display = "none";
        tbody.innerHTML = "";
        calcProductTotal();
        return;
      }
      box.style.display = "block";
      if (countEl) countEl.innerText = inhouseCart.length;
      let sum = 0;
      tbody.innerHTML = inhouseCart.map((c, idx) => {
        const sub = c.rate * c.qty;
        sum += sub;
        return `<tr>
          <td><strong>${trData(c.name)}</strong></td>
          <td>₹${c.rate.toFixed(2)}</td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-sm" style="padding:2px 8px;" onclick="changeInhouseCartQty(${idx}, -1)">-</button>
            <strong style="margin:0 6px;">${c.qty}</strong>
            <button type="button" class="btn btn-outline btn-sm" style="padding:2px 8px;" onclick="changeInhouseCartQty(${idx}, 1)">+</button>
          </td>
          <td><strong style="color:var(--secondary);">₹${sub.toFixed(2)}</strong></td>
          <td><button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);padding:2px 8px;" onclick="removeInhouseCartItem(${idx})">🗑️</button></td>
        </tr>`;
      }).join("");
      document.getElementById("saleTotalDisplay").innerText = `₹${sum.toFixed(2)}`;
    }

    const _origCalcProductTotal = calcProductTotal;
    calcProductTotal = function() {
      if (inhouseCart.length > 0) {
        const sum = inhouseCart.reduce((s, c) => s + (c.rate * c.qty), 0);
        document.getElementById("saleTotalDisplay").innerText = `₹${sum.toFixed(2)}`;
        return sum;
      }
      return _origCalcProductTotal();
    };

    quickSelectProduct = function(pid) {
      addInhouseCartItem(pid);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleProductSaleSubmit = function(e) {
      e.preventDefault();
      const date = document.getElementById("saleDate").value;
      const customer = document.getElementById("saleCustomer").value.trim() || "Walk-in Cash";
      const payment = document.getElementById("salePaymentMode").value;
      const data = getAppData();

      let itemsToRecord = [...inhouseCart];
      if (itemsToRecord.length === 0) {
        const productId = document.getElementById("saleProduct").value;
        const rate = parseFloat(document.getElementById("saleRate").value) || 0;
        const qty = parseFloat(document.getElementById("saleQty").value) || 0;
        const prod = data.products.find(p => p.id === productId);
        if (!prod || qty <= 0) {
          showConfirmModal(getCurrentLang() === "en" ? "Please select a product or add items to the bill cart!" : "कृपया उत्पाद चुनें या बिल कार्ट में आइटम जोड़ें!", true);
          return;
        }
        itemsToRecord = [{
          productId: prod.id,
          name: prod.unit ? `${prod.name} (${prod.unit})` : prod.name,
          rate,
          qty
        }];
      }

      const billNo = "S-" + Math.floor(100 + Math.random() * 900);
      let grandTotal = 0;
      itemsToRecord.forEach((it, idx) => {
        const sub = it.rate * it.qty;
        grandTotal += sub;
        data.productSales.unshift({
          id: itemsToRecord.length > 1 ? `${billNo}-${idx + 1}` : billNo,
          date,
          customer,
          productId: it.productId,
          productName: it.name,
          qty: it.qty,
          rate: it.rate,
          total: sub,
          payment
        });
      });

      saveAppData(data);
      inhouseCart = [];
      renderInhouseCart();
      document.getElementById("saleCustomer").value = "";
      document.getElementById("saleQty").value = "1";
      calcProductTotal();
      renderProductSalesTable();
      showToast(getCurrentLang() === "en" ? `Bill ${billNo} recorded! Total: ₹${grandTotal.toFixed(2)}` : `बिल ${billNo} जनरेट! कुल: ₹${grandTotal.toFixed(2)}`, "🛒");
    };

    function onReportPeriodChange() {
      const v = document.getElementById("reportPeriodSelect").value;
      const isCustom = v === "custom";
      document.getElementById("repCustomFrom").style.display = isCustom ? "inline-block" : "none";
      document.getElementById("repCustomTo").style.display = isCustom ? "inline-block" : "none";
      generatePeriodicReports();
    }

    function getReportDateBounds() {
      const period = document.getElementById("reportPeriodSelect").value;
      const now = new Date();
      const todayStr = now.toISOString().slice(0, 10);
      if (period === "today") return { from: todayStr, to: todayStr, label: "Today (" + todayStr + ")" };
      if (period === "tomorrow") {
        const tm = new Date(now); tm.setDate(tm.getDate() + 1);
        const s = tm.toISOString().slice(0, 10);
        return { from: s, to: s, label: "Tomorrow (" + s + ")" };
      }
      if (period === "yesterday") {
        const yd = new Date(now); yd.setDate(yd.getDate() - 1);
        const s = yd.toISOString().slice(0, 10);
        return { from: s, to: s, label: "Yesterday (" + s + ")" };
      }
      if (period === "custom") {
        const f = document.getElementById("repCustomFrom").value || "1970-01-01";
        const t = document.getElementById("repCustomTo").value || "2099-12-31";
        return { from: f, to: t, label: `${f} to ${t}` };
      }
      if (period === "all") return { from: "1970-01-01", to: "2099-12-31", label: "All Time" };
      const cut = new Date(now);
      cut.setDate(cut.getDate() - parseInt(period));
      return { from: cut.toISOString().slice(0, 10), to: "2099-12-31", label: `Last ${period} Days` };
    }

    setReportModule = function(mod) {
      activeReportModule = mod || "all";
      const keys = ["milk", "inhouse", "online", "accounts", "all"];
      document.querySelectorAll("#reportModuleTabs .sub-tab-btn").forEach((b, i) => {
        b.classList.toggle("active", keys[i] === activeReportModule);
      });
      const modSel = document.getElementById("reportModuleSelect");
      if (modSel && modSel.value !== activeReportModule) modSel.value = activeReportModule;
      generatePeriodicReports();
    };

    generatePeriodicReports = function() {
      const bounds = getReportDateBounds();
      const data = getAppData();
      const inRange = d => {
        const ds = String(d || "").slice(0, 10);
        return ds >= bounds.from && ds <= bounds.to;
      };

      const filteredCollections = (data.milkCollections || []).filter(c => inRange(c.date));
      const filteredSales = (data.productSales || []).filter(s => inRange(s.date));
      const onlineOrders = (data.onlineOrders || []).filter(o => inRange(o.date));
      const deliveredOnline = onlineOrders.filter(o => o.status === "Delivered");
      const onlineRev = deliveredOnline.reduce((s, o) => s + (parseFloat(o.total) || 0), 0);
      const entries = getJournalEntries().filter(e => inRange(e.date));
      const journalExp = entries.filter(e => e.type === "Expense").reduce((s, e) => s + (parseFloat(e.amount) || 0), 0);
      const journalRec = entries.filter(isTrueIncomeReceiptEntry).reduce((s, e) => s + (parseFloat(e.amount) || 0), 0);

      let totalMilk = 0, cowMilk = 0, buffMilk = 0, purchaseCost = 0;
      const memberPurchases = {};
      filteredCollections.forEach(c => {
        totalMilk += c.qty; purchaseCost += c.total;
        if (String(c.milkType).includes("Cow")) cowMilk += c.qty; else buffMilk += c.qty;
        if (!memberPurchases[c.memberId]) memberPurchases[c.memberId] = { qty: 0, amount: 0 };
        memberPurchases[c.memberId].qty += c.qty; memberPurchases[c.memberId].amount += c.total;
      });

      let salesIncome = 0;
      const prodStats = {};
      filteredSales.forEach(s => {
        salesIncome += s.total;
        if (!prodStats[s.productName]) prodStats[s.productName] = { qty: 0, amount: 0 };
        prodStats[s.productName].qty += s.qty; prodStats[s.productName].amount += s.total;
      });

      const avgRate = totalMilk > 0 ? (purchaseCost / totalMilk).toFixed(2) : 0;
      const netCash = salesIncome - purchaseCost;

      document.getElementById("repTotalLiters").innerText = `${totalMilk.toFixed(1)} L`;
      document.getElementById("repCowBuffRatio").innerText = getCurrentLang()==="en" ? `Cow: ${cowMilk.toFixed(1)}L | Buffalo: ${buffMilk.toFixed(1)}L` : `गाय: ${cowMilk.toFixed(1)}L | भैंस: ${buffMilk.toFixed(1)}L`;
      document.getElementById("repPurchaseCost").innerText = `₹${Math.round(purchaseCost).toLocaleString('en-IN')}`;
      document.getElementById("repAvgRate").innerText = `₹${avgRate}/L`;
      document.getElementById("repSalesIncome").innerText = `₹${Math.round(salesIncome).toLocaleString('en-IN')}`;
      document.getElementById("repSalesCount").innerText = filteredSales.length;
      const netEl = document.getElementById("repNetProfit");
      netEl.innerText = `${netCash >= 0 ? '+' : ''}₹${Math.round(netCash).toLocaleString('en-IN')}`;
      netEl.style.color = netCash >= 0 ? "var(--secondary)" : "var(--danger)";

      const topTbody = document.getElementById("repTopMembersTbody");
      topTbody.innerHTML = "";
      const sortedMembers = Object.keys(memberPurchases).map(mid => ({ id: mid, ...memberPurchases[mid] })).sort((a,b) => b.qty - a.qty);
      if (sortedMembers.length === 0) topTbody.innerHTML = '<tr><td colspan="3" style="text-align:center;color:#64748b;padding:12px;">No data</td></tr>';
      else sortedMembers.slice(0, 5).forEach(item => {
        const m = data.members.find(mem => mem.id === item.id) || { name: item.id };
        topTbody.innerHTML += `<tr><td><strong>${trData(m.name)}</strong> <small>(${item.id})</small></td><td>${item.qty.toFixed(1)} L</td><td><strong>₹${item.amount.toFixed(2)}</strong></td></tr>`;
      });

      const prodTbody = document.getElementById("repProductSalesTbody");
      prodTbody.innerHTML = "";
      const sortedProds = Object.keys(prodStats).map(pName => ({ name: pName, ...prodStats[pName] })).sort((a,b) => b.amount - a.amount);
      if (sortedProds.length === 0) prodTbody.innerHTML = '<tr><td colspan="3" style="text-align:center;color:#64748b;padding:12px;">No data</td></tr>';
      else sortedProds.forEach(item => {
        prodTbody.innerHTML += `<tr><td><strong>${trData(item.name)}</strong></td><td>${item.qty} units</td><td><strong style="color:var(--secondary);">₹${item.amount.toFixed(2)}</strong></td></tr>`;
      });

      const extraPanel = document.getElementById("repExtraModulePanel");
      if (!extraPanel) return;

      if (activeReportModule === "milk") {
        const totalPaidMembers = (data.memberPayments || []).filter(p => inRange(p.date)).reduce((s, p) => s + (parseFloat(p.amount)||0), 0);
        extraPanel.style.display = "block";
        extraPanel.innerHTML = `
          <div class="card">
            <div class="card-header"><h3><span>🥛</span> <span>Module 1: Milk Purchase &amp; Farmer Payout (${bounds.label})</span></h3></div>
            <div class="card-body">
              <div class="kpi-grid" style="margin-bottom:0;">
                <div class="kpi-card"><div class="kpi-label">Total Milk</div><div class="kpi-val">${totalMilk.toFixed(1)} L</div></div>
                <div class="kpi-card" style="--card-accent:#10b981;"><div class="kpi-label">Total Payable</div><div class="kpi-val">₹${purchaseCost.toFixed(2)}</div></div>
                <div class="kpi-card" style="--card-accent:#3b82f6;"><div class="kpi-label">Paid to Farmers</div><div class="kpi-val">₹${totalPaidMembers.toFixed(2)}</div></div>
                <div class="kpi-card" style="--card-accent:#ef4444;"><div class="kpi-label">Balance Due</div><div class="kpi-val">₹${(purchaseCost - totalPaidMembers).toFixed(2)}</div></div>
              </div>
            </div>
          </div>`;
      } else if (activeReportModule === "inhouse") {
        const cashTotal = filteredSales.filter(s => String(s.payment).toLowerCase().includes("cash")).reduce((a,b)=>a+(parseFloat(b.total)||0),0);
        const upiTotal = filteredSales.filter(s => String(s.payment).toLowerCase().includes("upi")).reduce((a,b)=>a+(parseFloat(b.total)||0),0);
        const creditTotal = filteredSales.filter(s => String(s.payment).toLowerCase().includes("credit") || String(s.payment).includes("उधार")).reduce((a,b)=>a+(parseFloat(b.total)||0),0);
        extraPanel.style.display = "block";
        extraPanel.innerHTML = `
          <div class="card">
            <div class="card-header"><h3><span>🏪</span> <span>Module 2: In-House Counter Sales (${bounds.label})</span></h3></div>
            <div class="card-body">
              <div class="kpi-grid">
                <div class="kpi-card" style="--card-accent:#10b981;"><div class="kpi-label">In-House Total (${filteredSales.length} Bills)</div><div class="kpi-val">₹${salesIncome.toFixed(2)}</div></div>
                <div class="kpi-card"><div class="kpi-label">Cash Sales</div><div class="kpi-val">₹${cashTotal.toFixed(2)}</div></div>
                <div class="kpi-card" style="--card-accent:#3b82f6;"><div class="kpi-label">Online UPI Sales</div><div class="kpi-val">₹${upiTotal.toFixed(2)}</div></div>
                <div class="kpi-card" style="--card-accent:#f59e0b;"><div class="kpi-label">Credit (Udhar)</div><div class="kpi-val">₹${creditTotal.toFixed(2)}</div></div>
              </div>
              <div class="table-responsive">
                <table>
                  <thead><tr><th>Date</th><th>Bill No</th><th>Customer</th><th>Product</th><th>Qty</th><th>Total (₹)</th><th>Payment</th></tr></thead>
                  <tbody>
                    ${filteredSales.length === 0 ? '<tr><td colspan="7" style="text-align:center;color:#64748b;padding:16px;">No In-House Counter sales for this date filter.</td></tr>' : filteredSales.map(s => `<tr><td>${s.date}</td><td><strong>${s.id}</strong></td><td>${trData(s.customer)}</td><td>${trData(s.productName)}</td><td>${s.qty}</td><td><strong style="color:var(--secondary);">₹${parseFloat(s.total).toFixed(2)}</strong></td><td>${trData(s.payment)}</td></tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </div>`;
      } else if (activeReportModule === "online") {
        const allSubsList = Array.isArray(data.subscriptions) ? data.subscriptions : [];
        const activeSubsList = allSubsList.filter(s => s.status !== "Cancelled");
        extraPanel.style.display = "block";
        extraPanel.innerHTML = `
          <div class="card">
            <div class="card-header"><h3><span>🛒</span> <span>Module 3: Online Portal &amp; Subscription Breakdown (${bounds.label})</span></h3></div>
            <div class="card-body">
              <div class="kpi-grid">
                <div class="kpi-card"><div class="kpi-label">Total Online Orders</div><div class="kpi-val">${onlineOrders.length}</div></div>
                <div class="kpi-card" style="--card-accent:#10b981;"><div class="kpi-label">Delivered Revenue</div><div class="kpi-val">₹${onlineRev.toFixed(2)}</div></div>
                <div class="kpi-card" style="--card-accent:#f59e0b;"><div class="kpi-label">Pending / Active Orders</div><div class="kpi-val">${onlineOrders.filter(o=>o.status!=="Delivered"&&o.status!=="Cancelled").length}</div></div>
                <div class="kpi-card" style="--card-accent:#8b5cf6;"><div class="kpi-label">Active Subscriptions</div><div class="kpi-val">${activeSubsList.length}</div></div>
              </div>
              <h4 style="margin: 12px 0 8px; font-weight:700;">📅 Active Milk / Dairy Subscriptions (${activeSubsList.length})</h4>
              <div class="table-responsive" style="margin-bottom:18px;">
                <table>
                  <thead><tr><th>Sub ID</th><th>Buyer &amp; Phone</th><th>Product</th><th>Qty</th><th>Frequency</th><th>Slot</th><th>Rate (₹)</th><th>Status</th></tr></thead>
                  <tbody>
                    ${activeSubsList.length === 0 ? '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:14px;">No subscriptions found.</td></tr>' : activeSubsList.map(s => `<tr><td><strong>${s.id}</strong></td><td>${s.buyerName || "-"} (${s.buyerPhone || "-"})</td><td>${s.productName || "-"}</td><td><strong>${s.qty} ${s.unit || ""}</strong></td><td>${s.frequency || "Daily"}</td><td>${s.slot || "-"}</td><td>₹${parseFloat(s.rate||0).toFixed(2)}</td><td><span class="badge badge-green">${s.status || "Active"}</span></td></tr>`).join("")}
                  </tbody>
                </table>
              </div>
              <h4 style="margin: 12px 0 8px; font-weight:700;">📦 Online Orders (${onlineOrders.length})</h4>
              <div class="table-responsive">
                <table>
                  <thead><tr><th>Date</th><th>Order ID</th><th>Buyer</th><th>Phone</th><th>Slot</th><th>Payment</th><th>Total (₹)</th><th>Status</th></tr></thead>
                  <tbody>
                    ${onlineOrders.length === 0 ? '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:14px;">No online orders in this date range.</td></tr>' : onlineOrders.map(o => `<tr><td>${o.date || ""}</td><td><strong>${o.id}</strong></td><td>${o.buyerName || "-"}</td><td>${o.buyerPhone || "-"}</td><td>${o.slot || "-"}</td><td>${o.paymentMode || "COD"}</td><td><strong style="color:var(--secondary);">₹${parseFloat(o.total||0).toFixed(2)}</strong></td><td>${o.status || "Pending"}</td></tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </div>`;
      } else if (activeReportModule === "accounts") {
        const balances = computeAccountBalances();
        const heads = getLedgerHeads();
        extraPanel.style.display = "block";
        extraPanel.innerHTML = `
          <div class="card">
            <div class="card-header"><h3><span>📒</span> <span>Module 4: Accounts, Cash/Bank/Wallet &amp; Group Summary (${bounds.label})</span></h3></div>
            <div class="card-body">
              <div class="kpi-grid">
                <div class="kpi-card" style="--card-accent:#ef4444;"><div class="kpi-label">Journal Expenses (Dr.)</div><div class="kpi-val">₹${journalExp.toFixed(2)}</div></div>
                <div class="kpi-card" style="--card-accent:#10b981;"><div class="kpi-label">Journal Receipts (Cr.)</div><div class="kpi-val">₹${journalRec.toFixed(2)}</div></div>
              </div>
              <div class="table-responsive">
                <table>
                  <thead><tr><th>Account / Ledger</th><th>Group</th><th>Type</th><th>Balance (₹)</th></tr></thead>
                  <tbody>
                    ${heads.map(h => `<tr><td><strong>${h.name}</strong></td><td>${h.group}</td><td>${h.accountType||"Ledger"}</td><td><strong>₹${(balances[h.id]||0).toFixed(2)}</strong></td></tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </div>`;
      } else {
        extraPanel.style.display = "block";
        const combinedNet = (salesIncome + onlineRev + journalRec) - (purchaseCost + journalExp);
        extraPanel.innerHTML = `
          <div class="card">
            <div class="card-header"><h3><span>📊</span> <span>Module 5: Combined Business P&amp;L (${bounds.label})</span></h3></div>
            <div class="card-body">
              <div class="kpi-grid" style="margin-bottom:0;">
                <div class="kpi-card" style="--card-accent:#10b981;"><div class="kpi-label">In-House + Online Revenue</div><div class="kpi-val">₹${(salesIncome + onlineRev).toFixed(0)}</div><div class="kpi-sub">In-House: ₹${salesIncome.toFixed(0)} | Online: ₹${onlineRev.toFixed(0)}</div></div>
                <div class="kpi-card" style="--card-accent:#ef4444;"><div class="kpi-label">Milk Purchase + Journal Exp</div><div class="kpi-val">₹${(purchaseCost + journalExp).toFixed(0)}</div><div class="kpi-sub">Milk: ₹${purchaseCost.toFixed(0)} | Exp: ₹${journalExp.toFixed(0)}</div></div>
                <div class="kpi-card" style="--card-accent:#3b82f6;"><div class="kpi-label">Combined Net Profit</div><div class="kpi-val" style="color:${combinedNet>=0?'var(--secondary)':'var(--danger)'};">₹${combinedNet.toFixed(0)}</div></div>
              </div>
            </div>
          </div>`;
      }
    };

    
    // ========================================================================
    // V11 UPGRADES: WHATSAPP, AUTO-STOCK, AUTO-ACCOUNTS, SUB DISPATCH, SHIFT/MISSING, SLOT FILTER, RESTORE & THERMAL
    // ========================================================================

    // 1. JSON Restore
    function importDataFromJSON(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async function(ev) {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed || (!Array.isArray(parsed.members) && !Array.isArray(parsed.milkCollections))) {
            showConfirmModal("Invalid Dairy ERP backup JSON file.", true);
            return;
          }
          if (await showConfirmModal("Restore backup data? This will replace current local records.")) {
            safeSetStorage("dairy_erp_data", JSON.stringify(parsed));
            triggerAutoSync(parsed);
            initApp();
            showToast("Backup JSON restored successfully!", "📥");
          }
        } catch (err) {
          showConfirmModal("Could not read JSON file: " + err.message, true);
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    }

    // 2. V31.26.0: Free WhatsApp Click-to-Chat (wa.me) Slip Helpers & 1-Click Receipts
    function formatWaPhoneNumber(rawPhone, defaultCountryCode) {
      const cc = String(defaultCountryCode || "91").replace(/\D/g, "") || "91";
      let digits = String(rawPhone || "").replace(/\D/g, "");
      if (!digits) return "";
      if (digits.length === 11 && digits.startsWith("0")) {
        digits = digits.slice(1);
      }
      if (digits.length === 10) return cc + digits;
      if (digits.length >= 11 && digits.length <= 15) return digits;
      return "";
    }

    function buildWaUrl(waPhone, messageText) {
      const encoded = encodeURIComponent(String(messageText || ""));
      return waPhone ? `https://wa.me/${waPhone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
    }

    function buildMilkSlipWhatsAppText(entry, member, sf, pdfUrl) {
      const s = sf || getStoreSettings();
      const lang = String(s.waSlipLang || "hinglish").toLowerCase();
      const dairy = s.dairyName || "Dairy Mitra Fresh";
      const footer = (s.waFooterNote || "").trim();
      const memName = (member && member.name) ? trData(member.name) : String(entry.memberId || "");
      const shiftTxt = trData(entry.shift || "");
      const typeTxt = trData(entry.milkType || "");
      const totalNum = parseFloat(entry.total || 0).toFixed(2);
      const rateNum = parseFloat(entry.rate || 0).toFixed(2);
      const finalPdf = String(pdfUrl || (entry && entry.pdfUrl) || "").trim();
      let lines;
      if (lang === "hi") {
        lines = [
          `*${dairy} - दूध पर्ची (Milk Slip)*`,
          `दिनांक: ${entry.date} (${shiftTxt})`,
          `सदस्य: ${memName} (${entry.memberId})`,
          `दूध प्रकार: ${typeTxt}`,
          `मात्रा: ${entry.qty} लीटर | फैट: ${entry.fat}% | SNF: ${entry.snf}%`,
          `दर: ₹${rateNum}/लीटर`,
          `*कुल देय राशि: ₹${totalNum}*`
        ];
      } else if (lang === "en") {
        lines = [
          `*${dairy} - Milk Receipt*`,
          `Date: ${entry.date} (${shiftTxt})`,
          `Member: ${memName} (${entry.memberId})`,
          `Type: ${typeTxt}`,
          `Qty: ${entry.qty} Ltr | Fat: ${entry.fat}% | SNF: ${entry.snf}%`,
          `Rate: ₹${rateNum}/Ltr`,
          `*Total Payable: ₹${totalNum}*`
        ];
      } else {
        lines = [
          `*${dairy} - Doodh Parchi (Milk Slip)*`,
          `Date: ${entry.date} (${shiftTxt})`,
          `Farmer: ${memName} (${entry.memberId})`,
          `Milk: ${typeTxt}`,
          `Qty: ${entry.qty} Ltr | Fat: ${entry.fat}% | SNF: ${entry.snf}%`,
          `Rate: ₹${rateNum}/Ltr`,
          `*Total Amount: ₹${totalNum}*`
        ];
      }
      if (finalPdf) lines.push("", `📄 PDF Slip Download: ${finalPdf}`);
      if (footer) lines.push("", footer);
      return lines.join("\n");
    }

    function buildSaleBillWhatsAppText(sale, sf, pdfUrl) {
      const s = sf || getStoreSettings();
      const lang = String(s.waSlipLang || "hinglish").toLowerCase();
      const dairy = s.dairyName || "Dairy Mitra Fresh";
      const footer = (s.waFooterNote || "").trim();
      const totalNum = parseFloat(sale.total || 0).toFixed(2);
      const rateNum = parseFloat(sale.rate || 0).toFixed(2);
      const custTxt = trData(sale.customer || "Walk-in");
      const prodTxt = trData(sale.productName || "");
      const payTxt = trData(sale.payment || "");
      const finalPdf = String(pdfUrl || (sale && sale.pdfUrl) || "").trim();
      let lines;
      if (lang === "hi") {
        lines = [
          `*${dairy} - काउंटर बिल*`,
          `बिल नं.: ${sale.id} | दिनांक: ${sale.date}`,
          `ग्राहक: ${custTxt}`,
          `उत्पाद: ${prodTxt}`,
          `मात्रा: ${sale.qty} x ₹${rateNum}`,
          `*कुल राशि: ₹${totalNum}* (${payTxt})`
        ];
      } else if (lang === "en") {
        lines = [
          `*${dairy} - Counter Bill*`,
          `Bill No: ${sale.id} | Date: ${sale.date}`,
          `Customer: ${custTxt}`,
          `Item: ${prodTxt}`,
          `Qty: ${sale.qty} x ₹${rateNum}`,
          `*Total: ₹${totalNum}* (${payTxt})`
        ];
      } else {
        lines = [
          `*${dairy} - Counter Bill*`,
          `Bill No: ${sale.id} | Date: ${sale.date}`,
          `Customer: ${custTxt}`,
          `Item: ${prodTxt}`,
          `Qty: ${sale.qty} x ₹${rateNum}`,
          `*Total Bill: ₹${totalNum}* (${payTxt})`
        ];
      }
      if (finalPdf) lines.push("", `📄 PDF Bill Download: ${finalPdf}`);
      if (footer) lines.push("", footer);
      return lines.join("\n");
    }

    // V31.26.0: Async Google Drive PDF Slip Generator (Popup-Blocker Safe)
    async function requestSlipPdfLinkAsync(slipPayload) {
      try {
        const cfg = (typeof getSyncConfig === "function") ? getSyncConfig() : null;
        const url = (cfg && cfg.url) ? cfg.url : "";
        if (!url) return null;
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(Object.assign({ action: "generateSlipPdf" }, slipPayload || {}))
        });
        if (!res.ok) return null;
        const json = await res.json();
        if (json && json.status === "success" && json.pdfUrl) {
          return json;
        }
        return null;
      } catch (e) {
        console.warn("requestSlipPdfLinkAsync error:", e);
        return null;
      }
    }

    function resolveSaleCustomerPhone(sale, data) {
      if (!sale) return "";
      if (sale.customerPhone && String(sale.customerPhone).trim()) {
        return String(sale.customerPhone).trim();
      }
      const d = data || getAppData();
      if (sale.buyerId) {
        const b = (d.buyers || []).find(x => String(x.id) === String(sale.buyerId));
        if (b && b.phone) return String(b.phone).trim();
      }
      const custRaw = String(sale.customer || "").trim();
      if (!custRaw) return "";
      const idMatch = custRaw.match(/\(([^)]+)\)/);
      if (idMatch && idMatch[1]) {
        const refId = idMatch[1].trim();
        const b = (d.buyers || []).find(x => String(x.id) === refId);
        if (b && b.phone) return String(b.phone).trim();
        const m = (d.members || []).find(x => String(x.id) === refId);
        if (m && m.phone) return String(m.phone).trim();
      }
      const lowerCust = custRaw.toLowerCase();
      const bByName = (d.buyers || []).find(x => String(x.name || "").trim().toLowerCase() === lowerCust && x.phone);
      if (bByName) return String(bByName.phone).trim();
      const mByName = (d.members || []).find(x => String(x.name || "").trim().toLowerCase() === lowerCust && x.phone);
      if (mByName) return String(mByName.phone).trim();
      return "";
    }

    function sendMilkEntryWhatsApp(entryId) {
      const data = getAppData();
      const c = (data.milkCollections || []).find(x => String(x.id) === String(entryId));
      if (!c) return;
      const m = (data.members || []).find(mem => mem.id === c.memberId) || { name: c.memberId, phone: "" };
      const sf = getStoreSettings();
      const waPhone = formatWaPhoneNumber(m.phone, sf.waCountryCode || "91");
      if (!waPhone) {
        showToast("⚠️ Farmer mobile number missing — please add 10-digit mobile in Members first.", "📵");
        return;
      }
      const cfgSync = (typeof getSyncConfig === "function") ? getSyncConfig() : { url: "" };
      const needPdf = String(sf.waAttachPdfLink) !== "false" && !c.pdfUrl && Boolean(cfgSync && cfgSync.url);
      const baseUrl = buildWaUrl(waPhone, buildMilkSlipWhatsAppText(c, m, sf, c.pdfUrl || ""));
      if (!needPdf || typeof showAdminOkPopup !== "function") {
        window.open(baseUrl, "_blank", "noopener,noreferrer");
        return;
      }
      showAdminOkPopup(`Preparing WhatsApp Milk Slip for ${m.name || c.memberId}...`, {
        waUrl: baseUrl,
        waLabel: "💬 Send Text Slip Now (PDF Loading...)",
        pdfPending: true
      });
      requestSlipPdfLinkAsync({ slipType: "milk", entry: c, member: m }).then(res => {
        if (res && res.pdfUrl) {
          const latest = getAppData();
          const rec = (latest.milkCollections || []).find(x => String(x.id) === String(c.id));
          if (rec) { rec.pdfUrl = res.pdfUrl; saveAppData(latest); }
          const waWithPdf = buildWaUrl(waPhone, buildMilkSlipWhatsAppText(c, m, sf, res.pdfUrl));
          if (typeof attachPdfLinkToOkPopup === "function") {
            attachPdfLinkToOkPopup({
              waUrl: waWithPdf,
              waLabel: "💬 Send WhatsApp Slip + 📄 PDF Link",
              pdfUrl: res.pdfUrl,
              statusText: "✅ Google Drive PDF Link Ready!"
            });
          }
        } else if (typeof attachPdfLinkToOkPopup === "function") {
          attachPdfLinkToOkPopup({
            waUrl: baseUrl,
            waLabel: "💬 Send WhatsApp Slip",
            statusText: "ℹ️ PDF link unavailable — Text slip ready."
          });
        }
      });
    }

    function sendSaleWhatsApp(saleId) {
      const data = getAppData();
      const s = (data.productSales || []).find(x => String(x.id) === String(saleId));
      if (!s) return;
      const sf = getStoreSettings();
      const rawPhone = resolveSaleCustomerPhone(s, data);
      const waPhone = formatWaPhoneNumber(rawPhone, sf.waCountryCode || "91");
      const cfgSync = (typeof getSyncConfig === "function") ? getSyncConfig() : { url: "" };
      const needPdf = String(sf.waAttachPdfLink) !== "false" && !s.pdfUrl && Boolean(cfgSync && cfgSync.url);
      const baseUrl = buildWaUrl(waPhone, buildSaleBillWhatsAppText(s, sf, s.pdfUrl || ""));
      if (!needPdf || typeof showAdminOkPopup !== "function") {
        window.open(baseUrl, "_blank", "noopener,noreferrer");
        return;
      }
      showAdminOkPopup(`Preparing WhatsApp Counter Bill #${s.id}...`, {
        waUrl: baseUrl,
        waLabel: "💬 Send Text Bill Now (PDF Loading...)",
        pdfPending: true
      });
      requestSlipPdfLinkAsync({ slipType: "sale", sale: s, customerEmail: s.customerEmail || "" }).then(res => {
        if (res && res.pdfUrl) {
          const latest = getAppData();
          const rec = (latest.productSales || []).find(x => String(x.id) === String(s.id));
          if (rec) { rec.pdfUrl = res.pdfUrl; saveAppData(latest); }
          const waWithPdf = buildWaUrl(waPhone, buildSaleBillWhatsAppText(s, sf, res.pdfUrl));
          if (typeof attachPdfLinkToOkPopup === "function") {
            attachPdfLinkToOkPopup({
              waUrl: waWithPdf,
              waLabel: "💬 Send WhatsApp Bill + 📄 PDF Link",
              pdfUrl: res.pdfUrl,
              statusText: res.emailed ? "✅ PDF Link Ready & Emailed to Customer!" : "✅ Google Drive PDF Link Ready!"
            });
          }
        } else if (typeof attachPdfLinkToOkPopup === "function") {
          attachPdfLinkToOkPopup({
            waUrl: baseUrl,
            waLabel: waPhone ? "💬 Send WhatsApp Bill" : "💬 Share Bill on WhatsApp",
            statusText: "ℹ️ PDF link unavailable — Text bill ready."
          });
        }
      });
    }

    function sendStatementWhatsApp() {
      const mid = document.getElementById("stmtMemberSelect").value;
      if (!mid) {
        showConfirmModal(getCurrentLang() === "en" ? "Please select a member first!" : "कृपया पहले सदस्य चुनें!", true);
        return;
      }
      const data = getAppData();
      const m = (data.members || []).find(mem => mem.id === mid) || { name: mid, phone: "" };
      const sf = getStoreSettings();
      const waPhone = formatWaPhoneNumber(m.phone, sf.waCountryCode || "91");
      if (!waPhone) {
        showToast("⚠️ Member mobile number missing — please add 10-digit mobile in Members first.", "📵");
        return;
      }
      const footer = (sf.waFooterNote || "").trim();
      const lines = [
        `*${sf.dairyName || "Dairy Mitra Fresh"} - Member Statement*`,
        `Member: ${trData(m.name)} (${mid})`,
        `Period: ${document.getElementById("stmtCycleRange").innerText}`,
        `Total Milk: ${document.getElementById("stmtTotalQty").innerText}`,
        `Avg Fat/SNF: ${document.getElementById("stmtAvgFat").innerText} / ${document.getElementById("stmtAvgSnf").innerText}`,
        `Total Payable: ${document.getElementById("stmtTotalAmount").innerText}`,
        `Total Paid: ${document.getElementById("stmtTotalPaid").innerText}`,
        `*Balance Due: ${document.getElementById("stmtBalanceDue").innerText}*`
      ];
      if (footer) lines.push("", footer);
      window.open(buildWaUrl(waPhone, lines.join("\n")), "_blank", "noopener,noreferrer");
    }

    // 3. Thermal Receipt Print (58mm/80mm)
    function printThermalReceipt(saleId) {
      const data = getAppData();
      const s = (data.productSales || []).find(x => String(x.id) === String(saleId));
      if (!s) return;
      const sf = getStoreSettings();
      const html = `
        <div style="text-align:center;font-weight:800;font-size:14px;margin-bottom:4px;">${sf.dairyName || "Dairy Mitra Fresh"}</div>
        <div style="text-align:center;font-size:11px;margin-bottom:8px;">${sf.footerText || ""}</div>
        <div style="border-top:1px dashed #000;border-bottom:1px dashed #000;padding:4px 0;margin-bottom:6px;">
          <div>Bill: <strong>${s.id}</strong> &nbsp; Date: ${s.date}</div>
          <div>Cust: ${trData(s.customer)}</div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span>${trData(s.productName)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <span>${s.qty} x ₹${s.rate}</span>
          <strong>₹${parseFloat(s.total).toFixed(2)}</strong>
        </div>
        <div style="border-top:1px dashed #000;padding-top:6px;display:flex;justify-content:space-between;font-size:13px;font-weight:800;">
          <span>TOTAL (${trData(s.payment)})</span>
          <span>₹${parseFloat(s.total).toFixed(2)}</span>
        </div>
        <div style="text-align:center;margin-top:10px;font-size:11px;">Thank You! Visit Again 🙏</div>
      `;
      document.getElementById("thermalReceiptContent").innerHTML = html;
      document.getElementById("thermalPrintArea").innerHTML = html;
      document.getElementById("thermalReceiptModal").classList.add("open");
    }
    function closeThermalModal() {
      document.getElementById("thermalReceiptModal").classList.remove("open");
    }
    function printThermalNow() {
      document.body.classList.add("printing-thermal");
      window.print();
      setTimeout(() => document.body.classList.remove("printing-thermal"), 400);
    }

    // Add 💬 WhatsApp to Milk Entries table & 💬 + 🖨️ to Product Sales table
    const _v10RenderMilkEntries = renderMilkEntriesTable;
    renderMilkEntriesTable = function() {
      _v10RenderMilkEntries();
      const tbody = document.getElementById("milkEntriesTbody");
      if (!tbody) return;
      tbody.querySelectorAll("tr").forEach(tr => {
        const delBtn = tr.querySelector("button[onclick^='deleteMilkEntry']");
        if (delBtn && !tr.querySelector(".wa-milk-btn")) {
          const m = delBtn.getAttribute("onclick").match(/deleteMilkEntry\(([^)]+)\)/);
          if (m) {
            const waBtn = document.createElement("button");
            waBtn.type = "button";
            waBtn.className = "btn btn-outline btn-sm wa-milk-btn";
            waBtn.style.cssText = "padding:4px 8px; margin-right:4px;";
            waBtn.title = "Send WhatsApp Receipt";
            waBtn.innerText = "💬";
            waBtn.onclick = () => sendMilkEntryWhatsApp(m[1]);
            delBtn.parentNode.insertBefore(waBtn, delBtn);
          }
        }
      });
    };

    const _v10RenderProductSales = renderProductSalesTable;
    renderProductSalesTable = function() {
      _v10RenderProductSales();
      const tbody = document.getElementById("productSalesTbody");
      if (!tbody) return;
      tbody.querySelectorAll("tr").forEach(tr => {
        const delBtn = tr.querySelector("button[onclick^='deleteProductSale']");
        if (delBtn && !tr.querySelector(".wa-sale-btn")) {
          const m = delBtn.getAttribute("onclick").match(/deleteProductSale\('([^']+)'\)/);
          if (m) {
            const sid = m[1];
            const waBtn = document.createElement("button");
            waBtn.type = "button";
            waBtn.className = "btn btn-outline btn-sm wa-sale-btn";
            waBtn.style.cssText = "padding:4px 7px; margin-right:4px;";
            waBtn.title = "Send WhatsApp Bill";
            waBtn.innerText = "💬";
            waBtn.onclick = () => sendSaleWhatsApp(sid);
            const prBtn = document.createElement("button");
            prBtn.type = "button";
            prBtn.className = "btn btn-outline btn-sm";
            prBtn.style.cssText = "padding:4px 7px; margin-right:4px;";
            prBtn.title = "Thermal Receipt Print";
            prBtn.innerText = "🖨️";
            prBtn.onclick = () => printThermalReceipt(sid);
            delBtn.parentNode.insertBefore(prBtn, delBtn);
            delBtn.parentNode.insertBefore(waBtn, prBtn);
          }
        }
      });
    };

    // 4. Auto-Accounts Sync Helper (V31.26.0: Supports Cash/UPI + Credit/Baki Double-Entry via LH-CREDIT-REC)
    function resolveCreditPartySubLedger(partyName) {
      const raw = String(partyName || "").trim();
      const idMatch = raw.match(/\b(BUY-[A-Za-z0-9-]+|MEM-[A-Za-z0-9-]+)\b/i);
      if (idMatch) return idMatch[1].toUpperCase();
      const low = raw.toLowerCase();
      const data = (typeof getAppData === "function" ? getAppData() : {}) || {};
      const buyer = (data.buyers || []).find(b => b && (
        String(b.id || "").toLowerCase() === low ||
        String(b.name || "").trim().toLowerCase() === low ||
        (b.phone && raw.includes(String(b.phone).trim()))
      ));
      if (buyer && buyer.id) return String(buyer.id);
      const member = (data.members || []).find(m => m && (
        String(m.id || "").toLowerCase() === low ||
        String(m.name || "").trim().toLowerCase() === low ||
        (m.phone && raw.includes(String(m.phone).trim()))
      ));
      if (member && member.id) return String(member.id);
      return raw || "CREDIT-BUYER";
    }

    function recordAutoSaleJournal(refId, dateStr, paymentMode, amount, partyName, desc, extraMeta) {
      if (!amount || amount <= 0) return;
      const pm = String(paymentMode || "").toLowerCase();
      const isCredit = pm.includes("credit") || pm.includes("khata") || pm.includes("उधार") || pm.includes("baki");
      const isOnlineRef = String(refId || "").startsWith("ONLINE-");
      const isOnlineCod = isOnlineRef && (pm.includes("cod") || pm.includes("cash on delivery"));
      const heads = getLedgerHeads();
      if (!heads.some(h => h.id === "LH-SALES")) {
        heads.unshift({ id: "LH-SALES", name: "Dairy Counter & Online Sales", group: "Income", accountType: "Ledger", openingBalance: 0, accountNo: "" });
        safeSetStorage("dairy_erp_ledger_heads", JSON.stringify(heads));
      }
      const entries = getJournalEntries();

      // V31.26.0 Audit Fix: Online COD orders NEVER post directly to ACC-CASH.
      // Step 1 (Delivery): Dr LH-COD-RECV (Rider Sub-Ledger) / Cr LH-SALES — idempotent with Code.gs (JE-COD-<orderId>).
      // Step 2 (Counter Deposit Verify): Contra Dr ACC-CASH / Cr LH-COD-RECV.
      if (isOnlineCod) {
        const orderId = String(refId).replace(/^ONLINE-/, "").trim();
        const codJeId = "JE-COD-" + orderId;
        const codAutoRef = "COD-DELIV-" + orderId;
        // Strip any legacy ONLINE-<orderId> duplicate before checking/inserting canonical JE-COD-<orderId>
        const cleanedEntries = entries.filter(e => !(e && String(e.autoRef || "") === refId));
        if (cleanedEntries.length !== entries.length) {
          entries.length = 0;
          cleanedEntries.forEach(x => entries.push(x));
          safeSetStorage("dairy_erp_journal_entries", JSON.stringify(entries));
        }
        if (entries.some(e => e.id === codJeId || e.autoRef === codAutoRef)) return;
        const data = (typeof getAppData === "function" ? getAppData() : {}) || {};
        const staffList = Array.isArray(data.staffDirectory) ? data.staffDirectory : [];
        const meta = extraMeta || {};
        const rId = String(meta.deliveryBoyId || "").trim();
        const rName = String(meta.deliveryBoy || "").trim();
        const codSubLedger = (typeof getRiderCodSubLedgerLabel === "function")
          ? getRiderCodSubLedgerLabel(rId, rName, staffList)
          : ((rId || rName || "RIDER") + "-COD-RECV");
        const riderLabel = rName || rId || "Delivery Boy";
        entries.unshift({
          id: codJeId,
          autoRef: codAutoRef,
          date: dateStr || new Date().toISOString().slice(0, 10),
          voucherNo: orderId,
          type: "Receipt",
          ledgerId: "LH-SALES",
          ledgerName: "Dairy Counter & Online Sales",
          accountId: "LH-COD-RECV",
          accountName: "COD Collection Receivables",
          amount: parseFloat(amount.toFixed(2)),
          party: `${riderLabel} (${codSubLedger})`,
          narration: `COD collected on delivery • ${orderId} • Sub-ledger: ${codSubLedger}`,
          staffId: codSubLedger
        });
        safeSetStorage("dairy_erp_journal_entries", JSON.stringify(entries));
        return;
      }

      if (entries.some(e => e.autoRef === refId)) return;

      if (isCredit) {
        // Step 1 Double-Entry: Dr LH-CREDIT-REC (Sundry Debtors Receivable) / Cr LH-SALES (Income booked once)
        const subLedger = resolveCreditPartySubLedger(partyName);
        entries.unshift({
          id: "JE-" + Date.now() + Math.floor(Math.random() * 100),
          autoRef: refId,
          date: dateStr || new Date().toISOString().slice(0, 10),
          voucherNo: "CRD-" + String(refId).slice(-4),
          type: "Receipt",
          ledgerId: "LH-SALES",
          ledgerName: "Dairy Counter & Online Sales",
          accountId: "LH-CREDIT-REC",
          accountName: "Credit Buyer Recovery",
          amount: parseFloat(amount.toFixed(2)),
          party: partyName || subLedger,
          narration: (desc || "Credit / Baki Sale") + " • Sub-Ledger: " + subLedger,
          staffId: subLedger
        });
        safeSetStorage("dairy_erp_journal_entries", JSON.stringify(entries));
        return;
      }

      // Route UPI/Wallet -> ACC-WAL1, Cashfree/Online/Bank/Card/Prepaid -> ACC-BANK1, In-House Cash -> ACC-CASH
      let accId = heads.find(h => h.accountType === "Cash")?.id || "ACC-CASH";
      if (pm.includes("upi") || pm.includes("wallet") || pm.includes("phonepe") || pm.includes("gpay") || pm.includes("paytm")) {
        accId = heads.find(h => h.accountType === "Wallet")?.id || heads.find(h => h.accountType === "Bank")?.id || "ACC-WAL1";
      } else if (pm.includes("cashfree") || pm.includes("online") || pm.includes("bank") || pm.includes("prepaid") || pm.includes("card") || pm.includes("netbank")) {
        accId = heads.find(h => h.accountType === "Bank")?.id || heads.find(h => h.accountType === "Wallet")?.id || "ACC-BANK1";
      }
      const accObj = heads.find(h => h.id === accId) || { name: accId };
      entries.unshift({
        id: "JE-" + Date.now() + Math.floor(Math.random()*100),
        autoRef: refId,
        date: dateStr || new Date().toISOString().slice(0, 10),
        voucherNo: "AUTO-" + String(refId).slice(-4),
        type: "Receipt",
        ledgerId: "LH-SALES",
        ledgerName: "Dairy Counter & Online Sales",
        accountId: accId,
        accountName: accObj.name,
        amount: parseFloat(amount.toFixed(2)),
        party: partyName || "Customer",
        narration: desc || "Auto Sale Receipt"
      });
      safeSetStorage("dairy_erp_journal_entries", JSON.stringify(entries));
    }

    // Hook In-House Counter Sale -> Auto Stock Deduction + Auto Accounts Sync
    const _v10HandleProductSaleSubmit = handleProductSaleSubmit;
    handleProductSaleSubmit = function(e) {
      const prevCount = (getAppData().productSales || []).length;
      _v10HandleProductSaleSubmit(e);
      const data = getAppData();
      if ((data.productSales || []).length > prevCount) {
        const added = data.productSales.slice(0, data.productSales.length - prevCount);
        let totalBillAmt = 0;
        added.forEach(s => {
          totalBillAmt += parseFloat(s.total) || 0;
          const prod = (data.products || []).find(p => String(p.id) === String(s.productId));
          if (prod) {
            prod.stock = Math.max(0, parseFloat(((parseFloat(prod.stock) || 0) - (parseFloat(s.qty) || 0)).toFixed(2)));
            if (prod.stock <= 0) prod.inStock = false;
          }
        });
        saveAppData(data);
        if (added[0]) {
          recordAutoSaleJournal("INHOUSE-" + added[0].id, added[0].date, added[0].payment, totalBillAmt, added[0].customer, "In-House Counter Sale");
        }
        renderDashboard();
      if (typeof refreshSupportBadge === "function") refreshSupportBadge();
      }
    };

    // Hook Online Order Status -> Auto Stock Deduction + Auto Accounts Sync on Delivered
    const _v10UpdateOnlineOrderStatus = updateOnlineOrderStatus;
    updateOnlineOrderStatus = function(orderId, newStatus) {
      _v10UpdateOnlineOrderStatus(orderId, newStatus);
      if (newStatus === "Delivered") {
        const data = getAppData();
        const o = (data.onlineOrders || []).find(x => String(x.id) === String(orderId));
        if (o) {
          let changed = false;
          if (!o.stockDeducted) {
            let items = [];
            try { items = typeof o.itemsJson === "string" ? JSON.parse(o.itemsJson) : (o.itemsJson || []); } catch (err) {}
            items.forEach(it => {
              const prod = (data.products || []).find(p => String(p.id) === String(it.id) || String(p.name) === String(it.name));
              if (prod) {
                prod.stock = Math.max(0, parseFloat(((parseFloat(prod.stock) || 0) - (parseFloat(it.qty) || 0)).toFixed(2)));
                if (prod.stock <= 0) prod.inStock = false;
              }
            });
            o.stockDeducted = true;
            changed = true;
          }
          if (!o.accountSynced) {
            const pmLow = String(o.paymentMode || "").toLowerCase();
            if ((pmLow.includes("cod") || pmLow.includes("cash on delivery")) && (o.deliveryBoy || o.deliveryBoyId) && !o.codCollected) {
              o.codCollected = true;
            }
            recordAutoSaleJournal("ONLINE-" + o.id, o.date, o.paymentMode, parseFloat(o.total) || 0, o.buyerName, "Online Order " + o.id, {
              deliveryBoyId: o.deliveryBoyId,
              deliveryBoy: o.deliveryBoy
            });
            o.accountSynced = true;
            changed = true;
          }
          if (changed) saveAppData(data);
          renderDashboard();
      if (typeof refreshSupportBadge === "function") refreshSupportBadge();
        }
      }
    };

    function markOrderDeliveredQuick(orderId) {
      updateOnlineOrderStatus(orderId, "Delivered");
    }

    // 5. Delivery Boy Slot Filter + Quick Collect button
    const _v10RenderOnlineOrdersTab = renderOnlineOrdersTab;
    renderOnlineOrdersTab = function() {
      _v10RenderOnlineOrdersTab();
      const slotFilter = document.getElementById("deliverySlotFilter")?.value || "all";
      const tbody = document.getElementById("onlineOrdersTbody");
      if (!tbody) return;
      tbody.querySelectorAll("tr").forEach(tr => {
        if (slotFilter !== "all") {
          const slotCell = tr.cells[3]?.innerText || "";
          if (!slotCell.toLowerCase().includes(slotFilter.toLowerCase())) {
            tr.style.display = "none";
          }
        }
        const sel = tr.querySelector("select[onchange^='updateOnlineOrderStatus']");
        const actCell = tr.cells[7];
        if (sel && actCell && !actCell.querySelector(".quick-deliv-btn")) {
          const m = sel.getAttribute("onchange").match(/updateOnlineOrderStatus\('([^']+)'/);
          if (m && sel.value !== "Delivered" && sel.value !== "Cancelled") {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "btn btn-secondary btn-sm quick-deliv-btn";
            btn.style.cssText = "padding:4px 8px; margin-left:4px;";
            btn.title = "Mark Delivered & Sync Stock/Cash";
            btn.innerText = "✅ Deliver";
            btn.onclick = () => markOrderDeliveredQuick(m[1]);
            actCell.appendChild(btn);
          }
        }
      });
    };

    // 6. 1-Click Daily Subscription Dispatch & Khata Billing
    function generateTodaysSubscriptionDispatch() {
      const data = getAppData();
      const subs = Array.isArray(data.subscriptions) ? data.subscriptions : [];
      const buyers = Array.isArray(data.buyers) ? data.buyers : [];
      const orders = Array.isArray(data.onlineOrders) ? data.onlineOrders : [];
      const today = new Date().toISOString().slice(0, 10);
      const timeStr = new Date().toTimeString().slice(0, 5);

      let created = 0;
      subs.forEach(s => {
        if (s.status === "Paused" || s.status === "Cancelled") return;
        let paused = [];
        try { paused = typeof s.pausedDatesJson === "string" ? JSON.parse(s.pausedDatesJson) : (s.pausedDatesJson || []); } catch (e) {}
        if (paused.includes(today)) return;

        const dispatchId = `SUB-${s.id}-${today}`;
        if (orders.some(o => String(o.id) === dispatchId)) return;

        const buyer = buyers.find(b => String(b.id) === String(s.buyerId) || String(b.phone) === String(s.buyerPhone));
        const payMode = (buyer && String(buyer.allowKhata || "").toLowerCase() === "true") ? "Monthly Khata" : "Cash on Delivery (COD)";
        const subTotal = (parseFloat(s.rate) || 0) * (parseFloat(s.qty) || 1);

        orders.unshift({
          id: dispatchId,
          date: today,
          time: timeStr,
          buyerId: s.buyerId,
          buyerName: s.buyerName,
          buyerPhone: s.buyerPhone,
          itemsJson: JSON.stringify([{ id: s.productId, name: s.productName, unit: s.unit || "Ltr", rate: parseFloat(s.rate) || 0, qty: parseFloat(s.qty) || 1 }]),
          subtotal: subTotal.toFixed(2),
          discount: "0.00",
          deliveryFee: "0.00",
          total: subTotal.toFixed(2),
          couponCode: "SUBSCRIPTION",
          slot: s.slot || "Morning (6:00 AM - 9:00 AM)",
          paymentMode: payMode,
          utrNote: "",
          address: s.address || "Subscriber Address",
          gpsLink: s.gpsLink || "",
          status: "Out for Delivery",
          createdAt: new Date().toISOString()
        });
        created++;
      });

      data.onlineOrders = orders;
      saveAppData(data);
      renderOnlineOrdersTab();
      showToast(created > 0 ? `Generated ${created} subscription dispatch order(s) for today!` : "All active subscriptions already dispatched today.", "⚡");
    }

    // 7. Dashboard Low Stock Alert + Morning/Evening Shift & Missing Members Check
    const _v10RenderDashboard = renderDashboard;
    renderDashboard = function() {
      _v10RenderDashboard();
      const data = getAppData();

      // Low Stock Alert
      const alertBox = document.getElementById("dashLowStockAlert");
      if (alertBox) {
        const lowItems = (data.products || []).filter(p => parseFloat(p.stock || 0) < 5);
        if (lowItems.length > 0) {
          alertBox.style.display = "block";
          alertBox.innerHTML = `
            <div class="low-stock-banner">
              <div>
                <strong style="color:#b91c1c;">⚠️ Low Stock Alert (${lowItems.length} Items):</strong>
                <span style="color:#7f1d1d; font-size:0.88rem; margin-left:6px;">
                  ${lowItems.map(p => `${trData(p.name)} (${p.stock || 0} ${p.unit || ""})`).join(", ")}
                </span>
              </div>
              <button type="button" class="btn btn-outline btn-sm" style="background:#fff;" onclick="switchTab('sales-items')">📦 Update Stock</button>
            </div>`;
        } else {
          alertBox.style.display = "none";
        }
      }

      // Today's Morning vs Evening Shift + Missing Members
      const today = new Date().toISOString().slice(0, 10);
      const badge = document.getElementById("dashTodayDateBadge");
      if (badge) badge.innerText = today;
      const body = document.getElementById("dashShiftMissingBody");
      if (body) {
        const todayCols = (data.milkCollections || []).filter(c => String(c.date || "").slice(0, 10) === today);
        let mornL = 0, mornCnt = 0, eveL = 0, eveCnt = 0;
        const presentIds = new Set();
        todayCols.forEach(c => {
          presentIds.add(String(c.memberId));
          if (String(c.shift).toLowerCase().includes("morning") || String(c.shift).includes("सुबह")) {
            mornL += parseFloat(c.qty) || 0; mornCnt++;
          } else {
            eveL += parseFloat(c.qty) || 0; eveCnt++;
          }
        });
        const missing = (data.members || []).filter(m => !presentIds.has(String(m.id)));
        body.innerHTML = `
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap:12px; margin-bottom:12px;">
            <div style="background:#eff6ff; padding:12px; border-radius:8px; border:1px solid #bfdbfe;">
              <div style="font-size:0.75rem; font-weight:700; color:#1e40af;">☀️ TODAY MORNING</div>
              <div style="font-size:1.25rem; font-weight:800;">${mornL.toFixed(1)} Ltr <small style="font-weight:500;color:#64748b;">(${mornCnt} entries)</small></div>
            </div>
            <div style="background:#f0fdf4; padding:12px; border-radius:8px; border:1px solid #bbf7d0;">
              <div style="font-size:0.75rem; font-weight:700; color:#15803d;">🌙 TODAY EVENING</div>
              <div style="font-size:1.25rem; font-weight:800;">${eveL.toFixed(1)} Ltr <small style="font-weight:500;color:#64748b;">(${eveCnt} entries)</small></div>
            </div>
          </div>
          <div style="font-size:0.86rem; font-weight:700; margin-bottom:6px;">
            📋 Missing Members Today (${missing.length}):
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            ${missing.length === 0 ? '<span class="badge badge-green">✅ All members collected today!</span>' : missing.map(m => `<button type="button" class="btn btn-outline btn-sm" style="padding:4px 10px;font-size:0.8rem;" onclick="quickAddMilkForMember('${m.id}')">+ ${trData(m.name)} (${m.id})</button>`).join("")}
          </div>
        `;
      }
    };

    function quickAddMilkForMember(mid) {
      switchTab("purchase");
      const sel = document.getElementById("entryMember");
      if (sel) {
        sel.value = mid;
        onMemberSelectChange();
      }
    }

    window.addEventListener("DOMContentLoaded", initApp);


// ============================================================================
// V16 UPGRADE: AUTO-POLLING (20s) + TAB FOCUS SYNC + onEdit VERSION CHECK
// ============================================================================
let lastKnownAdminSheetVersion = "";
let adminPollTimer = null;
let isAdminPulling = false;

function isAdminUserBusyTyping() {
  const el = document.activeElement;
  if (!el) return false;
  const tag = (el.tagName || "").toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  const modals = ["sheetSyncModal", "confirmModal", "thermalReceiptModal"];
  return modals.some(id => document.getElementById(id)?.classList.contains("open"));
}

const _v15PullFromGoogleSheet = pullFromGoogleSheet;
pullFromGoogleSheet = async function(silent = false) {
  if (isAdminPulling) return;
  isAdminPulling = true;
  try {
    const cfg = getSyncConfig();
    if (!cfg.url) {
      if (!silent) showConfirmModal(getCurrentLang() === "en" ? "Please save your Google Apps Script URL first." : "कृपया पहले अपनी Google Apps Script URL सेव करें।", true);
      return;
    }
    await _v15PullFromGoogleSheet(silent);
    try {
      const vSep = cfg.url.includes("?") ? "&" : "?";
      const vRes = await fetch(`${cfg.url}${vSep}action=getVersion&_t=${Date.now()}`, { cache: "no-store" });
      const vJson = await vRes.json();
      if (vJson && vJson.version) lastKnownAdminSheetVersion = String(vJson.version);
    } catch (e) {}
  } finally {
    isAdminPulling = false;
  }
};

let _adminLastFullSyncAt = Date.now();
let _isAdminVersionChecking = false;

async function checkAdminSheetVersionAndPull(forceManualCheck = false) {
  const cfg = getSyncConfig();
  if (!cfg.url || !cfg.autoSync || isAdminPulling || _isAdminVersionChecking) return;
  if (window._isAdminPushing || (window._adminPushLockUntil && Date.now() < window._adminPushLockUntil)) return;
  if (document.hidden) return;
  if (!forceManualCheck && isAdminUserBusyTyping()) return;
  _isAdminVersionChecking = true;
  try {
    const vSep = cfg.url.includes("?") ? "&" : "?";
    const res = await fetch(`${cfg.url}${vSep}action=getVersion&_t=${Date.now()}`, { cache: "no-store" });
    const json = await res.json();
    const now = Date.now();
    const periodicDue = (now - _adminLastFullSyncAt) >= 60000;
    if (json && json.status === "success" && json.version) {
      const srvVer = String(json.version);
      if (!lastKnownAdminSheetVersion) {
        lastKnownAdminSheetVersion = srvVer;
        return;
      }
      if (srvVer !== lastKnownAdminSheetVersion || periodicDue) {
        const versionChanged = srvVer !== lastKnownAdminSheetVersion;
        lastKnownAdminSheetVersion = srvVer;
        _adminLastFullSyncAt = now;
        await pullFromGoogleSheet(true);
        if (versionChanged) {
          showToast(getCurrentLang() === "en" ? "Updated from Google Sheet!" : "Google Sheet से नया डेटा अपडेट हुआ!", "🔄");
        }
      }
    }
  } catch (e) {} finally {
    _isAdminVersionChecking = false;
  }
}

function scheduleAdminNextPoll() {
  if (adminPollTimer) clearTimeout(adminPollTimer);
  const ms = typeof getAdminSyncIntervalMs === "function" ? getAdminSyncIntervalMs() : 8000;
  adminPollTimer = setTimeout(async () => {
    await checkAdminSheetVersionAndPull(false);
    scheduleAdminNextPoll();
  }, ms);
}

function startAdminAutoPolling() {
  scheduleAdminNextPoll();
}

window.addEventListener("focus", checkAdminSheetVersionAndPull);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) checkAdminSheetVersionAndPull();
});
window.addEventListener("DOMContentLoaded", startAdminAutoPolling);


// Cashfree Admin Settings & Connection Test moved to modules/payment/admin-payment.js

// ============================================================================
// V18 UPGRADE: IN-HOUSE CREDIT BUYER SEARCH + ACCOUNTS CREDIT RECOVERY
// ============================================================================
function computeBuyerCreditSummary() {
  const data = getAppData();
  const buyers = Array.isArray(data.buyers) ? data.buyers : [];
  const sales = Array.isArray(data.productSales) ? data.productSales : [];
  const orders = Array.isArray(data.onlineOrders) ? data.onlineOrders : [];

  return buyers.map(b => {
    const bid = String(b.id || "");
    const inhouseCredit = sales
      .filter(s => {
        const pm = String(s.payment || "").toLowerCase();
        const isCredit = pm.includes("credit") || pm.includes("उधार") || pm.includes("khata");
        if (!isCredit) return false;
        if (s.buyerId && String(s.buyerId) === bid) return true;
        return bid && String(s.customer || "").includes(bid);
      })
      .reduce((sum, s) => sum + (parseFloat(s.total) || 0), 0);

    const onlineKhata = orders
      .filter(o => String(o.buyerId) === bid && String(o.paymentMode || "").includes("Khata") && o.status !== "Cancelled")
      .reduce((sum, o) => sum + (parseFloat(o.total) || 0), 0);

    const totalCredit = inhouseCredit + onlineKhata;
    const paid = parseFloat(b.khataPaid) || 0;
    const due = totalCredit - paid;
    return {
      buyer: b,
      id: bid,
      name: b.name || "-",
      phone: b.phone || "-",
      inhouseCredit,
      onlineKhata,
      totalCredit,
      paid,
      due
    };
  });
}

function populateInhouseBuyerDropdown(filterText = "") {
  const sel = document.getElementById("inhouseBuyerSelect");
  if (!sel) return;
  const q = (filterText || "").trim().toLowerCase();
  const prevVal = sel.value;
  const summary = computeBuyerCreditSummary();
  const matched = summary.filter(item =>
    !q ||
    item.id.toLowerCase().includes(q) ||
    item.name.toLowerCase().includes(q) ||
    String(item.phone).toLowerCase().includes(q)
  );
  sel.innerHTML = '<option value="">-- Walk-in / Select Buyer --</option>' +
    matched.map(item => `<option value="${item.id}">${item.id} — ${item.name} (${item.phone}) [Due: ₹${item.due.toFixed(0)}]</option>`).join("");

  if (q && matched.length === 1) {
    sel.value = matched[0].id;
    onInhouseBuyerSelect();
  } else if (prevVal && matched.some(m => m.id === prevVal)) {
    sel.value = prevVal;
  }
}

function filterInhouseBuyersList() {
  const q = document.getElementById("inhouseBuyerSearch")?.value || "";
  populateInhouseBuyerDropdown(q);
}

function onInhouseBuyerSelect() {
  const sel = document.getElementById("inhouseBuyerSelect");
  const badge = document.getElementById("inhouseBuyerDueBadge");
  const custInp = document.getElementById("saleCustomer");
  const phoneInp = document.getElementById("saleCustomerPhone");
  const emailInp = document.getElementById("saleCustomerEmail");
  const paySel = document.getElementById("salePaymentMode");
  if (!sel) return;
  const bid = sel.value;
  if (!bid) {
    if (badge) badge.style.display = "none";
    if (phoneInp) phoneInp.value = "";
    if (emailInp) emailInp.value = "";
    return;
  }
  const item = computeBuyerCreditSummary().find(x => x.id === bid);
  if (item) {
    if (custInp) custInp.value = `${item.name} (${item.id})`;
    if (phoneInp) phoneInp.value = item.phone || "";
    if (emailInp) emailInp.value = (item.buyer && item.buyer.email) ? String(item.buyer.email).trim() : "";
    if (paySel) paySel.value = "उधार (Credit / Member Account)";
    if (badge) {
      badge.style.display = "inline-flex";
      badge.innerText = `Credit Due: ₹${item.due.toFixed(2)}`;
    }
  }
}

const _v17RenderStoreTab = renderStoreTab;
renderStoreTab = function() {
  _v17RenderStoreTab();
  const q = document.getElementById("inhouseBuyerSearch")?.value || "";
  populateInhouseBuyerDropdown(q);
};

// Stamp buyerId, customerPhone & customerEmail onto In-House Counter Sales + V31.26.0 WhatsApp + Drive PDF Bill
const _v17HandleProductSaleSubmit = handleProductSaleSubmit;
handleProductSaleSubmit = function(e) {
  const selectedBuyerId = document.getElementById("inhouseBuyerSelect")?.value || "";
  const phoneInp = document.getElementById("saleCustomerPhone");
  const emailInp = document.getElementById("saleCustomerEmail");
  const enteredPhone = (phoneInp?.value || "").trim();
  const enteredEmail = (emailInp?.value || "").trim().toLowerCase();
  const prevCount = (getAppData().productSales || []).length;
  _v17HandleProductSaleSubmit(e);
  const data = getAppData();
  const addedCount = (data.productSales || []).length - prevCount;
  if (addedCount > 0) {
    let resolvedPhone = enteredPhone;
    let resolvedEmail = enteredEmail;
    if (selectedBuyerId) {
      const b = (data.buyers || []).find(x => String(x.id) === String(selectedBuyerId));
      if (b) {
        if (!resolvedPhone && b.phone) resolvedPhone = String(b.phone).trim();
        if (!resolvedEmail && b.email) resolvedEmail = String(b.email).trim().toLowerCase();
      }
    }
    let mutated = false;
    for (let i = 0; i < addedCount; i++) {
      if (selectedBuyerId) {
        data.productSales[i].buyerId = selectedBuyerId;
        mutated = true;
      }
      if (resolvedPhone) {
        data.productSales[i].customerPhone = resolvedPhone;
        mutated = true;
      }
      if (resolvedEmail) {
        data.productSales[i].customerEmail = resolvedEmail;
        mutated = true;
      }
    }
    if (mutated) saveAppData(data);
    if (phoneInp) phoneInp.value = "";
    if (emailInp) emailInp.value = "";
    if (selectedBuyerId) {
      if (document.getElementById("inhouseBuyerSearch")) document.getElementById("inhouseBuyerSearch").value = "";
      if (document.getElementById("inhouseBuyerSelect")) document.getElementById("inhouseBuyerSelect").value = "";
      if (document.getElementById("inhouseBuyerDueBadge")) document.getElementById("inhouseBuyerDueBadge").style.display = "none";
      populateInhouseBuyerDropdown("");
    }
    // V31.26.0: Auto-Trigger Counter Bill (WhatsApp + Auto Google Drive PDF Link + Optional Free Email PDF)
    const sf = getStoreSettings();
    const latestSale = data.productSales[0];
    const cfgSync = (typeof getSyncConfig === "function") ? getSyncConfig() : { url: "" };
    const wantPdf = String(sf.waAttachPdfLink) !== "false" && Boolean(cfgSync && cfgSync.url);
    if (String(sf.waAutoSaleBill) === "true") {
      const rawPhone = resolveSaleCustomerPhone(latestSale, data);
      const waPhone = formatWaPhoneNumber(rawPhone, sf.waCountryCode || "91");
      const waUrl = buildWaUrl(waPhone, buildSaleBillWhatsAppText(latestSale, sf, latestSale.pdfUrl || ""));
      const billMsg = `Counter Bill #${latestSale.id} saved! Total: ₹${parseFloat(latestSale.total || 0).toFixed(2)}`;
      if (sf.waMilkTriggerMode === "direct" && !wantPdf) {
        window.open(waUrl, "_blank", "noopener,noreferrer");
        if (typeof showAdminOkPopup === "function") {
          showAdminOkPopup(`${billMsg} — WhatsApp Bill opened!`, {
            waUrl,
            waLabel: "💬 Re-Open WhatsApp Bill"
          });
        }
      } else {
        if (typeof showAdminOkPopup === "function") {
          showAdminOkPopup(billMsg, {
            waUrl,
            waLabel: wantPdf ? "💬 Send Text Bill Now (PDF Loading...)" : (waPhone ? "💬 Send WhatsApp Bill" : "💬 Share Bill on WhatsApp"),
            pdfPending: wantPdf
          });
        }
        if (wantPdf && typeof requestSlipPdfLinkAsync === "function") {
          requestSlipPdfLinkAsync({ slipType: "sale", sale: latestSale, customerEmail: resolvedEmail }).then(res => {
            if (res && res.pdfUrl) {
              const latest = getAppData();
              const rec = (latest.productSales || []).find(x => String(x.id) === String(latestSale.id));
              if (rec) { rec.pdfUrl = res.pdfUrl; saveAppData(latest); }
              const waWithPdf = buildWaUrl(waPhone, buildSaleBillWhatsAppText(latestSale, sf, res.pdfUrl));
              if (typeof attachPdfLinkToOkPopup === "function") {
                attachPdfLinkToOkPopup({
                  waUrl: waWithPdf,
                  waLabel: "💬 Send WhatsApp Bill + 📄 PDF Link",
                  pdfUrl: res.pdfUrl,
                  statusText: res.emailed ? "✅ PDF Link Ready & Emailed to Customer!" : "✅ Google Drive PDF Link Ready!"
                });
              }
            } else if (typeof attachPdfLinkToOkPopup === "function") {
              attachPdfLinkToOkPopup({
                waUrl,
                waLabel: waPhone ? "💬 Send WhatsApp Bill" : "💬 Share Bill on WhatsApp",
                statusText: "ℹ️ PDF link unavailable — Text bill ready."
              });
            }
          });
        }
      }
    } else if (resolvedEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resolvedEmail) && cfgSync && cfgSync.url && typeof requestSlipPdfLinkAsync === "function") {
      // Even if WhatsApp auto-trigger is OFF, send Free PDF Bill email when customer email was provided
      requestSlipPdfLinkAsync({ slipType: "sale", sale: latestSale, customerEmail: resolvedEmail }).then(res => {
        if (res && res.pdfUrl) {
          const latest = getAppData();
          const rec = (latest.productSales || []).find(x => String(x.id) === String(latestSale.id));
          if (rec) { rec.pdfUrl = res.pdfUrl; saveAppData(latest); }
          if (res.emailed && typeof showToast === "function") {
            showToast(`📧 Free PDF Counter Bill emailed to ${resolvedEmail}`, "✅");
          }
        }
      });
    }
  }
};

// Update Accounts Sub-Tabs to include 4th tab: Credit Buyers (Khata Received)
setAccountsSubTab = function(tab) {
  activeAccSubTab = tab;
  document.querySelectorAll("#tab-accounts .sub-tab-btn").forEach((b, i) => {
    const keys = ["vouchers", "wallets", "ledgers", "credit-buyers"];
    b.classList.toggle("active", keys[i] === tab);
  });
  document.getElementById("accVouchersPanel").style.display = tab === "vouchers" ? "block" : "none";
  document.getElementById("accWalletsPanel").style.display = tab === "wallets" ? "block" : "none";
  document.getElementById("accLedgersPanel").style.display = tab === "ledgers" ? "block" : "none";
  const cbPanel = document.getElementById("accCreditBuyersPanel");
  if (cbPanel) cbPanel.style.display = tab === "credit-buyers" ? "block" : "none";
  renderAccountsTab();
};

function renderCreditBuyersPanel() {
  const summary = computeBuyerCreditSummary();
  const q = (document.getElementById("cbSearchInput")?.value || "").trim().toLowerCase();
  const filtered = summary.filter(item =>
    !q ||
    item.id.toLowerCase().includes(q) ||
    item.name.toLowerCase().includes(q) ||
    String(item.phone).toLowerCase().includes(q)
  );

  const cbSel = document.getElementById("cbBuyerSelect");
  if (cbSel) {
    const prev = cbSel.value;
    cbSel.innerHTML = '<option value="">-- Select Credit Buyer --</option>' +
      filtered.map(item => `<option value="${item.id}">${item.id} — ${item.name} (${item.phone}) [Due: ₹${item.due.toFixed(2)}]</option>`).join("");
    if (prev && filtered.some(x => x.id === prev)) cbSel.value = prev;
    else if (q && filtered.length === 1) cbSel.value = filtered[0].id;
  }

  const accSel = document.getElementById("cbAccountSelect");
  if (accSel) {
    const payAccounts = getLedgerHeads().filter(h => h.accountType === "Cash" || h.accountType === "Bank" || h.accountType === "Wallet");
    const prevAcc = accSel.value;
    accSel.innerHTML = payAccounts.map(a => `<option value="${a.id}">${a.name} (${a.accountType})</option>`).join("");
    if (prevAcc && payAccounts.some(a => a.id === prevAcc)) accSel.value = prevAcc;
  }

  const cbDate = document.getElementById("cbDate");
  if (cbDate && !cbDate.value) cbDate.value = new Date().toISOString().slice(0, 10);

  const tbody = document.getElementById("creditBuyersSummaryTbody");
  if (!tbody) return;
  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:20px;">No buyers found.</td></tr>';
    return;
  }
  tbody.innerHTML = filtered.map(item => `
    <tr>
      <td><strong>${item.id}</strong></td>
      <td><strong>${item.name}</strong><br><small style="color:#64748b;">${item.phone}</small></td>
      <td>₹${item.inhouseCredit.toFixed(2)}</td>
      <td>₹${item.onlineKhata.toFixed(2)}</td>
      <td><strong>₹${item.totalCredit.toFixed(2)}</strong></td>
      <td style="color:var(--primary);">₹${item.paid.toFixed(2)}</td>
      <td style="color:${item.due > 0 ? 'var(--danger)' : 'var(--secondary)'}; font-weight:800;">₹${item.due.toFixed(2)}</td>
      <td>
        <button type="button" class="btn btn-secondary btn-sm" onclick="prefillCreditBuyerReceipt('${item.id}', ${Math.max(0, item.due).toFixed(2)})">💰 Receive</button>
      </td>
    </tr>
  `).join("");
}

function onCreditBuyerSelectChange() {
  const bid = document.getElementById("cbBuyerSelect")?.value;
  if (!bid) return;
  const item = computeBuyerCreditSummary().find(x => x.id === bid);
  const amtEl = document.getElementById("cbAmount");
  if (item && amtEl && (!amtEl.value || parseFloat(amtEl.value) <= 0) && item.due > 0) {
    amtEl.value = item.due.toFixed(2);
  }
}

function prefillCreditBuyerReceipt(buyerId, dueAmt) {
  const sel = document.getElementById("cbBuyerSelect");
  const amtEl = document.getElementById("cbAmount");
  if (sel) sel.value = buyerId;
  if (amtEl) amtEl.value = dueAmt > 0 ? dueAmt : "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleSaveCreditBuyerReceipt(e) {
  e.preventDefault();
  const buyerId = document.getElementById("cbBuyerSelect")?.value;
  const amt = parseFloat(document.getElementById("cbAmount")?.value || "0");
  const date = document.getElementById("cbDate")?.value || new Date().toISOString().slice(0, 10);
  const accId = document.getElementById("cbAccountSelect")?.value;
  const note = (document.getElementById("cbNote")?.value || "").trim();

  if (!buyerId || isNaN(amt) || amt <= 0) {
    showConfirmModal("Please select a Credit Buyer and enter a valid received amount.", true);
    return;
  }

  const data = getAppData();
  const idx = (data.buyers || []).findIndex(b => String(b.id) === String(buyerId));
  if (idx === -1) return;

  const buyer = data.buyers[idx];
  buyer.khataPaid = parseFloat(((parseFloat(buyer.khataPaid) || 0) + amt).toFixed(2));
  saveAppData(data);

  // Step 2 Double-Entry (V31.26.0 Asset-to-Asset Settlement): Dr ACC-CASH/BANK/WAL / Cr LH-CREDIT-REC (Zero Double-Count)
  const heads = getLedgerHeads();
  const accObj = heads.find(h => h.id === accId) || { name: accId };
  const entries = getJournalEntries();
  entries.unshift({
    id: "JE-" + Date.now(),
    autoRef: "CBREC-" + buyerId + "-" + Date.now(),
    date,
    voucherNo: "CR-" + (entries.length + 101),
    type: "Contra",
    ledgerId: accId,
    ledgerName: accObj.name,
    accountId: "LH-CREDIT-REC",
    accountName: "Credit Buyer Recovery",
    amount: parseFloat(amt.toFixed(2)),
    party: `${buyer.name} (${buyer.id})`,
    narration: (note || "Credit / Baki Payment Received") + ` • Sub-Ledger: ${buyer.id}`,
    staffId: String(buyer.id)
  });
  saveJournalEntries(entries);

  document.getElementById("cbAmount").value = "";
  document.getElementById("cbNote").value = "";
  renderAccountsTab();
  if (typeof showAdminOkPopup === "function") {
    showAdminOkPopup(`₹${amt.toFixed(2)} received from ${buyer.name} (${buyer.id}) → ${accObj.name} Dr / LH-CREDIT-REC Cr!`);
  } else {
    showToast(`Received ₹${amt.toFixed(2)} from ${buyer.name} & synced to Journal!`, "💰");
  }
}

const _v17RenderAccountsTab = renderAccountsTab;
renderAccountsTab = function() {
  _v17RenderAccountsTab();
  renderCreditBuyersPanel();
};

// Keep Online Orders -> Buyers & Monthly Khata aligned with combined credit total
const _v17RenderOnlineOrdersTab = renderOnlineOrdersTab;
renderOnlineOrdersTab = function() {
  _v17RenderOnlineOrdersTab();
  const buyerTbody = document.getElementById("onlineBuyersTbody");
  if (!buyerTbody) return;
  const summary = computeBuyerCreditSummary();
  buyerTbody.querySelectorAll("tr").forEach(tr => {
    const idCell = tr.cells[0]?.innerText?.trim();
    const item = summary.find(x => x.id === idCell);
    if (item && tr.cells.length >= 6) {
      tr.cells[3].innerText = `₹${item.totalCredit.toFixed(2)}`;
      tr.cells[4].innerText = `₹${item.paid.toFixed(2)}`;
      tr.cells[5].innerText = `₹${item.due.toFixed(2)}`;
      tr.cells[5].style.color = item.due > 0 ? "var(--danger)" : "var(--secondary)";
    }
  });
};


// ============================================================================
// V19 UPGRADE: SIDEBAR SCROLL + CREDIT BUYER O/S PDF + 4s SMART AUTO-SYNC
// ============================================================================
function scrollSidebarNav(delta) {
  const nav = document.querySelector(".sidebar .nav-list");
  if (nav) nav.scrollBy({ top: delta, behavior: "smooth" });
}

function getAdminSyncIntervalMs() {
  const saved = safeGetStorage("dairy_erp_sync_interval");
  const val = parseInt(saved || "8000", 10);
  return [5000, 8000, 15000].includes(val) ? val : 8000;
}

const _v18OpenSyncModal = openSyncModal;
openSyncModal = function() {
  _v18OpenSyncModal();
  const sel = document.getElementById("gsPollIntervalSelect");
  if (sel) sel.value = String(getAdminSyncIntervalMs());
};

const _v18SaveSyncSettings = saveSyncSettings;
saveSyncSettings = function() {
  const sel = document.getElementById("gsPollIntervalSelect");
  if (sel) {
    const ms = sel.value || "4000";
    safeSetStorage("dairy_erp_sync_interval", ms);
    const sf = getStoreSettings();
    sf.syncIntervalMs = ms;
    safeSetStorage("dairy_erp_store_settings", JSON.stringify(sf));
  }
  _v18SaveSyncSettings();
  startAdminAutoPolling();
};

startAdminAutoPolling = function() {
  scheduleAdminNextPoll();
};

// Update setReportModule & generatePeriodicReports for 6th tab: Credit Buyer O/S
setReportModule = function(mod) {
  activeReportModule = mod || "all";
  const keys = ["milk", "inhouse", "online", "accounts", "all", "credit-os"];
  document.querySelectorAll("#reportModuleTabs .sub-tab-btn").forEach((b, i) => {
    b.classList.toggle("active", keys[i] === activeReportModule);
  });
  const modSel = document.getElementById("reportModuleSelect");
  if (modSel && modSel.value !== activeReportModule) modSel.value = activeReportModule;
  generatePeriodicReports();
};

let repCreditOsOnlyDue = false;
let repCreditOsSearchQuery = "";

function renderCreditOsReportSection() {
  const extraPanel = document.getElementById("repExtraModulePanel");
  if (!extraPanel) return;
  const summary = computeBuyerCreditSummary();
  const q = (repCreditOsSearchQuery || "").trim().toLowerCase();
  const filtered = summary.filter(item => {
    if (repCreditOsOnlyDue && item.due <= 0.009) return false;
    if (!q) return true;
    return item.id.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      String(item.phone).toLowerCase().includes(q);
  });

  const totCredit = filtered.reduce((s, x) => s + x.totalCredit, 0);
  const totPaid = filtered.reduce((s, x) => s + x.paid, 0);
  const totDue = filtered.reduce((s, x) => s + x.due, 0);

  extraPanel.style.display = "block";
  extraPanel.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3><span>💳</span> <span>Module 6: Credit Buyer O/S — Buyer-wise Last Closing Report</span></h3>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <input type="text" id="repCreditOsSearch" class="form-control" style="width:210px; padding:6px 10px;" placeholder="Search Buyer ID, Name, Phone..." value="${repCreditOsSearchQuery.replace(/"/g, '&quot;')}" oninput="repCreditOsSearchQuery=this.value; renderCreditOsReportSection();">
          <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.85rem; font-weight:600; cursor:pointer; background:#f8fafc; padding:6px 10px; border:1px solid var(--border); border-radius:8px;">
            <input type="checkbox" ${repCreditOsOnlyDue ? "checked" : ""} onchange="repCreditOsOnlyDue=this.checked; renderCreditOsReportSection();"> Only Due &gt; ₹0
          </label>
          <button type="button" class="btn btn-secondary btn-sm" onclick="downloadCreditBuyersClosingPdf()">📄 Download Closing O/S PDF</button>
        </div>
      </div>
      <div class="card-body">
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-label">Listed Credit Buyers</div><div class="kpi-val">${filtered.length}</div></div>
          <div class="kpi-card" style="--card-accent:#3b82f6;"><div class="kpi-label">Total Credit Billed</div><div class="kpi-val">₹${totCredit.toFixed(2)}</div></div>
          <div class="kpi-card" style="--card-accent:#10b981;"><div class="kpi-label">Total Paid / Received</div><div class="kpi-val">₹${totPaid.toFixed(2)}</div></div>
          <div class="kpi-card" style="--card-accent:#ef4444;"><div class="kpi-label">Closing O/S Balance Due</div><div class="kpi-val" style="color:${totDue>0?'var(--danger)':'var(--secondary)'};">₹${totDue.toFixed(2)}</div></div>
        </div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Buyer ID</th>
                <th>Name &amp; Phone</th>
                <th>In-House Credit (₹)</th>
                <th>Online Khata (₹)</th>
                <th>Total Credit (₹)</th>
                <th>Paid / Received (₹)</th>
                <th>Last Closing O/S (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length === 0
                ? '<tr><td colspan="7" style="text-align:center;color:#64748b;padding:20px;">No credit buyers match this filter.</td></tr>'
                : filtered.map(item => `
                  <tr>
                    <td><strong>${item.id}</strong></td>
                    <td><strong>${item.name}</strong><br><small style="color:#64748b;">${item.phone}</small></td>
                    <td>₹${item.inhouseCredit.toFixed(2)}</td>
                    <td>₹${item.onlineKhata.toFixed(2)}</td>
                    <td><strong>₹${item.totalCredit.toFixed(2)}</strong></td>
                    <td style="color:var(--primary);">₹${item.paid.toFixed(2)}</td>
                    <td style="color:${item.due>0?'var(--danger)':'var(--secondary)'}; font-weight:800;">₹${item.due.toFixed(2)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
}

const _v18GenReports = generatePeriodicReports;
generatePeriodicReports = function() {
  if (activeReportModule === "credit-os") {
    const mainKpi = document.getElementById("repMainKpiGrid");
    const mainTbl = document.getElementById("repMainTablesGrid");
    if (mainKpi) mainKpi.style.display = "none";
    if (mainTbl) mainTbl.style.display = "none";
    renderCreditOsReportSection();
    return;
  }
  const mainKpi = document.getElementById("repMainKpiGrid");
  const mainTbl = document.getElementById("repMainTablesGrid");
  if (mainKpi) mainKpi.style.display = (activeReportModule === "online" || activeReportModule === "accounts") ? "none" : "grid";
  if (mainTbl) mainTbl.style.display = (activeReportModule === "online" || activeReportModule === "accounts") ? "none" : "grid";
  _v18GenReports();
};

function downloadCreditBuyersClosingPdf() {
  const isEn = getCurrentLang() === "en";
  const summary = computeBuyerCreditSummary();
  const q = (repCreditOsSearchQuery || "").trim().toLowerCase();
  const rows = summary.filter(item => {
    if (repCreditOsOnlyDue && item.due <= 0.009) return false;
    if (!q) return true;
    return item.id.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      String(item.phone).toLowerCase().includes(q);
  });

  const totInhouse = rows.reduce((s, x) => s + x.inhouseCredit, 0);
  const totOnline = rows.reduce((s, x) => s + x.onlineKhata, 0);
  const totCredit = rows.reduce((s, x) => s + x.totalCredit, 0);
  const totPaid = rows.reduce((s, x) => s + x.paid, 0);
  const totDue = rows.reduce((s, x) => s + x.due, 0);

  const canvas = document.createElement("canvas");
  const W = 1240;
  const rowH = 42;
  const headerH = 295;
  const footerH = 140;
  const H = Math.max(1754, headerH + (rows.length + 3) * rowH + footerH);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Header Banner
  ctx.fillStyle = "#1e3a8a";
  ctx.fillRect(40, 40, W - 80, 115);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 30px Arial, sans-serif";
  ctx.fillText(isEn ? "Dairy Mitra - Credit Buyer O/S (Closing Report)" : "डेयरी मित्र - क्रेडिट खरीदार बकाया (Closing Report)", 70, 92);
  ctx.font = "18px Arial, sans-serif";
  ctx.fillStyle = "#dbeafe";
  ctx.fillText("Buyer-wise In-House Credit, Online Khata, Paid & Last Closing Balance", 70, 126);

  ctx.textAlign = "right";
  ctx.fillStyle = "#ffffff";
  ctx.font = "17px Arial, sans-serif";
  ctx.fillText("Date: " + new Date().toLocaleDateString("en-IN"), W - 70, 90);
  ctx.fillText(repCreditOsOnlyDue ? "Filter: Due > ₹0 Only" : "Filter: All Credit Buyers", W - 70, 124);
  ctx.textAlign = "left";

  // KPI Strip
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(40, 165, W - 80, 90);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 165, W - 80, 90);

  const drawKpi = (lbl, val, x, color = "#0f172a") => {
    ctx.fillStyle = "#64748b";
    ctx.font = "bold 14px Arial, sans-serif";
    ctx.fillText(lbl, x, 195);
    ctx.fillStyle = color;
    ctx.font = "bold 23px Arial, sans-serif";
    ctx.fillText(val, x, 230);
  };
  drawKpi("BUYERS COUNT", String(rows.length), 65);
  drawKpi("IN-HOUSE + ONLINE CREDIT", "₹" + totCredit.toFixed(2), 290, "#1e40af");
  drawKpi("TOTAL PAID / RECEIVED", "₹" + totPaid.toFixed(2), 620, "#059669");
  drawKpi("CLOSING O/S BALANCE DUE", "₹" + totDue.toFixed(2), 920, totDue > 0 ? "#dc2626" : "#059669");

  let y = 285;
  const cols = [
    { label: "BUYER ID", x: 55 },
    { label: "NAME & PHONE", x: 185 },
    { label: "IN-HOUSE (₹)", x: 470 },
    { label: "ONLINE (₹)", x: 620 },
    { label: "TOTAL CR (₹)", x: 760 },
    { label: "PAID (₹)", x: 910 },
    { label: "CLOSING O/S (₹)", x: 1050 }
  ];

  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(40, y, W - 80, rowH);
  ctx.fillStyle = "#334155";
  ctx.font = "bold 15px Arial, sans-serif";
  cols.forEach(c => ctx.fillText(c.label, c.x, y + 27));
  y += rowH;

  rows.forEach((r, idx) => {
    ctx.fillStyle = idx % 2 === 0 ? "#ffffff" : "#f8fafc";
    ctx.fillRect(40, y, W - 80, rowH);
    ctx.strokeStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(40, y + rowH);
    ctx.lineTo(W - 40, y + rowH);
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 15px Arial, sans-serif";
    ctx.fillText(r.id, cols[0].x, y + 27);
    ctx.font = "15px Arial, sans-serif";
    ctx.fillText(`${String(r.name).slice(0, 18)} (${r.phone})`, cols[1].x, y + 27);
    ctx.fillText("₹" + r.inhouseCredit.toFixed(2), cols[2].x, y + 27);
    ctx.fillText("₹" + r.onlineKhata.toFixed(2), cols[3].x, y + 27);
    ctx.font = "bold 15px Arial, sans-serif";
    ctx.fillText("₹" + r.totalCredit.toFixed(2), cols[4].x, y + 27);
    ctx.fillStyle = "#1e40af";
    ctx.fillText("₹" + r.paid.toFixed(2), cols[5].x, y + 27);
    ctx.fillStyle = r.due > 0 ? "#dc2626" : "#059669";
    ctx.fillText("₹" + r.due.toFixed(2), cols[6].x, y + 27);
    y += rowH;
  });

  // Grand Total
  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(40, y, W - 80, rowH + 4);
  ctx.strokeStyle = "#94a3b8";
  ctx.strokeRect(40, y, W - 80, rowH + 4);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 16px Arial, sans-serif";
  ctx.fillText("GRAND TOTAL", cols[0].x, y + 28);
  ctx.fillText("₹" + totInhouse.toFixed(2), cols[2].x, y + 28);
  ctx.fillText("₹" + totOnline.toFixed(2), cols[3].x, y + 28);
  ctx.fillText("₹" + totCredit.toFixed(2), cols[4].x, y + 28);
  ctx.fillStyle = "#1e40af";
  ctx.fillText("₹" + totPaid.toFixed(2), cols[5].x, y + 28);
  ctx.fillStyle = totDue > 0 ? "#dc2626" : "#059669";
  ctx.fillText("₹" + totDue.toFixed(2), cols[6].x, y + 28);

  const fy = y + 85;
  ctx.fillStyle = "#64748b";
  ctx.font = "15px Arial, sans-serif";
  ctx.fillText("* Computer-generated Credit Buyer Closing O/S Report. Dairy Mitra ERP.", 45, fy);
  ctx.strokeStyle = "#64748b";
  ctx.beginPath();
  ctx.moveTo(W - 260, fy - 18);
  ctx.lineTo(W - 50, fy - 18);
  ctx.stroke();
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 16px Arial, sans-serif";
  ctx.fillText("Dairy Operator Signature", W - 250, fy + 6);

  buildPdfFromCanvas(canvas, `Credit_Buyers_Closing_OS_${new Date().toISOString().slice(0, 10)}.pdf`);
  showToast("Credit Buyer O/S Closing PDF downloaded!", "📄");
}

const _v18ExportReportToCSV = exportReportToCSV;
exportReportToCSV = function() {
  if (typeof activeReportModule !== "undefined" && activeReportModule === "ledger-date") { downloadLedgerDateCsv(); return; }
  if (typeof activeReportModule !== "undefined" && activeReportModule === "credit-os") {
    const summary = computeBuyerCreditSummary();
    const esc = v => '"' + String(v === undefined || v === null ? "" : v).replace(/"/g, '""') + '"';
    const csvRows = [["Buyer_ID", "Name", "Phone", "InHouse_Credit_INR", "Online_Khata_INR", "Total_Credit_INR", "Paid_INR", "Closing_OS_INR"].join(",")];
    summary.forEach(item => {
      csvRows.push([esc(item.id), esc(item.name), esc(item.phone), item.inhouseCredit.toFixed(2), item.onlineKhata.toFixed(2), item.totalCredit.toFixed(2), item.paid.toFixed(2), item.due.toFixed(2)].join(","));
    });
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `credit_buyers_closing_os_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Credit Buyers O/S CSV downloaded!", "📥");
    return;
  }
  _v18ExportReportToCSV();
};


// ============================================================================
// V21 UPGRADE: MEMBER STATEMENT SEARCH (ID/NAME/PHONE) + PAYMENT MODE + ACCOUNTS SYNC
// ============================================================================
function filterStmtMembersList() {
  const q = (document.getElementById("stmtMemberSearch")?.value || "").trim().toLowerCase();
  const stmtSelect = document.getElementById("stmtMemberSelect");
  if (!stmtSelect) return;
  const data = getAppData();
  const prevVal = stmtSelect.value;
  const selPlaceholder = getCurrentLang() === "en" ? "-- Select Member --" : "-- सदस्य चुनें --";

  const matched = (data.members || []).filter(m =>
    !q ||
    String(m.id || "").toLowerCase().includes(q) ||
    String(m.name || "").toLowerCase().includes(q) ||
    String(trData(m.name) || "").toLowerCase().includes(q) ||
    String(m.phone || "").toLowerCase().includes(q) ||
    String(m.village || "").toLowerCase().includes(q)
  );

  stmtSelect.innerHTML = `<option value="">${selPlaceholder}</option>` +
    matched.map(m => `<option value="${m.id}">${m.id} - ${trData(m.name)} (${m.phone || "-"} • ${trData(m.village)})</option>`).join("");

  if (q && matched.length === 1) {
    stmtSelect.value = matched[0].id;
    generateMemberStatement();
  } else if (prevVal && matched.some(m => m.id === prevVal)) {
    stmtSelect.value = prevVal;
  }
}

const _v20PopulateMemberDropdowns = populateMemberDropdowns;
populateMemberDropdowns = function() {
  _v20PopulateMemberDropdowns();
  filterStmtMembersList();
};

function populateStmtPaymentModes() {
  const sel = document.getElementById("stmtPaymentMode");
  if (!sel) return;
  const payAccounts = getLedgerHeads().filter(h => h.accountType === "Cash" || h.accountType === "Bank" || h.accountType === "Wallet");
  const prev = sel.value;
  sel.innerHTML = payAccounts.map(a => `<option value="${a.id}">${a.name} (${a.accountType})</option>`).join("");
  if (prev && payAccounts.some(a => a.id === prev)) sel.value = prev;
}

const _v20RenderStatementTab = renderStatementTab;
renderStatementTab = function() {
  _v20RenderStatementTab();
  populateStmtPaymentModes();
};

function recordMemberPayoutJournal(payId, dateStr, accId, amount, memberName, memberId) {
  if (!amount || amount <= 0 || !accId) return;
  const heads = getLedgerHeads();
  if (!heads.some(h => h.id === "LH-MILK-PAYOUT")) {
    heads.push({ id: "LH-MILK-PAYOUT", name: "Milk Purchase Payout", group: "Expenses", accountType: "Ledger", openingBalance: 0, accountNo: "" });
    safeSetStorage("dairy_erp_ledger_heads", JSON.stringify(heads));
  }
  const accObj = heads.find(h => h.id === accId) || { name: accId };
  const entries = getJournalEntries();
  const autoRef = "MEMPAY-" + payId;
  if (entries.some(e => e.autoRef === autoRef)) return;
  entries.unshift({
    id: "JE-" + Date.now() + Math.floor(Math.random() * 100),
    autoRef: autoRef,
    date: dateStr || new Date().toISOString().slice(0, 10),
    voucherNo: "MP-" + String(payId).slice(-4),
    type: "Expense",
    ledgerId: "LH-MILK-PAYOUT",
    ledgerName: "Milk Purchase Payout",
    accountId: accId,
    accountName: accObj.name,
    amount: parseFloat(amount.toFixed(2)),
    party: `${memberName} (${memberId})`,
    narration: "Member Milk Payment"
  });
  saveJournalEntries(entries);
}

saveMemberPayment = function() {
  const mid = document.getElementById("stmtMemberSelect").value;
  const date = document.getElementById("stmtPaidDate").value;
  const amount = parseFloat(document.getElementById("stmtPaidAmount").value);
  const accId = document.getElementById("stmtPaymentMode")?.value || "";
  const isEn = getCurrentLang() === "en";

  if (!mid) {
    showConfirmModal(isEn ? "Please select a member first!" : "कृपया पहले सदस्य चुनें!", true);
    return;
  }
  if (!date) {
    showConfirmModal(isEn ? "Please select payment date!" : "कृपया भुगतान तिथि चुनें!", true);
    return;
  }
  if (isNaN(amount) || amount <= 0) {
    showConfirmModal(isEn ? "Please enter a valid paid amount!" : "कृपया सही भुगतान राशि दर्ज करें!", true);
    return;
  }

  const data = getAppData();
  if (!Array.isArray(data.memberPayments)) data.memberPayments = [];
  const accObj = getLedgerHeads().find(h => h.id === accId);
  const modeLabel = accObj ? `${accObj.name} (${accObj.accountType})` : "Cash";
  const payId = "PAY-" + Date.now();
  const member = (data.members || []).find(m => m.id === mid) || { name: mid };

  data.memberPayments.unshift({
    id: payId,
    memberId: mid,
    date: date,
    amount: parseFloat(amount.toFixed(2)),
    paymentMode: modeLabel,
    accountId: accId
  });
  saveAppData(data);
  recordMemberPayoutJournal(payId, date, accId, amount, trData(member.name), mid);

  document.getElementById("stmtPaidAmount").value = "";
  generateMemberStatement();
  showToast(isEn ? `Payment of ₹${amount.toFixed(2)} (${modeLabel}) saved & synced!` : `₹${amount.toFixed(2)} (${modeLabel}) भुगतान सुरक्षित किया गया!`, "💰");
};

saveAndPrintMemberSlip = function() {
  const mid = document.getElementById("stmtMemberSelect").value;
  const date = document.getElementById("stmtPaidDate").value;
  const rawAmt = document.getElementById("stmtPaidAmount").value.trim();
  const amount = parseFloat(rawAmt);
  const accId = document.getElementById("stmtPaymentMode")?.value || "";
  const isEn = getCurrentLang() === "en";

  if (!mid) {
    showConfirmModal(isEn ? "Please select a member first!" : "कृपया पहले सदस्य चुनें!", true);
    return;
  }

  if (rawAmt !== "" && !isNaN(amount) && amount > 0) {
    if (!date) {
      showConfirmModal(isEn ? "Please select payment date!" : "कृपया भुगतान तिथि चुनें!", true);
      return;
    }
    const data = getAppData();
    if (!Array.isArray(data.memberPayments)) data.memberPayments = [];
    const accObj = getLedgerHeads().find(h => h.id === accId);
    const modeLabel = accObj ? `${accObj.name} (${accObj.accountType})` : "Cash";
    const payId = "PAY-" + Date.now();
    const member = (data.members || []).find(m => m.id === mid) || { name: mid };

    data.memberPayments.unshift({
      id: payId,
      memberId: mid,
      date: date,
      amount: parseFloat(amount.toFixed(2)),
      paymentMode: modeLabel,
      accountId: accId
    });
    saveAppData(data);
    recordMemberPayoutJournal(payId, date, accId, amount, trData(member.name), mid);

    document.getElementById("stmtPaidAmount").value = "";
    generateMemberStatement();
    showToast(isEn ? `Payment of ₹${amount.toFixed(2)} (${modeLabel}) saved & synced!` : `₹${amount.toFixed(2)} (${modeLabel}) भुगतान सुरक्षित किया गया!`, "💰");
  }

  setTimeout(() => { downloadMemberPdfSlip(); }, 150);
};

const _v20DeleteMemberPayment = deleteMemberPayment;
deleteMemberPayment = async function(payId) {
  const beforeLen = (getAppData().memberPayments || []).length;
  await _v20DeleteMemberPayment(payId);
  const afterLen = (getAppData().memberPayments || []).length;
  if (afterLen < beforeLen) {
    const autoRef = "MEMPAY-" + payId;
    const entries = getJournalEntries();
    const filtered = entries.filter(e => e.autoRef !== autoRef);
    if (filtered.length !== entries.length) {
      saveJournalEntries(filtered);
    }
  }
};

// Show paymentMode badge in Statement table payment rows
const _v20GenerateMemberStatement = generateMemberStatement;
generateMemberStatement = function() {
  _v20GenerateMemberStatement();
  populateStmtPaymentModes();
  const mid = document.getElementById("stmtMemberSelect")?.value;
  if (!mid) return;
  const data = getAppData();
  const tbody = document.getElementById("stmtTableBody");
  if (!tbody) return;
  tbody.querySelectorAll("tr").forEach(tr => {
    const delBtn = tr.querySelector("button[onclick^='deleteMemberPayment']");
    if (delBtn && tr.cells.length >= 9) {
      const m = delBtn.getAttribute("onclick").match(/deleteMemberPayment\('([^']+)'\)/);
      if (m) {
        const pay = (data.memberPayments || []).find(p => String(p.id) === String(m[1]));
        if (pay && pay.paymentMode) {
          tr.cells[2].innerHTML = `<span class="badge badge-blue" style="font-size:0.74rem;">${pay.paymentMode}</span>`;
        }
      }
    }
  });
};


// ============================================================================
// V22 UPGRADE: ADMIN BRANDING (LOGO & NAME ADD / UPDATE) + STORE_SETTINGS SYNC
// ============================================================================
const DEFAULT_ADMIN_BRANDING_PROFILE = {
  id: "BRAND-DEFAULT",
  title: "Dairy Mitra ERP",
  subtitle: "Smart Dairy Management",
  logo: "🥛",
  isDefault: true
};

function getAdminBrandingState() {
  const sf = getStoreSettings();
  let profiles = [];
  try {
    if (sf.adminBrandingProfiles) {
      const parsed = typeof sf.adminBrandingProfiles === "string"
        ? JSON.parse(sf.adminBrandingProfiles)
        : sf.adminBrandingProfiles;
      if (Array.isArray(parsed)) profiles = parsed;
    }
  } catch (e) {}
  if (profiles.length === 0) {
    profiles = [{ ...DEFAULT_ADMIN_BRANDING_PROFILE }];
  }
  let activeId = sf.activeAdminBrandingId || profiles[0].id;
  if (!profiles.some(p => String(p.id) === String(activeId))) {
    activeId = profiles[0].id;
  }
  return { profiles, activeId };
}

function saveAdminBrandingState(profiles, activeId) {
  const sf = getStoreSettings();
  sf.adminBrandingProfiles = JSON.stringify(profiles);
  sf.activeAdminBrandingId = activeId;
  safeSetStorage("dairy_erp_store_settings", JSON.stringify(sf));
  triggerAutoSync(getAppData());
}

function isImageLogoValue(val) {
  const s = String(val || "").trim();
  return s.startsWith("http://") || s.startsWith("https://") || s.startsWith("data:image/") || s.startsWith("images/") || s.startsWith("/");
}

function renderLogoHtml(logoVal) {
  const s = String(logoVal || "").trim() || "🥛";
  if (isImageLogoValue(s)) {
    const safeSrc = s.replace(/"/g, "&quot;");
    return `<img src="${safeSrc}" alt="Logo" style="width:100%;height:100%;object-fit:cover;border-radius:10px;">`;
  }
  return s;
}

function applyAdminBranding() {
  const { profiles, activeId } = getAdminBrandingState();
  const active = profiles.find(p => String(p.id) === String(activeId)) || DEFAULT_ADMIN_BRANDING_PROFILE;
  const title = active.title || DEFAULT_ADMIN_BRANDING_PROFILE.title;
  const subtitle = active.subtitle || DEFAULT_ADMIN_BRANDING_PROFILE.subtitle;
  const logo = active.logo || "🥛";

  const sbIcon = document.querySelector(".sidebar-header .brand-icon");
  const sbTitle = document.querySelector(".sidebar-header .brand-title");
  const sbSub = document.querySelector(".sidebar-header .brand-subtitle");
  if (sbIcon) sbIcon.innerHTML = renderLogoHtml(logo);
  if (sbTitle) sbTitle.innerText = title;
  if (sbSub) sbSub.innerText = subtitle;

  const lockLogo = document.querySelector(".passcode-card .passcode-logo");
  const lockTitle = document.querySelector(".passcode-card h2");
  if (lockLogo) lockLogo.innerHTML = renderLogoHtml(logo);
  if (lockTitle) {
    const isEn = getCurrentLang() === "en";
    lockTitle.innerText = isEn ? `Welcome to ${title}` : `${title} में स्वागत है`;
  }

  document.title = `${title} - ${subtitle}`;
  const mobLogo = document.getElementById("mobileAppLogo");
  const mobTitle = document.getElementById("mobileAppTitle");
  if (mobLogo) mobLogo.innerHTML = renderLogoHtml(logo);
  if (mobTitle) mobTitle.innerText = title.replace(/\s*ERP$/i, "");
}

function updateAdminBrandingPreview() {
  const title = (document.getElementById("brandAdminTitleInput")?.value || "").trim() || "Dairy Mitra ERP";
  const sub = (document.getElementById("brandAdminSubtitleInput")?.value || "").trim() || "Smart Dairy Management";
  const logo = (document.getElementById("brandAdminLogoInput")?.value || "").trim() || "🥛";

  const iconEl = document.getElementById("brandAdminPreviewIcon");
  const titleEl = document.getElementById("brandAdminPreviewTitle");
  const subEl = document.getElementById("brandAdminPreviewSub");
  if (iconEl) iconEl.innerHTML = renderLogoHtml(logo);
  if (titleEl) titleEl.innerText = title;
  if (subEl) subEl.innerText = sub;
}

function handleAdminLogoUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const img = new Image();
    img.onload = function() {
      const maxDim = 128;
      let w = img.width, h = img.height;
      if (w > h && w > maxDim) { h = Math.round((h * maxDim) / w); w = maxDim; }
      else if (h >= w && h > maxDim) { w = Math.round((w * maxDim) / h); h = maxDim; }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL("image/png");
      const inp = document.getElementById("brandAdminLogoInput");
      if (inp) inp.value = dataUrl;
      updateAdminBrandingPreview();
      showToast("Logo image loaded! Click Add/Update to save.", "🖼️");
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function renderAdminBrandingPanel() {
  const { profiles, activeId } = getAdminBrandingState();
  const tbody = document.getElementById("adminBrandingTbody");
  if (!tbody) return;
  tbody.innerHTML = profiles.map(p => {
    const isActive = String(p.id) === String(activeId);
    const logoPreview = isImageLogoValue(p.logo)
      ? `<img src="${String(p.logo).replace(/"/g, "&quot;")}" alt="Logo" style="width:36px;height:36px;object-fit:cover;border-radius:8px;border:1px solid var(--border);">`
      : `<span style="font-size:1.5rem;">${p.logo || "🥛"}</span>`;
    return `
      <tr>
        <td>${logoPreview}</td>
        <td><strong>${p.title || "-"}</strong></td>
        <td><small style="color:var(--text-muted);">${p.subtitle || "-"}</small></td>
        <td><span class="badge ${isActive ? "badge-green" : "badge-blue"}">${isActive ? "✅ Active" : "Inactive"}</span></td>
        <td style="white-space:nowrap;">
          ${isActive ? "" : `<button type="button" class="btn btn-secondary btn-sm" style="padding:4px 8px;margin-right:4px;" onclick="activateAdminBranding('${p.id}')">✅ Set Active</button>`}
          <button type="button" class="btn btn-outline btn-sm" style="padding:4px 8px;margin-right:4px;" onclick="editAdminBranding('${p.id}')">✏️ Edit</button>
          <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);padding:4px 8px;" onclick="deleteAdminBranding('${p.id}')">🗑️</button>
        </td>
      </tr>
    `;
  }).join("");
  updateAdminBrandingPreview();
}

function handleSaveAdminBranding(e) {
  e.preventDefault();
  const editId = (document.getElementById("editBrandingId")?.value || "").trim();
  const title = (document.getElementById("brandAdminTitleInput")?.value || "").trim();
  const subtitle = (document.getElementById("brandAdminSubtitleInput")?.value || "").trim() || "Smart Dairy Management";
  const logo = (document.getElementById("brandAdminLogoInput")?.value || "").trim() || "🥛";
  if (!title) return;

  const state = getAdminBrandingState();
  let newActiveId = state.activeId;

  if (editId) {
    const idx = state.profiles.findIndex(p => String(p.id) === String(editId));
    if (idx !== -1) {
      state.profiles[idx] = { ...state.profiles[idx], title, subtitle, logo };
      newActiveId = state.profiles[idx].id;
    }
    showToast(`Branding "${title}" updated & activated!`, "🎨");
  } else {
    const newId = "BRAND-" + Date.now().toString().slice(-4);
    state.profiles.push({ id: newId, title, subtitle, logo });
    newActiveId = newId;
    showToast(`Branding "${title}" added & activated!`, "🎨");
  }

  saveAdminBrandingState(state.profiles, newActiveId);
  cancelAdminBrandingEdit();
  applyAdminBranding();
  renderAdminBrandingPanel();
}

function editAdminBranding(id) {
  const { profiles } = getAdminBrandingState();
  const p = profiles.find(x => String(x.id) === String(id));
  if (!p) return;
  document.getElementById("editBrandingId").value = p.id;
  document.getElementById("brandAdminTitleInput").value = p.title || "";
  document.getElementById("brandAdminSubtitleInput").value = p.subtitle || "";
  document.getElementById("brandAdminLogoInput").value = p.logo || "";
  document.getElementById("brandingFormTitle").innerText = "Edit Admin Branding Profile";
  document.getElementById("saveBrandingBtn").innerText = "💾 Update & Activate";
  document.getElementById("cancelBrandingEditBtn").style.display = "inline-flex";
  updateAdminBrandingPreview();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function cancelAdminBrandingEdit() {
  const form = document.getElementById("adminBrandingForm");
  if (form) form.reset();
  const editEl = document.getElementById("editBrandingId");
  if (editEl) editEl.value = "";
  const titleEl = document.getElementById("brandingFormTitle");
  if (titleEl) titleEl.innerText = "Admin Branding — Logo & Name (Add / Update)";
  const btnEl = document.getElementById("saveBrandingBtn");
  if (btnEl) btnEl.innerText = "➕ Add & Activate Branding";
  const cancelEl = document.getElementById("cancelBrandingEditBtn");
  if (cancelEl) cancelEl.style.display = "none";
  updateAdminBrandingPreview();
}

function activateAdminBranding(id) {
  const { profiles } = getAdminBrandingState();
  if (!profiles.some(p => String(p.id) === String(id))) return;
  saveAdminBrandingState(profiles, id);
  applyAdminBranding();
  renderAdminBrandingPanel();
  showToast("Admin Branding activated & synced!", "✅");
}

async function deleteAdminBranding(id) {
  const state = getAdminBrandingState();
  if (state.profiles.length <= 1) {
    showConfirmModal("At least one Admin Branding profile must remain!", true);
    return;
  }
  if (await showConfirmModal("Delete this Admin Branding profile?")) {
    const remaining = state.profiles.filter(p => String(p.id) !== String(id));
    const nextActive = String(state.activeId) === String(id) ? remaining[0].id : state.activeId;
    saveAdminBrandingState(remaining, nextActive);
    applyAdminBranding();
    renderAdminBrandingPanel();
    showToast("Branding profile deleted", "🗑️");
  }
}

function resetDefaultAdminBranding() {
  const state = getAdminBrandingState();
  let def = state.profiles.find(p => p.id === "BRAND-DEFAULT");
  if (!def) {
    def = { ...DEFAULT_ADMIN_BRANDING_PROFILE };
    state.profiles.unshift(def);
  } else {
    def.title = DEFAULT_ADMIN_BRANDING_PROFILE.title;
    def.subtitle = DEFAULT_ADMIN_BRANDING_PROFILE.subtitle;
    def.logo = DEFAULT_ADMIN_BRANDING_PROFILE.logo;
  }
  saveAdminBrandingState(state.profiles, def.id);
  cancelAdminBrandingEdit();
  applyAdminBranding();
  renderAdminBrandingPanel();
  showToast("Default Dairy Mitra ERP branding restored!", "🔄");
}

setSettingsSubTab = function(tab) {
  const admPanel = document.getElementById("settingsAdminPanel");
  const shopPanel = document.getElementById("settingsShopPanel");
  const brandPanel = document.getElementById("settingsBrandingPanel");
  if (admPanel) admPanel.style.display = tab === "admin" ? "block" : "none";
  if (shopPanel) shopPanel.style.display = tab === "shop" ? "block" : "none";
  if (brandPanel) brandPanel.style.display = tab === "branding" ? "block" : "none";
  document.querySelectorAll("#settingsSubTabs .sub-tab-btn").forEach((b, i) => {
    const keys = ["admin", "shop", "branding"];
    b.classList.toggle("active", keys[i] === tab);
  });
  if (tab === "branding") renderAdminBrandingPanel();
};

const _v21RenderSettingsTab = renderSettingsTab;
renderSettingsTab = function() {
  _v21RenderSettingsTab();
  renderAdminBrandingPanel();
};

const _v21SetLanguage = setLanguage;
setLanguage = function(lang) {
  _v21SetLanguage(lang);
  applyAdminBranding();
};

const _v21InitApp = initApp;
initApp = function() {
  _v21InitApp();
  applyAdminBranding();
};

window.addEventListener("DOMContentLoaded", applyAdminBranding);


// ============================================================================
// V24 UPGRADE: GOOGLE DRIVE / PHOTOS FIT-TO-SCREEN LOGO & SALES ITEMS IMAGES
// ============================================================================
function buildFitImgTag(rawUrl, fallbackEmoji = "🥛", extraStyle = "width:100%;height:100%;object-fit:cover;display:block;") {
  const norm = normalizeCloudImageUrl(rawUrl);
  const fb = getGoogleDriveFallbackUrl(rawUrl);
  const safeNorm = norm.replace(/"/g, "&quot;");
  const safeFb = fb.replace(/"/g, "&quot;");
  const safeEmoji = String(fallbackEmoji || "🥛").replace(/'/g, "");
  return `<img src="${safeNorm}" data-fb="${safeFb}" alt="Img" style="${extraStyle}" onerror="if(this.dataset.fb && !this.dataset.tried){this.dataset.tried='1';this.src=this.dataset.fb;}else{this.parentNode.innerHTML='${safeEmoji}';}">`;
}

renderLogoHtml = function(logoVal) {
  const s = normalizeCloudImageUrl(logoVal);
  if (!s) return "🥛";
  if (isImageLogoValue(s)) {
    return buildFitImgTag(s, "🥛", "width:100%;height:100%;object-fit:cover;border-radius:10px;display:block;");
  }
  return s;
};

const _v23UpdateAdminBrandingPreview = updateAdminBrandingPreview;
updateAdminBrandingPreview = function() {
  _v23UpdateAdminBrandingPreview();
  const raw = (document.getElementById("brandAdminLogoInput")?.value || "").trim();
  const hintEl = document.getElementById("brandLogoHint");
  if (hintEl) {
    if (isGooglePhotosPageLink(raw)) {
      hintEl.style.display = "block";
      hintEl.innerText = "Tip: Google Photos share link is a webpage. Open photo → Right-Click → 'Copy image address' (lh3.googleusercontent.com/...) or use a Google Drive link.";
    } else {
      hintEl.style.display = "none";
    }
  }
};

const _v23HandleSaveAdminBranding = handleSaveAdminBranding;
handleSaveAdminBranding = function(e) {
  const inp = document.getElementById("brandAdminLogoInput");
  if (inp && inp.value.trim()) {
    inp.value = normalizeCloudImageUrl(inp.value.trim());
  }
  _v23HandleSaveAdminBranding(e);
};

function updateSalesItemImgPreview() {
  const inp = document.getElementById("itemImageInput");
  const box = document.getElementById("itemImagePreviewBox");
  const hint = document.getElementById("itemImageHint");
  if (!inp || !box) return;
  const raw = inp.value.trim();
  if (hint) {
    if (isGooglePhotosPageLink(raw)) {
      hint.style.display = "block";
      hint.innerText = "Tip: Google Photos share link is a webpage. Open photo → Right-Click → 'Copy image address' (lh3.googleusercontent.com/...) or use a Google Drive link.";
    } else {
      hint.style.display = "none";
    }
  }
  if (!raw) {
    box.innerHTML = "🥛";
    return;
  }
  const norm = normalizeCloudImageUrl(raw);
  if (isImageLogoValue(norm)) {
    box.innerHTML = buildFitImgTag(norm, "🥛");
  } else {
    box.innerHTML = "🥛";
  }
}

const _v23HandleSaveSalesItem = handleSaveSalesItem;
handleSaveSalesItem = function(e) {
  const inp = document.getElementById("itemImageInput");
  if (inp && inp.value.trim()) {
    inp.value = normalizeCloudImageUrl(inp.value.trim());
  }
  _v23HandleSaveSalesItem(e);
  updateSalesItemImgPreview();
};

const _v23EditSalesItem = editSalesItem;
editSalesItem = function(itemId) {
  _v23EditSalesItem(itemId);
  updateSalesItemImgPreview();
};

const _v23CancelSalesItemEdit = cancelSalesItemEdit;
cancelSalesItemEdit = function() {
  _v23CancelSalesItemEdit();
  updateSalesItemImgPreview();
};

const _v23RenderSalesItemsTab = renderSalesItemsTab;
renderSalesItemsTab = function() {
  _v23RenderSalesItemsTab();
  const tbody = document.getElementById("salesItemsTbody");
  if (!tbody) return;
  const data = getAppData();
  tbody.querySelectorAll("tr").forEach(tr => {
    const editBtn = tr.querySelector("button[onclick^='editSalesItem']");
    if (!editBtn) return;
    const m = editBtn.getAttribute("onclick").match(/editSalesItem\('([^']+)'\)/);
    if (!m) return;
    const p = (data.products || []).find(x => String(x.id) === String(m[1]));
    if (p && p.imageUrl && tr.cells[0] && !tr.cells[0].querySelector("img")) {
      const thumbWrap = document.createElement("span");
      thumbWrap.style.cssText = "display:inline-flex;width:32px;height:32px;border-radius:6px;overflow:hidden;vertical-align:middle;margin-right:8px;border:1px solid var(--border);";
      thumbWrap.innerHTML = buildFitImgTag(p.imageUrl, p.icon || "📦");
      tr.cells[0].insertBefore(thumbWrap, tr.cells[0].firstChild);
    }
  });
};


// ============================================================================
// V30: RIDER COUNTER CASH DEPOSIT VERIFICATION (DOUBLE-ENTRY SAFE)
// ============================================================================
function renderRiderCashDepositsPanel(data) {
  const tbody = document.getElementById("riderCashDepositsTbody");
  if (!tbody) return;
  const list = Array.isArray(data && data.riderCashDeposits) ? data.riderCashDeposits : [];
  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#64748b;padding:14px;">No rider cash deposit requests yet.</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(d => {
    const isVerified = String(d.status || "").toLowerCase() === "verified";
    const amt = parseFloat(d.amount || 0) || 0;
    return `
      <tr>
        <td><strong>${String(d.id || "")}</strong></td>
        <td><small>${escapeHtml(formatCleanDateTimeIST(d.date, d.time))}</small></td>
        <td><strong>${String(d.riderName || "-")}</strong><br><small>${String(d.riderPhone || "")}</small></td>
        <td><strong style="color:var(--secondary);">₹${amt.toFixed(2)}</strong></td>
        <td><small>${String(d.note || "-")}</small></td>
        <td><span class="status-pill ${isVerified ? "st-delivered" : "st-pending"}">${isVerified ? "✅ Verified" : "⏳ Pending"}</span></td>
        <td>
          ${isVerified
            ? `<small style="color:#059669;">Credited (${String(d.journalRef || "Cash")})</small>`
            : `<button type="button" class="btn btn-primary btn-sm" onclick="verifyCashDepositAdmin('${String(d.id || "")}')">✅ Verify &amp; Credit Cash</button>`}
        </td>
      </tr>
    `;
  }).join("");
}

async function verifyCashDepositAdmin(depositId) {
  const cfg = (typeof getSyncConfig === "function") ? getSyncConfig() : null;
  const url = cfg && cfg.url ? cfg.url : "";
  if (!url) {
    showToast("Google Sheet URL not configured!");
    return;
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      body: JSON.stringify({
        action: "verifyCashDeposit",
        depositId,
        verifiedBy: "Admin"
      })
    });
    const json = await res.json();
    if (json.status !== "success") {
      showToast("Verify failed: " + (json.message || "Error"));
      return;
    }
    const data = getAppData();
    if (Array.isArray(data.riderCashDeposits)) {
      const dep = data.riderCashDeposits.find(x => String(x.id) === String(depositId));
      if (dep) {
        dep.status = "Verified";
        dep.verifiedBy = "Admin";
        dep.verifiedAt = json.verifiedAt || new Date().toISOString().slice(0, 16).replace("T", " ");
        if (json.journalEntry) dep.journalRef = json.journalEntry.id;
      }
    }
    // V31.26.0 Critical Fix: Write new JEs into dairy_erp_journal_entries BEFORE saveAppData() so ACC-CASH reflects immediately & auto-sync never wipes them
    const localJes = (typeof getJournalEntries === "function") ? getJournalEntries() : [];
    const mergeJe = (je) => {
      if (je && je.id && !localJes.some(j => String(j.id) === String(je.id))) {
        localJes.unshift(je);
      }
    };
    if (Array.isArray(json.codJournalEntries)) json.codJournalEntries.forEach(mergeJe);
    if (json.journalEntry) mergeJe(json.journalEntry);
    safeSetStorage("dairy_erp_journal_entries", JSON.stringify(localJes));
    data.journalEntries = localJes;
    saveAppData(data);
    renderOnlineOrdersTab();
    if (typeof renderAccountsTab === "function") renderAccountsTab();
    if (typeof showAdminOkPopup === "function") showAdminOkPopup("Cash Verified & Credited to Admin Cash-in-Hand (ACC-CASH Dr / LH-COD-RECV Cr)!");
    else showToast("Cash Verified & Credited to Admin Cash-in-Hand!", "✅");
  } catch (err) {
    showToast("Verify error: " + err.message);
  }
}


// ============================================================================
// V31.26.0: COD COLLECTION RECEIVABLES (5th Accounts Sub-Tab) & LEDGER DATE-WISE REPORT (7th Report)
function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}


// ============================================================================
setAccountsSubTab = function(tab) {
  activeAccSubTab = tab;
  const keys = ["vouchers", "wallets", "ledgers", "credit-buyers", "cod-collection"];
  document.querySelectorAll("#tab-accounts .sub-tab-btn").forEach((b, i) => {
    b.classList.toggle("active", keys[i] === tab);
  });
  const mapIds = {
    "vouchers": "accVouchersPanel",
    "wallets": "accWalletsPanel",
    "ledgers": "accLedgersPanel",
    "credit-buyers": "accCreditBuyersPanel",
    "cod-collection": "accCodCollectionPanel"
  };
  Object.keys(mapIds).forEach(k => {
    const el = document.getElementById(mapIds[k]);
    if (el) el.style.display = (k === tab) ? "block" : "none";
  });
  renderAccountsTab();
  if (tab === "cod-collection" && typeof pullFromGoogleSheet === "function") {
    try { pullFromGoogleSheet(true); } catch (e) {}
  }
};

const _v3106OrigRenderAccountsTab = renderAccountsTab;
renderAccountsTab = function() {
  _v3106OrigRenderAccountsTab();
  if (typeof renderCodCollectionPanel === "function") renderCodCollectionPanel();
};

function getRiderCodSubLedgerLabel(staffId, staffName, staffList) {
  const list = Array.isArray(staffList) ? staffList : [];
  const rid = String(staffId || "").trim();
  const rnm = String(staffName || "").trim().toLowerCase();
  const found = list.find(s => (rid && String(s.id || "").trim() === rid) || (rnm && String(s.name || "").trim().toLowerCase() === rnm));
  if (found) {
    return String(found.codLedgerId || (String(found.id || "").trim() + "-COD-RECV")).trim();
  }
  return rid ? (rid + "-COD-RECV") : (String(staffName || "RIDER").trim() + "-COD-RECV");
}

function renderCodCollectionPanel() {
  const kpiBox = document.getElementById("codCollectionKpiGrid");
  const riderTbody = document.getElementById("codRiderSummaryTbody");
  const depTbody = document.getElementById("codDepositsAdminTbody");
  if (!kpiBox || !riderTbody || !depTbody) return;

  const data = getAppData() || {};
  const orders = Array.isArray(data.onlineOrders) ? data.onlineOrders : [];
  const deposits = Array.isArray(data.riderCashDeposits) ? data.riderCashDeposits : [];
  const staffList = Array.isArray(data.staffDirectory) ? data.staffDirectory : [];
  const balances = computeAccountBalances();
  const netRecvBal = parseFloat(balances["LH-COD-RECV"] || 0) || 0;

  let totalCollected = 0;
  let totalPendingVerify = 0;
  let totalVerified = 0;
  const riderMap = {};

  function ensureRider(key, name, subLedger) {
    if (!riderMap[key]) {
      riderMap[key] = { subLedger, riderId: "", name: name || "Delivery Boy", orders: 0, orderIds: [], collected: 0, pendingVerify: 0, verified: 0 };
    }
    return riderMap[key];
  }

  orders.forEach(o => {
    if (!o) return;
    const isCod = String(o.paymentMode || "").toUpperCase().includes("COD") || String(o.paymentMethod || "").toUpperCase().includes("COD");
    const isCollected = String(o.status || "") === "Delivered" && (o.codCollected === true || String(o.codCollected || "").toLowerCase() === "true");
    if (!isCod || !isCollected) return;
    const amt = parseFloat(o.total || 0) || 0;
    const subLedger = getRiderCodSubLedgerLabel(o.deliveryBoyId, o.deliveryBoy, staffList);
    const r = ensureRider(subLedger, o.deliveryBoy || "Delivery Boy", subLedger);
    if (!r.riderId && o.deliveryBoyId) r.riderId = String(o.deliveryBoyId);
    r.orders += 1;
    if (o.id && !o.depositId) r.orderIds.push(String(o.id));
    r.collected += amt;
    totalCollected += amt;
  });

  deposits.forEach(d => {
    if (!d) return;
    const amt = parseFloat(d.amount || 0) || 0;
    const subLedger = getRiderCodSubLedgerLabel(d.riderId, d.riderName, staffList);
    const r = ensureRider(subLedger, d.riderName || "Delivery Boy", subLedger);
    if (String(d.status || "").toLowerCase() === "verified") {
      r.verified += amt;
      totalVerified += amt;
    } else {
      r.pendingVerify += amt;
      totalPendingVerify += amt;
    }
  });

  kpiBox.innerHTML = `
    <div class="kpi-card" style="--card-accent:#0284c7;">
      <div class="kpi-label">Total COD Collected</div>
      <div class="kpi-val">₹${totalCollected.toFixed(2)}</div>
      <div class="kpi-sub">Delivered &amp; Cash Collected</div>
    </div>
    <div class="kpi-card" style="--card-accent:#f59e0b;">
      <div class="kpi-label">Pending Verification</div>
      <div class="kpi-val">₹${totalPendingVerify.toFixed(2)}</div>
      <div class="kpi-sub">Awaiting Admin Verify</div>
    </div>
    <div class="kpi-card" style="--card-accent:#10b981;">
      <div class="kpi-label">Verified Cash-in-Hand</div>
      <div class="kpi-val">₹${totalVerified.toFixed(2)}</div>
      <div class="kpi-sub">Posted to ACC-CASH</div>
    </div>
    <div class="kpi-card" style="--card-accent:#ef4444;">
      <div class="kpi-label">Net LH-COD-RECV</div>
      <div class="kpi-val">₹${netRecvBal.toFixed(2)}</div>
      <div class="kpi-sub">Sundry Debtors Receivable</div>
    </div>
  `;

  const riderRows = Object.values(riderMap);
  if (riderRows.length === 0) {
    riderTbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:16px;">No COD collections recorded yet.</td></tr>';
  } else {
    riderTbody.innerHTML = riderRows.map(r => {
      const due = Math.max(0, r.collected - r.verified);
      return `
        <tr>
          <td><strong>${escapeHtml(r.subLedger)}</strong></td>
          <td>${escapeHtml(r.name)}</td>
          <td>${r.orders}</td>
          <td>₹${r.collected.toFixed(2)}</td>
          <td style="color:#b45309;font-weight:700;">₹${r.pendingVerify.toFixed(2)}</td>
          <td style="color:#15803d;font-weight:700;">₹${r.verified.toFixed(2)}</td>
          <td style="color:${due > 0 ? '#dc2626' : '#15803d'};font-weight:700;">₹${due.toFixed(2)}</td>
          <td>${(due > 0 && r.pendingVerify <= 0)
            ? `<button type="button" class="btn btn-success btn-sm" onclick="receiveRiderCodDirectlyAdmin('${escapeHtml(r.subLedger)}')">💵 Receive Cash</button>`
            : (r.pendingVerify > 0
              ? `<small style="color:#b45309;font-weight:600;">Verify Below ↓</small>`
              : `<small style="color:#15803d;font-weight:600;">✓ Settled</small>`)}</td>
        </tr>
      `;
    }).join("");
  }

  if (deposits.length === 0) {
    depTbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:16px;">No rider cash deposit requests yet.</td></tr>';
  } else {
    depTbody.innerHTML = deposits.map(d => {
      let oids = [];
      try { oids = typeof d.orderIdsJson === "string" ? JSON.parse(d.orderIdsJson) : (d.orderIdsJson || []); } catch (e) {}
      if (!Array.isArray(oids)) oids = [];
      const isVer = String(d.status || "").toLowerCase() === "verified";
      const subLedger = getRiderCodSubLedgerLabel(d.riderId, d.riderName, staffList);
      return `
        <tr>
          <td><strong>${escapeHtml(d.id || "")}</strong></td>
          <td>${escapeHtml(formatCleanDatePartIST(d.date || ""))}<br><small style="color:#64748b;">${escapeHtml(formatCleanTimePartIST(d.time || ""))}</small></td>
          <td><strong>${escapeHtml(d.riderName || "")}</strong><br><small style="color:#0369a1;font-weight:600;">${escapeHtml(subLedger)}</small></td>
          <td><small>${oids.length ? escapeHtml(oids.join(", ")) : "-"}</small></td>
          <td><strong>₹${(parseFloat(d.amount || 0) || 0).toFixed(2)}</strong></td>
          <td><small>${escapeHtml(d.note || "-")}</small></td>
          <td><span class="badge ${isVer ? 'badge-green' : 'badge-amber'}">${isVer ? 'Verified' : 'Pending'}</span></td>
          <td>${isVer
            ? `<small style="color:#15803d;">✅ ${escapeHtml(d.journalRef || "Posted")}</small>`
            : `<button type="button" class="btn btn-success btn-sm" onclick="verifyCashDepositAdmin('${escapeHtml(d.id || "")}')">✅ Verify &amp; Receive Cash</button>`}
          </td>
        </tr>
      `;
    }).join("");
  }
}

// --- 7th Report Module: Ledger Head & Date-Wise Report (CSV + PDF) ---
let repLedgerFilterId = "all";
let repLedgerSubFilter = "";
let repLedgerFromDate = "";
let repLedgerToDate = "";

setReportModule = function(mod) {
  activeReportModule = mod || "all";
  const keys = ["milk", "inhouse", "online", "accounts", "all", "credit-os", "ledger-date"];
  document.querySelectorAll("#reportModuleTabs .sub-tab-btn").forEach((b, i) => {
    b.classList.toggle("active", keys[i] === activeReportModule);
  });
  const modSel = document.getElementById("reportModuleSelect");
  if (modSel && modSel.value !== activeReportModule) modSel.value = activeReportModule;
  generatePeriodicReports();
};

const _v3106OrigGenReports = generatePeriodicReports;
generatePeriodicReports = function() {
  if (activeReportModule === "ledger-date") {
    const mainKpi = document.getElementById("repMainKpiGrid");
    const mainTbl = document.getElementById("repMainTablesGrid");
    if (mainKpi) mainKpi.style.display = "none";
    if (mainTbl) mainTbl.style.display = "none";
    renderLedgerDateReportSection();
    return;
  }
  _v3106OrigGenReports();
};

function getFilteredLedgerDateRows() {
  const heads = getLedgerHeads();
  const headMap = {};
  heads.forEach(h => { headMap[h.id] = h; });
  const entries = filterOutLegacyCodDuplicateJes(getJournalEntries()).slice().sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));

  const periodDays = document.getElementById("reportPeriodSelect")?.value || "30";
  const topFrom = (document.getElementById("repCustomFrom")?.value || "").trim();
  const topTo = (document.getElementById("repCustomTo")?.value || "").trim();
  let fromD = repLedgerFromDate || (periodDays === "custom" ? topFrom : "");
  let toD = repLedgerToDate || (periodDays === "custom" ? topTo : "");
  if (!fromD && periodDays !== "custom") {
    const dt = new Date();
    if (periodDays === "today") { /* today */ }
    else if (periodDays === "yesterday") { dt.setDate(dt.getDate() - 1); }
    else if (periodDays === "tomorrow") { dt.setDate(dt.getDate() + 1); }
    else if (periodDays === "all") { dt.setTime(0); }
    else { dt.setDate(dt.getDate() - (parseInt(periodDays, 10) || 30)); }
    fromD = dt.toISOString().slice(0, 10);
  }
  const subQ = String(repLedgerSubFilter || "").trim().toLowerCase();
  const ledFilter = repLedgerFilterId || "all";
  const selectedHead = ledFilter !== "all" ? (headMap[ledFilter] || null) : null;
  const isDebitNormal = selectedHead ? isDebitNormalGroup(selectedHead) : true;

  // Strict Double-Entry Accounting Rules (Indian Accounting / Tally Standard):
  // - Assets (ACC-CASH, ACC-BANK1, ACC-WAL1, LH-COD-RECV, LH-CREDIT-REC) & Expenses are Debit-normal:
  //   Cash/Asset IN = Dr (+), Cash/Asset OUT = Cr (-); Closing = Opening + Sum(Dr) - Sum(Cr)
  // - Income & Liabilities are Credit-normal:
  //   Income/Liability Increase = Cr (+), Decrease = Dr (-); Closing = Opening + Sum(Cr) - Sum(Dr)
  function calcDrCrForEntry(e) {
    const amt = parseFloat(e.amount || 0) || 0;
    let dr = 0;
    let cr = 0;
    if (ledFilter === "all") {
      dr = amt;
      cr = amt;
      return { dr, cr };
    }
    if (e.type === "Expense" || e.type === "Contra") {
      // Expense/Contra: ledgerId is Debited (Dr), accountId is Credited (Cr)
      // e.g. Staff Salary Expense: Dr LH-SALARY / Cr ACC-CASH
      // e.g. COD Deposit Contra: Dr ACC-CASH / Cr LH-COD-RECV
      if (String(e.ledgerId) === ledFilter) dr = amt;
      if (String(e.accountId) === ledFilter) cr = amt;
    } else {
      // Receipt: accountId is Debited (Dr), ledgerId is Credited (Cr)
      // e.g. Cash Sale Receipt: Dr ACC-CASH / Cr LH-SALES
      if (String(e.accountId) === ledFilter) dr = amt;
      if (String(e.ledgerId) === ledFilter) cr = amt;
    }
    return { dr, cr };
  }

  function applyRunningDelta(bal, dr, cr) {
    return isDebitNormal ? (bal + dr - cr) : (bal + cr - dr);
  }

  let openingAmount = selectedHead ? (parseFloat(selectedHead.openingBalance || 0) || 0) : 0;
  // Carry forward entries strictly prior to fromD into openingAmount (As per From Date)
  if (selectedHead && fromD) {
    entries.forEach(e => {
      const dStr = String(e.date || "").slice(0, 10);
      if (!dStr || dStr >= fromD) return;
      if (String(e.ledgerId) !== ledFilter && String(e.accountId) !== ledFilter) return;
      if (subQ) {
        const hay = [e.staffId, e.party, e.narration, e.voucherNo, e.autoRef].join(" ").toLowerCase();
        if (!hay.includes(subQ)) return;
      }
      const { dr, cr } = calcDrCrForEntry(e);
      openingAmount = applyRunningDelta(openingAmount, dr, cr);
    });
  }
  openingAmount = Number(openingAmount.toFixed(2));

  const rows = [];
  let running = openingAmount;
  entries.forEach(e => {
    const dStr = String(e.date || "").slice(0, 10);
    if (fromD && dStr && dStr < fromD) return;
    if (toD && dStr && dStr > toD) return;
    if (ledFilter !== "all" && String(e.ledgerId) !== ledFilter && String(e.accountId) !== ledFilter) return;
    if (subQ) {
      const hay = [e.staffId, e.party, e.narration, e.voucherNo, e.autoRef].join(" ").toLowerCase();
      if (!hay.includes(subQ)) return;
    }
    const { dr, cr } = calcDrCrForEntry(e);
    running = Number(applyRunningDelta(running, dr, cr).toFixed(2));
    rows.push({
      date: dStr,
      voucher: e.voucherNo || e.autoRef || e.id || "-",
      type: e.type || "-",
      ledger: (headMap[e.ledgerId]?.name || e.ledgerName || e.ledgerId || "-"),
      ledgerId: e.ledgerId || "",
      subLedger: e.staffId || "-",
      account: (headMap[e.accountId]?.name || e.accountName || e.accountId || "-"),
      partyNarration: [e.party, e.narration].filter(Boolean).join(" • ") || "-",
      dr,
      cr,
      running
    });
  });

  const totalDr = Number(rows.reduce((s, r) => s + r.dr, 0).toFixed(2));
  const totalCr = Number(rows.reduce((s, r) => s + r.cr, 0).toFixed(2));
  const closingAmount = Number(running.toFixed(2));
  return { rows, heads, fromD, toD, openingAmount, totalDr, totalCr, closingAmount, isDebitNormal, selectedHead };
}

function renderLedgerDateReportSection() {
  const extraPanel = document.getElementById("repExtraModulePanel");
  if (!extraPanel) return;
  const { rows, heads, fromD, toD, openingAmount, totalDr, totalCr, closingAmount, isDebitNormal } = getFilteredLedgerDateRows();
  const fromLbl = fromD ? formatJournalDateIST(fromD) : "Start";
  const toLbl = toD ? formatJournalDateIST(toD) : "Today";
  const drColor = isDebitNormal ? "#15803d" : "#dc2626";
  const crColor = isDebitNormal ? "#dc2626" : "#15803d";

  extraPanel.style.display = "block";
  extraPanel.innerHTML = `
    <div class="card">
      <div class="card-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <h3><span>📚</span> <span>Module 7: Ledger Head &amp; Date-Wise Report</span></h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" onclick="downloadLedgerDateCsv()">📥 Download CSV</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="downloadLedgerDatePdf()">📄 Download PDF</button>
        </div>
      </div>
      <div class="card-body">
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:14px;">
          <div class="form-group" style="margin:0;min-width:140px;">
            <label>From Date</label>
            <input type="date" class="form-control" value="${escapeHtml(fromD)}" onchange="repLedgerFromDate=this.value;renderLedgerDateReportSection();">
          </div>
          <div class="form-group" style="margin:0;min-width:140px;">
            <label>To Date</label>
            <input type="date" class="form-control" value="${escapeHtml(toD)}" onchange="repLedgerToDate=this.value;renderLedgerDateReportSection();">
          </div>
          <div class="form-group" style="margin:0;min-width:210px;">
            <label>Ledger Head</label>
            <select class="form-control" onchange="repLedgerFilterId=this.value;renderLedgerDateReportSection();">
              <option value="all" ${repLedgerFilterId === "all" ? "selected" : ""}>All Ledger Heads</option>
              ${heads.map(h => `<option value="${escapeHtml(h.id)}" ${repLedgerFilterId === h.id ? "selected" : ""}>${escapeHtml(h.id)} • ${escapeHtml(h.name)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group" style="margin:0;min-width:190px;">
            <label>Sub-Ledger / Staff ID</label>
            <input type="text" class="form-control" placeholder="e.g. EMP-103-COD-RECV" value="${escapeHtml(repLedgerSubFilter)}" oninput="repLedgerSubFilter=this.value;renderLedgerDateReportSection();">
          </div>
        </div>
        <div class="kpi-grid" style="margin-bottom:14px;">
          <div class="kpi-card" style="--card-accent:#0284c7;">
            <div class="kpi-label">Opening Amount</div>
            <div class="kpi-val">₹${openingAmount.toFixed(2)}</div>
            <small style="color:#64748b;">As per ${escapeHtml(fromLbl)}</small>
          </div>
          <div class="kpi-card" style="--card-accent:${drColor};">
            <div class="kpi-label">Total Debit (Dr)</div>
            <div class="kpi-val">₹${totalDr.toFixed(2)}</div>
          </div>
          <div class="kpi-card" style="--card-accent:${crColor};">
            <div class="kpi-label">Total Credit (Cr)</div>
            <div class="kpi-val">₹${totalCr.toFixed(2)}</div>
          </div>
          <div class="kpi-card" style="--card-accent:#7c3aed;">
            <div class="kpi-label">Closing Amount</div>
            <div class="kpi-val">₹${closingAmount.toFixed(2)}</div>
            <small style="color:#64748b;">As per ${escapeHtml(toLbl)}</small>
          </div>
          <div class="kpi-card" style="--card-accent:#f59e0b;">
            <div class="kpi-label">Entry Count</div>
            <div class="kpi-val">${rows.length}</div>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Voucher / Ref</th>
                <th>Type</th>
                <th>Ledger Head</th>
                <th>Sub-Ledger</th>
                <th>Account</th>
                <th>Party / Narration</th>
                <th>Dr (₹)</th>
                <th>Cr (₹)</th>
                <th>Balance (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${rows.length === 0
                ? '<tr><td colspan="10" style="text-align:center;color:#64748b;padding:18px;">No journal entries match the selected filters.</td></tr>'
                : rows.map(r => `
                  <tr>
                    <td>${escapeHtml(formatJournalDateIST(r.date))}</td>
                    <td><strong>${escapeHtml(r.voucher)}</strong></td>
                    <td>${escapeHtml(r.type)}</td>
                    <td>${escapeHtml(r.ledger)}</td>
                    <td><small>${escapeHtml(r.subLedger)}</small></td>
                    <td>${escapeHtml(r.account)}</td>
                    <td><small>${escapeHtml(r.partyNarration)}</small></td>
                    <td style="color:${r.dr > 0 ? drColor : '#64748b'};font-weight:${r.dr > 0 ? '700' : '400'};">₹${r.dr.toFixed(2)}</td>
                    <td style="color:${r.cr > 0 ? crColor : '#64748b'};font-weight:${r.cr > 0 ? '700' : '400'};">₹${r.cr.toFixed(2)}</td>
                    <td><strong>₹${r.running.toFixed(2)}</strong></td>
                  </tr>
                `).join("")}
            </tbody>
            <tfoot>
              <tr style="background:#f1f5f9;font-weight:800;">
                <td colspan="7" style="text-align:right;">Total</td>
                <td style="color:${drColor};">₹${totalDr.toFixed(2)}</td>
                <td style="color:${crColor};">₹${totalCr.toFixed(2)}</td>
                <td>Closing: ₹${closingAmount.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  `;
}

function downloadLedgerDateCsv() {
  const { rows, fromD, toD, openingAmount, totalDr, totalCr, closingAmount } = getFilteredLedgerDateRows();
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const headers = ["Date", "Voucher/Ref", "Type", "Ledger Head", "Sub-Ledger", "Account", "Party/Narration", "Dr (INR)", "Cr (INR)", "Balance (INR)"];
  const lines = [
    [`Opening Amount (As per ${fromD || "Start"})`, "", "", "", "", "", "", "", "", openingAmount.toFixed(2)].map(esc).join(","),
    headers.map(esc).join(",")
  ];
  rows.forEach(r => {
    lines.push([r.date, r.voucher, r.type, r.ledger, r.subLedger, r.account, r.partyNarration, r.dr.toFixed(2), r.cr.toFixed(2), r.running.toFixed(2)].map(esc).join(","));
  });
  lines.push(["", "", "", "", "", "", "Total", totalDr.toFixed(2), totalCr.toFixed(2), ""].map(esc).join(","));
  lines.push([`Closing Amount (As per ${toD || "Today"})`, "", "", "", "", "", "", "", "", closingAmount.toFixed(2)].map(esc).join(","));
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `Ledger_Head_Report_${repLedgerFilterId || "all"}_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function downloadLedgerDatePdf() {
  const { rows, fromD, toD, openingAmount, totalDr, totalCr, closingAmount, isDebitNormal } = getFilteredLedgerDateRows();
  const drColor = isDebitNormal ? "#15803d" : "#dc2626";
  const crColor = isDebitNormal ? "#dc2626" : "#15803d";
  const canvas = document.createElement("canvas");
  canvas.width = 1240;
  const rowH = 30;
  canvas.height = Math.max(460, 290 + rows.length * rowH);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Header Title
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 24px Arial";
  ctx.fillText(`Ledger Head & Date-Wise Report (${repLedgerFilterId || "ALL"})`, 40, 48);
  ctx.font = "15px Arial";
  ctx.fillStyle = "#475569";
  ctx.fillText(`From: ${fromD || "Start"}  |  To: ${toD || "Today"}  |  Sub-Ledger: ${repLedgerSubFilter || "All"}  |  Entries: ${rows.length}`, 40, 80);

  // Top-right Opening Amount
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 18px Arial";
  const openText = `Opening Amount: ₹${openingAmount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const openW = ctx.measureText(openText).width;
  ctx.fillText(openText, Math.max(760, 1200 - openW), 80);

  let y = 120;
  ctx.fillStyle = "#0f766e";
  ctx.fillRect(40, y - 22, 1160, 30);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px Arial";
  ctx.fillText("Date", 50, y);
  ctx.fillText("Voucher", 145, y);
  ctx.fillText("Type", 275, y);
  ctx.fillText("Ledger Head", 355, y);
  ctx.fillText("Sub-Ledger", 550, y);
  ctx.fillText("Party / Note", 710, y);
  ctx.fillText("Dr (₹)", 970, y);
  ctx.fillText("Cr (₹)", 1080, y);
  y += 28;

  ctx.font = "12px Arial";
  rows.forEach((r, idx) => {
    if (idx % 2 === 0) { ctx.fillStyle = "#f8fafc"; ctx.fillRect(40, y - 19, 1160, 28); }
    ctx.fillStyle = "#0f172a";
    ctx.fillText(String(r.date || "").slice(0, 10), 50, y);
    ctx.fillText(String(r.voucher || "").slice(0, 14), 145, y);
    ctx.fillText(String(r.type || "").slice(0, 10), 275, y);
    ctx.fillText(String(r.ledger || "").slice(0, 24), 355, y);
    ctx.fillText(String(r.subLedger || "").slice(0, 18), 550, y);
    ctx.fillText(String(r.partyNarration || "").slice(0, 32), 710, y);
    ctx.fillStyle = r.dr > 0 ? drColor : "#475569";
    ctx.fillText(r.dr.toFixed(2), 970, y);
    ctx.fillStyle = r.cr > 0 ? crColor : "#475569";
    ctx.fillText(r.cr.toFixed(2), 1080, y);
    y += rowH;
  });

  // Total Row
  y += 6;
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(40, y - 20, 1160, 32);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 15px Arial";
  ctx.fillText("Total", 710, y);
  ctx.fillStyle = drColor;
  ctx.fillText(totalDr.toFixed(2), 970, y);
  ctx.fillStyle = crColor;
  ctx.fillText(totalCr.toFixed(2), 1080, y);

  // Closing Amount (Bottom-Left)
  y += 42;
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 18px Arial";
  ctx.fillText(`Closing Amount : ₹${closingAmount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 40, y);

  if (typeof buildPdfFromCanvas === "function") {
    buildPdfFromCanvas(canvas, `Ledger_Head_Report_${repLedgerFilterId || "all"}_${new Date().toISOString().slice(0, 10)}.pdf`);
  }
}

async function receiveRiderCodDirectlyAdmin(subLedger) {
  const data = getAppData() || {};
  const orders = Array.isArray(data.onlineOrders) ? data.onlineOrders : [];
  const deposits = Array.isArray(data.riderCashDeposits) ? data.riderCashDeposits : [];
  const staffList = Array.isArray(data.staffDirectory) ? data.staffDirectory : [];

  const matchedOrders = orders.filter(o => {
    if (!o) return false;
    const isCod = String(o.paymentMode || "").toUpperCase().includes("COD") || String(o.paymentMethod || "").toUpperCase().includes("COD");
    const isCollected = String(o.status || "") === "Delivered" && (o.codCollected === true || String(o.codCollected || "").toLowerCase() === "true");
    if (!isCod || !isCollected) return false;
    const sl = getRiderCodSubLedgerLabel(o.deliveryBoyId, o.deliveryBoy, staffList);
    return sl === subLedger;
  });

  const undeposited = matchedOrders.filter(o => !o.depositId);
  const targetOrders = undeposited.length > 0 ? undeposited : matchedOrders;
  const totalCollected = matchedOrders.reduce((s, o) => s + (parseFloat(o.total || 0) || 0), 0);
  const totalVerified = deposits
    .filter(d => d && String(d.status || "").toLowerCase() === "verified" && getRiderCodSubLedgerLabel(d.riderId, d.riderName, staffList) === subLedger)
    .reduce((s, d) => s + (parseFloat(d.amount || 0) || 0), 0);
  const dueAmt = Number(Math.max(0, totalCollected - totalVerified).toFixed(2));
  if (dueAmt <= 0) {
    showToast("No pending COD balance due for " + subLedger);
    return;
  }

  const riderName = (targetOrders[0] && targetOrders[0].deliveryBoy) || subLedger;
  const riderId = (targetOrders[0] && targetOrders[0].deliveryBoyId) || "";
  const orderIds = targetOrders.map(o => String(o.id)).filter(Boolean);
  const msg = `Confirm received ₹${dueAmt.toFixed(2)} COD Cash from ${riderName} (${subLedger})?\n\nOrders: ${orderIds.join(", ") || "-"}\nThis will add ₹${dueAmt.toFixed(2)} to Admin Cash-in-Hand (ACC-CASH Dr / LH-COD-RECV Cr).`;
  const ok = (typeof showConfirmModal === "function") ? await showConfirmModal(msg, false) : true;
  if (!ok) return;

  const cfg = (typeof getSyncConfig === "function") ? getSyncConfig() : null;
  const url = cfg && cfg.url ? cfg.url : "";
  if (!url) {
    showToast("Google Sheet URL not configured!");
    return;
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      body: JSON.stringify({
        action: "receiveRiderCashDirectly",
        subLedger,
        riderId,
        riderName,
        amount: dueAmt,
        orderIds,
        verifiedBy: "Admin",
        note: "Direct counter cash received by Admin"
      })
    });
    const json = await res.json();
    if (json.status !== "success") {
      showToast("Receive failed: " + (json.message || "Error"));
      return;
    }
    if (json.deposit) {
      data.riderCashDeposits = Array.isArray(data.riderCashDeposits) ? data.riderCashDeposits : [];
      const existingDepIdx = data.riderCashDeposits.findIndex(d => String(d.id) === String(json.deposit.id));
      if (existingDepIdx >= 0) data.riderCashDeposits[existingDepIdx] = json.deposit;
      else data.riderCashDeposits.unshift(json.deposit);
      orderIds.forEach(oid => {
        const o = (data.onlineOrders || []).find(x => String(x.id) === oid);
        if (o) o.depositId = json.deposit.id;
      });
    }
    // V31.26.0 Critical Fix: Write new JEs into dairy_erp_journal_entries BEFORE saveAppData() so ACC-CASH reflects immediately & auto-sync never wipes them
    const localJes = (typeof getJournalEntries === "function") ? getJournalEntries() : [];
    const addJe = (je) => {
      if (je && je.id && !localJes.some(j => String(j.id) === String(je.id))) {
        localJes.unshift(je);
      }
    };
    if (Array.isArray(json.codJournalEntries)) json.codJournalEntries.forEach(addJe);
    if (json.journalEntry) addJe(json.journalEntry);
    safeSetStorage("dairy_erp_journal_entries", JSON.stringify(localJes));
    data.journalEntries = localJes;

    saveAppData(data);
    if (typeof renderOnlineOrdersTab === "function") renderOnlineOrdersTab();
    if (typeof renderAccountsTab === "function") renderAccountsTab();
    if (typeof showAdminOkPopup === "function") showAdminOkPopup(`₹${dueAmt.toFixed(2)} received from ${riderName} & added to Admin Cash-in-Hand!`);
    else showToast(`₹${dueAmt.toFixed(2)} received & added to Admin Cash-in-Hand!`, "✅");
  } catch (err) {
    showToast("Receive error: " + err.message);
  }
}

// V31.26.0: Universal OK, Successfully Popup (Admin Portal + Optional 1-Click WhatsApp Slip)
let _adminOkTimer = null;
function showAdminOkPopup(message, opts) {
  const modal = document.getElementById("adminOkModal");
  const msgEl = document.getElementById("adminOkModalMsg");
  const waBtn = document.getElementById("adminOkModalWaBtn");
  const pdfStatus = document.getElementById("adminOkModalPdfStatus");
  const pdfLink = document.getElementById("adminOkModalPdfLink");
  if (!modal || !msgEl) {
    if (typeof showToast === "function") showToast(message || "OK, Successfully!", "✅");
    return;
  }
  msgEl.textContent = String(message || "Action completed successfully!");
  const hasWa = Boolean(opts && opts.waUrl);
  const pdfPending = Boolean(opts && opts.pdfPending);
  const pdfUrl = (opts && opts.pdfUrl) ? String(opts.pdfUrl) : "";
  if (waBtn) {
    if (hasWa) {
      waBtn.href = opts.waUrl;
      waBtn.textContent = opts.waLabel || "💬 Send WhatsApp Slip";
      waBtn.style.display = "inline-flex";
    } else {
      waBtn.href = "#";
      waBtn.style.display = "none";
    }
  }
  if (pdfStatus) {
    if (pdfPending) {
      pdfStatus.textContent = opts.pdfStatusText || "⏳ Generating Google Drive PDF link...";
      pdfStatus.style.background = "#eff6ff";
      pdfStatus.style.color = "#1d4ed8";
      pdfStatus.style.borderColor = "#bfdbfe";
      pdfStatus.style.display = "block";
    } else if (pdfUrl) {
      pdfStatus.textContent = opts.pdfStatusText || "✅ Google Drive PDF Link Ready!";
      pdfStatus.style.background = "#f0fdf4";
      pdfStatus.style.color = "#15803d";
      pdfStatus.style.borderColor = "#bbf7d0";
      pdfStatus.style.display = "block";
    } else {
      pdfStatus.style.display = "none";
    }
  }
  if (pdfLink) {
    if (pdfUrl) {
      pdfLink.href = pdfUrl;
      pdfLink.style.display = "inline-flex";
    } else {
      pdfLink.href = "#";
      pdfLink.style.display = "none";
    }
  }
  modal.classList.add("open");
  if (_adminOkTimer) clearTimeout(_adminOkTimer);
  _adminOkTimer = setTimeout(() => { closeAdminOkPopup(); }, pdfPending ? 22000 : (hasWa ? 12000 : 2600));
}

function attachPdfLinkToOkPopup(opts) {
  const modal = document.getElementById("adminOkModal");
  if (!modal || !modal.classList.contains("open")) return;
  const waBtn = document.getElementById("adminOkModalWaBtn");
  const pdfStatus = document.getElementById("adminOkModalPdfStatus");
  const pdfLink = document.getElementById("adminOkModalPdfLink");
  if (waBtn && opts && opts.waUrl) {
    waBtn.href = opts.waUrl;
    if (opts.waLabel) waBtn.textContent = opts.waLabel;
    waBtn.style.display = "inline-flex";
  }
  if (pdfStatus && opts && opts.statusText) {
    pdfStatus.textContent = opts.statusText;
    const isOk = Boolean(opts.pdfUrl);
    pdfStatus.style.background = isOk ? "#f0fdf4" : "#f8fafc";
    pdfStatus.style.color = isOk ? "#15803d" : "#475569";
    pdfStatus.style.borderColor = isOk ? "#bbf7d0" : "#cbd5e1";
    pdfStatus.style.display = "block";
  }
  if (pdfLink && opts && opts.pdfUrl) {
    pdfLink.href = opts.pdfUrl;
    pdfLink.style.display = "inline-flex";
  }
  if (_adminOkTimer) clearTimeout(_adminOkTimer);
  _adminOkTimer = setTimeout(() => { closeAdminOkPopup(); }, 18000);
}

function closeAdminOkPopup() {
  if (_adminOkTimer) { clearTimeout(_adminOkTimer); _adminOkTimer = null; }
  const modal = document.getElementById("adminOkModal");
  if (modal) modal.classList.remove("open");
  const waBtn = document.getElementById("adminOkModalWaBtn");
  if (waBtn) waBtn.style.display = "none";
  const pdfStatus = document.getElementById("adminOkModalPdfStatus");
  if (pdfStatus) pdfStatus.style.display = "none";
  const pdfLink = document.getElementById("adminOkModalPdfLink");
  if (pdfLink) pdfLink.style.display = "none";
}


// ============================================================================
// V31.26.0: CLEAN DATE/TIME FORMATTER (FIXES GOOGLE SHEETS RAW DATE / 1899 TIME)
// ============================================================================
function formatCleanDatePartIST(val) {
  if (val === null || val === undefined) return "";
  const s = String(val).trim();
  if (!s) return "";
  // Already DD-MM-YYYY
  let m = s.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  // DD/MM/YYYY
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return `${String(m[1]).padStart(2, "0")}-${String(m[2]).padStart(2, "0")}-${m[3]}`;
  // Pure YYYY-MM-DD
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return `${m[3]}-${m[2]}-${m[1]}`;
  // JS Date string: "Fri Dec 18 2026 00:00:00 GMT+0530 (India Standard Time)"
  const monMap = { jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06", jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12" };
  m = s.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})\s+(\d{4})\b/i);
  if (m) {
    const mm = monMap[m[1].toLowerCase()] || "01";
    const dd = String(m[2]).padStart(2, "0");
    return `${dd}-${mm}-${m[3]}`;
  }
  // ISO timestamp (convert UTC -> IST)
  if (/^\d{4}-\d{2}-\d{2}T/.test(s)) {
    const dt = new Date(s);
    if (!isNaN(dt.getTime())) {
      const ist = new Date(dt.getTime() + 19800000);
      const dd = String(ist.getUTCDate()).padStart(2, "0");
      const mm = String(ist.getUTCMonth() + 1).padStart(2, "0");
      const yy = ist.getUTCFullYear();
      return `${dd}-${mm}-${yy}`;
    }
  }
  return s;
}

function formatCleanTimePartIST(val) {
  if (val === null || val === undefined) return "";
  const s = String(val).trim();
  if (!s) return "";
  // Pure HH:MM or HH:MM:SS
  let m = s.match(/^(\d{1,2}):(\d{2})(?::\d{2})?(?:\s*(AM|PM))?$/i);
  if (m) {
    let hh = parseInt(m[1], 10);
    const mm = m[2];
    const ap = m[3] ? m[3].toUpperCase() : "";
    if (ap === "PM" && hh < 12) hh += 12;
    if (ap === "AM" && hh === 12) hh = 0;
    return `${String(hh).padStart(2, "0")}:${mm}`;
  }
  // ISO timestamp (e.g. "1899-12-30T17:53:00.000Z" -> IST 23:23)
  if (/^\d{4}-\d{2}-\d{2}T/.test(s)) {
    const dt = new Date(s);
    if (!isNaN(dt.getTime())) {
      const ist = new Date(dt.getTime() + 19800000);
      const hh = String(ist.getUTCHours()).padStart(2, "0");
      const mm = String(ist.getUTCMinutes()).padStart(2, "0");
      return `${hh}:${mm}`;
    }
  }
  // JS Date string: "Sat Dec 30 1899 23:23:00 GMT+0530 (India Standard Time)"
  m = s.match(/\b(\d{1,2}):(\d{2})(?::\d{2})?\b/);
  if (m) {
    return `${String(parseInt(m[1], 10)).padStart(2, "0")}:${m[2]}`;
  }
  return s;
}

function formatCleanDateTimeIST(dateVal, timeVal) {
  const dStr = formatCleanDatePartIST(dateVal);
  const tStr = formatCleanTimePartIST(timeVal);
  if (dStr && tStr) return `${dStr} ${tStr}`;
  return dStr || tStr || "-";
}

// ============================================================================
// V31.26.0: UNIVERSAL TABLE PAGINATION ENGINE (FIRST, PREV, 1 2 3..., NEXT, LAST)
// ============================================================================
const _erpPaginationState = {};
const _erpPaginationExcludedIds = new Set([
  "inhouseCartTbody",
  "stmtTableBody",
  "recentCollectionsTbody",
  "onlineBuyerKhataTbody"
]);
let _erpPaginatingLock = false;
let _erpDynamicTableSeq = 0;

function buildPaginationPageList(currentPage, totalPages) {
  const tp = Math.max(1, parseInt(totalPages, 10) || 1);
  const cp = Math.min(tp, Math.max(1, parseInt(currentPage, 10) || 1));
  if (tp <= 7) {
    const arr = [];
    for (let p = 1; p <= tp; p++) arr.push(p);
    return arr;
  }
  const pages = [1];
  const left = Math.max(2, cp - 1);
  const right = Math.min(tp - 1, cp + 1);
  if (left > 2) pages.push("...");
  for (let p = left; p <= right; p++) pages.push(p);
  if (right < tp - 1) pages.push("...");
  pages.push(tp);
  return pages;
}

function getDefaultPageConfigForTbody(tbody) {
  const id = (tbody && tbody.id) ? tbody.id : "";
  if (id === "riderCashDepositsTbody") {
    return { defaultSize: 3, options: [3, 5, 10, 25, 50] };
  }
  return { defaultSize: 10, options: [5, 10, 25, 50, 100] };
}

function isPaginatableTbody(tbody) {
  if (!tbody || tbody.tagName !== "TBODY") return false;
  if (tbody.id && _erpPaginationExcludedIds.has(tbody.id)) return false;
  const tbl = tbody.closest("table");
  if (!tbl) return false;
  if (tbl.getAttribute("data-no-paginate") === "true") return false;
  if (tbl.closest(".modal-backdrop") || tbl.closest(".modal-box")) return false;
  return true;
}

function applyUniversalTablePagination(tbody) {
  if (!isPaginatableTbody(tbody)) return;
  const tbl = tbody.closest("table");
  const wrap = tbl.closest(".table-wrap") || tbl.closest(".table-responsive") || tbl.parentElement;
  if (!wrap || !wrap.parentElement) return;

  if (!tbody.dataset.pgKey) {
    tbody.dataset.pgKey = tbody.id || ("dyn_tbl_" + (++_erpDynamicTableSeq));
  }
  const key = tbody.dataset.pgKey;
  const cfg = getDefaultPageConfigForTbody(tbody);
  if (!_erpPaginationState[key]) {
    _erpPaginationState[key] = { page: 1, pageSize: cfg.defaultSize };
  }
  const state = _erpPaginationState[key];

  const rows = Array.from(tbody.children).filter(el => el.tagName === "TR");
  const isEmptyStateRow = rows.length === 1 && rows[0].children.length === 1 && (parseInt(rows[0].children[0].getAttribute("colspan") || "1", 10) > 1);
  const totalRows = isEmptyStateRow ? 0 : rows.length;

  let bar = wrap.nextElementSibling;
  if (!bar || !bar.classList || !bar.classList.contains("erp-pagination-bar") || bar.dataset.pgFor !== key) {
    bar = document.createElement("div");
    bar.className = "erp-pagination-bar no-print";
    bar.dataset.pgFor = key;
    wrap.insertAdjacentElement("afterend", bar);
  }

  if (totalRows === 0) {
    rows.forEach(r => { r.style.display = ""; });
    bar.style.display = "none";
    bar.innerHTML = "";
    return;
  }

  const pageSize = Math.max(1, parseInt(state.pageSize, 10) || cfg.defaultSize);
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  if (state.page > totalPages) state.page = totalPages;
  if (state.page < 1) state.page = 1;

  const startIdx = (state.page - 1) * pageSize;
  const endIdx = Math.min(totalRows, startIdx + pageSize);

  rows.forEach((tr, idx) => {
    tr.style.display = (idx >= startIdx && idx < endIdx) ? "" : "none";
  });

  const pageTokens = buildPaginationPageList(state.page, totalPages);
  const buttonsHtml = pageTokens.map(tok => {
    if (tok === "...") return `<span class="erp-pg-ellipsis">...</span>`;
    return `<button type="button" class="erp-pg-btn ${tok === state.page ? "active" : ""}" data-pg-action="goto" data-pg-num="${tok}">${tok}</button>`;
  }).join("");

  const optionsHtml = cfg.options.map(opt => `<option value="${opt}" ${opt === pageSize ? "selected" : ""}>${opt}</option>`).join("");

  bar.style.display = "flex";
  bar.innerHTML = `
    <div class="erp-pg-info">Showing <strong>${startIdx + 1}–${endIdx}</strong> of <strong>${totalRows}</strong></div>
    <div class="erp-pg-controls">
      <button type="button" class="erp-pg-btn" data-pg-action="first" ${state.page <= 1 ? "disabled" : ""}>« First</button>
      <button type="button" class="erp-pg-btn" data-pg-action="prev" ${state.page <= 1 ? "disabled" : ""}>‹ Prev</button>
      ${buttonsHtml}
      <button type="button" class="erp-pg-btn" data-pg-action="next" ${state.page >= totalPages ? "disabled" : ""}>Next ›</button>
      <button type="button" class="erp-pg-btn" data-pg-action="last" ${state.page >= totalPages ? "disabled" : ""}>Last »</button>
    </div>
    <label class="erp-pg-size-wrap">
      <span>Rows:</span>
      <select class="erp-pg-size-select">${optionsHtml}</select>
    </label>
  `;

  bar.onclick = function (ev) {
    const btn = ev.target.closest("button[data-pg-action]");
    if (!btn || btn.disabled) return;
    const act = btn.getAttribute("data-pg-action");
    if (act === "first") state.page = 1;
    else if (act === "prev") state.page = Math.max(1, state.page - 1);
    else if (act === "next") state.page = Math.min(totalPages, state.page + 1);
    else if (act === "last") state.page = totalPages;
    else if (act === "goto") state.page = parseInt(btn.getAttribute("data-pg-num") || "1", 10) || 1;
    applyUniversalTablePagination(tbody);
    try { wrap.scrollTop = 0; } catch (e) {}
  };

  const sel = bar.querySelector(".erp-pg-size-select");
  if (sel) {
    sel.onchange = function () {
      state.pageSize = parseInt(sel.value, 10) || cfg.defaultSize;
      state.page = 1;
      applyUniversalTablePagination(tbody);
      try { wrap.scrollTop = 0; } catch (e) {}
    };
  }
}

function refreshAllAdminPagination() {
  if (_erpPaginatingLock || typeof document === "undefined") return;
  _erpPaginatingLock = true;
  try {
    const tbodies = document.querySelectorAll("tbody");
    tbodies.forEach(tb => {
      if (isPaginatableTbody(tb)) applyUniversalTablePagination(tb);
    });
  } finally {
    _erpPaginatingLock = false;
  }
}

function initAdminPaginationObserver() {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
  const target = document.querySelector(".main-wrapper") || document.body;
  if (!target || target.dataset.erpPgObserved === "1") return;
  target.dataset.erpPgObserved = "1";
  let timer = null;
  const obs = new MutationObserver(mutations => {
    if (_erpPaginatingLock) return;
    let relevant = false;
    for (let i = 0; i < mutations.length; i++) {
      const m = mutations[i];
      const t = m.target;
      if (!t || (t.classList && t.classList.contains("erp-pagination-bar"))) continue;
      if (t.tagName === "TBODY" || (t.id && t.id === "repExtraModulePanel") || (t.querySelector && t.querySelector("tbody"))) {
        relevant = true;
        break;
      }
    }
    if (!relevant) return;
    clearTimeout(timer);
    timer = setTimeout(refreshAllAdminPagination, 40);
  });
  obs.observe(target, { childList: true, subtree: true });
  setTimeout(refreshAllAdminPagination, 120);
}

function scrollAdminPage(direction) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const mainWrap = document.querySelector(".main-wrapper");
  const isWrapScrollable = mainWrap && (mainWrap.scrollHeight > mainWrap.clientHeight + 24);
  if (isWrapScrollable) {
    mainWrap.scrollTo({ top: direction === "bottom" ? mainWrap.scrollHeight : 0, behavior: "smooth" });
  } else {
    window.scrollTo({ top: direction === "bottom" ? document.documentElement.scrollHeight : 0, behavior: "smooth" });
  }
}

if (typeof window !== "undefined") {
  window.formatCleanDatePartIST = formatCleanDatePartIST;
  window.formatCleanTimePartIST = formatCleanTimePartIST;
  window.formatCleanDateTimeIST = formatCleanDateTimeIST;
  window.buildPaginationPageList = buildPaginationPageList;
  window.applyUniversalTablePagination = applyUniversalTablePagination;
  window.refreshAllAdminPagination = refreshAllAdminPagination;
  window.scrollAdminPage = scrollAdminPage;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAdminPaginationObserver);
  } else {
    initAdminPaginationObserver();
  }
}

// ============================================================================
// DAIRY MITRA ADMIN PANEL — V31.26.0 CONTROL CENTER
// Odisha 5-City Service_Locations + Store_Holidays + Nightly Auto-Order Generator
// + Tomorrow City-Wise Milk Forecast + Buyer Wallet & Admin-Only Postpaid Control
// ============================================================================
(function () {
  "use strict";

  const DEFAULT_ODISHA_CITIES = [
    { id: "LOC-BBSR", state: "Odisha", city: "Bhubaneswar", areasJson: JSON.stringify(["Patia", "Nayapalli", "Khandagiri", "Saheed Nagar", "Jaydev Vihar", "Chandrasekharpur"]), pincodesJson: JSON.stringify(["751024", "751012", "751030", "751007", "751013", "751016"]), hubName: "Bhubaneswar Central Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active" },
    { id: "LOC-CTC", state: "Odisha", city: "Cuttack", areasJson: JSON.stringify(["CDA Sector 6-11", "Badambadi", "Link Road", "Buxi Bazar", "College Square"]), pincodesJson: JSON.stringify(["753014", "753012", "753001", "753003"]), hubName: "Cuttack CDA Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active" },
    { id: "LOC-RKL", state: "Odisha", city: "Rourkela", areasJson: JSON.stringify(["Civil Township", "Chhend Colony", "Sector 19", "Udit Nagar", "Koel Nagar"]), pincodesJson: JSON.stringify(["769004", "769015", "769005", "769012", "769014"]), hubName: "Rourkela Steel Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active" },
    { id: "LOC-SBP", state: "Odisha", city: "Sambalpur", areasJson: JSON.stringify(["Ainthapali", "Budharaja", "Dhanupali", "Modipara", "Burla"]), pincodesJson: JSON.stringify(["768004", "768001", "768005", "768017"]), hubName: "Sambalpur Main Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active" },
    { id: "LOC-PURI", state: "Odisha", city: "Puri", areasJson: JSON.stringify(["Grand Road", "Chakratirtha Road", "Swargadwar", "Balighat", "Kumbharapada"]), pincodesJson: JSON.stringify(["752001", "752002"]), hubName: "Puri Coastal Hub", cutoffTime: "21:00", deliveryFee: 0, status: "Active" }
  ];

  window.adminV3124 = {
    serviceLocations: DEFAULT_ODISHA_CITIES.slice(),
    deliveryCalendar: [],
    storeHolidays: [],
    walletTransactions: [],
    activeSubTab: "locations"
  };

  function getGsUrl() {
    if (typeof getSyncConfig === "function" && getSyncConfig().url) return getSyncConfig().url;
    return typeof DEFAULT_GS_URL !== "undefined" ? DEFAULT_GS_URL : "";
  }

  function safeParseArr(v) {
    if (Array.isArray(v)) return v;
    try { const p = JSON.parse(v || "[]"); return Array.isArray(p) ? p : []; } catch (e) { return []; }
  }

  function getTomorrowIsoIst() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(now);
    const m = {};
    parts.forEach(p => { m[p.type] = p.value; });
    const d = new Date(parseInt(m.year, 10), parseInt(m.month, 10) - 1, parseInt(m.day, 10));
    d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  async function postGsAction(payload) {
    const url = getGsUrl();
    if (!url) throw new Error("Google Apps Script URL missing");
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    return await res.json();
  }

  function injectAdminLauncherButton() {
    if (document.getElementById("v3124AdminHubBtn")) return;
    const topBtns = document.querySelector(".topbar-actions") || document.querySelector(".top-actions") || document.querySelector(".header-actions");
    if (!topBtns) return;
    const btn = document.createElement("button");
    btn.id = "v3124AdminHubBtn";
    btn.type = "button";
    btn.className = "btn btn-primary btn-sm";
    btn.style.cssText = "background:#0284c7;color:#fff;font-weight:700;margin-left:6px;";
    btn.innerHTML = "🗺️ Cities, Calendar &amp; Wallet";
    btn.onclick = () => openV3124ControlCenter("locations");
    topBtns.appendChild(btn);
  }

  window.openV3124ControlCenter = function (subTab) {
    if (subTab) window.adminV3124.activeSubTab = subTab;
    let modal = document.getElementById("v3124AdminModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "v3124AdminModal";
      modal.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.58);z-index:2400;display:flex;align-items:center;justify-content:center;padding:16px;";
      document.body.appendChild(modal);
    }
    const tab = window.adminV3124.activeSubTab;
    modal.innerHTML = `
      <div style="background:#fff;border-radius:16px;max-width:960px;width:100%;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,0.25);">
        <div style="padding:14px 18px;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;background:#f8fafc;">
          <div>
            <h3 style="margin:0;font-size:1.08rem;">🗺️ V31.26.0 Operations Hub — Service_Locations, Smart Subscriptions &amp; Wallet</h3>
            <div style="font-size:0.78rem;color:#64748b;">9:00 PM IST Cutoff (No Same-Day) • Prepaid Wallet Default • Admin-Only Postpaid • Empty-Sheet Guard Active 🛡️</div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('v3124AdminModal').style.display='none'">✕ Close</button>
        </div>
        <div style="padding:10px 18px;border-bottom:1px solid #e2e8f0;display:flex;gap:8px;flex-wrap:wrap;background:#fff;">
          <button type="button" class="btn btn-sm ${tab === "locations" ? "btn-primary" : "btn-outline"}" onclick="openV3124ControlCenter('locations')">🏙️ Service_Locations</button>
          <button type="button" class="btn btn-sm ${tab === "engine" ? "btn-primary" : "btn-outline"}" onclick="openV3124ControlCenter('engine')">⚡ Auto-Order Engine &amp; Forecast</button>
          <button type="button" class="btn btn-sm ${tab === "holidays" ? "btn-primary" : "btn-outline"}" onclick="openV3124ControlCenter('holidays')">🎉 Store_Holidays</button>
          <button type="button" class="btn btn-sm ${tab === "wallet" ? "btn-primary" : "btn-outline"}" onclick="openV3124ControlCenter('wallet')">💰 Buyers Wallet &amp; Postpaid</button>
        </div>
        <div id="v3124AdminBody" style="padding:16px 18px;overflow:auto;flex:1;"></div>
      </div>
    `;
    modal.style.display = "flex";
    renderV3124AdminTab(tab);
  };

  function renderV3124AdminTab(tab) {
    const body = document.getElementById("v3124AdminBody");
    if (!body) return;
    if (tab === "locations") {
      const locs = window.adminV3124.serviceLocations || DEFAULT_ODISHA_CITIES;
      body.innerHTML = `
        <div style="padding:12px;background:#f0f9ff;border-radius:10px;border:1px solid #bae6fd;margin-bottom:14px;">
          <input type="hidden" id="v3124EditCityId" value="">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin-bottom:8px;">
            <input id="v3124NewCity" class="form-control" placeholder="City (e.g. Berhampur)">
            <input id="v3124NewHub" class="form-control" placeholder="Hub Name (e.g. Central Hub)">
            <input id="v3124NewAreas" class="form-control" placeholder="Areas (comma separated)">
            <input id="v3124NewPins" class="form-control" placeholder="PINs (comma separated)">
            <input id="v3124NewCutoff" class="form-control" value="21:00" placeholder="Cutoff HH:MM">
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <button type="button" id="v3124SaveCityBtn" class="btn btn-primary btn-sm" onclick="window._adminSaveCity()">+ Add / Update City</button>
            <button type="button" id="v3124CancelCityBtn" class="btn btn-outline btn-sm" style="display:none;" onclick="window._adminCancelEditCity()">✕ Cancel Edit</button>
            <small style="color:#475569;">Sheet Tab: <code>Service_Locations</code> (City, Hub, Areas, PINs, Cutoff IST, Status, updatedAt)</small>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="table" style="width:100%;font-size:0.85rem;">
            <thead><tr><th>City</th><th>Hub</th><th>Areas</th><th>Cutoff (IST)</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${locs.map(l => `
                <tr>
                  <td><strong>${l.city}</strong></td>
                  <td>${l.hubName || "-"}</td>
                  <td style="max-width:240px;">${safeParseArr(l.areasJson).join(", ")}</td>
                  <td><code>${l.cutoffTime || "21:00"}</code></td>
                  <td><span style="padding:2px 8px;border-radius:99px;font-size:0.75rem;font-weight:700;background:${String(l.status).toLowerCase() === "active" ? "#dcfce7;color:#166534" : "#fee2e2;color:#991b1b"};">${l.status || "Active"}</span></td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm" onclick="window._adminToggleCity('${l.id}')">${String(l.status).toLowerCase() === "active" ? "Pause" : "Activate"}</button>
                    <button type="button" class="btn btn-outline btn-sm" style="margin-left:4px;" title="Edit City, Hub, Areas & Cutoff" onclick="window._adminEditCity('${l.id}')">✏️ Edit</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (tab === "engine") {
      const tom = getTomorrowIsoIst();
      const calToday = (window.adminV3124.deliveryCalendar || []).filter(c => String(c.date || "").slice(0, 10) === tom);
      const lowBalRows = calToday.filter(c => String(c.status || "").toLowerCase().includes("low"));
      body.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;margin-bottom:14px;">
          <div>
            <strong>Target Delivery Date:</strong>
            <input type="date" id="v3124GenTargetDate" class="form-control" style="display:inline-block;width:165px;margin-left:6px;" value="${tom}">
          </div>
          <button type="button" class="btn btn-primary btn-sm" onclick="window._adminRunSubEngine()">⚡ Generate Orders &amp; City Forecast Now</button>
          <span style="font-size:0.78rem;color:#065f46;">Nightly Apps Script Trigger: 9:30 PM IST (Run <code>setupNightlySubscriptionTrigger</code> once in Apps Script)</span>
        </div>
        <div id="v3124GenResultBox" style="margin-bottom:14px;"></div>
        <h4 style="margin:8px 0;">📅 Delivery_Calendar Entries for ${tom} (${calToday.length})</h4>
        ${lowBalRows.length ? `<div style="padding:8px 12px;background:#fef2f2;border:1px solid #fecaca;border-radius:8px;margin-bottom:10px;font-size:0.82rem;color:#991b1b;">⚠️ <strong>${lowBalRows.length} buyer(s)</strong> skipped due to Low Wallet Balance — send WhatsApp recharge link below.</div>` : ""}
        <div style="overflow-x:auto;">
          <table class="table" style="width:100%;font-size:0.83rem;">
            <thead><tr><th>Buyer</th><th>City / Area</th><th>Product</th><th>Qty</th><th>Mode</th><th>Status</th><th>WhatsApp</th></tr></thead>
            <tbody>
              ${calToday.length === 0 ? `<tr><td colspan="7" style="text-align:center;color:#64748b;">No Delivery_Calendar entries yet for ${tom}. Click "Generate Orders" above.</td></tr>` :
                calToday.map(c => `
                  <tr>
                    <td><strong>${c.buyerName || c.buyerId}</strong><br><small>${c.buyerPhone || ""}</small></td>
                    <td>${c.city || "-"}${c.area ? " • " + c.area : ""}</td>
                    <td>${c.productName || "Milk"}</td>
                    <td><strong>${c.effectiveQty}L</strong></td>
                    <td>${c.paymentMode || ""}</td>
                    <td><strong>${c.status}</strong><br><small>${c.note || ""}</small></td>
                    <td>${c.buyerPhone ? `<a class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/91${String(c.buyerPhone).replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent("Namaste " + (c.buyerName || "") + ", please recharge your Dairy Mitra Milk Wallet to resume tomorrow's fresh milk delivery.")}">💬 Remind</a>` : "-"}</td>
                  </tr>
                `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (tab === "holidays") {
      const hols = window.adminV3124.storeHolidays || [];
      const locs = window.adminV3124.serviceLocations || DEFAULT_ODISHA_CITIES;
      body.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;padding:12px;background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;">
          <input type="date" id="v3124HolDate" class="form-control" style="width:165px;" value="${getTomorrowIsoIst()}">
          <select id="v3124HolCity" class="form-control" style="width:170px;">
            <option value="ALL">All Cities</option>
            ${locs.map(l => `<option value="${l.city}">${l.city}</option>`).join("")}
          </select>
          <input type="text" id="v3124HolTitle" class="form-control" style="flex:1;min-width:160px;" placeholder="Holiday Name (e.g. Rath Yatra / Sunday Off)">
          <button type="button" class="btn btn-primary btn-sm" onclick="window._adminAddHoliday()">+ Add Holiday</button>
        </div>
        <table class="table" style="width:100%;font-size:0.85rem;">
          <thead><tr><th>Date</th><th>City Scope</th><th>Title</th><th>Action</th></tr></thead>
          <tbody>
            ${hols.length === 0 ? `<tr><td colspan="4" style="text-align:center;color:#64748b;">No holidays scheduled yet.</td></tr>` :
              hols.map(h => `<tr><td><strong>${h.date}</strong></td><td>${h.city || "ALL"}</td><td>${h.title || "Holiday"}</td><td><button type="button" class="btn btn-outline btn-sm" style="color:#dc2626;" onclick="window._adminDelHoliday('${h.id}')">🗑️</button></td></tr>`).join("")}
          </tbody>
        </table>
      `;
    } else if (tab === "wallet") {
      const data = typeof getAppData === "function" ? getAppData() : { buyers: [] };
      const buyers = data.buyers || [];
      body.innerHTML = `
        <div style="margin-bottom:10px;font-size:0.82rem;color:#475569;">
          Default mode is <strong>Prepaid Milk Wallet</strong>. Toggle <strong>Postpaid Approved</strong> ONLY for trusted buyers so they can see Monthly Postpaid / Khata in the app.
        </div>
        <div style="overflow-x:auto;">
          <table class="table" style="width:100%;font-size:0.84rem;">
            <thead><tr><th>Buyer</th><th>City</th><th>Wallet Balance</th><th>+ Add Wallet ₹</th><th>Postpaid (Trusted)</th><th>Credit Limit ₹</th></tr></thead>
            <tbody>
              ${buyers.length === 0 ? `<tr><td colspan="6" style="text-align:center;color:#64748b;">No buyers synced yet. Click Pull from Google Sheet first.</td></tr>` :
                buyers.map(b => {
                  const isPost = String(b.allowKhata || "").toLowerCase() === "true";
                  return `
                    <tr>
                      <td><strong>${b.name || b.id}</strong><br><small>${b.phone || ""}</small></td>
                      <td><select class="form-control" style="padding:3px 6px;font-size:0.8rem;min-width:115px;" onchange="window._adminAssignBuyerCity('${b.id}', this.value)">${["Bhubaneswar","Cuttack","Rourkela","Sambalpur","Puri"].map(ct => `<option value="${ct}" ${String(b.city||"")===ct?"selected":""}>${ct}</option>`).join("")}</select></td>
                      <td><strong style="color:${(parseFloat(b.walletBalance) || 0) < 200 ? "#dc2626" : "#059669"};">₹${(parseFloat(b.walletBalance) || 0).toFixed(2)}</strong></td>
                      <td>
                        <div style="display:flex;gap:4px;">
                          <input type="number" id="admWal_${b.id}" class="form-control" style="width:85px;padding:3px 6px;" placeholder="₹500">
                          <button type="button" class="btn btn-primary btn-sm" onclick="window._adminTopupWallet('${b.id}')">+ Add</button>
                        </div>
                      </td>
                      <td>
                        <button type="button" class="btn btn-sm ${isPost ? "btn-primary" : "btn-outline"}" onclick="window._adminTogglePostpaid('${b.id}', ${!isPost})">
                          ${isPost ? "✅ Approved" : "OFF (Prepaid)"}
                        </button>
                      </td>
                      <td>
                        <div style="display:flex;gap:4px;">
                          <input type="number" id="admLim_${b.id}" class="form-control" style="width:85px;padding:3px 6px;" value="${parseFloat(b.creditLimit) || 3000}">
                          <button type="button" class="btn btn-outline btn-sm" onclick="window._adminSaveLimit('${b.id}')">Save</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  window._adminEditCity = function (locId) {
    const loc = (window.adminV3124.serviceLocations || []).find(l => String(l.id) === String(locId));
    if (!loc) return;
    const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    setV("v3124EditCityId", loc.id || "");
    setV("v3124NewCity", loc.city || "");
    setV("v3124NewHub", loc.hubName || "");
    setV("v3124NewAreas", safeParseArr(loc.areasJson).join(", "));
    setV("v3124NewPins", safeParseArr(loc.pincodesJson).join(", "));
    setV("v3124NewCutoff", loc.cutoffTime || "21:00");
    const btn = document.getElementById("v3124SaveCityBtn");
    if (btn) btn.textContent = "💾 Update " + loc.city;
    const cancelBtn = document.getElementById("v3124CancelCityBtn");
    if (cancelBtn) cancelBtn.style.display = "inline-flex";
    const cityInp = document.getElementById("v3124NewCity");
    if (cityInp) cityInp.focus();
  };

  window._adminCancelEditCity = function () {
    ["v3124EditCityId", "v3124NewCity", "v3124NewHub", "v3124NewAreas", "v3124NewPins"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    const cutEl = document.getElementById("v3124NewCutoff");
    if (cutEl) cutEl.value = "21:00";
    const btn = document.getElementById("v3124SaveCityBtn");
    if (btn) btn.textContent = "+ Add / Update City";
    const cancelBtn = document.getElementById("v3124CancelCityBtn");
    if (cancelBtn) cancelBtn.style.display = "none";
  };

  window._adminSaveCity = async function () {
    const editId = (document.getElementById("v3124EditCityId")?.value || "").trim();
    const city = (document.getElementById("v3124NewCity")?.value || "").trim();
    if (!city) {
      if (typeof showToast === "function") showToast("⚠️ Please enter a City name.");
      return;
    }
    const hubName = (document.getElementById("v3124NewHub")?.value || "").trim() || (city + " Hub");
    const areas = (document.getElementById("v3124NewAreas")?.value || "").split(",").map(s => s.trim()).filter(Boolean);
    const pins = (document.getElementById("v3124NewPins")?.value || "").split(",").map(s => s.trim()).filter(Boolean);
    const cutoffTime = (document.getElementById("v3124NewCutoff")?.value || "21:00").trim();
    const existingList = window.adminV3124.serviceLocations || [];
    const existing = editId
      ? existingList.find(l => String(l.id) === String(editId))
      : existingList.find(l => String(l.city || "").toLowerCase() === city.toLowerCase());
    const loc = {
      id: existing ? existing.id : ("LOC-" + city.toUpperCase().slice(0, 6) + "-" + Date.now().toString().slice(-3)),
      state: (existing && existing.state) || "Odisha",
      city,
      areasJson: JSON.stringify(areas),
      pincodesJson: JSON.stringify(pins),
      hubName,
      cutoffTime,
      deliveryFee: existing ? (parseFloat(existing.deliveryFee) || 0) : 0,
      status: (existing && existing.status) || "Active"
    };
    const saveBtn = document.getElementById("v3124SaveCityBtn");
    const prevBtnTxt = saveBtn ? saveBtn.textContent : "+ Add / Update City";
    if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = "⏳ Saving..."; }
    window._adminPushLockUntil = Date.now() + 4000;
    try {
      const res = await postGsAction({ action: "saveServiceLocation", location: loc });
      if (res && res.status === "success") {
        if (res.version && typeof lastKnownAdminSheetVersion !== "undefined") {
          lastKnownAdminSheetVersion = String(res.version);
        }
        if (Array.isArray(res.serviceLocations) && res.serviceLocations.length) {
          window.adminV3124.serviceLocations = res.serviceLocations;
        } else {
          const savedLoc = res.location || loc;
          const idx = existingList.findIndex(l => String(l.id) === String(savedLoc.id));
          if (idx >= 0) existingList[idx] = savedLoc;
          else existingList.push(savedLoc);
          window.adminV3124.serviceLocations = existingList;
        }
        if (typeof populateHrmStaffHubDropdown === "function") populateHrmStaffHubDropdown();
        renderV3124AdminTab("locations");
        if (typeof showToast === "function") showToast(`✅ ${city} ${existing ? "updated" : "added"} in Service_Locations!`);
      } else {
        const errMsg = (res && res.message) ? res.message : "Apps Script did not confirm save (deploy Code_gs_v31.26.1.txt as New version).";
        if (typeof showToast === "function") showToast("⚠️ " + errMsg, "⚠️");
      }
    } catch (e) {
      if (typeof showToast === "function") showToast("⚠️ Network/Apps Script error saving city: " + (e.message || e), "⚠️");
    } finally {
      if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = prevBtnTxt; }
    }
  };

  window._adminToggleCity = async function (locId) {
    const loc = (window.adminV3124.serviceLocations || []).find(l => String(l.id) === String(locId));
    if (!loc) return;
    const prevStatus = loc.status || "Active";
    const nextStatus = String(prevStatus).toLowerCase() === "active" ? "Paused" : "Active";
    loc.status = nextStatus;
    window._adminPushLockUntil = Date.now() + 4000;
    if (typeof showToast === "function") showToast(`⏳ Updating ${loc.city} → ${nextStatus}...`, "⏳");
    try {
      const res = await postGsAction({ action: "saveServiceLocation", location: loc });
      if (res && res.status === "success") {
        if (res.version && typeof lastKnownAdminSheetVersion !== "undefined") {
          lastKnownAdminSheetVersion = String(res.version);
        }
        if (Array.isArray(res.serviceLocations) && res.serviceLocations.length) {
          window.adminV3124.serviceLocations = res.serviceLocations;
        }
        renderV3124AdminTab("locations");
        if (typeof showToast === "function") showToast(`✅ ${loc.city} is now ${nextStatus} (Synced to Sheet & Buyer!)`, "✅");
      } else {
        loc.status = prevStatus;
        renderV3124AdminTab("locations");
        const errMsg = (res && res.message) ? res.message : "Failed — deploy Code_gs_v31.26.1.txt as New version.";
        if (typeof showToast === "function") showToast("⚠️ " + errMsg, "⚠️");
      }
    } catch (e) {
      loc.status = prevStatus;
      renderV3124AdminTab("locations");
      if (typeof showToast === "function") showToast("⚠️ Error updating city status: " + (e.message || e), "⚠️");
    }
  };

  window._adminRunSubEngine = async function () {
    const targetDate = document.getElementById("v3124GenTargetDate")?.value || getTomorrowIsoIst();
    const box = document.getElementById("v3124GenResultBox");
    if (box) box.innerHTML = `<div style="padding:10px;background:#f8fafc;border-radius:8px;">⏳ Generating subscription orders for ${targetDate}...</div>`;
    try {
      const res = await postGsAction({ action: "generateTomorrowSubscriptionOrders", targetDate });
      if (res && res.status === "success") {
        const demand = res.cityDemand || {};
        const demandHtml = Object.keys(demand).length
          ? Object.keys(demand).map(c => `<span style="padding:4px 10px;background:#e0f2fe;color:#0369a1;border-radius:99px;font-weight:700;font-size:0.82rem;">🏙️ ${c}: ${demand[c]} Ltr</span>`).join(" ")
          : `<span style="color:#64748b;">No active litres scheduled for ${res.targetDate}.</span>`;
        if (box) {
          box.innerHTML = `
            <div style="padding:12px;background:#f0fdf4;border:1px solid #86efac;border-radius:10px;">
              <strong>✅ Auto-Generation Complete (${res.targetDate}):</strong>
              Generated: <strong>${res.generated}</strong> | Already Existed: <strong>${res.alreadyExists}</strong> | Paused/Off: <strong>${res.skippedPaused}</strong> | Holiday: <strong>${res.skippedHoliday}</strong> | Low Balance: <strong style="color:#dc2626;">${res.skippedLowBal}</strong>
              <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;">${demandHtml}</div>
            </div>
          `;
        }
        if (typeof pullFromGoogleSheet === "function") await pullFromGoogleSheet(true);
        renderV3124AdminTab("engine");
      }
    } catch (e) {
      if (box) box.innerHTML = `<div style="color:#dc2626;">⚠️ Could not run engine. Redeploy Code_gs_v31.26.1.txt first.</div>`;
    }
  };

  window._adminAddHoliday = async function () {
    const date = document.getElementById("v3124HolDate")?.value;
    const city = document.getElementById("v3124HolCity")?.value || "ALL";
    const title = (document.getElementById("v3124HolTitle")?.value || "Store Holiday").trim();
    if (!date) return;
    try {
      const res = await postGsAction({ action: "saveStoreHoliday", holiday: { date, city, title, status: "Active" } });
      if (res && res.status === "success") {
        window.adminV3124.storeHolidays.push(res.holiday);
        renderV3124AdminTab("holidays");
        if (typeof showToast === "function") showToast(`🎉 Holiday added for ${date}`);
      }
    } catch (e) {}
  };

  window._adminDelHoliday = async function (holId) {
    try {
      await postGsAction({ action: "deleteStoreHoliday", holidayId: holId });
      window.adminV3124.storeHolidays = (window.adminV3124.storeHolidays || []).filter(h => String(h.id) !== String(holId));
      renderV3124AdminTab("holidays");
    } catch (e) {}
  };

  window._adminTopupWallet = async function (buyerId) {
    const amt = parseFloat(document.getElementById("admWal_" + buyerId)?.value) || 0;
    if (amt <= 0) return;
    try {
      const res = await postGsAction({ action: "topupBuyerWallet", buyerId, amount: amt, mode: "Admin Credit", note: "Admin Manual Wallet Credit" });
      if (res && res.status === "success") {
        const data = typeof getAppData === "function" ? getAppData() : null;
        if (data && Array.isArray(data.buyers)) {
          const b = data.buyers.find(x => String(x.id) === String(buyerId));
          if (b) b.walletBalance = res.balance;
          if (typeof safeSetStorage === "function") safeSetStorage("dairy_erp_data", JSON.stringify(data));
        }
        renderV3124AdminTab("wallet");
        if (typeof showToast === "function") showToast(`✅ Added ₹${amt} to wallet (New Bal: ₹${res.balance})`);
      }
    } catch (e) {}
  };

  window._adminTogglePostpaid = async function (buyerId, enable) {
    try {
      const res = await postGsAction({ action: "updateBuyerBilling", buyerId, allowKhata: enable ? "true" : "false" });
      if (res && res.status === "success") {
        const data = typeof getAppData === "function" ? getAppData() : null;
        if (data && Array.isArray(data.buyers)) {
          const b = data.buyers.find(x => String(x.id) === String(buyerId));
          if (b) b.allowKhata = enable ? "true" : "false";
          if (typeof safeSetStorage === "function") safeSetStorage("dairy_erp_data", JSON.stringify(data));
        }
        renderV3124AdminTab("wallet");
        if (typeof showToast === "function") showToast(`📒 Monthly Postpaid ${enable ? "Approved" : "Disabled"}`);
      }
    } catch (e) {}
  };

  window._adminSaveLimit = async function (buyerId) {
    const lim = parseFloat(document.getElementById("admLim_" + buyerId)?.value) || 0;
    try {
      await postGsAction({ action: "updateBuyerBilling", buyerId, creditLimit: lim });
      const data = typeof getAppData === "function" ? getAppData() : null;
      if (data && Array.isArray(data.buyers)) {
        const b = data.buyers.find(x => String(x.id) === String(buyerId));
        if (b) b.creditLimit = lim;
        if (typeof safeSetStorage === "function") safeSetStorage("dairy_erp_data", JSON.stringify(data));
      }
      if (typeof showToast === "function") showToast(`✅ Credit Limit saved: ₹${lim}`);
    } catch (e) {}
  };

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(injectAdminLauncherButton, 600);
    setTimeout(injectAdminLauncherButton, 2000);
  });
})();

// V31.26.0: Online Orders City Filter + DeliveryDate/City Badge + Buyer City Assign
(function () {
  const _origRenderOrders = typeof renderOnlineOrdersTab === "function" ? renderOnlineOrdersTab : null;
  if (_origRenderOrders && !_origRenderOrders._v31241CityHooked) {
    window.renderOnlineOrdersTab = function () {
      _origRenderOrders.apply(this, arguments);
      const cityFilter = (document.getElementById("onlineCityFilter")?.value || "all").toLowerCase();
      const tbody = document.getElementById("onlineOrdersTbody");
      const data = typeof getAppData === "function" ? getAppData() : { onlineOrders: [] };
      const orderMap = {};
      (data.onlineOrders || []).forEach(o => { if (o && o.id) orderMap[String(o.id)] = o; });
      if (tbody) {
        tbody.querySelectorAll("tr").forEach(tr => {
          const oid = (tr.cells[0]?.querySelector("strong")?.innerText || "").trim();
          const ord = orderMap[oid];
          if (!ord) return;
          const ordCity = String(ord.city || "").trim();
          if (cityFilter !== "all" && ordCity.toLowerCase() !== cityFilter) {
            tr.style.display = "none";
          }
          if (tr.cells[0] && !tr.cells[0].querySelector(".v31241-ord-badge")) {
            const b = document.createElement("div");
            b.className = "v31241-ord-badge";
            b.style.cssText = "margin-top:3px;font-size:0.72rem;color:#0369a1;font-weight:700;";
            const parts = [];
            if (ordCity) parts.push("🏙️ " + ordCity + (ord.area ? " • " + ord.area : ""));
            if (ord.deliveryDate) parts.push("📅 Del: " + String(ord.deliveryDate).slice(0, 10));
            if (parts.length) {
              b.textContent = parts.join(" | ");
              tr.cells[0].appendChild(b);
            }
          }
        });
      }
    };
    window.renderOnlineOrdersTab._v31241CityHooked = true;
  }

  window._adminAssignBuyerCity = async function (buyerId, cityVal) {
    const url = (typeof getSyncConfig === "function" && getSyncConfig().url) ? getSyncConfig().url : (typeof DEFAULT_GS_URL !== "undefined" ? DEFAULT_GS_URL : "");
    try {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "updateBuyerBilling", buyerId, city: cityVal })
      });
      const data = typeof getAppData === "function" ? getAppData() : null;
      if (data && Array.isArray(data.buyers)) {
        const b = data.buyers.find(x => String(x.id) === String(buyerId));
        if (b) b.city = cityVal;
        if (typeof safeSetStorage === "function") safeSetStorage("dairy_erp_data", JSON.stringify(data));
      }
      if (typeof showToast === "function") showToast(`🏙️ City assigned: ${cityVal}`, "✅");
    } catch (e) {}
  };
})();


// ============================================================================
// V31.26.0: ENCRYPTED OFFLINE VAULT MOUNT (ADMIN ERP)
// ============================================================================
window.addEventListener("DOMContentLoaded", function () {
  if (window.FastgrowOfflineVault) {
    window.FastgrowOfflineVault.mountStatusPill("erp", function (syncedCount) {
      if (typeof showToast === "function") {
        showToast("☁️ " + syncedCount + " offline update(s) synced to Google Sheet!", "✅");
      }
      if (typeof pullFromGoogleSheet === "function") {
        pullFromGoogleSheet(true);
      }
    });
  }
});


// ============================================================================
// V31.26.1: RESPONSIVE MOBILE-FIRST SHOP-STYLE ADMIN ERP CONTROLLER (<= 768px)
// ============================================================================
const MOBILE_ERP_MODE_KEY = "dairy_erp_mobile_full_mode";

function isMobileViewport() {
  return typeof window !== "undefined" && window.innerWidth <= 768;
}

function syncMobileAppNavState(tabId) {
  const nav = document.getElementById("mobileBottomNav");
  if (nav) {
    nav.querySelectorAll(".mob-nav-btn").forEach((btn) => btn.classList.remove("active"));
    let activeKey = "";
    if (tabId === "purchase") activeKey = "purchase";
    else if (tabId === "store") activeKey = "store";
    else if (tabId === "members" || tabId === "statement") activeKey = "members";
    else if (tabId === "accounts") activeKey = "accounts";
    else if (tabId === "calculator" || tabId === "settings") activeKey = "tools";
    if (activeKey) {
      const targetBtn = nav.querySelector(`.mob-nav-btn[data-mob-tab="${activeKey}"]`);
      if (targetBtn) targetBtn.classList.add("active");
    }
  }

  // 1-Tap Members <-> Statement Sub-Switch Bar
  const switchBar = document.getElementById("mobileMembersSwitchBar");
  if (switchBar) {
    const showSwitch = tabId === "members" || tabId === "statement";
    switchBar.classList.toggle("visible", showSwitch);
    const mBtn = document.getElementById("mobSwitchMembersBtn");
    const sBtn = document.getElementById("mobSwitchStatementBtn");
    if (mBtn) mBtn.classList.toggle("active", tabId === "members");
    if (sBtn) sBtn.classList.toggle("active", tabId === "statement");
  }

  // Compact mobile header subtitle
  const subEl = document.getElementById("mobileAppSub");
  if (subEl) {
    const labels = {
      purchase: "Milk Purchase & Collection",
      store: "In-House Counter (POS)",
      members: "Members Directory",
      statement: "Member Passbook",
      accounts: "Accounts & Ledgers",
      calculator: "Milk Rate Calculator",
      settings: "Settings & Security",
      dashboard: "Dashboard Overview"
    };
    subEl.textContent = labels[tabId] || "Smart Dairy ERP";
  }

  // Scroll smoothly to top on mobile tab change
  if (isMobileViewport() && !document.body.classList.contains("mobile-full-erp-mode")) {
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
  }
}

function openMobileToolsSheet() {
  const bd = document.getElementById("mobileToolsSheetBackdrop");
  const sh = document.getElementById("mobileToolsSheet");
  const langVal = document.getElementById("mobToolsLangVal");
  if (langVal && typeof getCurrentLang === "function") {
    langVal.textContent = getCurrentLang() === "hi" ? "हिंदी" : "EN";
  }
  if (bd) bd.classList.add("open");
  if (sh) {
    sh.classList.add("open");
    sh.setAttribute("aria-hidden", "false");
  }
}

function closeMobileToolsSheet() {
  const bd = document.getElementById("mobileToolsSheetBackdrop");
  const sh = document.getElementById("mobileToolsSheet");
  if (bd) bd.classList.remove("open");
  if (sh) {
    sh.classList.remove("open");
    sh.setAttribute("aria-hidden", "true");
  }
}

function toggleMobileLangQuick() {
  if (typeof getCurrentLang === "function" && typeof setLanguage === "function") {
    const next = getCurrentLang() === "hi" ? "en" : "hi";
    setLanguage(next);
    const langVal = document.getElementById("mobToolsLangVal");
    if (langVal) langVal.textContent = next === "hi" ? "हिंदी" : "EN";
  }
  closeMobileToolsSheet();
}

async function handleMobileVaultPillTap() {
  try {
    if (window.FastgrowOfflineVault) {
      const pending = await window.FastgrowOfflineVault.getPendingCount("erp");
      if (pending > 0 && window.FastgrowOfflineVault.isUnlocked("erp")) {
        await window.FastgrowOfflineVault.flushQueue("erp");
        return;
      }
    }
  } catch (e) {}
  if (typeof openSyncModal === "function") openSyncModal();
}

function toggleMobileFullErpMode(enable) {
  const isFull = !!enable;
  document.body.classList.toggle("mobile-full-erp-mode", isFull);
  try { localStorage.setItem(MOBILE_ERP_MODE_KEY, isFull ? "1" : "0"); } catch (e) {}
  if (!isFull && isMobileViewport()) {
    const liteTabs = ["purchase", "store", "members", "statement", "accounts", "calculator", "settings"];
    if (!liteTabs.includes(currentTab)) {
      switchTab("purchase");
    } else {
      syncMobileAppNavState(currentTab);
    }
  }
}

function initMobileShopAdminLayout() {
  let savedFull = false;
  try { savedFull = localStorage.getItem(MOBILE_ERP_MODE_KEY) === "1"; } catch (e) {}
  if (savedFull) {
    document.body.classList.add("mobile-full-erp-mode");
  }
  if (isMobileViewport() && !savedFull && currentTab === "dashboard") {
    switchTab("purchase");
  } else {
    syncMobileAppNavState(currentTab);
  }
  if (window.FastgrowOfflineVault && typeof window.FastgrowOfflineVault.refreshStatusPill === "function") {
    window.FastgrowOfflineVault.refreshStatusPill();
  }
}

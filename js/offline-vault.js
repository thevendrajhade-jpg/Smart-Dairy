/* ============================================================================
 * FASTGROW.ONLINE — ENCRYPTED OFFLINE VAULT & AUTO-SYNC QUEUE (V31.26.2)
 * Reusable across /erp/, /delivery/, and /shop/
 *
 * Security Architecture:
 *  - Web Crypto API: PBKDF2-SHA256 (150,000 iterations) -> AES-GCM 256-bit
 *  - Non-extractable CryptoKey (extractable: false) kept STRICTLY in RAM
 *  - Fresh 12-byte random IV per encrypted record (authenticated encryption)
 *  - Zero plaintext PINs/passcodes/secrets stored in IndexedDB or localStorage
 *  - Auto-purge on confirmed Google Sheet sync + 20-min idle auto-lock key wipe
 * ============================================================================ */
(function (global) {
  "use strict";

  const DB_NAME = "fastgrow_offline_vault_v1";
  const DB_VERSION = 1;
  const PBKDF2_ITERATIONS = 150000;
  const IDLE_WIPE_MS = 20 * 60 * 1000; // 20 minutes

  let _dbPromise = null;
  let _ramKeys = {};        // scope -> CryptoKey (RAM ONLY, non-extractable)
  let _lastActivity = Date.now();
  let _idleTimer = null;
  let _retryTimer = null;
  let _flushing = false;
  let _mountedPortal = null;
  let _flushCallback = null;

  function hasWebCrypto() {
    return Boolean(global.crypto && global.crypto.subtle && global.crypto.getRandomValues);
  }

  function hasIndexedDB() {
    return Boolean(global.indexedDB);
  }

  function bufToB64(buf) {
    const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function b64ToBuf(b64) {
    const bin = atob(String(b64 || ""));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function openDb() {
    if (!hasIndexedDB()) return Promise.reject(new Error("IndexedDB unavailable"));
    if (_dbPromise) return _dbPromise;
    _dbPromise = new Promise((resolve, reject) => {
      const req = global.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (ev) => {
        const db = ev.target.result;
        if (!db.objectStoreNames.contains("meta")) {
          db.createObjectStore("meta", { keyPath: "key" });
        }
        if (!db.objectStoreNames.contains("outbox")) {
          const store = db.createObjectStore("outbox", { keyPath: "opId" });
          store.createIndex("by_portal", "portal", { unique: false });
          store.createIndex("by_created", "createdAt", { unique: false });
        }
        if (!db.objectStoreNames.contains("cache")) {
          db.createObjectStore("cache", { keyPath: "key" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("IndexedDB open failed"));
    });
    return _dbPromise;
  }

  function idbGet(storeName, key) {
    return openDb().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    }));
  }

  function idbPut(storeName, value) {
    return openDb().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const req = tx.objectStore(storeName).put(value);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    }));
  }

  function idbDelete(storeName, key) {
    return openDb().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const req = tx.objectStore(storeName).delete(key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    }));
  }

  function idbGetAll(storeName) {
    return openDb().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => reject(req.error);
    }));
  }

  async function getOrCreateScopeSalt(scope) {
    const metaKey = "salt_" + String(scope || "default");
    const rec = await idbGet("meta", metaKey);
    if (rec && rec.value) return b64ToBuf(rec.value);
    const salt = new Uint8Array(16);
    global.crypto.getRandomValues(salt);
    await idbPut("meta", { key: metaKey, value: bufToB64(salt), createdAt: Date.now() });
    return salt;
  }

  async function deriveAesKey(passcode, scope) {
    if (!hasWebCrypto()) return null;
    const raw = String(passcode || "").trim();
    if (!raw) return null;
    const salt = await getOrCreateScopeSalt(scope);
    const enc = new TextEncoder().encode(raw);
    const baseKey = await global.crypto.subtle.importKey("raw", enc, "PBKDF2", false, ["deriveKey"]);
    return await global.crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: salt, iterations: PBKDF2_ITERATIONS, hash: "SHA-256" },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false, // Non-extractable!
      ["encrypt", "decrypt"]
    );
  }

  async function encryptObject(obj, scope) {
    const key = _ramKeys[scope];
    if (!key || !hasWebCrypto()) {
      throw new Error("VAULT_LOCKED");
    }
    const iv = new Uint8Array(12);
    global.crypto.getRandomValues(iv);
    const plainBytes = new TextEncoder().encode(JSON.stringify(obj));
    const cipherBuf = await global.crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, plainBytes);
    return {
      iv: bufToB64(iv),
      ciphertext: bufToB64(cipherBuf)
    };
  }

  async function decryptObject(ivB64, cipherB64, scope) {
    const key = _ramKeys[scope];
    if (!key || !hasWebCrypto()) {
      throw new Error("VAULT_LOCKED");
    }
    const iv = b64ToBuf(ivB64);
    const cipher = b64ToBuf(cipherB64);
    const plainBuf = await global.crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, key, cipher);
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  function touchActivity() {
    _lastActivity = Date.now();
  }

  function ensureIdleMonitor() {
    if (_idleTimer || typeof document === "undefined") return;
    ["click", "keydown", "touchstart", "pointerdown"].forEach(ev => {
      document.addEventListener(ev, touchActivity, { passive: true });
    });
    _idleTimer = setInterval(() => {
      const scopes = Object.keys(_ramKeys);
      if (scopes.length > 0 && (Date.now() - _lastActivity) > IDLE_WIPE_MS) {
        lockAll();
      }
    }, 30000);
  }

  async function unlock(passcode, scope) {
    const sc = String(scope || "erp");
    touchActivity();
    ensureIdleMonitor();
    if (!hasWebCrypto() || !hasIndexedDB()) return false;
    try {
      const key = await deriveAesKey(passcode, sc);
      if (!key) return false;
      _ramKeys[sc] = key;
      await refreshStatusPill();
      return true;
    } catch (e) {
      return false;
    }
  }

  function lock(scope) {
    if (scope) {
      delete _ramKeys[String(scope)];
    } else {
      _ramKeys = {};
    }
    refreshStatusPill();
  }

  function lockAll() {
    _ramKeys = {};
    refreshStatusPill();
  }

  function isUnlocked(scope) {
    return Boolean(_ramKeys[String(scope || "erp")]);
  }

  async function enqueue(portal, action, payload, customOpId) {
    const sc = String(portal || "erp");
    if (!hasIndexedDB()) return { queued: false, reason: "NO_IDB" };
    const opId = String(customOpId || (sc + "_" + action + "_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6)));
    const enriched = Object.assign({}, payload, { action: action, opId: opId });

    let record;
    if (isUnlocked(sc) && hasWebCrypto()) {
      const enc = await encryptObject(enriched, sc);
      record = {
        opId: opId,
        portal: sc,
        action: action,
        encrypted: true,
        iv: enc.iv,
        ciphertext: enc.ciphertext,
        status: "PENDING",
        retries: 0,
        createdAt: Date.now()
      };
    } else {
      // Do NOT store sensitive unencrypted payloads if WebCrypto is available & locked
      return { queued: false, reason: "VAULT_LOCKED" };
    }

    await idbPut("outbox", record);
    await refreshStatusPill();
    return { queued: true, opId: opId };
  }

  async function getPendingCount(portal) {
    if (!hasIndexedDB()) return 0;
    try {
      const all = await idbGetAll("outbox");
      if (!portal) return all.length;
      return all.filter(r => r.portal === portal).length;
    } catch (e) {
      return 0;
    }
  }

  async function flushQueue(portal, gsUrl) {
    const sc = String(portal || _mountedPortal || "erp");
    if (_flushing || !hasIndexedDB()) return { synced: 0, remaining: 0 };
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      await refreshStatusPill();
      return { synced: 0, remaining: await getPendingCount(sc) };
    }
    const url = String(gsUrl || (typeof getSyncConfig === "function" && getSyncConfig().url) || (typeof DEFAULT_GS_URL !== "undefined" ? DEFAULT_GS_URL : "")).trim();
    if (!url) return { synced: 0, remaining: await getPendingCount(sc) };

    const all = await idbGetAll("outbox");
    const items = all.filter(r => r.portal === sc).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
    if (items.length === 0) {
      await refreshStatusPill();
      return { synced: 0, remaining: 0 };
    }
    if (!isUnlocked(sc)) {
      await refreshStatusPill();
      return { synced: 0, remaining: items.length, locked: true };
    }

    _flushing = true;
    let synced = 0;
    try {
      for (let i = 0; i < items.length; i++) {
        const rec = items[i];
        updatePillText("syncing", `🔄 Syncing ${i + 1}/${items.length}...`);
        let payload;
        try {
          payload = await decryptObject(rec.iv, rec.ciphertext, sc);
        } catch (decErr) {
          // Wrong passcode or tampered ciphertext — leave locked/skip
          continue;
        }
        try {
          const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
          });
          const json = await res.json();
          if (json && (json.status === "success" || json.deduplicated === true)) {
            await idbDelete("outbox", rec.opId);
            synced++;
          } else {
            rec.retries = (rec.retries || 0) + 1;
            rec.lastError = (json && json.message) || "Server rejected";
            await idbPut("outbox", rec);
          }
        } catch (netErr) {
          // Network dropped mid-flush — stop cleanly and retry next tick
          break;
        }
      }
    } finally {
      _flushing = false;
      await refreshStatusPill();
      if (synced > 0 && typeof _flushCallback === "function") {
        try { _flushCallback(synced); } catch (e) {}
      }
    }
    return { synced: synced, remaining: await getPendingCount(sc) };
  }

  /* ---------- ENCRYPTED & PUBLIC CACHE HELPERS ---------- */
  async function saveEncryptedCache(key, obj, scope) {
    const sc = String(scope || "erp");
    if (!hasIndexedDB() || !isUnlocked(sc)) return false;
    try {
      const enc = await encryptObject(obj, sc);
      await idbPut("cache", {
        key: sc + ":" + key,
        portal: sc,
        encrypted: true,
        iv: enc.iv,
        ciphertext: enc.ciphertext,
        updatedAt: Date.now()
      });
      return true;
    } catch (e) {
      return false;
    }
  }

  async function loadEncryptedCache(key, scope) {
    const sc = String(scope || "erp");
    if (!hasIndexedDB() || !isUnlocked(sc)) return null;
    try {
      const rec = await idbGet("cache", sc + ":" + key);
      if (!rec || !rec.encrypted) return null;
      return await decryptObject(rec.iv, rec.ciphertext, sc);
    } catch (e) {
      return null;
    }
  }

  async function clearEncryptedCache(key, scope) {
    if (!hasIndexedDB()) return;
    try { await idbDelete("cache", String(scope || "erp") + ":" + key); } catch (e) {}
  }

  async function savePublicCache(key, obj) {
    if (!hasIndexedDB()) return false;
    try {
      await idbPut("cache", { key: "public:" + key, portal: "shop", encrypted: false, data: obj, updatedAt: Date.now() });
      return true;
    } catch (e) {
      return false;
    }
  }

  async function loadPublicCache(key) {
    if (!hasIndexedDB()) return null;
    try {
      const rec = await idbGet("cache", "public:" + key);
      return rec && rec.data ? rec.data : null;
    } catch (e) {
      return null;
    }
  }

  /* ---------- LIVE FLOATING STATUS PILL ---------- */
  function injectPillStyles() {
    if (typeof document === "undefined" || document.getElementById("fgVaultPillCss")) return;
    const st = document.createElement("style");
    st.id = "fgVaultPillCss";
    st.textContent = `
      .fg-vault-pill {
        position: fixed;
        bottom: 14px;
        left: 14px;
        z-index: 9990;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border-radius: 999px;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 12px;
        font-weight: 700;
        border: 1px solid #cbd5e1;
        background: #ffffff;
        color: #0f172a;
        box-shadow: 0 6px 18px rgba(15, 23, 42, 0.14);
        cursor: pointer;
        transition: opacity 0.2s, transform 0.2s;
      }
      .fg-vault-pill.online { background: #ecfdf5; color: #065f46; border-color: #a7f3d0; }
      .fg-vault-pill.offline { background: #fffbeb; color: #92400e; border-color: #fde68a; }
      .fg-vault-pill.syncing { background: #eff6ff; color: #1d4ed8; border-color: #bfdbfe; }
      .fg-vault-pill.hidden { display: none !important; }
      @media print { .fg-vault-pill { display: none !important; } }
    `;
    document.head.appendChild(st);
  }

  function updatePillText(mode, text) {
    if (typeof document === "undefined") return;
    const el = document.getElementById("fgVaultStatusPill");
    if (el) {
      el.className = "fg-vault-pill " + mode;
      el.textContent = text;
    }
    const mobEl = document.getElementById("mobileVaultStatusPill");
    if (mobEl) {
      mobEl.className = "mob-vault-pill " + mode;
      let shortTxt = text;
      if (mode === "online") {
        shortTxt = "🟢 Synced";
      } else if (text.indexOf("Pending") !== -1) {
        const m = text.match(/(\d+)\s+Pending/i);
        const cnt = m ? m[1] : "";
        shortTxt = (mode === "syncing" ? "🔄 " : (text.indexOf("🔒") !== -1 ? "🔒 " : "🟠 ")) + (cnt ? cnt + " Pending" : "Pending");
      } else if (mode === "offline") {
        shortTxt = "🟠 Offline";
      } else if (mode === "syncing") {
        shortTxt = "🔄 Syncing";
      }
      mobEl.textContent = shortTxt;
      mobEl.title = text;
    }
  }

  async function refreshStatusPill() {
    if (typeof document === "undefined" || !_mountedPortal) return;
    const el = document.getElementById("fgVaultStatusPill");
    if (!el) return;
    const online = typeof navigator === "undefined" ? true : navigator.onLine !== false;
    const pending = await getPendingCount(_mountedPortal);

    // On Buyer Shop, keep UI clean when online with 0 pending; show pill when offline
    if (_mountedPortal === "shop" && online && pending === 0) {
      el.className = "fg-vault-pill hidden";
      return;
    }
    if (!online) {
      updatePillText("offline", pending > 0 ? `🟠 Offline • ${pending} Pending (Encrypted)` : "🟠 Offline Mode");
    } else if (pending > 0) {
      if (isUnlocked(_mountedPortal)) {
        updatePillText("syncing", `🔄 ${pending} Pending — Tap to Sync`);
      } else {
        updatePillText("offline", `🔒 ${pending} Pending — Unlock to Sync`);
      }
    } else {
      updatePillText("online", isUnlocked(_mountedPortal) ? "🟢 Vault Synced (AES-256)" : "🟢 Online & Synced");
    }
  }

  function mountStatusPill(portal, onSyncedCallback) {
    _mountedPortal = String(portal || "erp");
    _flushCallback = typeof onSyncedCallback === "function" ? onSyncedCallback : null;
    if (typeof document === "undefined") return;
    injectPillStyles();
    let el = document.getElementById("fgVaultStatusPill");
    if (!el) {
      el = document.createElement("button");
      el.type = "button";
      el.id = "fgVaultStatusPill";
      el.className = "fg-vault-pill online";
      el.title = "Encrypted Offline Vault & Cloud Sync Status";
      el.onclick = () => flushQueue(_mountedPortal);
      document.body.appendChild(el);
    }
    refreshStatusPill();

    global.addEventListener("online", () => {
      refreshStatusPill();
      flushQueue(_mountedPortal);
    });
    global.addEventListener("offline", () => {
      refreshStatusPill();
    });
    if (!_retryTimer) {
      _retryTimer = setInterval(async () => {
        if (typeof navigator !== "undefined" && navigator.onLine === false) return;
        const cnt = await getPendingCount(_mountedPortal);
        if (cnt > 0 && isUnlocked(_mountedPortal)) {
          flushQueue(_mountedPortal);
        }
      }, 15000);
    }
  }

  global.FastgrowOfflineVault = {
    version: "31.26.2",
    unlock,
    lock,
    lockAll,
    isUnlocked,
    enqueue,
    flushQueue,
    getPendingCount,
    saveEncryptedCache,
    loadEncryptedCache,
    clearEncryptedCache,
    savePublicCache,
    loadPublicCache,
    mountStatusPill,
    refreshStatusPill,
    // Expose low-level crypto helpers for automated audit tests
    _testDeriveAndRoundtrip: async function (passcode, scope, sampleObj) {
      const ok = await unlock(passcode, scope);
      if (!ok) throw new Error("Unlock failed");
      const enc = await encryptObject(sampleObj, scope);
      const dec = await decryptObject(enc.iv, enc.ciphertext, scope);
      return { enc, dec };
    }
  };
})(typeof window !== "undefined" ? window : globalThis);

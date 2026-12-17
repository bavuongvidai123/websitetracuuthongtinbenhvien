// ===== LỚP DỮ LIỆU: LocalStorage (mặc định) hoặc Firebase Firestore =====
const STATUS = { WAIT: "Chờ xác nhận", OK: "Đã xác nhận", ARRIVED: "Đã đến", CANCEL: "Đã hủy", DONE: "Đã khám" };
const CONTENT_KEYS = ["services", "departments", "doctors", "news", "equipment", "leaders", "hospital"];
const clone = x => JSON.parse(JSON.stringify(x));
const cache = {};
let fs = null, fbAuth = null, USE_FIREBASE = false;

function loadScript(src) {
  return new Promise((ok, fail) => {
    const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => fail(new Error("Không tải được " + src));
    document.head.appendChild(s);
  });
}
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("timeout")), ms))]);

async function initFirebase() {
  const v = "10.12.2", base = `https://www.gstatic.com/firebasejs/${v}/`;
  await loadScript(base + "firebase-app-compat.js");
  await Promise.all([loadScript(base + "firebase-firestore-compat.js"), loadScript(base + "firebase-auth-compat.js")]);
  firebase.initializeApp(FIREBASE_CONFIG);
  fs = firebase.firestore(); fbAuth = firebase.auth(); USE_FIREBASE = true;
  await Promise.all(CONTENT_KEYS.map(async k => {
    try {
      const snap = await withTimeout(fs.collection("content").doc(k).get(), 6000);
      if (snap.exists && Array.isArray(snap.data().items)) cache[k] = snap.data().items;
    } catch (e) { console.warn("Không đọc được", k, e.message); }
  }));
  // chờ trạng thái đăng nhập
  await new Promise(ok => { const off = fbAuth.onAuthStateChanged(() => { off(); ok(); }); });
}

const APP_READY = (async () => {
  CONTENT_KEYS.forEach(k => {
    try { const s = localStorage.getItem("anlao_" + k); cache[k] = s ? JSON.parse(s) : clone(DEFAULT_DATA[k]); }
    catch (e) { cache[k] = clone(DEFAULT_DATA[k]); }
  });
  if (typeof FIREBASE_CONFIG !== "undefined" && FIREBASE_CONFIG) {
    try { await initFirebase(); } catch (e) { console.warn("Firebase lỗi, dùng dữ liệu trong trình duyệt:", e.message); USE_FIREBASE = false; }
  }
})();
const onReady = fn => APP_READY.then(fn);

function getData(key) { return cache[key] || (cache[key] = clone(DEFAULT_DATA[key] || [])); }
function saveData(key, value) {
  cache[key] = value;
  if (USE_FIREBASE) {
    fs.collection("content").doc(key).set({ items: value })
      .catch(e => alert("Không lưu được lên Firebase: " + e.message));
    return true;
  }
  try { localStorage.setItem("anlao_" + key, JSON.stringify(value)); return true; }
  catch (e) { alert("Không lưu được. Bộ nhớ trình duyệt có thể đã đầy, hãy dùng ảnh nhỏ hơn."); return false; }
}
function resetContent() {
  CONTENT_KEYS.forEach(k => { cache[k] = clone(DEFAULT_DATA[k]); localStorage.removeItem("anlao_" + k); });
  if (USE_FIREBASE) return Promise.all(CONTENT_KEYS.map(k => fs.collection("content").doc(k).set({ items: cache[k] })));
}

// ===== TÀI KHOẢN QUẢN TRỊ =====
const LOCAL_ACCOUNTS = [
  { username: "admin", password: "admin123", role: "admin", label: "Quản trị viên" },
  { username: "nhanvien", password: "nv123456", role: "staff", label: "Nhân viên" },
  { username: "letan", password: "lt123456", role: "reception", label: "Lễ tân" }
];
const ROLE_LABEL = { admin: "Quản trị viên", staff: "Nhân viên", reception: "Lễ tân" };
const Auth = {
  get firebase() { return USE_FIREBASE; },
  current() {
    if (USE_FIREBASE) {
      const u = fbAuth.currentUser; if (!u) return null;
      const role = ROLE_BY_EMAIL[u.email]; if (!role) return null;
      return { username: u.email, role, label: ROLE_LABEL[role] };
    }
    return LOCAL_ACCOUNTS.find(a => a.username === sessionStorage.getItem("anlao_user")) || null;
  },
  async login(user, pass) {
    if (USE_FIREBASE) {
      try { await fbAuth.signInWithEmailAndPassword(user.trim(), pass); }
      catch (e) {
        const m = { "auth/invalid-credential": "Sai email hoặc mật khẩu (hoặc tài khoản chưa được tạo trong Firebase Authentication).", "auth/wrong-password": "Sai mật khẩu.", "auth/user-not-found": "Email này chưa được tạo trong Firebase Authentication.",
          "auth/operation-not-allowed": "Chưa bật đăng nhập Email/Password trong Firebase Authentication.", "auth/unauthorized-domain": "Tên miền này chưa được thêm vào Authentication → Settings → Authorized domains.",
          "auth/network-request-failed": "Không kết nối được tới Firebase (kiểm tra mạng).", "auth/too-many-requests": "Thử sai quá nhiều lần, hãy chờ vài phút.", "auth/invalid-email": "Email không hợp lệ.", "auth/api-key-not-valid.-please-pass-a-valid-api-key.": "API key Firebase không đúng." };
        throw new Error((m[e.code] || "Lỗi đăng nhập") + " [" + (e.code || e.message) + "]");
      }
      if (!Auth.current()) { await fbAuth.signOut(); throw new Error("Tài khoản chưa được cấp quyền quản trị."); }
      return;
    }
    if (!LOCAL_ACCOUNTS.some(a => a.username === user && a.password === pass)) throw new Error("Sai tên tài khoản hoặc mật khẩu.");
    sessionStorage.setItem("anlao_user", user);
  },
  async logout() { if (USE_FIREBASE) await fbAuth.signOut(); sessionStorage.removeItem("anlao_user"); }
};

// ===== LỊCH KHÁM =====
const SLOTS = ["07:30","08:00","08:30","09:00","09:30","10:00","10:30","11:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30"];
function sampleAppointments() {
  const docs = getData("doctors"), deps = getData("departments");
  return Array.from({ length: 128 }, (_, i) => {
    const d = docs[(i * 7) % docs.length], k = (i * 37) % 128;
    const status = k < 70 ? STATUS.OK : k < 90 ? STATUS.DONE : k < 118 ? STATUS.WAIT : STATUS.CANCEL;
    const n = String(i + 1).padStart(3, "0"), month = String(7 + Math.floor(i * 6 / 128)).padStart(2, "0");
    return { code: "AL-MAU" + n, name: "Bệnh nhân mẫu " + n, phone: "0900000" + n, dob: `19${70 + (i % 30)}-0${(i % 9) + 1}-15`,
      departmentId: d.departmentId, departmentName: (deps.find(x => x.id === d.departmentId) || {}).name, doctorId: d.id, doctorName: d.name,
      date: `2026-${month}-${String((i % 27) + 1).padStart(2, "0")}`, time: SLOTS[i % SLOTS.length], reason: "Khám sức khỏe (dữ liệu mẫu)",
      status, note: "", createdAt: `2026-${month}-01T08:00:00` };
  });
}
function localAppts() {
  try { const s = localStorage.getItem("anlao_appointments"); if (s) return JSON.parse(s); } catch (e) {}
  return sampleAppointments();
}
function saveLocalAppts(list) {
  try { localStorage.setItem("anlao_appointments", JSON.stringify(list)); window.dispatchEvent(new Event("anlao-appts")); return true; }
  catch (e) { alert("Bộ nhớ trình duyệt đầy."); return false; }
}
const slotId = (doctorId, date, time) => `${doctorId}_${date}_${time.replace(":", "")}`;

const Appts = {
  // trả về danh sách giờ đã có người đặt của bác sĩ trong ngày
  async busy(doctorId, date) {
    if (USE_FIREBASE) {
      const q = await fs.collection("slots").where("doctorId", "==", doctorId).where("date", "==", date).get();
      return q.docs.map(d => d.data().time);
    }
    return localAppts().filter(a => a.doctorId === doctorId && a.date === date && a.status !== STATUS.CANCEL).map(a => a.time);
  },
  async add(a) {
    if (USE_FIREBASE) {
      const batch = fs.batch();
      batch.set(fs.collection("slots").doc(slotId(a.doctorId, a.date, a.time)), { doctorId: a.doctorId, date: a.date, time: a.time });
      batch.set(fs.collection("appointments").doc(a.code), a);
      try { await batch.commit(); } catch (e) { throw new Error("Khung giờ này vừa có người đặt hoặc không gửi được. Vui lòng chọn giờ khác."); }
      return;
    }
    const list = localAppts();
    if (list.some(x => x.doctorId === a.doctorId && x.date === a.date && x.time === a.time && x.status !== STATUS.CANCEL))
      throw new Error("Khung giờ này vừa có người đặt. Vui lòng chọn giờ khác.");
    list.push(a); saveLocalAppts(list);
  },
  async get(code) {
    if (USE_FIREBASE) { const s = await fs.collection("appointments").doc(code).get(); return s.exists ? s.data() : null; }
    return localAppts().find(a => a.code === code) || null;
  },
  async list() {
    if (USE_FIREBASE) { const q = await fs.collection("appointments").get(); return q.docs.map(d => d.data()); }
    return localAppts();
  },
  listen(cb) {
    if (USE_FIREBASE) return fs.collection("appointments").onSnapshot(q => cb(q.docs.map(d => d.data())), e => console.warn(e));
    const f = () => cb(localAppts()); window.addEventListener("anlao-appts", f); window.addEventListener("storage", f); f();
    return () => { window.removeEventListener("anlao-appts", f); window.removeEventListener("storage", f); };
  },
  async update(code, patch) {
    if (USE_FIREBASE) {
      const old = await Appts.get(code); await fs.collection("appointments").doc(code).update(patch);
      if (patch.status === STATUS.CANCEL && old) fs.collection("slots").doc(slotId(old.doctorId, old.date, old.time)).delete().catch(() => {});
      return;
    }
    const list = localAppts(), i = list.findIndex(a => a.code === code); if (i >= 0) { list[i] = { ...list[i], ...patch }; saveLocalAppts(list); }
  },
  async remove(code) {
    if (USE_FIREBASE) {
      const old = await Appts.get(code); await fs.collection("appointments").doc(code).delete();
      if (old) fs.collection("slots").doc(slotId(old.doctorId, old.date, old.time)).delete().catch(() => {});
      return;
    }
    saveLocalAppts(localAppts().filter(a => a.code !== code));
  },
  async seedSamples() {
    const list = sampleAppointments();
    if (USE_FIREBASE) { for (let i = 0; i < list.length; i += 200) { const b = fs.batch(); list.slice(i, i + 200).forEach(a => b.set(fs.collection("appointments").doc(a.code), a)); await b.commit(); } }
    else saveLocalAppts(list);
  }
};

// ===== TƯ VẤN TRỰC TUYẾN (CHAT) =====
function localChats() { try { return JSON.parse(localStorage.getItem("anlao_chats") || "{}"); } catch (e) { return {}; } }
function saveLocalChats(c) { localStorage.setItem("anlao_chats", JSON.stringify(c)); window.dispatchEvent(new Event("anlao-chat")); }
const Chat = {
  newId() { return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); },
  async start(id, name, phone) {
    const info = { id, name, phone: phone || "", updatedAt: Date.now(), lastMessage: "", unread: 0 };
    if (USE_FIREBASE) { await fs.collection("chats").doc(id).set(info, { merge: true }); return; }
    const c = localChats(); c[id] = c[id] || { ...info, messages: [] }; saveLocalChats(c);
  },
  async send(id, from, text) {
    const m = { from, text, ts: Date.now() };
    if (USE_FIREBASE) {
      const ref = fs.collection("chats").doc(id);
      await ref.collection("messages").add(m);
      await ref.update({ lastMessage: text, updatedAt: m.ts, unread: from === "user" ? firebase.firestore.FieldValue.increment(1) : 0 });
      return;
    }
    const c = localChats(); if (!c[id]) return;
    c[id].messages.push(m); c[id].lastMessage = text; c[id].updatedAt = m.ts; c[id].unread = from === "user" ? (c[id].unread || 0) + 1 : 0; saveLocalChats(c);
  },
  listen(id, cb) {
    if (USE_FIREBASE) return fs.collection("chats").doc(id).collection("messages").orderBy("ts").onSnapshot(q => cb(q.docs.map(d => d.data())), e => console.warn(e));
    const f = () => cb((localChats()[id] || { messages: [] }).messages); window.addEventListener("anlao-chat", f); window.addEventListener("storage", f); f();
    return () => { window.removeEventListener("anlao-chat", f); window.removeEventListener("storage", f); };
  },
  listAll(cb) {
    if (USE_FIREBASE) return fs.collection("chats").orderBy("updatedAt", "desc").onSnapshot(q => cb(q.docs.map(d => d.data())), e => console.warn(e));
    const f = () => cb(Object.values(localChats()).sort((a, b) => b.updatedAt - a.updatedAt)); window.addEventListener("anlao-chat", f); window.addEventListener("storage", f); f();
    return () => { window.removeEventListener("anlao-chat", f); window.removeEventListener("storage", f); };
  },
  async markRead(id) {
    if (USE_FIREBASE) { await fs.collection("chats").doc(id).update({ unread: 0 }).catch(() => {}); return; }
    const c = localChats(); if (c[id]) { c[id].unread = 0; saveLocalChats(c); }
  },
  async remove(id) {
    if (USE_FIREBASE) {
      const q = await fs.collection("chats").doc(id).collection("messages").get();
      await Promise.all(q.docs.map(d => d.ref.delete())); await fs.collection("chats").doc(id).delete(); return;
    }
    const c = localChats(); delete c[id]; saveLocalChats(c);
  }
};

// ===== NHẬT KÝ THAO TÁC (admin xem) =====
const Log = {
  async add(action) {
    const u = Auth.current(); if (!u) return;
    const e = { ts: Date.now(), user: u.username, role: u.role, action };
    try {
      if (USE_FIREBASE) await fs.collection("logs").add(e);
      else { const l = JSON.parse(localStorage.getItem("anlao_logs") || "[]"); l.unshift(e); localStorage.setItem("anlao_logs", JSON.stringify(l.slice(0, 300))); }
    } catch (er) {}
  },
  async list() {
    if (USE_FIREBASE) { const q = await fs.collection("logs").orderBy("ts", "desc").limit(200).get(); return q.docs.map(d => d.data()); }
    try { return JSON.parse(localStorage.getItem("anlao_logs") || "[]"); } catch (e) { return []; }
  }
};

// ===== HÀM DÙNG CHUNG + KHUNG TRANG =====
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").trim();
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const param = k => new URLSearchParams(location.search).get(k);
const fmtDate = d => { const p = String(d || "").slice(0, 10).split("-"); return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : d || ""; };
const money = s => /^[\d.,]+$/.test(String(s)) ? s + " đ" : s;
const docName = d => `${d.degreeShort} ${d.name}`;
const depName = id => (getData("departments").find(x => x.id === id) || {}).name || "";
const mapsDir = () => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(HOSPITAL.name + ", " + HOSPITAL.address);
const mapsEmbed = () => "https://www.google.com/maps?q=" + encodeURIComponent(HOSPITAL.address) + "&output=embed";

function photo(src, icon, cls) {
  return `<div class="photo ${cls || ""}" data-icon="${icon || "🏥"}">${src ? `<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</div>`;
}
function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}
function lightbox(src, caption) {
  const l = document.createElement("div"); l.className = "lightbox";
  l.innerHTML = `<img src="${esc(src)}" alt=""><p>${esc(caption || "")}</p>`; l.onclick = () => l.remove(); document.body.appendChild(l);
}

// ----- thẻ dùng lại -----
function doctorCard(d) {
  return `<a class="card" href="doctor-detail.html?id=${encodeURIComponent(d.id)}">
    ${photo(d.image, "👨‍⚕️", "doctor-photo")}
    <div class="card-body"><span class="code">Mã: ${esc(d.code)}</span>
    <h3>${esc(docName(d))}</h3>
    <div><span class="badge ${/Trưởng/.test(d.position) ? "gold" : ""}">${esc(d.position)}</span><span class="badge">${esc(depName(d.departmentId))}</span></div>
    <p>${esc(d.degree)} · ${esc(d.specialty)}</p><span class="more">Xem hồ sơ →</span></div></a>`;
}
function serviceCard(s) {
  return `<a class="card service" href="service-detail.html?id=${s.id}">
    <div class="icon">${esc(s.icon)}</div><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p><span class="more">Xem chi tiết →</span></a>`;
}
function departmentCard(d) {
  return `<a class="card" href="department-detail.html?id=${d.id}">${photo(d.image, "🏥")}
    <div class="card-body"><h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p><span class="more">Xem khoa →</span></div></a>`;
}
function newsCard(n) {
  return `<a class="card" href="news-detail.html?id=${n.id}">${photo(n.image, "📰", "contain")}
    <div class="card-body"><span class="code">${fmtDate(n.date)}</span><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><span class="more">Đọc tiếp →</span></div></a>`;
}
function equipmentCard(e) {
  return `<div class="card">${photo(e.image, "🔬", "contain")}<div class="card-body"><span class="badge">${esc(e.category)}</span><h3>${esc(e.name)}</h3><p>${esc(e.desc)}</p>
    ${e.image ? `<button class="more" style="background:none;border:0;text-align:left;cursor:pointer;font:inherit;font-weight:600;color:var(--blue)" onclick="lightbox('${esc(e.image)}','${esc(e.name)}')">Xem ảnh lớn</button>` : ""}</div></div>`;
}

// ----- khung trang -----
const MENU = [["index.html", "Trang chủ", "home"], ["about.html", "Giới thiệu", "about"], ["departments.html", "Khoa phòng", "departments"],
  ["doctors.html", "Tra cứu bác sĩ", "doctors"], ["services.html", "Dịch vụ", "services"], ["equipment.html", "Trang thiết bị", "equipment"],
  ["news.html", "Tin tức", "news"], ["contact.html", "Liên hệ", "contact"], ["booking.html", "Đặt lịch khám", "booking", "cta-link"]];

function buildLayout() {
  const page = document.body.dataset.page, hd = $("#header"), ft = $("#footer");
  if (hd) hd.innerHTML = `
  <div class="topbar"><div class="container"><span>📍 ${esc(HOSPITAL.address)} · <a href="${mapsDir()}" target="_blank" rel="noopener"><b>Dẫn đường</b></a></span>
    <span>Hotline: <b>${esc(HOSPITAL.hotline)}</b> · Cấp cứu 24/7: <b>${esc(HOSPITAL.emergency)}</b></span></div></div>
  <div class="container navbar">
    <a class="logo" href="index.html"><span class="logo-mark">✚<img src="images/logo/logo.png" alt="" onerror="this.remove()"></span><span>${esc(HOSPITAL.name.toUpperCase())}<small>CHĂM SÓC SỨC KHỎE TOÀN DIỆN</small></span></a>
    <button class="menu-btn" onclick="$('.menu').classList.toggle('open')" aria-label="Menu">☰</button>
    <ul class="menu">${MENU.map(m => `<li><a class="${m[3] || ""} ${m[2] === page ? "active" : ""}" href="${m[0]}">${m[1]}</a></li>`).join("")}</ul>
  </div>`;
  if (ft) ft.innerHTML = `<div class="container"><div class="footer-grid">
    <div><h4>${esc(HOSPITAL.name)}</h4><p>${esc(HOSPITAL.address)}</p><p>Email: ${esc(HOSPITAL.email)}</p><p>${esc(HOSPITAL.hours)}</p></div>
    <div><h4>Liên kết</h4><p><a href="about.html">Giới thiệu</a></p><p><a href="departments.html">Khoa phòng</a></p><p><a href="doctors.html">Đội ngũ bác sĩ</a></p><p><a href="equipment.html">Trang thiết bị</a></p></div>
    <div><h4>Người bệnh</h4><p><a href="booking.html">Đặt lịch khám</a></p><p><a href="appointment-lookup.html">Tra cứu lịch hẹn</a></p><p><a href="services.html">Dịch vụ &amp; chi phí</a></p><p><a href="contact.html">Liên hệ</a></p></div>
    <div><h4>Đường dây nóng</h4><p>Tư vấn: <b>${esc(HOSPITAL.hotline)}</b></p><p>Cấp cứu: <b>${esc(HOSPITAL.emergency)}</b></p><p>Đặt lịch: <b>${esc(HOSPITAL.booking)}</b></p><p><a href="admin/login.html">Dành cho nhân viên</a></p></div>
  </div><div class="copyright">© 2026 ${esc(HOSPITAL.name)}. Nội dung mang tính minh họa phục vụ học tập.</div></div>`;
  if (!page || !page.startsWith("admin")) buildChatWidget();
}

// ----- khung chat tư vấn -----
function buildChatWidget() {
  const wrap = document.createElement("div");
  wrap.innerHTML = `<div class="floats"><a class="fab call" href="tel:${HOSPITAL.hotline.replace(/\s/g, "")}">📞 <span>${esc(HOSPITAL.hotline)}</span></a>
    <button class="fab chat" id="chatOpen">💬 <span>Tư vấn trực tuyến</span></button></div>
  <div class="chatbox" id="chatbox"><div class="chat-head"><div><b>Tư vấn trực tuyến</b><small>Nhân viên bệnh viện hỗ trợ bạn</small></div><button id="chatClose" aria-label="Đóng">×</button></div>
    <div id="chatMain" style="display:flex;flex-direction:column;flex:1;min-height:0"></div></div>`;
  document.body.appendChild(wrap);
  let off = null;
  const main = $("#chatMain");
  const showChat = id => {
    main.innerHTML = `<div class="chat-body" id="chatBody"></div><form class="chat-form" id="chatForm"><input id="chatText" placeholder="Nhập tin nhắn..." autocomplete="off" required><button>Gửi</button></form>`;
    if (off) off();
    off = Chat.listen(id, msgs => {
      const b = $("#chatBody"); if (!b) return;
      const hi = `<div class="msg sys">Xin chào! Bệnh viện có thể hỗ trợ gì cho bạn? Nhân viên sẽ phản hồi trong giờ làm việc.</div>`;
      b.innerHTML = hi + msgs.map(m => `<div class="msg ${m.from === "user" ? "user" : "staff"}">${esc(m.text)}<time>${new Date(m.ts).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}</time></div>`).join("");
      b.scrollTop = b.scrollHeight;
    });
    $("#chatForm").onsubmit = async e => { e.preventDefault(); const t = $("#chatText"); const v = t.value.trim(); if (!v) return; t.value = ""; try { await Chat.send(id, "user", v); } catch (er) { toast("Không gửi được tin nhắn"); } };
  };
  const open = () => {
    $("#chatbox").classList.add("open"); $(".floats").style.display = "none";
    if (main.dataset.ready) return; main.dataset.ready = 1;
    const id = localStorage.getItem("anlao_chat_id");
    if (id) return showChat(id);
    main.innerHTML = `<form class="chat-start" id="chatStart"><p>Vui lòng cho biết thông tin để nhân viên hỗ trợ bạn:</p>
      <input id="cName" placeholder="Họ và tên" required><input id="cPhone" placeholder="Số điện thoại (không bắt buộc)">
      <button class="btn">Bắt đầu trò chuyện</button><p class="note">Không nhập thông tin bệnh án hay số giấy tờ cá nhân vào khung chat.</p></form>`;
    $("#chatStart").onsubmit = async e => {
      e.preventDefault(); const nid = Chat.newId();
      try { await Chat.start(nid, $("#cName").value.trim(), $("#cPhone").value.trim()); } catch (er) { return toast("Không kết nối được"); }
      localStorage.setItem("anlao_chat_id", nid); showChat(nid);
    };
  };
  $("#chatOpen").onclick = open;
  $("#chatClose").onclick = () => { $("#chatbox").classList.remove("open"); $(".floats").style.display = ""; };
}

document.addEventListener("DOMContentLoaded", () => {
  buildLayout();
  const root = $("#app");
  if (root) root.innerHTML = `<div class="section container center note">Đang tải dữ liệu...</div>`;
  onReady(() => { if (typeof renderPage === "function") renderPage(); });
});

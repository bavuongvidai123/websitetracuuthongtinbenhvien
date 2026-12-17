// ===== TRANG QUẢN TRỊ =====
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").trim();
const fmtDate = d => { const p = String(d || "").slice(0, 10).split("-"); return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : d || ""; };
const img = s => !s ? "" : /^(data:|http)/.test(s) ? s : "../" + s;
const stCls = s => s === STATUS.ARRIVED ? "arr" : s === STATUS.OK ? "ok" : s === STATUS.CANCEL ? "cancel" : s === STATUS.DONE ? "done" : "wait";
function toast(m, bad) { const t = document.createElement("div"); t.className = "toast" + (bad ? " bad" : ""); t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2400); }

const NAV = [["index.html", "📊 Tổng quan", "dash", "ASR"], ["appointments.html", "📅 Lịch hẹn", "appts", "ASR"], ["chat.html", "💬 Tư vấn trực tuyến", "chat", "ASR"], ["patients.html", "🧑 Người bệnh", "patients", "ASR"],
  ["doctors.html", "👨‍⚕️ Bác sĩ", "doctors", "AS"], ["departments.html", "🏥 Khoa phòng", "departments", "AS"], ["services.html", "🩺 Dịch vụ", "services", "AS"], ["equipment.html", "🔬 Trang thiết bị", "equipment", "AS"],
  ["news.html", "📰 Tin tức", "news", "AS"], ["leaders.html", "🎖️ Ban lãnh đạo", "leaders", "AS"], ["hospital.html", "ℹ️ Thông tin bệnh viện", "hospital", "AS"],
  ["accounts.html", "🔐 Tài khoản & phân quyền", "accounts", "A"], ["logs.html", "📜 Nhật ký thao tác", "logs", "A"], ["data.html", "⚙️ Hệ thống", "data", "A"]];
const ROLE_CODE = { admin: "A", staff: "S", reception: "R" };
const can = (page, role) => (NAV.find(n => n[2] === page) || [0, 0, 0, ""])[3].includes(ROLE_CODE[role]);

function beep() { try { const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.value = 0.15; o.start(); o.stop(c.currentTime + 0.25); } catch (e) {} }

function shell(page, title, html) {
  const u = Auth.current(), isAdmin = u.role === "admin";
  document.body.innerHTML = `<nav id="sidebar"><h2>BV An Lão</h2><small>${esc(u.label)} · ${esc(u.username)}</small>
    ${NAV.filter(n => can(n[2], u.role)).map(n => `<a href="${n[0]}" class="${n[2] === page ? "active" : ""}">${n[1]}<span id="nb-${n[2]}"></span></a>`).join("")}
    <a href="../index.html" target="_blank">🌐 Xem website</a><button id="out">🚪 Đăng xuất</button></nav>
    <main class="content"><h1>${title}</h1>${html}</main>`;
  $("#out").onclick = async () => { await Auth.logout(); location.href = "login.html"; };
  // thông báo lịch mới / tin nhắn mới (thời gian thực)
  let seen = null;
  Appts.listen(l => {
    const wait = l.filter(a => a.status === STATUS.WAIT), e = $("#nb-appts"); if (e) e.innerHTML = wait.length ? `<span class="badge-new">${wait.length}</span>` : "";
    const codes = new Set(wait.map(a => a.code));
    if (seen) { const fresh = wait.filter(a => !seen.has(a.code)); if (fresh.length) { beep(); toast("🔔 Có lịch hẹn mới: " + fresh[0].name + " – " + fresh[0].doctorName); } }
    seen = codes;
  });
  let lastUnread = null;
  Chat.listAll(l => { const n = l.reduce((s, c) => s + (c.unread || 0), 0); const e = $("#nb-chat"); if (e) e.innerHTML = n ? `<span class="badge-new">${n}</span>` : "";
    if (lastUnread !== null && n > lastUnread) { beep(); toast("💬 Có tin nhắn tư vấn mới"); } lastUnread = n; });
  return isAdmin;
}

const A = {};
A.dash = () => {
  shell("dash", "Tổng quan", `<div class="stats" id="st"></div><div class="charts"><div class="panel"><h3>Lịch hẹn 7 ngày tới</h3><div class="columns" id="wk"></div></div><div class="panel"><h3>Lịch hẹn theo khoa</h3><div id="bd"></div></div></div>
    <div class="panel"><h3>Lịch hẹn mới nhất</h3><div id="rc"></div></div>
    <p class="note">Chế độ dữ liệu: ${Auth.firebase ? "Firebase (dùng chung nhiều thiết bị)" : "Lưu trong trình duyệt (LocalStorage)"}</p>`);
  Appts.listen(l => {
    const c = s => l.filter(a => a.status === s).length;
    $("#st").innerHTML = `<div class="stat"><span>Tổng lịch hẹn</span><b>${l.length}</b></div><div class="stat wait"><span>Chờ xác nhận</span><b>${c(STATUS.WAIT)}</b></div><div class="stat ok"><span>Đã xác nhận</span><b>${c(STATUS.OK)}</b></div><div class="stat"><span>Đã đến</span><b>${c(STATUS.ARRIVED)}</b></div><div class="stat"><span>Đã khám</span><b>${c(STATUS.DONE)}</b></div><div class="stat cancel"><span>Đã hủy</span><b>${c(STATUS.CANCEL)}</b></div>`;
    const days = Array.from({ length: 7 }, (_, i) => new Date(Date.now() + i * 86400000).toISOString().slice(0, 10));
    const cnt = days.map(d => l.filter(a => a.date === d && a.status !== STATUS.CANCEL).length), mx = Math.max(1, ...cnt);
    $("#wk").innerHTML = days.map((d, i) => `<div class="column"><span>${cnt[i]}</span><div style="height:${cnt[i] / mx * 150}px"></div><small>${d.slice(8)}/${d.slice(5, 7)}</small></div>`).join("");
    const by = {}; l.forEach(a => by[a.departmentName] = (by[a.departmentName] || 0) + 1);
    const arr = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 8), m2 = Math.max(1, ...arr.map(x => x[1]));
    $("#bd").innerHTML = arr.map(([k, v]) => `<div class="bar-row">${esc(k)} – <b>${v}</b><div class="bar" style="width:${v / m2 * 100}%"></div></div>`).join("") || "<p class='note'>Chưa có dữ liệu.</p>";
    $("#rc").innerHTML = `<table>${[...l].sort((a, b) => String(b.createdAt).localeCompare(a.createdAt)).slice(0, 8).map(a => `<tr><td>${esc(a.name)}</td><td>${esc(a.doctorName)}</td><td>${fmtDate(a.date)} ${a.time}</td><td><span class="status ${stCls(a.status)}">${esc(a.status)}</span></td></tr>`).join("")}</table>`;
  });
};

const slipHtml = a => `<html><head><meta charset="utf-8"><title>Phiếu hẹn ${a.code}</title><style>body{font-family:Arial;padding:30px;max-width:560px;margin:auto}h2{text-align:center;margin:4px}p{margin:6px 0}.c{text-align:center}.code{font-size:26px;font-weight:700;text-align:center;letter-spacing:2px;border:2px dashed #333;padding:10px;margin:14px 0}</style></head><body>
<h2>${esc(HOSPITAL.name.toUpperCase())}</h2><p class="c">${esc(HOSPITAL.address)} · ${esc(HOSPITAL.hotline)}</p><h3 class="c">PHIẾU HẸN KHÁM</h3><div class="code">${esc(a.code)}</div>
<p><b>Người bệnh:</b> ${esc(a.name)} – ${esc(a.phone)}</p><p><b>Khoa:</b> ${esc(a.departmentName)}</p><p><b>Bác sĩ:</b> ${esc(a.doctorName)}</p><p><b>Thời gian:</b> ${esc(a.time)} ngày ${fmtDate(a.date)}</p>
<p><b>Trạng thái:</b> ${esc(a.status)}</p><p class="c" style="margin-top:20px"><i>Vui lòng đến trước giờ hẹn 15 phút và mang theo giấy tờ tùy thân.</i></p><script>print()<\/script></body></html>`;

A.appts = () => {
  const me = Auth.current(), isAdmin = me.role === "admin", canExport = me.role !== "reception";
  shell("appts", "Quản lý lịch hẹn", `<div class="panel"><div class="tools"><input id="q" placeholder="Tìm mã, tên, SĐT, bác sĩ..."><select id="s"><option value="">Tất cả trạng thái</option>${Object.values(STATUS).map(s => `<option>${s}</option>`).join("")}</select>
    <select id="dc"><option value="">Tất cả bác sĩ</option>${getData("doctors").map(d => `<option value="${d.id}">${esc(d.id + " – " + d.name)}</option>`).join("")}</select><input type="date" id="d"><button class="button gray" id="clr">Xóa lọc</button>
    <button class="button green" id="new">+ Tạo lịch hẹn</button>${canExport ? `<button class="button" id="exp">⬇ Xuất Excel (CSV)</button>` : ""}</div><p class="note" id="cnt"></p></div>
    <div class="table-box"><table><thead><tr><th>Mã</th><th>Người bệnh</th><th>Khoa / Bác sĩ</th><th>Thời gian</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody id="tb"></tbody></table></div>`);
  let all = [], shown = [];
  const draw = () => {
    const q = norm($("#q").value), s = $("#s").value, d = $("#d").value, dc = $("#dc").value;
    shown = all.filter(a => (!s || a.status === s) && (!d || a.date === d) && (!dc || a.doctorId === dc) && norm([a.code, a.name, a.phone, a.doctorName, a.departmentName].join(" ")).includes(q))
      .sort((a, b) => (a.status === STATUS.WAIT ? 0 : 1) - (b.status === STATUS.WAIT ? 0 : 1) || String(b.createdAt).localeCompare(a.createdAt));
    $("#cnt").textContent = `${shown.length} lịch hẹn`;
    $("#tb").innerHTML = shown.slice(0, 200).map(a => `<tr><td><b>${esc(a.code)}</b></td><td>${esc(a.name)}<br><small>${esc(a.phone)}</small>${a.reason ? `<br><small>${esc(a.reason)}</small>` : ""}</td>
      <td>${esc(a.departmentName)}<br><small>${esc(a.doctorName)}</small></td><td>${fmtDate(a.date)}<br>${a.time}</td>
      <td><span class="status ${stCls(a.status)}">${esc(a.status)}</span>${a.note ? `<br><small>${esc(a.note)}</small>` : ""}</td>
      <td>${a.status === STATUS.WAIT ? `<button class="button small green" data-a="ok" data-c="${a.code}">Duyệt</button>` : ""}${a.status === STATUS.OK ? `<button class="button small" data-a="arr" data-c="${a.code}">Đã đến</button>` : ""}
      ${a.status === STATUS.ARRIVED || a.status === STATUS.OK ? `<button class="button small" data-a="done" data-c="${a.code}">Đã khám</button>` : ""}
      ${a.status !== STATUS.CANCEL && a.status !== STATUS.DONE ? `<button class="button small red" data-a="cancel" data-c="${a.code}">Hủy</button>` : ""}<button class="button small gray" data-a="note" data-c="${a.code}">Ghi chú</button><button class="button small gray" data-a="print" data-c="${a.code}">In phiếu</button>${isAdmin ? `<button class="button small red" data-a="del" data-c="${a.code}">Xóa</button>` : ""}</td></tr>`).join("") || `<tr><td colspan="6">Không có lịch hẹn.</td></tr>`;
  };
  $("#tb").onclick = async e => {
    const b = e.target.closest("button"); if (!b) return; const code = b.dataset.c, a = all.find(x => x.code === code);
    try {
      if (b.dataset.a === "ok") { await Appts.update(code, { status: STATUS.OK, handledBy: me.username }); Log.add("Duyệt lịch " + code); toast("Đã duyệt lịch " + code); }
      else if (b.dataset.a === "arr") { await Appts.update(code, { status: STATUS.ARRIVED }); Log.add("Tiếp đón người bệnh " + code); }
      else if (b.dataset.a === "done") { await Appts.update(code, { status: STATUS.DONE }); Log.add("Hoàn tất khám " + code); }
      else if (b.dataset.a === "cancel") { const n = prompt("Lý do hủy (hiển thị cho người bệnh):", a.note || ""); if (n === null) return; await Appts.update(code, { status: STATUS.CANCEL, note: n }); Log.add("Hủy lịch " + code); }
      else if (b.dataset.a === "note") { const n = prompt("Ghi chú cho lịch hẹn:", a.note || ""); if (n === null) return; await Appts.update(code, { note: n }); Log.add("Ghi chú lịch " + code); }
      else if (b.dataset.a === "print") { const w = window.open("", "_blank"); w.document.write(slipHtml(a)); w.document.close(); }
      else if (b.dataset.a === "del") { if (confirm("Xóa vĩnh viễn lịch hẹn " + code + "?")) { await Appts.remove(code); Log.add("Xóa lịch " + code); } }
    } catch (er) { toast("Thao tác thất bại: " + er.message, true); }
  };
  ["q", "s", "d", "dc"].forEach(i => $("#" + i).oninput = draw); $("#clr").onclick = () => { $("#q").value = $("#s").value = $("#d").value = $("#dc").value = ""; draw(); };
  const ex = $("#exp"); if (ex) ex.onclick = () => {
    const rows = [["Mã", "Họ tên", "SĐT", "Khoa", "Bác sĩ", "Ngày", "Giờ", "Trạng thái", "Ghi chú"], ...shown.map(a => [a.code, a.name, a.phone, a.departmentName, a.doctorName, a.date, a.time, a.status, a.note || ""])];
    const csv = "\ufeff" + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const l = document.createElement("a"); l.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); l.download = "lich-hen.csv"; l.click(); Log.add("Xuất danh sách lịch hẹn");
  };
  $("#new").onclick = () => {
    const deps = getData("departments"), docs = getData("doctors"), m = document.createElement("div"); m.className = "modal";
    m.innerHTML = `<form class="modal-box"><h2>Tạo lịch hẹn cho người bệnh</h2><p class="note">Dùng khi người bệnh gọi điện hoặc đến trực tiếp quầy tiếp đón.</p>
      <label>Họ tên<input name="name" required></label><label>Số điện thoại<input name="phone" required pattern="0[0-9]{9}" title="10 chữ số bắt đầu bằng 0"></label>
      <label>Khoa<select name="dep" required><option value="">-- Chọn --</option>${deps.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join("")}</select></label>
      <label>Bác sĩ<select name="doc" required></select></label><div class="row2"><label>Ngày<input type="date" name="date" required min="${new Date().toISOString().slice(0, 10)}"></label>
      <label>Giờ<select name="time" required>${SLOTS.map(t => `<option>${t}</option>`).join("")}</select></label></div><label>Lý do khám<input name="reason"></label>
      <p class="error" id="ferr"></p><div class="actions"><button class="button">Tạo và xác nhận</button><button type="button" class="button gray" id="cc">Hủy</button></div></form>`;
    document.body.appendChild(m); $("#cc", m).onclick = () => m.remove();
    $("[name=dep]", m).onchange = e => { $("[name=doc]", m).innerHTML = docs.filter(d => d.departmentId === e.target.value).map(d => `<option value="${d.id}">${esc(d.degreeShort + " " + d.name + " (" + d.id + ")")}</option>`).join(""); };
    $("form", m).onsubmit = async e => { e.preventDefault(); const f = new FormData(e.target), d = docs.find(x => x.id === f.get("doc"));
      const a = { code: "AL" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + Math.random().toString(36).slice(2, 6).toUpperCase(), name: f.get("name").trim(), phone: f.get("phone").trim(), dob: "", serviceId: "",
        departmentId: d.departmentId, departmentName: (deps.find(x => x.id === d.departmentId) || {}).name, doctorId: d.id, doctorName: d.degreeShort + " " + d.name, date: f.get("date"), time: f.get("time"), reason: f.get("reason"),
        status: STATUS.OK, note: "Tạo tại quầy bởi " + me.username, createdAt: new Date().toISOString(), handledBy: me.username };
      try { await Appts.add(a); } catch (er) { $("#ferr", m).textContent = er.message; return; } Log.add("Tạo lịch " + a.code); m.remove(); toast("Đã tạo lịch " + a.code); };
  };
  Appts.listen(l => { all = l; draw(); });
};

A.patients = () => {
  shell("patients", "Người bệnh", `<div class="panel"><div class="tools"><input id="q" placeholder="Tìm tên hoặc số điện thoại"></div></div><div class="table-box"><table><thead><tr><th>Họ tên</th><th>SĐT</th><th>Ngày sinh</th><th>Số lần đặt</th><th>Lần gần nhất</th></tr></thead><tbody id="tb"></tbody></table></div>`);
  let all = [];
  const draw = () => { const q = norm($("#q").value); const m = {};
    all.forEach(a => { const k = a.phone; const p = m[k] = m[k] || { name: a.name, phone: a.phone, dob: a.dob, n: 0, last: "" }; p.n++; if (a.date > p.last) p.last = a.date; });
    $("#tb").innerHTML = Object.values(m).filter(p => norm(p.name + p.phone).includes(q)).slice(0, 300).map(p => `<tr><td>${esc(p.name)}</td><td>${esc(p.phone)}</td><td>${fmtDate(p.dob)}</td><td>${p.n}</td><td>${fmtDate(p.last)}</td></tr>`).join(""); };
  $("#q").oninput = draw; Appts.listen(l => { all = l; draw(); });
};

// ---- CRUD chung cho nội dung ----
function readImage(file, cb) {
  const r = new FileReader();
  r.onload = () => { const i = new Image(); i.onload = () => { const m = 640, k = Math.min(1, m / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = i.width * k; c.height = i.height * k; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); cb(c.toDataURL("image/jpeg", 0.72)); }; i.src = r.result; };
  r.readAsDataURL(file);
}
const toLines = a => (a || []).join("\n");
const fromLines = t => t.split("\n").map(x => x.trim()).filter(Boolean);
const toPairs = a => (a || []).map(x => `${x.year || x.name} | ${x.text || x.price}`).join("\n");
const fromPairs = (t, k1, k2) => fromLines(t).map(l => { const i = l.indexOf("|"); return i < 0 ? { [k1]: "", [k2]: l } : { [k1]: l.slice(0, i).trim(), [k2]: l.slice(i + 1).trim() }; });

function crud(page, title, key, cfg) {
  const isAdmin = shell(page, title, `<div class="panel"><div class="tools"><input id="q" placeholder="Tìm kiếm...">${cfg.single ? "" : `<button class="button" id="add">+ Thêm mới</button>`}</div><p class="note" id="cnt"></p></div><div class="table-box"><table><thead><tr>${cfg.cols.map(c => `<th>${c[0]}</th>`).join("")}<th>Thao tác</th></tr></thead><tbody id="tb"></tbody></table></div>`);
  const draw = () => {
    const q = norm($("#q").value), arr = getData(key), r = arr.filter(x => norm(JSON.stringify(cfg.cols.map(c => c[1](x)))).includes(q));
    $("#cnt").textContent = `${r.length} / ${arr.length} mục`;
    $("#tb").innerHTML = r.slice(0, 150).map(x => `<tr>${cfg.cols.map(c => `<td>${c[1](x)}</td>`).join("")}<td><button class="button small" data-e="${esc(x.id)}">Sửa</button>${isAdmin && !cfg.single ? `<button class="button small red" data-d="${esc(x.id)}">Xóa</button>` : ""}</td></tr>`).join("");
  };
  const form = item => {
    const isNew = !item, it = item || (cfg.blank ? cfg.blank() : {});
    const m = document.createElement("div"); m.className = "modal";
    m.innerHTML = `<form class="modal-box"><h2>${isNew ? "Thêm mới" : "Cập nhật"}</h2>${cfg.fields.map(f => {
      const v = f.get ? f.get(it) : it[f.k] ?? ""; const ro = f.k === "id" && !isNew ? "readonly" : "";
      if (f.t === "area" || f.t === "lines" || f.t === "pairs") return `<label>${f.l}${f.hint ? `<small style="font-weight:400;color:#6b7a90">${f.hint}</small>` : ""}<textarea name="${f.k}" rows="${f.rows || 4}">${esc(v)}</textarea></label>`;
      if (f.t === "gallery") return `<label>${f.l}<small style="font-weight:400;color:#6b7a90">Chọn nhiều ảnh để thêm. Bấm vào ảnh để xóa.</small><input type="file" accept="image/*" multiple data-gal="${f.k}"><input type="hidden" name="${f.k}" value="${esc(JSON.stringify(v || []))}"><div class="gal" id="gal-${f.k}"></div></label>`;
      if (f.t === "select") return `<label>${f.l}<select name="${f.k}">${f.opts().map(o => `<option value="${esc(o[0])}" ${o[0] === v ? "selected" : ""}>${esc(o[1])}</option>`).join("")}</select></label>`;
      if (f.t === "image") return `<label>${f.l}<input type="file" accept="image/*" data-img="${f.k}"><input type="hidden" name="${f.k}" value="${esc(v)}"><img class="thumb" style="width:120px;height:90px" src="${esc(img(v))}" id="pv-${f.k}"></label>`;
      return `<label>${f.l}<input name="${f.k}" type="${f.t === "number" ? "number" : f.t === "date" ? "date" : "text"}" value="${esc(v)}" ${ro} ${f.req ? "required" : ""}></label>`;
    }).join("")}<p class="error" id="ferr"></p><div class="actions"><button class="button">Lưu</button><button type="button" class="button gray" id="cc">Hủy</button></div></form>`;
    document.body.appendChild(m);
    $$("[data-img]", m).forEach(inp => inp.onchange = () => inp.files[0] && readImage(inp.files[0], url => { $(`[name="${inp.dataset.img}"]`, m).value = url; $("#pv-" + inp.dataset.img).src = url; }));
    $$("[data-gal]", m).forEach(inp => { const k = inp.dataset.gal, hid = $(`[name="${k}"]`, m), box = $("#gal-" + k);
      const paint = () => { const arr = JSON.parse(hid.value || "[]"); box.innerHTML = arr.map((u, i) => `<img class="thumb" data-i="${i}" src="${esc(img(u))}" title="Bấm để xóa">`).join(""); };
      box.onclick = e => { const t = e.target.closest("img"); if (!t) return; const arr = JSON.parse(hid.value || "[]"); arr.splice(+t.dataset.i, 1); hid.value = JSON.stringify(arr); paint(); };
      inp.onchange = () => [...inp.files].forEach(f => readImage(f, url => { const arr = JSON.parse(hid.value || "[]"); arr.push(url); hid.value = JSON.stringify(arr); paint(); })); paint(); });
    $("#cc", m).onclick = () => m.remove();
    $("form", m).onsubmit = e => {
      e.preventDefault(); const fd = new FormData(e.target), out = { ...it };
      cfg.fields.forEach(f => { const v = fd.get(f.k); out[f.k] = f.t === "gallery" ? JSON.parse(v || "[]") : f.t === "number" ? Number(v) : f.t === "lines" ? fromLines(v) : f.t === "pairs" ? fromPairs(v, ...f.keys) : (v || "").trim(); });
      const arr = getData(key), err = $("#ferr", m);
      if (isNew && arr.some(x => x.id === out.id)) { err.textContent = "Mã này đã tồn tại, hãy dùng mã khác."; return; }
      if (cfg.after) cfg.after(out);
      saveData(key, isNew ? [...arr, out] : arr.map(x => x.id === out.id ? out : x)); Log.add((isNew ? "Thêm " : "Sửa ") + title + ": " + (out.name || out.title || out.id)); m.remove(); draw(); toast("Đã lưu");
    };
  };
  if ($("#add")) $("#add").onclick = () => form(null);
  $("#tb").onclick = e => { const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.e) form(getData(key).find(x => x.id === b.dataset.e));
    if (b.dataset.d && confirm("Xóa mục này?")) { saveData(key, getData(key).filter(x => x.id !== b.dataset.d)); Log.add("Xóa " + title + ": " + b.dataset.d); draw(); toast("Đã xóa"); } };
  $("#q").oninput = draw; draw();
}
const thumb = x => x.image ? `<img class="thumb" src="${esc(img(x.image))}" alt="">` : "";
const depOpts = () => getData("departments").map(d => [d.id, d.name]);

A.doctors = () => crud("doctors", "Quản lý bác sĩ", "doctors", {
  cols: [["Ảnh", thumb], ["Mã", x => esc(x.code)], ["Họ tên", x => esc(x.degreeShort + " " + x.name)], ["Khoa", x => esc((getData("departments").find(d => d.id === x.departmentId) || {}).name)], ["Chức vụ", x => esc(x.position)], ["Chuyên môn", x => esc(x.specialty)]],
  blank: () => ({ years: 5, position: "Bác sĩ điều trị", education: [], career: [], strengths: [], experience: [] }),
  after: o => { o.code = o.id; },
  fields: [{ k: "id", l: "Mã bác sĩ (duy nhất, VD: NOI-07)", req: 1 }, { k: "name", l: "Họ và tên (không kèm học hàm)", req: 1 }, { k: "degreeShort", l: "Học hàm viết tắt (TS.BS, ThS.BS, BSCKI...)" }, { k: "degree", l: "Trình độ chuyên môn đầy đủ" },
    { k: "departmentId", l: "Khoa", t: "select", opts: depOpts }, { k: "position", l: "Chức vụ" }, { k: "specialty", l: "Chuyên môn" }, { k: "years", l: "Số năm kinh nghiệm", t: "number" }, { k: "schedule", l: "Lịch khám" },
    { k: "image", l: "Ảnh", t: "image" }, { k: "bio", l: "Giới thiệu", t: "area" },
    { k: "education", l: "Quá trình đào tạo", t: "pairs", keys: ["year", "text"], hint: "Mỗi dòng: năm | nội dung", get: x => toPairs(x.education) },
    { k: "career", l: "Quá trình công tác", t: "pairs", keys: ["year", "text"], hint: "Mỗi dòng: năm | nội dung", get: x => toPairs(x.career) },
    { k: "strengths", l: "Thế mạnh chuyên môn", t: "lines", hint: "Mỗi dòng một ý", get: x => toLines(x.strengths) }, { k: "experience", l: "Kinh nghiệm", t: "lines", hint: "Mỗi dòng một ý", get: x => toLines(x.experience) }]
});

A.departments = () => crud("departments", "Quản lý khoa phòng", "departments", {
  cols: [["Ảnh", thumb], ["Mã", x => esc(x.code)], ["Tên khoa", x => esc(x.name)], ["Vị trí", x => esc(x.location)], ["Giường", x => x.beds]],
  blank: () => ({ beds: 20, rooms: 4, history: [], functions: [], specialties: [] }),
  fields: [{ k: "id", l: "Mã nội bộ (không dấu, VD: noi)", req: 1 }, { k: "code", l: "Ký hiệu khoa (VD: NOI)" }, { k: "name", l: "Tên khoa", req: 1 }, { k: "desc", l: "Mô tả ngắn", t: "area", rows: 2 }, { k: "image", l: "Ảnh", t: "image" },
    { k: "photos", l: "Thư viện ảnh hoạt động của khoa", t: "gallery" }, { k: "location", l: "Vị trí" }, { k: "phone", l: "Điện thoại" }, { k: "hours", l: "Giờ làm việc" }, { k: "beds", l: "Số giường", t: "number" }, { k: "rooms", l: "Số phòng", t: "number" },
    { k: "general", l: "Thông tin chung", t: "area", rows: 5 }, { k: "history", l: "Lịch sử hình thành", t: "pairs", keys: ["year", "text"], hint: "Mỗi dòng: năm | sự kiện", get: x => toPairs(x.history) },
    { k: "functions", l: "Chức năng nhiệm vụ", t: "lines", hint: "Mỗi dòng một ý", get: x => toLines(x.functions) }, { k: "specialties", l: "Lĩnh vực chuyên sâu", t: "lines", hint: "Mỗi dòng một lĩnh vực", get: x => toLines(x.specialties) }]
});

A.services = () => crud("services", "Quản lý dịch vụ", "services", {
  cols: [["Ảnh", thumb], ["Biểu tượng", x => esc(x.icon)], ["Dịch vụ", x => esc(x.name)], ["Thời gian", x => esc(x.duration)], ["Số mục giá", x => (x.prices || []).length]],
  blank: () => ({ icon: "🩺", content: [], steps: [], prices: [], notes: [] }),
  fields: [{ k: "id", l: "Mã dịch vụ (không dấu, VD: kham-tong-quat)", req: 1 }, { k: "icon", l: "Biểu tượng (emoji)" }, { k: "name", l: "Tên dịch vụ", req: 1 }, { k: "desc", l: "Mô tả ngắn", t: "area", rows: 2 }, { k: "image", l: "Hình minh họa", t: "image" },
    { k: "departmentId", l: "Khoa phụ trách", t: "select", opts: depOpts }, { k: "duration", l: "Thời gian thực hiện" },
    { k: "content", l: "Nội dung chi tiết", t: "lines", hint: "Mỗi dòng một đoạn", get: x => toLines(x.content), rows: 5 }, { k: "steps", l: "Quy trình khám", t: "lines", hint: "Mỗi dòng một bước", get: x => toLines(x.steps) },
    { k: "prices", l: "Chi phí", t: "pairs", keys: ["name", "price"], hint: "Mỗi dòng: tên hạng mục | giá", get: x => toPairs(x.prices) }, { k: "notes", l: "Lưu ý", t: "lines", get: x => toLines(x.notes), rows: 3 }]
});

A.equipment = () => crud("equipment", "Quản lý trang thiết bị", "equipment", {
  cols: [["Ảnh", thumb], ["Tên thiết bị", x => esc(x.name)], ["Nhóm", x => esc(x.category)]],
  fields: [{ k: "id", l: "Mã (VD: tb11)", req: 1 }, { k: "name", l: "Tên thiết bị", req: 1 }, { k: "category", l: "Nhóm" }, { k: "desc", l: "Mô tả", t: "area" }, { k: "image", l: "Ảnh", t: "image" }]
});
A.news = () => crud("news", "Quản lý tin tức", "news", {
  cols: [["Ảnh", thumb], ["Tiêu đề", x => esc(x.title)], ["Ngày", x => fmtDate(x.date)]],
  blank: () => ({ date: new Date().toISOString().slice(0, 10) }),
  fields: [{ k: "id", l: "Mã bài (VD: t7)", req: 1 }, { k: "title", l: "Tiêu đề", req: 1 }, { k: "date", l: "Ngày đăng", t: "date" }, { k: "summary", l: "Tóm tắt", t: "area", rows: 2 }, { k: "content", l: "Nội dung (mỗi dòng một đoạn; dòng bắt đầu bằng ## là tiêu đề phụ)", t: "area", rows: 10 }, { k: "image", l: "Ảnh đại diện", t: "image" }, { k: "images", l: "Ảnh trong bài viết (hiển thị đủ, không cắt)", t: "gallery" }]
});

A.leaders = () => crud("leaders", "Quản lý Ban lãnh đạo", "leaders", {
  cols: [["Ảnh", thumb], ["Họ tên", x => esc(x.degreeShort + " " + x.name)], ["Chức vụ", x => esc(x.position)]],
  fields: [{ k: "id", l: "Mã (VD: gd-01)", req: 1 }, { k: "name", l: "Họ và tên", req: 1 }, { k: "degreeShort", l: "Học hàm, học vị" }, { k: "position", l: "Chức vụ" }, { k: "image", l: "Ảnh", t: "image" }, { k: "summary", l: "Giới thiệu", t: "area" },
    { k: "highlights", l: "Điểm nổi bật", t: "pairs", keys: ["year", "text"], hint: "Mỗi dòng: tiêu đề | nội dung", get: x => toPairs(x.highlights) }, { k: "career", l: "Quá trình công tác", t: "lines", hint: "Mỗi dòng một ý", get: x => toLines(x.career) }]
});
A.hospital = () => crud("hospital", "Thông tin bệnh viện", "hospital", {
  single: true, cols: [["Mục", () => "Giới thiệu, số liệu, đối tác, pháp lý"]],
  fields: [{ k: "intro", l: "Giới thiệu", t: "area" }, { k: "history", l: "Lịch sử hình thành", t: "area", rows: 6 },
    { k: "stats", l: "Số liệu quy mô", t: "pairs", keys: ["year", "text"], hint: "Mỗi dòng: con số | mô tả", get: x => toPairs(x.stats), rows: 6 },
    { k: "chain", l: "Hệ thống bệnh viện", t: "lines", get: x => toLines(x.chain) }, { k: "partners", l: "Đơn vị phối hợp", t: "lines", get: x => toLines(x.partners) },
    { k: "legal", l: "Hồ sơ pháp lý", t: "pairs", keys: ["year", "text"], hint: "Mỗi dòng: tên giấy phép | nơi cấp · ngày cấp", get: x => toPairs(x.legal), rows: 6 }]
});

A.accounts = () => {
  const list = Object.entries(Auth.firebase ? ROLE_BY_EMAIL : Object.fromEntries(LOCAL_ACCOUNTS.map(a => [a.username, a.role])));
  const perms = [["Xem lịch hẹn, tiếp nhận, duyệt/hủy, ghi chú, in phiếu", 1, 1, 1], ["Tạo lịch hẹn tại quầy", 1, 1, 1], ["Chat tư vấn với người bệnh", 1, 1, 1], ["Xuất danh sách lịch hẹn (Excel)", 1, 1, 0], ["Thêm/sửa bác sĩ, khoa, dịch vụ, thiết bị, tin tức, thông tin bệnh viện", 1, 1, 0], ["Xóa lịch hẹn, xóa nội dung, xóa cuộc chat", 1, 0, 0], ["Quản lý tài khoản, xem nhật ký, cấu hình hệ thống", 1, 0, 0]];
  shell("accounts", "Tài khoản & phân quyền", `<div class="panel"><h3>Tài khoản đang được cấp quyền</h3><div class="table-box"><table><thead><tr><th>${Auth.firebase ? "Email" : "Tên đăng nhập"}</th><th>Vai trò</th></tr></thead><tbody>${list.map(([u, r]) => `<tr><td>${esc(u)}</td><td>${esc(ROLE_LABEL[r])}</td></tr>`).join("")}</tbody></table></div>
    <p class="note">Thêm tài khoản mới: (1) tạo người dùng trong Firebase Authentication, (2) thêm email và vai trò vào <b>js/config.js</b> (ROLE_BY_EMAIL) và <b>firestore.rules</b>, (3) deploy lại. Chi tiết trong HUONG_DAN_FIREBASE.md.</p></div>
    <div class="panel"><h3>Bảng phân quyền</h3><div class="table-box"><table><thead><tr><th>Chức năng</th><th>Admin</th><th>Nhân viên</th><th>Lễ tân</th></tr></thead><tbody>${perms.map(p => `<tr><td>${p[0]}</td>${p.slice(1).map(v => `<td>${v ? "✅" : "—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`);
};
A.logs = () => {
  shell("logs", "Nhật ký thao tác", `<div class="table-box"><table><thead><tr><th>Thời gian</th><th>Tài khoản</th><th>Vai trò</th><th>Thao tác</th></tr></thead><tbody id="tb"><tr><td colspan="4">Đang tải...</td></tr></tbody></table></div>`);
  Log.list().then(l => { $("#tb").innerHTML = l.map(e => `<tr><td>${new Date(e.ts).toLocaleString("vi-VN")}</td><td>${esc(e.user)}</td><td>${esc(ROLE_LABEL[e.role] || e.role)}</td><td>${esc(e.action)}</td></tr>`).join("") || `<tr><td colspan="4">Chưa có thao tác nào.</td></tr>`; }).catch(() => { $("#tb").innerHTML = `<tr><td colspan="4">Không đọc được nhật ký.</td></tr>`; });
};

A.chat = () => {
  shell("chat", "Tư vấn trực tuyến", `<div class="chat-admin"><div class="chat-list" id="cl"></div><div class="chat-pane" id="cp"><div class="chat-msgs"><p class="note">Chọn một cuộc trò chuyện bên trái.</p></div></div></div>`);
  let cur = null, offMsgs = null, chats = [];
  const drawList = () => { $("#cl").innerHTML = chats.map(c => `<div class="chat-item ${c.id === cur ? "on" : ""}" data-id="${c.id}">${c.unread ? `<span class="dot">${c.unread}</span>` : ""}<b>${esc(c.name)}</b><small>${esc(c.phone || "")}</small><small>${esc(c.lastMessage || "(chưa có tin nhắn)")}</small></div>`).join("") || `<p class="note" style="padding:14px">Chưa có cuộc trò chuyện nào.</p>`; };
  const open = id => {
    cur = id; const c = chats.find(x => x.id === id) || {}; drawList(); Chat.markRead(id);
    $("#cp").innerHTML = `<div class="bar"><span>${esc(c.name)} ${esc(c.phone || "")}</span>${Auth.current().role === "admin" ? `<button class="button small red" id="del">Xóa</button>` : ""}</div><div class="chat-msgs" id="ms"></div><form class="chat-send" id="sf"><input id="tx" placeholder="Nhập phản hồi..." autocomplete="off" required><button class="button">Gửi</button></form>`;
    if (offMsgs) offMsgs();
    offMsgs = Chat.listen(id, ms => { const b = $("#ms"); if (!b) return; b.innerHTML = ms.map(m => `<div class="m ${m.from === "user" ? "user" : "staff"}">${esc(m.text)}<time>${new Date(m.ts).toLocaleString("vi-VN")}</time></div>`).join(""); b.scrollTop = b.scrollHeight; });
    $("#sf").onsubmit = async e => { e.preventDefault(); const v = $("#tx").value.trim(); if (!v) return; $("#tx").value = ""; await Chat.send(id, "staff", v); };
    const d = $("#del"); if (d) d.onclick = async () => { if (confirm("Xóa cuộc trò chuyện?")) { await Chat.remove(id); cur = null; $("#cp").innerHTML = ""; } };
  };
  $("#cl").onclick = e => { const i = e.target.closest(".chat-item"); if (i) open(i.dataset.id); };
  Chat.listAll(l => { chats = l; drawList(); if (cur && l.find(c => c.id === cur && c.unread)) Chat.markRead(cur); });
};

A.data = () => {
  shell("data", "Hệ thống & dữ liệu", `<div class="panel"><h3>Chế độ lưu trữ</h3><p>${Auth.firebase ? "✅ Đang dùng <b>Firebase</b> – dữ liệu dùng chung cho mọi thiết bị." : "⚠️ Đang dùng <b>LocalStorage</b> – dữ liệu chỉ nằm trong trình duyệt này."}</p></div>
    <div class="panel"><h3>Đẩy dữ liệu mẫu (khoa, bác sĩ, dịch vụ...) lên hệ thống</h3><p class="note">Dùng một lần sau khi cấu hình Firebase. Ghi đè nội dung hiện có.</p><button class="button" id="r1">Khôi phục dữ liệu nội dung mẫu</button></div>
    <div class="panel"><h3>Tạo lịch hẹn mẫu (128 lịch)</h3><p class="note">Để thống kê có dữ liệu minh họa.</p><button class="button" id="r2">Tạo lịch hẹn mẫu</button></div>
    <div class="panel"><h3>Sao lưu</h3><button class="button gray" id="r3">Tải bản sao lưu nội dung (JSON)</button></div>`);
  $("#r1").onclick = async () => { if (!confirm("Ghi đè toàn bộ nội dung bằng dữ liệu mẫu?")) return; await resetContent(); toast("Đã khôi phục"); };
  $("#r2").onclick = async () => { if (!confirm("Tạo 128 lịch hẹn mẫu?")) return; try { await Appts.seedSamples(); toast("Đã tạo lịch hẹn mẫu"); } catch (e) { toast(e.message, true); } };
  $("#r3").onclick = () => { const b = new Blob([JSON.stringify(Object.fromEntries(CONTENT_KEYS.map(k => [k, getData(k)])), null, 1)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "sao-luu-noi-dung.json"; a.click(); };
};

document.addEventListener("DOMContentLoaded", () => onReady(() => {
  const p = document.body.dataset.page;
  if (p === "login") return;
  if (!Auth.current()) { location.href = "login.html"; return; }
  const u = Auth.current(); if (!can(p, u.role)) { location.href = "index.html"; return; }
  A[p] && A[p]();
}));

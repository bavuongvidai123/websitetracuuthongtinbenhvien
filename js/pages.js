// ===== CÁC TRANG CÔNG KHAI =====
const $app = () => $("#app");
const head = (t, sub, crumbs) => `<div class="page-title"><div class="container"><div class="crumbs"><a href="index.html">Trang chủ</a>${(crumbs || []).map(c => ` / ${c}`).join("")}</div><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ""}</div></div>`;
const list = a => `<ul class="checks">${(a || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
const timeline = a => `<ul class="timeline">${(a || []).map(x => `<li><b>${esc(x.year)}</b>${esc(x.text)}</li>`).join("")}</ul>`;
const notFound = () => { $app().innerHTML = head("Không tìm thấy nội dung") + `<div class="section container"><p>Nội dung bạn tìm không tồn tại. <a class="more" href="index.html">Về trang chủ</a></p></div>`; };

const P = {};

P.home = () => {
  const deps = getData("departments"), docs = getData("doctors"), sv = getData("services");
  $app().innerHTML = `
  <section class="hero"><div class="container hero-grid"><div>
    <span class="tag">${esc(HOSPITAL.short)}</span><h1>Chăm sóc sức khỏe tận tâm, hiện đại, gần gũi</h1>
    <p>Đội ngũ ${docs.length} bác sĩ thuộc ${deps.length} khoa chuyên môn, trang thiết bị hiện đại và dịch vụ đặt lịch khám trực tuyến thuận tiện.</p>
    <form class="quick" id="quick"><input id="q" placeholder="Tìm bác sĩ, khoa, mã bác sĩ..."><button class="btn btn-sm">Tìm kiếm</button></form>
    <div class="buttons"><a class="btn" href="booking.html">Đặt lịch khám</a><a class="btn btn-light" href="${mapsDir()}" target="_blank" rel="noopener">📍 Dẫn đường</a></div>
  </div>${photo("images/banner/hero.jpg", "🏥", "hero-photo")}</div></section>
  <div class="stats-strip"><div class="container"><div class="stats-grid">
    <div><b>${deps.length}</b><span>Khoa chuyên môn</span></div><div><b>${docs.length}</b><span>Bác sĩ</span></div>
    <div><b>${sv.length}</b><span>Dịch vụ chính</span></div><div><b>24/7</b><span>Cấp cứu</span></div></div></div></div>
  <section class="section"><div class="container"><h2>Dịch vụ y tế</h2><p class="sub-title">Các dịch vụ khám chữa bệnh chính của bệnh viện</p>
    <div class="grid">${sv.map(serviceCard).join("")}</div></div></section>
  <section class="section soft"><div class="container"><h2>Khoa chuyên môn</h2><div class="grid">${deps.map(departmentCard).join("")}</div></div></section>
  <section class="section"><div class="container"><h2>Trưởng khoa</h2><p class="sub-title">Đội ngũ lãnh đạo chuyên môn các khoa</p>
    <div class="grid">${docs.filter(d => /Trưởng/.test(d.position)).slice(0, 8).map(doctorCard).join("")}</div>
    <a class="btn" href="doctors.html">Tra cứu toàn bộ bác sĩ</a></div></section>
  <section class="section soft"><div class="container"><h2>Trang thiết bị</h2><div class="grid">${getData("equipment").slice(0, 4).map(equipmentCard).join("")}</div><a class="btn" href="equipment.html">Xem tất cả thiết bị</a></div></section>
  <section class="section"><div class="container"><h2>Tin tức &amp; sự kiện</h2><div class="grid g3">${getData("news").slice(0, 3).map(newsCard).join("")}</div></div></section>
  <section class="cta"><div class="container"><h2>Đặt lịch khám trực tuyến, không phải chờ đợi</h2><p>Chọn khoa, bác sĩ, khung giờ phù hợp và nhận mã lịch hẹn ngay.</p><a class="btn btn-light" href="booking.html">Đặt lịch ngay</a></div></section>`;
  $("#quick").onsubmit = e => { e.preventDefault(); location.href = "doctors.html?q=" + encodeURIComponent($("#q").value); };
};

P.about = () => {
  const h = getData("hospital")[0] || {}, ld = getData("leaders");
  $app().innerHTML = head("Thông tin bệnh viện", "Giới thiệu chung, quy mô, Ban lãnh đạo và hồ sơ pháp lý") + `
  <section class="section"><div class="container two-col"><div><h2>Giới thiệu chung</h2>
    <p style="margin-bottom:10px">${esc(h.intro)}</p><p>${esc(h.history)}</p>
    <ul class="checks"><li>Địa chỉ: ${esc(HOSPITAL.address)}</li><li>Điện thoại: ${esc(HOSPITAL.hotline)} · Email: ${esc(HOSPITAL.email)}</li><li>${esc(HOSPITAL.hours)}</li></ul></div>
    ${photo("images/about/toa-nha-dem.jpg", "🏥", "about-photo")}</div></section>
  <section class="section soft"><div class="container"><h2>Quy mô bệnh viện</h2><div class="stat-cards">${(h.stats || []).map(x => `<div class="stat-card"><b>${esc(x.year)}</b><span>${esc(x.text)}</span></div>`).join("")}</div></div></section>
  <section class="section"><div class="container"><div class="grid g3">
    <div class="card card-body"><h3>🎯 Tầm nhìn</h3><p>Trở thành bệnh viện đa khoa hiện đại, uy tín của khu vực phía Tây Hải Phòng, nơi người bệnh tin tưởng lựa chọn.</p></div>
    <div class="card card-body"><h3>💙 Sứ mệnh</h3><p>Chăm sóc sức khỏe người dân bằng chuyên môn cao, thái độ tận tâm và chi phí hợp lý.</p></div>
    <div class="card card-body"><h3>⭐ Giá trị cốt lõi</h3><p>Tận tâm – Chuyên nghiệp – Minh bạch – An toàn.</p></div></div></div></section>
  <section class="section soft"><div class="container"><h2>Ban lãnh đạo</h2><p class="sub-title">Đội ngũ lãnh đạo điều hành và chuyên môn</p>
    <div class="leaders">${ld.map(l => `<div class="leader">${photo(l.image, "👤", "leader-photo")}<div class="card-body"><span class="badge gold">${esc(l.position)}</span><h3>${esc(l.degreeShort)} ${esc(l.name)}</h3><p>${esc(l.summary)}</p>
      ${(l.highlights || []).map(x => `<div class="hl"><b>${esc(x.year)}</b> ${esc(x.text)}</div>`).join("")}
      ${(l.career || []).length ? `<ul class="checks" style="margin-top:8px">${l.career.map(c => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}</div></div>`).join("")}</div></div></section>
  <section class="section"><div class="container two-col" style="align-items:start"><div><h2>Hệ thống Hàng Kênh</h2>${list(h.chain)}</div>
    <div><h2>Đơn vị phối hợp chuyên môn</h2><p class="note">Ký kết hỗ trợ chuyên môn toàn diện, hội chẩn liên viện và chuyển tuyến kịp thời.</p>${list(h.partners)}</div></div></section>
  <section class="section soft"><div class="container"><h2>Hồ sơ pháp lý &amp; an toàn công trình</h2>
    <table class="price-table">${(h.legal || []).map(x => `<tr><td><b>${esc(x.year)}</b></td><td>${esc(x.text)}</td></tr>`).join("")}</table></div></section>
  <section class="section"><div class="container"><h2>Cơ sở vật chất</h2><div class="gallery">
    ${["toa-nha", "toa-nha-2", "sanh-ngoai", "don-tiep-1", "don-tiep-2"].map(n => `<div onclick="lightbox('images/banner/${n}.jpg','')">${photo(`images/banner/${n}.jpg`, "🏥")}</div>`).join("")}</div>
    <p style="margin-top:18px"><a class="btn" href="${mapsDir()}" target="_blank" rel="noopener">📍 Dẫn đường bằng Google Maps</a></p></div></section>`;
};

P.equipment = () => {
  const eq = getData("equipment"), cats = [...new Set(eq.map(e => e.category))];
  $app().innerHTML = head("Trang thiết bị", "Hệ thống máy móc phục vụ chẩn đoán và điều trị") + `<section class="section"><div class="container">
    <div class="toolbar"><input id="q" placeholder="Tìm thiết bị..."><select id="c"><option value="">Tất cả nhóm</option>${cats.map(c => `<option>${esc(c)}</option>`).join("")}</select></div>
    <div class="grid g3" id="g"></div></div></section>`;
  const draw = () => { const q = norm($("#q").value), c = $("#c").value; $("#g").innerHTML = eq.filter(e => (!c || e.category === c) && norm(e.name + e.desc).includes(q)).map(equipmentCard).join("") || "<p>Không có thiết bị phù hợp.</p>"; };
  $("#q").oninput = draw; $("#c").onchange = draw; draw();
};

P.services = () => {
  const sv = getData("services");
  $app().innerHTML = head("Dịch vụ y tế", "Tra cứu dịch vụ, quy trình khám và chi phí") + `<section class="section"><div class="container">
    <div class="toolbar"><input id="q" placeholder="Tìm dịch vụ (ví dụ: xét nghiệm, tiêm chủng...)"></div><div class="grid" id="g"></div></div></section>`;
  const draw = () => { const q = norm($("#q").value); const r = sv.filter(s => norm(s.name + " " + s.desc).includes(q)); $("#g").innerHTML = r.map(serviceCard).join("") || "<p>Không tìm thấy dịch vụ phù hợp.</p>"; };
  $("#q").oninput = draw; draw();
};

P.service = () => {
  const s = getData("services").find(x => x.id === param("id")); if (!s) return notFound();
  const dep = getData("departments").find(d => d.id === s.departmentId);
  $app().innerHTML = head(esc(s.name), esc(s.desc), [`<a href="services.html">Dịch vụ</a>`]) + `<section class="section"><div class="container two-col" style="align-items:start">
    <div>${photo(s.image, s.icon, "about-photo")}<div style="margin-top:16px"><span class="badge">⏱ ${esc(s.duration || "")}</span>${dep ? `<a class="badge" href="department-detail.html?id=${dep.id}">${esc(dep.name)}</a>` : ""}</div>
    <a class="btn" style="margin-top:14px" href="booking.html?service=${s.id}">Đặt lịch dịch vụ này</a></div>
    <div><div class="block"><h2>Giới thiệu</h2>${(s.content || []).map(p => `<p style="margin-bottom:8px">${esc(p)}</p>`).join("")}</div>
    <div class="block"><h2>Quy trình khám</h2><ol class="steps">${(s.steps || []).map(x => `<li>${esc(x)}</li>`).join("")}</ol></div></div></div>
    <div class="container"><div class="block"><h2>Bảng chi phí tham khảo</h2><table class="price-table"><tr><th>Hạng mục</th><th>Chi phí (VNĐ)</th></tr>
    ${(s.prices || []).map(p => `<tr><td>${esc(p.name)}</td><td>${esc(p.price)}</td></tr>`).join("")}</table>
    ${(s.notes || []).length ? `<p class="note" style="margin-top:10px">${(s.notes || []).map(esc).join("<br>")}</p>` : ""}</div></div></section>`;
};

P.departments = () => {
  const deps = getData("departments");
  $app().innerHTML = head("Khoa phòng", `${deps.length} khoa chuyên môn của bệnh viện`) + `<section class="section"><div class="container">
    <div class="toolbar"><input id="q" placeholder="Tìm khoa..."></div><div class="grid" id="g"></div></div></section>`;
  const draw = () => { const q = norm($("#q").value); $("#g").innerHTML = deps.filter(d => norm(d.name + d.desc + (d.specialties || []).join(" ")).includes(q)).map(departmentCard).join("") || "<p>Không tìm thấy khoa.</p>"; };
  $("#q").oninput = draw; draw();
};

P.department = () => {
  const d = getData("departments").find(x => x.id === param("id")); if (!d) return notFound();
  const docs = getData("doctors").filter(x => x.departmentId === d.id).sort((a, b) => a.id.localeCompare(b.id));
  const imgs = (d.photos && d.photos.length) ? d.photos : [d.image];
  $app().innerHTML = head(esc(d.name), esc(d.desc), [`<a href="departments.html">Khoa phòng</a>`]) + `<section class="section"><div class="container">
    <div class="tabs"><a href="#gt">Thông tin chung</a><a href="#ls">Lịch sử hình thành</a><a href="#cn">Chức năng nhiệm vụ</a><a href="#cs">Lĩnh vực chuyên sâu</a><a href="#bs">Đội ngũ bác sĩ</a><a href="#ha">Hình ảnh hoạt động</a></div>
    <div class="two-col block" id="gt" style="align-items:start">${photo(d.image, "🏥", "about-photo")}<div><h2>Thông tin đơn vị</h2>
      <table class="info-table"><tr><th>Tên khoa</th><td>${esc(d.name)} (${esc(d.code)})</td></tr><tr><th>Vị trí</th><td>${esc(d.location)}</td></tr><tr><th>Điện thoại</th><td>${esc(d.phone)}</td></tr>
      <tr><th>Giờ làm việc</th><td>${esc(d.hours)}</td></tr><tr><th>Quy mô</th><td>${d.beds} giường bệnh · ${d.rooms} phòng khám/điều trị</td></tr><tr><th>Số bác sĩ</th><td>${docs.length}</td></tr></table>
      <p>${esc(d.general)}</p><a class="btn" style="margin-top:12px" href="booking.html?dep=${d.id}">Đặt lịch khám khoa này</a></div></div>
    <div class="block" id="ls"><h2>Lịch sử hình thành</h2>${timeline(d.history)}</div>
    <div class="block" id="cn"><h2>Chức năng, nhiệm vụ</h2>${list(d.functions)}</div>
    <div class="block" id="cs"><h2>Lĩnh vực chuyên sâu</h2>${(d.specialties || []).map(s => `<span class="badge">${esc(s)}</span>`).join("")}</div>
    <div class="block" id="bs"><h2>Đội ngũ bác sĩ (${docs.length})</h2><div class="grid">${docs.map(doctorCard).join("")}</div></div>
    <div class="block" id="ha"><h2>Hình ảnh hoạt động</h2><div class="gallery">${imgs.map(i => `<div onclick="lightbox('${i}','${esc(d.name)}')">${photo(i, "🏥")}</div>`).join("")}</div></div>
  </div></section>`;
};

P.doctors = () => {
  const docs = getData("doctors"), deps = getData("departments");
  const positions = [...new Set(docs.map(d => d.position))];
  $app().innerHTML = head("Tra cứu bác sĩ", `Đội ngũ ${docs.length} bác sĩ của ${deps.length} khoa. Tìm theo tên, mã bác sĩ, khoa hoặc chức vụ`) + `<section class="section"><div class="container">
    <div class="toolbar"><input id="q" placeholder="Nhập tên, mã bác sĩ (VD: NOI-01), khoa, chức vụ..." value="${esc(param("q") || "")}">
    <select id="dep"><option value="">Tất cả khoa</option>${deps.map(d => `<option value="${d.id}" ${param("dep") === d.id ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select>
    <select id="pos"><option value="">Tất cả chức vụ</option>${positions.map(p => `<option>${esc(p)}</option>`).join("")}</select></div>
    <div id="dup"></div><p class="note" id="cnt"></p><div class="grid" id="g"></div></div></section>`;
  const draw = () => {
    const q = norm($("#q").value), dep = $("#dep").value, pos = $("#pos").value;
    const r = docs.filter(d => (!dep || d.departmentId === dep) && (!pos || d.position === pos) &&
      norm([docName(d), d.code, depName(d.departmentId), d.position, d.specialty, d.degree].join(" ")).includes(q));
    const by = {}; r.forEach(d => (by[norm(d.name)] = by[norm(d.name)] || []).push(d));
    const dups = Object.values(by).filter(a => a.length > 1);
    $("#dup").innerHTML = dups.map(a => `<div class="dup-box"><b>Có ${a.length} bác sĩ trùng tên "${esc(a[0].name)}":</b><br>${a.map(d => `• <a href="doctor-detail.html?id=${d.id}"><b>${esc(docName(d))}</b></a> – ${esc(depName(d.departmentId))} – ${esc(d.position)} – ${esc(d.degree)} – mã <b>${esc(d.code)}</b>`).join("<br>")}</div>`).join("");
    $("#cnt").textContent = `Tìm thấy ${r.length} bác sĩ`;
    $("#g").innerHTML = r.map(doctorCard).join("") || "<p>Không tìm thấy bác sĩ phù hợp.</p>";
  };
  ["q", "dep", "pos"].forEach(i => $("#" + i).addEventListener("input", draw)); draw();
};

P.doctor = () => {
  const d = getData("doctors").find(x => x.id === param("id")); if (!d) return notFound();
  const dep = getData("departments").find(x => x.id === d.departmentId) || {};
  $app().innerHTML = head(esc(docName(d)), `${esc(d.position)} – ${esc(dep.name)}`, [`<a href="doctors.html">Bác sĩ</a>`]) + `<section class="section"><div class="container detail">
    <div class="side-card">${photo(d.image, "👨‍⚕️")}<div class="card-body"><span class="code">Mã bác sĩ: ${esc(d.code)}</span><h3>${esc(docName(d))}</h3>
      <span class="badge ${/Trưởng/.test(d.position) ? "gold" : ""}">${esc(d.position)}</span><span class="badge">${esc(dep.name)}</span>
      <a class="btn" style="margin-top:10px;text-align:center" href="booking.html?doctor=${d.id}">Đặt lịch với bác sĩ</a></div></div>
    <div><div class="block"><h2>Thông tin chung</h2><table class="info-table"><tr><th>Họ và tên</th><td>${esc(d.name)}</td></tr><tr><th>Mã bác sĩ</th><td>${esc(d.code)}</td></tr>
      <tr><th>Khoa</th><td><a href="department-detail.html?id=${dep.id}">${esc(dep.name)}</a></td></tr><tr><th>Chức vụ</th><td>${esc(d.position)}</td></tr>
      <tr><th>Trình độ chuyên môn</th><td>${esc(d.degree)}</td></tr><tr><th>Chuyên môn</th><td>${esc(d.specialty)}</td></tr><tr><th>Kinh nghiệm</th><td>${d.years} năm</td></tr><tr><th>Lịch khám</th><td>${esc(d.schedule)}</td></tr></table>
      <p>${esc(d.bio)}</p></div>
    <div class="block"><h2>Quá trình đào tạo</h2>${timeline(d.education)}</div>
    <div class="block"><h2>Quá trình công tác</h2>${timeline(d.career)}</div>
    <div class="block"><h2>Thế mạnh chuyên môn</h2>${list(d.strengths)}</div>
    <div class="block"><h2>Kinh nghiệm</h2>${list(d.experience)}</div></div></div></section>`;
};

P.news = () => {
  $app().innerHTML = head("Tin tức &amp; sự kiện", "Thông tin mới từ bệnh viện và kiến thức sức khỏe") + `<section class="section"><div class="container"><div class="grid g3">${getData("news").map(newsCard).join("")}</div></div></section>`;
};
P.article = () => {
  const all = getData("news"), n = all.find(x => x.id === param("id")); if (!n) return notFound();
  const lines = String(n.content || "").split("\n").map(x => x.trim()).filter(Boolean), imgs = (n.images || []).filter(x => x !== n.image); let html = "", pc = 0;
  lines.forEach(l => {
    if (l.startsWith("## ")) { html += `<h2 class="art-h">${esc(l.slice(3))}</h2>`; return; }
    html += `<p>${esc(l)}</p>`; pc++;
    if (pc % 2 === 0 && imgs.length) { const i = imgs.shift(); html += `<figure class="art-img" onclick="lightbox('${esc(i)}','')"><img src="${esc(i)}" alt="" loading="lazy"></figure>`; }
  });
  imgs.forEach(i => html += `<figure class="art-img" onclick="lightbox('${esc(i)}','')"><img src="${esc(i)}" alt="" loading="lazy"></figure>`);
  const rel = all.filter(x => x.id !== n.id).slice(0, 3);
  $app().innerHTML = head(esc(n.title), fmtDate(n.date), [`<a href="news.html">Tin tức</a>`]) + `<section class="section"><div class="container article">
    ${n.image ? `<figure class="art-img" onclick="lightbox('${esc(n.image)}','')"><img src="${esc(n.image)}" alt=""></figure>` : ""}<p class="lead">${esc(n.summary)}</p><div class="art-body">${html}</div></div>
    <div class="container"><h2 style="margin-top:34px">Tin liên quan</h2><div class="grid g3">${rel.map(newsCard).join("")}</div></div></section>`;
};

P.contact = () => {
  $app().innerHTML = head("Liên hệ", "Chúng tôi luôn sẵn sàng hỗ trợ bạn") + `<section class="section"><div class="container contact-grid"><div>
    <div class="hot"><span class="ic">📞</span><div>Đường dây nóng tư vấn<b class="num">${esc(HOSPITAL.hotline)}</b></div></div>
    <div class="hot"><span class="ic">🚑</span><div>Cấp cứu 24/7<b class="num">${esc(HOSPITAL.emergency)}</b></div></div>
    <div class="hot"><span class="ic">📅</span><div>Đặt lịch khám<b class="num">${esc(HOSPITAL.booking)}</b></div></div>
    <p>📍 ${esc(HOSPITAL.address)}</p><p>✉ ${esc(HOSPITAL.email)}</p><p>🕒 ${esc(HOSPITAL.hours)}</p>
    <p style="margin-top:12px"><a class="btn" href="${mapsDir()}" target="_blank" rel="noopener">📍 Dẫn đường bằng Google Maps</a></p></div>
    <div class="map-box"><iframe src="${mapsEmbed()}" loading="lazy" title="Bản đồ"></iframe></div></div></section>`;
};

P.booking = () => {
  const deps = getData("departments"), docs = getData("doctors"), sv = getData("services");
  const today = new Date().toISOString().slice(0, 10);
  $app().innerHTML = head("Đặt lịch khám trực tuyến", "Lịch hẹn sẽ được nhân viên bệnh viện xác nhận") + `<section class="section"><div class="container article">
    <div class="card"><form class="form" id="f">
    <label>Dịch vụ (không bắt buộc)<select id="sv"><option value="">-- Chọn dịch vụ --</option>${sv.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></label>
    <label>Khoa *<select id="dep" required><option value="">-- Chọn khoa --</option>${deps.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join("")}</select></label>
    <label class="full">Bác sĩ *<select id="doc" required><option value="">-- Chọn khoa trước --</option></select></label>
    <label>Ngày khám *<input type="date" id="date" min="${today}" required></label>
    <div class="full"><b>Khung giờ *</b><div class="slots" id="slots"><span class="note">Chọn bác sĩ và ngày để xem giờ trống</span></div></div>
    <label>Họ và tên *<input id="name" required></label><label>Số điện thoại *<input id="phone" required pattern="0[0-9]{9}" title="10 chữ số, bắt đầu bằng 0"></label>
    <label>Ngày sinh<input type="date" id="dob"></label><label class="full">Lý do khám / triệu chứng<textarea id="reason" rows="3"></textarea></label>
    <p class="note full">Vui lòng chỉ nhập thông tin liên hệ cần thiết. Không nhập số giấy tờ tùy thân hoặc thông tin bệnh án nhạy cảm.</p>
    <p class="error full" id="err"></p><button class="btn full">Gửi đặt lịch</button></form></div>
    <div class="card success card-body" id="ok" style="display:none"></div></div></section>`;
  let time = "";
  const fillDocs = () => { const dep = $("#dep").value, cur = param("doctor");
    $("#doc").innerHTML = `<option value="">-- Chọn bác sĩ --</option>` + docs.filter(d => d.departmentId === dep).map(d => `<option value="${d.id}">${esc(docName(d))} – ${esc(d.position)} (${d.code})</option>`).join("");
    if (cur && docs.some(d => d.id === cur && d.departmentId === dep)) $("#doc").value = cur; drawSlots(); };
  async function drawSlots() {
    time = ""; const id = $("#doc").value, date = $("#date").value, box = $("#slots");
    if (!id || !date) { box.innerHTML = `<span class="note">Chọn bác sĩ và ngày để xem giờ trống</span>`; return; }
    box.innerHTML = `<span class="note">Đang tải...</span>`;
    let busy = []; try { busy = await Appts.busy(id, date); } catch (e) {}
    const now = new Date(), isToday = date === now.toISOString().slice(0, 10);
    box.innerHTML = SLOTS.map(t => { const past = isToday && t < now.toTimeString().slice(0, 5); return `<button type="button" class="slot" data-t="${t}" ${busy.includes(t) || past ? "disabled" : ""}>${t}</button>`; }).join("");
    $$(".slot", box).forEach(b => b.onclick = () => { time = b.dataset.t; $$(".slot", box).forEach(x => x.classList.toggle("on", x === b)); });
  }
  $("#dep").onchange = fillDocs; $("#doc").onchange = drawSlots; $("#date").onchange = drawSlots;
  $("#sv").onchange = () => { const s = sv.find(x => x.id === $("#sv").value); if (s && s.departmentId) { $("#dep").value = s.departmentId; fillDocs(); } };
  const pre = param("doctor") && docs.find(d => d.id === param("doctor"));
  if (pre) { $("#dep").value = pre.departmentId; fillDocs(); } else if (param("dep")) { $("#dep").value = param("dep"); fillDocs(); }
  else if (param("service")) { $("#sv").value = param("service"); $("#sv").onchange(); }
  $("#f").onsubmit = async e => {
    e.preventDefault(); const err = $("#err"); err.textContent = "";
    if (!time) { err.textContent = "Vui lòng chọn khung giờ khám."; return; }
    const d = docs.find(x => x.id === $("#doc").value);
    const a = { code: "AL" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + Math.random().toString(36).slice(2, 6).toUpperCase(),
      name: $("#name").value.trim(), phone: $("#phone").value.trim(), dob: $("#dob").value, serviceId: $("#sv").value,
      departmentId: d.departmentId, departmentName: depName(d.departmentId), doctorId: d.id, doctorName: docName(d),
      date: $("#date").value, time, reason: $("#reason").value.trim(), status: STATUS.WAIT, note: "", createdAt: new Date().toISOString() };
    try { await Appts.add(a); } catch (ex) { err.textContent = ex.message; drawSlots(); return; }
    $("#f").parentElement.style.display = "none"; const ok = $("#ok"); ok.style.display = "";
    ok.innerHTML = `<h2>✅ Đã gửi đặt lịch thành công</h2><p>Mã lịch hẹn của bạn:</p><div class="code">${a.code}</div>
      <div class="result-row"><b>Bác sĩ</b><span>${esc(a.doctorName)} – ${esc(a.departmentName)}</span><b>Thời gian</b><span>${a.time} ngày ${fmtDate(a.date)}</span><b>Trạng thái</b><span class="status wait">${a.status}</span></div>
      <p class="note">Hãy lưu lại mã để tra cứu. Nhân viên sẽ xác nhận lịch hẹn trong thời gian sớm nhất.</p><a class="btn" href="appointment-lookup.html?code=${a.code}">Tra cứu lịch hẹn</a>`;
    window.scrollTo(0, 0);
  };
};

P.lookup = () => {
  $app().innerHTML = head("Tra cứu lịch hẹn", "Nhập mã lịch hẹn đã nhận khi đặt lịch") + `<section class="section"><div class="container article">
    <form class="toolbar" id="f"><input id="code" placeholder="Ví dụ: AL261218ABCD" value="${esc(param("code") || "")}" required><button class="btn">Tra cứu</button></form><div id="r" style="margin-top:20px"></div></div></section>`;
  const run = async () => {
    const code = $("#code").value.trim().toUpperCase(), r = $("#r"); if (!code) return;
    r.innerHTML = "Đang tra cứu...";
    let a = null; try { a = await Appts.get(code); } catch (e) {}
    if (!a) { r.innerHTML = `<p class="error">Không tìm thấy lịch hẹn với mã này.</p>`; return; }
    const cls = a.status === STATUS.OK ? "ok" : a.status === STATUS.CANCEL ? "cancel" : a.status === STATUS.DONE ? "done" : "wait";
    r.innerHTML = `<div class="card card-body"><div class="result-row"><b>Mã lịch hẹn</b><span>${esc(a.code)}</span><b>Người bệnh</b><span>${esc(a.name)}</span><b>Bác sĩ</b><span>${esc(a.doctorName)}</span>
      <b>Khoa</b><span>${esc(a.departmentName)}</span><b>Thời gian</b><span>${a.time} ngày ${fmtDate(a.date)}</span><b>Trạng thái</b><span class="status ${cls}">${esc(a.status)}</span>
      ${a.note ? `<b>Ghi chú</b><span>${esc(a.note)}</span>` : ""}</div></div>`;
  };
  $("#f").onsubmit = e => { e.preventDefault(); run(); }; if (param("code")) run();
};

function renderPage() { const f = P[document.body.dataset.page]; if (f) f(); }

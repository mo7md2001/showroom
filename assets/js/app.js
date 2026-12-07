/* ===== helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => n.toLocaleString("en-US");
const WA = `https://wa.me/${SITE.whatsapp}`;
const TEL = `tel:+${SITE.phone}`;
const waLink = (t) => `${WA}?text=${encodeURIComponent(t)}`;
const RATE = 0.0105;

function monthly(price, months = 60, downPct = 15) {
  const loan = price * (1 - downPct / 100);
  const m = (loan * (1 + RATE * months)) / months;
  return Math.round(m / 100) * 100;
}
const imgOf = key => `assets/img/cars/${key}.webp`;
const nameOf = c => `${c.brandAr} ${c.modelAr || c.model}`;
const statusMap = {
  available: { txt: "متاحة", cls: "" },
  reserved: { txt: "محجوزة بعربون", cls: "reserved" },
  sold: { txt: "تم البيع", cls: "sold" }
};

/* ===== cards ===== */
function cardHTML(c) {
  const st = statusMap[c.status] || statusMap.available;
  return `
  <article class="card ${c.status === "sold" ? "sold" : ""}">
    <a class="card-media" href="car.html?id=${c.id}" aria-label="${nameOf(c)}">
      <img src="${imgOf(c.images[0])}" alt="${nameOf(c)} ${c.year}" width="1200" height="900">
      <span class="pill pill-status ${st.cls}"><i></i>${st.txt}</span>
      ${c.tag ? `<span class="pill pill-tag">${c.tag}</span>` : ""}
      <span class="stock ltr">#${c.stock}</span>
      ${c.status === "sold" ? `<span class="sold-tag"><b>تم البيع</b></span>` : ""}
    </a>
    <div class="card-body">
      <div class="card-title">
        <h3>${nameOf(c)}</h3>
        <span>${c.trim}</span>
      </div>
      <div class="card-specs">
        <span>${c.year}</span><span>${money(c.km)} كم</span><span>${c.gear}</span><span>${c.fuel}</span>
      </div>
      <div class="card-price">
        <div class="price-big">${money(c.price)}<small>ج.م</small></div>
        <div class="instal">قسط من<b>${money(monthly(c.price))} ج.م</b></div>
      </div>
    </div>
  </article>`;
}

/* ===== home ===== */
function renderHome() {
  const host = $("#featured");
  if (!host) return;
  const featured = CARS.filter(c => c.status === "available").slice(0, 6);
  host.innerHTML = featured.map(cardHTML).join("");

  const carSel = $("#calc-car");
  if (carSel) {
    carSel.innerHTML = CARS.map(c => `<option value="${c.id}">${nameOf(c)} ${c.year} — ${money(c.price)} ج.م</option>`).join("");
    const run = () => {
      const car = CARS.find(c => c.id === carSel.value);
      const dp = +$("#calc-dp").value, mo = +$("#calc-months").value;
      const m = monthly(car.price, mo, dp);
      $("#calc-out").innerHTML = `${money(m)} <small>ج.م / شهر</small>`;
      const total = m * mo + car.price * dp / 100;
      $("#calc-total").textContent = `${money(total)} ج.م`;
    };
    ["#calc-car", "#calc-dp", "#calc-months"].forEach(s => $(s).addEventListener("change", run));
    run();
  }

  const leadCar = $("#lead-car");
  if (leadCar) {
    leadCar.insertAdjacentHTML("beforeend", CARS.map(c => `<option value="${c.id}">${nameOf(c)} ${c.year} — ${money(c.price)} ج.م</option>`).join(""));
  }
  const brandSel = $("#q-brand");
  if (brandSel) {
    const brands = [...new Set(CARS.map(c => c.brandAr))];
    brandSel.insertAdjacentHTML("beforeend", brands.map(b => `<option value="${b}">${b}</option>`).join(""));
    $("#hero-search").addEventListener("submit", e => {
      e.preventDefault();
      const p = new URLSearchParams();
      const b = $("#q-brand").value, body = $("#q-body").value, pr = $("#q-price").value, txt = ($("#q-txt") ? $("#q-txt").value : "").trim();
      if (b) p.set("brand", b);
      if (body) p.set("body", body);
      if (pr) p.set("price", pr);
      if (txt) p.set("q", txt);
      location.href = "cars.html" + (p.toString() ? "?" + p.toString() : "");
    });
  }
}

/* ===== inventory ===== */
const PRICE_BUCKETS = {
  "": null,
  "under": c => c.price < 1200000,
  "mid": c => c.price >= 1200000 && c.price < 1800000,
  "high": c => c.price >= 1800000 && c.price < 2500000,
  "top": c => c.price >= 2500000
};

function renderInventory() {
  const host = $("#inv-grid");
  if (!host) return;
  const params = new URLSearchParams(location.search);
  const state = {
    brand: params.get("brand") || "",
    body: params.get("body") || "",
    gear: params.get("gear") || "",
    fuel: params.get("fuel") || "",
    price: params.get("price") || "",
    q: params.get("q") || "",
    sort: params.get("sort") || "featured"
  };

  const brands = [...new Set(CARS.map(c => c.brandAr))];
  $("#f-brand").innerHTML = brands.map(b => `<button class="chip" data-k="brand" data-v="${b}">${b}</button>`).join("");
  $("#f-body").innerHTML = [...new Set(CARS.map(c => c.body))].map(b => `<button class="chip" data-k="body" data-v="${b}">${b}</button>`).join("");
  $("#f-gear").innerHTML = [...new Set(CARS.map(c => c.gear))].map(b => `<button class="chip" data-k="gear" data-v="${b}">${b}</button>`).join("");
  $("#f-fuel").innerHTML = [...new Set(CARS.map(c => c.fuel))].map(b => `<button class="chip" data-k="fuel" data-v="${b}">${b}</button>`).join("");
  $("#f-price").innerHTML = [["", "الكل"], ["under", "أقل من 1.2 مليون"], ["mid", "1.2 – 1.8 مليون"], ["high", "1.8 – 2.5 مليون"], ["top", "أكثر من 2.5 مليون"]]
    .map(([v, t]) => `<button class="chip" data-k="price" data-v="${v}">${t}</button>`).join("");
  $("#q").value = state.q;
  $("#sort").value = state.sort;

  function apply() {
    let list = CARS.filter(c =>
      (!state.brand || c.brandAr === state.brand) &&
      (!state.body || c.body === state.body) &&
      (!state.gear || c.gear === state.gear) &&
      (!state.fuel || c.fuel === state.fuel) &&
      (!state.price || (PRICE_BUCKETS[state.price] ? PRICE_BUCKETS[state.price](c) : true)) &&
      (!state.q || (c.brandAr + " " + (c.modelAr||"") + " " + c.model + " " + c.trim + " " + c.year).toLowerCase().includes(state.q.toLowerCase()))
    );
    const s = state.sort;
    if (s === "price-asc") list.sort((a, b) => a.price - b.price);
    if (s === "price-desc") list.sort((a, b) => b.price - a.price);
    if (s === "year-desc") list.sort((a, b) => b.year - a.year);
    if (s === "km-asc") list.sort((a, b) => a.km - b.km);

    const avail = list.filter(c => c.status === "available").length;
    $("#inv-count").innerHTML = `عرض <b>${list.length}</b> عربية — منها <b>${avail}</b> متاحة للتسليم الفوري`;
    host.innerHTML = list.length ? list.map(cardHTML).join("")
      : `<div class="empty">مفيش عربية مطابقة للفلتر ده. <button class="chip" id="clear-empty">امسح الفلاتر</button></div>`;
    if ($("#clear-empty")) $("#clear-empty").onclick = reset;

    $$(".chip", $("#filters")).forEach(ch => {
      const k = ch.dataset.k;
      ch.classList.toggle("on", (state[k] || "") === ch.dataset.v);
    });
    const p = new URLSearchParams();
    Object.entries(state).forEach(([k, v]) => { if (v && !(k === "sort" && v === "featured")) p.set(k, v); });
    history.replaceState(null, "", p.toString() ? "?" + p.toString() : location.pathname);
  }
  function reset() {
    Object.assign(state, { brand: "", body: "", gear: "", fuel: "", price: "", q: "", sort: "featured" });
    $("#q").value = ""; $("#sort").value = "featured";
    apply();
  }
  $("#filters").addEventListener("click", e => {
    const ch = e.target.closest(".chip");
    if (!ch) return;
    const k = ch.dataset.k, v = ch.dataset.v;
    state[k] = state[k] === v ? "" : v;
    apply();
  });
  $("#q").addEventListener("input", e => { state.q = e.target.value; apply(); });
  $("#sort").addEventListener("change", e => { state.sort = e.target.value; apply(); });
  $("#filters-reset").addEventListener("click", reset);
  $("#filter-toggle").addEventListener("click", () => $("#filters").classList.toggle("open"));
  $("#filters-close").addEventListener("click", () => $("#filters").classList.remove("open"));
  apply();
}

/* ===== detail ===== */
function renderDetail() {
  const host = $("#detail");
  if (!host) return;
  const id = new URLSearchParams(location.search).get("id");
  const c = CARS.find(x => x.id === id);
  if (!c) {
    host.innerHTML = `<div class="empty" style="grid-column:1/-1">العربية غير موجودة. <a class="link-more" href="cars.html">رجوع لكل السيارات</a></div>`;
    return;
  }
  document.title = `${nameOf(c)} ${c.year} — ${SITE.name}`;
  const st = statusMap[c.status];
  const waText = `السلام عليكم، مهتم بـ ${nameOf(c)} ${c.year} (كود ${c.stock}). السعر المعروض ${money(c.price)} ج.م. عايز أعرف تفاصيل أكتر ومعاد معاينة.`;

  host.innerHTML = `
    <div>
      <div class="d-head">
        <div class="crumbs"><a href="index.html">الرئيسية</a><span>/</span><a href="cars.html">السيارات</a><span>/</span><span>${nameOf(c)}</span></div>
        <h1>${nameOf(c)} ${c.year}</h1>
        <div class="d-sub">
          <span>${c.trim}</span><span>${money(c.km)} كم</span><span>${c.gear}</span>
          <span>${c.body}</span><span>كود <span class="ltr">${c.stock}</span></span><span>${st.txt}</span>
        </div>
        <div class="d-price-m">
          <div><span>السعر النقدي</span><b>${money(c.price)} <small>ج.م</small></b></div>
          <a class="btn btn-wa" href="${waLink(waText)}" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24"><path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z"/></svg> واتساب
          </a>
        </div>
      </div>

      <div class="gallery">
        <div class="g-main">
          <img id="g-img" src="${imgOf(c.images[0])}" alt="${c.brandAr} ${c.model} ${c.year}" width="1200" height="900">
          <button class="g-nav g-prev" id="g-prev" aria-label="السابق"><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg></button>
          <button class="g-nav g-next" id="g-next" aria-label="التالي"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></button>
          <span class="g-count" id="g-count">صورة 1 من ${c.images.length}</span>
        </div>
        <div class="g-thumbs" id="g-thumbs">
          ${c.images.map((im, i) => `<button class="${i === 0 ? "on" : ""}" data-i="${i}"><img src="${imgOf(im)}" alt="صورة ${i + 1}" loading="lazy"></button>`).join("")}
        </div>
      </div>

      <div class="specs">
        <h2>المواصفات</h2>
        <div class="spec-grid">
          <div class="spec"><span>الموديل</span><b>${c.year}</b></div>
          <div class="spec"><span>العداد</span><b>${money(c.km)} كم</b></div>
          <div class="spec"><span>ناقل الحركة</span><b>${c.gear}</b></div>
          <div class="spec"><span>الوقود</span><b>${c.fuel}</b></div>
          <div class="spec"><span>المحرك</span><b>${c.engine}</b></div>
          <div class="spec"><span>القوة</span><b>${c.power}</b></div>
          <div class="spec"><span>اللون</span><b>${c.color}</b></div>
          <div class="spec"><span>الفئة</span><b>${c.trim}</b></div>
          <div class="spec"><span>عدد المقاعد</span><b>${c.seats}</b></div>
        </div>
      </div>

      <div class="specs">
        <h2>وصف العربية</h2>
        <p class="desc-txt">${c.desc}</p>
        <div class="inspect">
          <div class="ic"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg></div>
          <div><b>فحص 150 نقطة قبل العرض</b><span>تقرير الفحص متاح للعميل قبل الحجز، وأي عيب ميكانيكي بيظهر في التقرير مكتوب.</span></div>
        </div>
        <h2 style="margin-top:22px">الكماليات</h2>
        <ul class="feat-list">
          ${c.features.map(f => `<li><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>${f}</li>`).join("")}
        </ul>
      </div>

      <div class="specs" id="lead">
        <h2>احجز معاينة للعربية دي</h2>
        <p class="desc-txt" style="margin-bottom:14px">اكتب اسمك ورقمك وهنرجع لك نحدد معاد المعاينة. أو كلمنا على واتساب على طول.</p>
        <form class="form-grid" data-lead data-car="${c.id}">
          <div><label>الاسم</label><input name="name" required placeholder="اسمك"></div>
          <div><label>رقم الموبايل</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
          <div class="full"><label>عايز تسأل عن إيه؟</label><textarea name="msg" placeholder="مثلاً: عايز أعرف آخر سعر، أو موعد المعاينة"></textarea></div>
          <div class="full"><button class="btn btn-gold btn-lg btn-block" type="submit">إرسال الطلب على واتساب</button></div>
        </form>
        <div class="form-ok" id="lead-ok">تمام، فتحنا لك واتساب برسالة فيها بيانات العربية — ابعت الرسالة وهنرد عليك في أسرع وقت.</div>
      </div>
    </div>

    <aside>
      <div class="price-box">
        <div class="lbl">السعر النقدي</div>
        <div class="big">${money(c.price)}<small>ج.م</small></div>
        <div class="instal-line">قسط شهري من <b>${money(monthly(c.price))} ج.م</b><br><span style="font-size:12px">مقدم 15% · مدة 60 شهر · تقريبي</span></div>
        <div class="btns">
          <a class="btn btn-wa btn-lg" href="${waLink(waText)}" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24"><path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z"/></svg> واتساب
          </a>
          <a class="btn btn-dark btn-lg" href="${TEL}">
            <svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z"/></svg> اتصل <span class="ltr">${SITE.phoneText}</span>
          </a>
          <button class="btn btn-ghost btn-lg" id="go-lead">احجز معاينة</button>
        </div>
        <div class="meta">
          <div><span>كود العربية</span><b class="ltr">#${c.stock}</b></div>
          <div><span>الحالة</span><b>${st.txt}</b></div>
          <div><span>المعرض</span><b>${SITE.address}</b></div>
          <div><span>المواعيد</span><b>${SITE.hours}</b></div>
        </div>
      </div>
    </aside>`;

  let i = 0;
  const show = (n) => {
    i = (n + c.images.length) % c.images.length;
    $("#g-img").src = imgOf(c.images[i]);
    $("#g-count").textContent = `صورة ${i + 1} من ${c.images.length}`;
    $$("#g-thumbs button").forEach((b, k) => b.classList.toggle("on", k === i));
  };
  $("#g-prev").onclick = () => show(i - 1);
  $("#g-next").onclick = () => show(i + 1);
  $("#g-thumbs").onclick = e => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); };
  document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") show(i + 1);
    if (e.key === "ArrowRight") show(i - 1);
  });
  $("#go-lead").onclick = () => { $("#lead").scrollIntoView({ behavior: "smooth" }); };

  const sim = CARS.filter(x => x.id !== c.id && x.status === "available" && (x.bodyKey === c.bodyKey || x.brand === c.brand)).slice(0, 3);
  const simHost = $("#similar");
  if (simHost) {
    simHost.innerHTML = sim.map(cardHTML).join("");
    if (!sim.length) simHost.closest("section").style.display = "none";
  }
}

/* ===== forms ===== */
function wireForms() {
  document.addEventListener("submit", e => {
    const f = e.target.closest("form[data-lead]");
    if (!f) return;
    e.preventDefault();
    const name = f.name.value.trim(), phone = f.phone.value.trim(), msg = f.msg ? f.msg.value.trim() : "";
    if (!name || !/^01[0125][0-9]{8}$/.test(phone)) {
      if (!/^01[0125][0-9]{8}$/.test(phone)) f.phone.classList.add("err");
      if (!name) f.name.classList.add("err");
      return;
    }
    f.phone.classList.remove("err"); f.name.classList.remove("err");
    const car = CARS.find(c => c.id === (f.dataset.car || (f.car && f.car.value)));
    const carLine = car ? `\nالعربية: ${nameOf(car)} ${car.year} (كود ${car.stock})` : "";
    const text = `طلب من الموقع\nالاسم: ${name}\nالموبايل: ${phone}${carLine}${msg ? "\nملاحظات: " + msg : ""}`;
    window.open(waLink(text), "_blank");
    const ok = f.parentElement.querySelector(".form-ok");
    if (ok) ok.classList.add("show");
    f.reset();
  });
}

/* ===== credits modal ===== */
function wireCredits() {
  const btn = $("#credits-btn");
  if (!btn) return;
  const box = $("#credits-list");
  const seen = new Set();
  box.innerHTML = Object.entries(CREDITS).map(([k, v]) => {
    const key = v.page || k;
    if (seen.has(key)) return "";
    seen.add(key);
    return `<li>${v.artist} — <a href="${v.page}" target="_blank" rel="noopener">${v.license}</a></li>`;
  }).join("");
  const m = $("#credits-modal");
  btn.onclick = e => { e.preventDefault(); m.classList.add("show"); };
  $$("[data-close]", m).forEach(b => b.onclick = () => m.classList.remove("show"));
  m.addEventListener("click", e => { if (e.target === m) m.classList.remove("show"); });
}

/* ===== boot ===== */
document.addEventListener("DOMContentLoaded", () => {
  $$("[data-site-name]").forEach(el => el.textContent = SITE.name);
  $$("[data-phone-text]").forEach(el => el.textContent = SITE.phoneText);
  $$("[data-phone]").forEach(el => el.href = TEL);
  $$("[data-wa]").forEach(el => el.href = WA);
  $$("[data-address]").forEach(el => el.textContent = SITE.address);
  $$("[data-hours]").forEach(el => el.textContent = SITE.hours);
  $$("[data-hours-fri]").forEach(el => el.textContent = SITE.hoursFri);
  $$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const avail = CARS.filter(c => c.status === "available").length;
  $$("[data-count-available]").forEach(el => el.textContent = avail);
  $$("[data-count-brands]").forEach(el => el.textContent = new Set(CARS.map(c => c.brand)).size);
  renderHome(); renderInventory(); renderDetail(); wireForms(); wireCredits();
});

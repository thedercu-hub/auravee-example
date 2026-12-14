// ============================================================
// Dercu Starter Kit — site.js
// อ่านข้อมูลจาก data/brand.js แล้ววาดเนื้อหาของแต่ละหน้า
// หน้าไหนมีส่วนไหน ดูจาก id ในหน้านั้น (ไม่มี id ก็ข้ามไป)
// ============================================================
{
  const B = window.BRAND, P = window.PRODUCTS;
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const baht = (n) => "฿" + Number(n).toLocaleString("th-TH");
  const img = (p) => `images/products/${p.sku}.webp`;   // รูปพื้นเทา
  const shot = (p) => `images/styled/${p.sku}.webp`;    // รูปจัดองค์ประกอบ
  const url = (p) => `product.html#${p.sku}`;           // ลิงก์หน้าสินค้า
  const bySku = Object.fromEntries(P.map((p) => [p.sku, p]));
  const label = (p) => (p.no ? `Nº ${p.no}` : "Set");
  const catName = (id) => (B.categories.find((c) => c.id === id) || {}).label || "";

  // ลิงก์ร้านค้า: ใส่ data-shop="shopee" หรือ "tiktok" ที่ลิงก์ไหนก็ได้
  document.querySelectorAll("[data-shop]").forEach((a) => (a.href = B.shops[a.dataset.shop]));

  // การ์ดสินค้า (full = มีคำอธิบายและป้าย)
  const card = (p, cls = "", full = false) => `
    <article class="card ${cls}">
      <a class="ph" href="${url(p)}" aria-label="ดูสินค้า ${esc(p.name)}">
        ${full && p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
        <img src="${shot(p)}" alt="${esc(p.name)} ${esc(p.size)}" loading="lazy">
      </a>
      <div class="row"><span class="nm">${esc(p.name)}</span><span class="pr">${baht(p.price)}</span></div>
      ${full ? `<p class="ds">${esc(p.desc)}</p>` : ""}
      <div><a class="shopnow" href="${url(p)}">Shop Now</a></div>
    </article>`;

  // ---------- Home: The Signatures ----------
  if ($("#sig")) {
    const S = B.signatures;
    $("#sig").innerHTML = card(bySku[S.big], "big") + S.small.map((s) => card(bySku[s])).join("");
  }

  // ---------- แผนผังสารสำคัญ ----------
  if ($("#dia")) $("#dia").insertAdjacentHTML("beforeend", B.actives.map((a) => `<div class="pt ${esc(a.pos)}"><b>${esc(a.name)}</b><span>${esc(a.text)}</span></div>`).join(""));

  // ---------- Ritual ----------
  if ($("#rit")) $("#rit").innerHTML = B.rituals.map((r) => `
    <article>
      <h3>${esc(r.name)} <span class="tag" style="font-style:normal">${esc(r.th)}</span></h3>
      <ol>${r.steps.map((s) => bySku[s]).map((p) => `
        <li><a href="${url(p)}" aria-label="ดูสินค้า ${esc(p.name)}"><img src="${img(p)}" alt="" loading="lazy"></a>
        <span>${esc(label(p))} ${esc(p.name)}</span></li>`).join("")}
      </ol>
    </article>`).join("");

  // ---------- Shop: แท็บ + เรียงราคา ----------
  if ($("#grid")) {
    let cat = "all", sort = "featured";
    $("#shopCount").textContent = `${P.length} formulas`;
    $("#tabs").innerHTML = B.categories.map((c) => `<button class="tab tag" type="button" data-cat="${esc(c.id)}" aria-pressed="false">${esc(c.label)}</button>`).join("");
    const draw = () => {
      let list = P.filter((p) => cat === "all" || p.cat === cat);
      if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
      if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
      $("#grid").innerHTML = list.map((p) => card(p, "", true)).join("");
      document.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.cat === cat)));
    };
    $("#tabs").addEventListener("click", (e) => { const t = e.target.closest(".tab"); if (t) { cat = t.dataset.cat; draw(); } });
    $("#sort").addEventListener("change", (e) => { sort = e.target.value; draw(); });
    const fromHash = location.hash.slice(1);
    if (B.categories.some((c) => c.id === fromHash)) cat = fromHash;   // shop.html#serum เปิดแท็บเซรั่ม
    draw();
  }

  // ---------- หน้าสินค้า: product.html#AUR-ELX01 ----------
  if ($("#pdp")) {
    const show = () => {
      const p = bySku[location.hash.slice(1)] || P[0];
      document.title = `${p.name} — AURAVÉE Laboratoire`;
      const pics = [shot(p), img(p)];
      const inRituals = B.rituals.filter((r) => r.steps.includes(p.sku)).map((r) => `${r.th} ขั้นที่ ${r.steps.indexOf(p.sku) + 1}`);
      $("#crumbName").textContent = p.name;
      $("#pdp").innerHTML = `
        <div class="gal">
          <div class="main"><img id="mainImg" src="${pics[0]}" alt="${esc(p.name)} ${esc(p.size)}"></div>
          <div class="thumbs">${pics.map((src, i) => `<button type="button" data-src="${src}" aria-pressed="${i === 0}" aria-label="รูปที่ ${i + 1}"><img src="${src}" alt=""></button>`).join("")}</div>
        </div>
        <div class="info">
          <span class="tag">${esc(label(p))} · ${esc(p.size)}</span>
          <h1 class="display">${esc(p.name)}</h1>
          <p class="muted">${esc(p.th)}</p>
          <p class="price">${baht(p.price)}</p>
          <p>${esc(p.desc)}</p>
          ${p.keys.length ? `<div><p class="tag" style="margin-bottom:8px">Key actives</p><ul class="keys">${p.keys.map((k) => `<li>${esc(k)}</li>`).join("")}</ul></div>` : ""}
          <div class="buy"><a class="btn" href="${esc(B.shops.shopee)}">ซื้อที่ Shopee Mall</a><a class="btn line" href="${esc(B.shops.tiktok)}">ซื้อที่ TikTok Shop</a></div>
          <dl>
            <dt>หมวด</dt><dd>${esc(catName(p.cat))}</dd>
            ${p.use ? `<dt>ช่วงเวลาที่ใช้</dt><dd>${esc(p.use)}</dd>` : ""}
            ${inRituals.length ? `<dt>อยู่ใน Ritual</dt><dd>${esc(inRituals.join(" · "))}</dd>` : ""}
            <dt>รหัสสินค้า</dt><dd>${esc(p.sku)}</dd>
          </dl>
        </div>`;
      const rel = P.filter((x) => x.cat === p.cat && x.sku !== p.sku).concat(P.filter((x) => x.cat !== p.cat)).slice(0, 4);
      $("#related").innerHTML = rel.map((x) => card(x)).join("");
      window.scrollTo(0, 0);
    };
    $("#pdp").addEventListener("click", (e) => {
      const t = e.target.closest("[data-src]"); if (!t) return;
      $("#mainImg").src = t.dataset.src;
      document.querySelectorAll(".thumbs button").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
    });
    window.addEventListener("hashchange", show);
    show();
  }

  // ---------- หน้า Contact: ฟอร์มตัวอย่าง (ยังไม่ส่งข้อมูลไปที่ไหน) ----------
  if ($("#msgForm")) $("#msgForm").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#msgOk").hidden = false;
    $("#msgOk").textContent = "ตัวอย่างเท่านั้น: ฟอร์มนี้ยังไม่ได้เชื่อมระบบรับข้อความ ในเวิร์กช็อปเราจะต่อเข้ากับฐานข้อมูลกัน";
  });
}

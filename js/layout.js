// ============================================================
// Dercu Starter Kit — layout.js
// ส่วนหัว (เมนู) และส่วนท้ายที่ใช้ร่วมกันทุกหน้า แก้ที่นี่ที่เดียว ทุกหน้าเปลี่ยนตาม
// แต่ละหน้าบอกว่าตัวเองคือหน้าไหนผ่าน <body data-page="home|shop|product|about|contact">
// ============================================================
{
  const page = document.body.dataset.page;
  const B = window.BRAND;
  const link = (href, id, text) => `<a class="tag" href="${href}"${id === page ? ' aria-current="page"' : ""}>${text}</a>`;

  document.getElementById("hdr").outerHTML = `
  <header class="nav">
    <nav class="l" aria-label="เมนูหลัก">${link("index.html", "home", "Home")}${link("shop.html", "shop", "Shop")}${link("about.html", "about", "About")}</nav>
    <a class="logo" href="index.html">AURAVÉE</a>
    <nav class="r" aria-label="เมนูรอง">${link("contact.html", "contact", "Contact")}<a class="tag" href="${B.shops.shopee}">Shopee ↗</a></nav>
  </header>`;

  document.getElementById("ftr").outerHTML = `
  <footer class="band" style="padding-block:var(--space-4)">
    <div class="wrap">
      <div><a class="logo" href="index.html">AURAVÉE</a>
        <p>AURAVÉE เป็นแบรนด์สมมติสำหรับ Dercu Vibe Code Workshop ชื่อ สินค้า ราคา บุคคล ข้อมูลติดต่อ และรูปทั้งหมดเป็นข้อมูลตัวอย่างที่สร้างขึ้น</p></div>
      <nav aria-label="ลิงก์ท้ายเว็บ">
        <a class="tag" href="index.html">Home</a><a class="tag" href="shop.html">Shop</a>
        <a class="tag" href="about.html">About</a><a class="tag" href="contact.html">Contact</a>
      </nav>
    </div>
  </footer>`;
}

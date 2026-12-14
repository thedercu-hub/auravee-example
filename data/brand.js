// ข้อมูลแบรนด์และสินค้า — แก้ไฟล์นี้ไฟล์เดียว หน้าเว็บจะเปลี่ยนตาม
// ใช้ .js แทน .json เพื่อให้เปิด index.html ตรง ๆ ได้โดยไม่ต้องมีเซิร์ฟเวอร์
// รีวิวและ FAQ ให้ใส่จากข้อมูลจริงของแบรนด์เท่านั้น ห้ามแต่งขึ้นเอง

window.BRAND = {
  name: "AURAVÉE",
  sub: "Laboratoire",
  palette: "ruby",
  tagline: "Precision skincare, crafted in the lab.",
  taglineTh: "สกินแคร์สูตรแม่นยำ จากห้องแล็บ",
  story: "AURAVÉE Laboratoire พัฒนาสูตรจากแนวคิดสกินแคร์แบบแล็บฝรั่งเศส เน้นส่วนผสมที่มีงานวิจัยรองรับ และเนื้อสัมผัสที่ใช้ได้ทุกวัน",
  shops: {
    shopee: "https://shopee.co.th/",
    tiktok: "https://www.tiktok.com/"
  },

  // ส่วน The Signatures: ช่องใหญ่ 1 ช่อง และช่องเล็ก 4 ช่อง
  // ภาค 2: ตอนจบเวิร์กช็อป ส่วนนี้จะถูกแทนด้วยสินค้าที่กำไรจริงสูงสุดจากระบบหลังบ้าน
  signatures: { big: "AUR-DUO01", small: ["AUR-ELX01", "AUR-CRM01", "AUR-VTC01", "AUR-SUN01"] },

  categories: [
    { id: "all", label: "All formulas" },
    { id: "serum", label: "Serums & oil" },
    { id: "sun", label: "Sun care" },
    { id: "care", label: "Creams & masks" },
    { id: "cleanse", label: "Cleanse & tone" },
    { id: "set", label: "Sets & gifts" }
  ],

  // แผนผังสารสำคัญ (เขียนแบบบอกข้อเท็จจริง ห้ามอ้างผลทางการแพทย์)
  actives: [
    { name: "Retinal 0.1%", pos: "top", text: "อนุพันธ์ของวิตามินเอ ใช้ในสูตรกลางคืน Nº 01 คู่กับ Bakuchiol และ Squalane" },
    { name: "Vitamin C 20%", pos: "left", text: "วิตามินซีความเข้มข้น 20% ในสูตร Nº 03 ใช้ตอนเช้าก่อนกันแดด" },
    { name: "Niacinamide 10%", pos: "right", text: "วิตามินบี 3 ความเข้มข้น 10% ในสูตร Nº 04 และอยู่ในกันแดด Nº 02 ด้วย" },
    { name: "Peptides & Ceramides", pos: "bottom", text: "ส่วนผสมหลักของครีม Nº 06 ครีมรอบดวงตา Nº 07 และลิป Nº 13" }
  ],

  // ขั้นตอนใช้ตอนเช้าและกลางคืน
  rituals: [
    { name: "Morning", th: "ตอนเช้า", steps: ["AUR-CLN01", "AUR-VTC01", "AUR-HYA01", "AUR-SUN01"] },
    { name: "Night", th: "กลางคืน", steps: ["AUR-CLN01", "AUR-TNR01", "AUR-ELX01", "AUR-CRM01"] }
  ],

  reviews: [],
  faq: []
};

// badge: ป้ายบนการ์ด (BESTSELLER มาจากยอดขายจริงในไฟล์ตัวอย่าง: SUN01 ขายได้ 639 ชิ้น มากที่สุด)
window.PRODUCTS = [
  { sku: "AUR-ELX01", no: "01", cat: "serum", name: "Retinal Night Elixir", size: "30 ml", th: "เซรั่มเรตินัลบำรุงผิวกลางคืน", price: 2890, keys: ["Retinal 0.1%", "Bakuchiol", "Squalane"], use: "กลางคืน", desc: "เซรั่ม Retinal 0.1% ผสม Bakuchiol และ Squalane สำหรับขั้นตอนกลางคืน" },
  { sku: "AUR-ELX02", no: "01", cat: "serum", name: "Retinal Night Elixir", size: "15 ml", th: "เซรั่มเรตินัล ขนาดทดลอง", price: 1690, keys: ["Retinal 0.1%", "Bakuchiol", "Squalane"], use: "กลางคืน", badge: "Trial size", desc: "สูตรเดียวกับ Nº 01 ในขนาด 15 ml สำหรับลองใช้ก่อน" },
  { sku: "AUR-SUN01", no: "02", cat: "sun", name: "Lumière UV Shield SPF50+", size: "50 ml", th: "กันแดดเนื้อบางเบา", price: 1290, keys: ["SPF50+ PA++++", "Niacinamide"], use: "กลางวัน", badge: "Bestseller", desc: "กันแดด SPF50+ PA++++ เนื้อบางเบา ผสม Niacinamide ใช้เป็นขั้นตอนสุดท้ายตอนเช้า" },
  { sku: "AUR-SUN02", no: "02", cat: "sun", name: "Lumière UV Shield Travel", size: "15 ml", th: "กันแดดขนาดพกพา", price: 450, keys: ["SPF50+ PA++++", "Niacinamide"], use: "กลางวัน", badge: "Travel size", desc: "กันแดดสูตรเดียวกับ Nº 02 ขนาดพกพา ใส่กระเป๋าได้" },
  { sku: "AUR-VTC01", no: "03", cat: "serum", name: "Vitamin C 20 Glow Concentrate", size: "30 ml", th: "เซรั่มวิตามินซี 20%", price: 2390, keys: ["Vitamin C 20%"], use: "กลางวัน", desc: "เซรั่มวิตามินซีเข้มข้น 20% สำหรับขั้นตอนตอนเช้า ก่อนทากันแดด" },
  { sku: "AUR-NIA01", no: "04", cat: "serum", name: "Niacinamide 10 Pore Refiner", size: "30 ml", th: "เซรั่มไนอะซินาไมด์ 10%", price: 1590, keys: ["Niacinamide 10%"], use: "เช้าและเย็น", desc: "เซรั่ม Niacinamide 10% เนื้อบางเบา ใช้ได้ทั้งเช้าและเย็น" },
  { sku: "AUR-HYA01", no: "05", cat: "serum", name: "Hyaluronic B5 Hydra Serum", size: "30 ml", th: "เซรั่มไฮยาลูรอนิก + B5", price: 1490, keys: ["Hyaluronic Acid", "Vitamin B5"], use: "เช้าและเย็น", desc: "เซรั่ม Hyaluronic Acid คู่กับ Vitamin B5 ใช้ก่อนครีมบำรุง" },
  { sku: "AUR-CRM01", no: "06", cat: "care", name: "Peptide Barrier Cream", size: "50 ml", th: "ครีมเปปไทด์บำรุงผิว", price: 2690, keys: ["Peptides", "Ceramides"], use: "เช้าและเย็น", desc: "ครีมบำรุงที่มี Peptides และ Ceramides เนื้อนุ่ม ปิดท้ายขั้นตอน" },
  { sku: "AUR-EYE01", no: "07", cat: "care", name: "Ceramide Eye Contour", size: "15 ml", th: "ครีมบำรุงรอบดวงตา", price: 1890, keys: ["Ceramides"], use: "เช้าและเย็น", desc: "ครีมรอบดวงตาที่มี Ceramides หัวบีบปลายเรียว ใช้ง่าย" },
  { sku: "AUR-CLN01", no: "08", cat: "cleanse", name: "Gentle Amino Cleanser", size: "150 ml", th: "โฟมล้างหน้ากรดอะมิโน", price: 890, keys: ["Amino acid cleansers"], use: "เช้าและเย็น", desc: "เจลล้างหน้าที่ใช้สารทำความสะอาดกลุ่มกรดอะมิโน หัวปั๊มใช้สะดวก" },
  { sku: "AUR-TNR01", no: "09", cat: "cleanse", name: "Micro-Exfoliating Toner", size: "150 ml", th: "โทนเนอร์ผลัดเซลล์ผิวอ่อนโยน", price: 1190, keys: [], use: "กลางคืน", desc: "โทนเนอร์สำหรับขั้นตอนกลางคืน ใช้หลังล้างหน้า ก่อนเซรั่ม" },
  { sku: "AUR-MSK01", no: "10", cat: "care", name: "Overnight Recovery Mask", size: "75 ml", th: "มาสก์บำรุงข้ามคืน", price: 1790, keys: [], use: "กลางคืน", desc: "มาสก์ทิ้งไว้ข้ามคืน ใช้แทนครีมในคืนที่อยากบำรุงเพิ่ม" },
  { sku: "AUR-OIL01", no: "11", cat: "serum", name: "Squalane Facial Oil", size: "30 ml", th: "ออยล์บำรุงผิวสควาเลน", price: 1390, keys: ["Squalane"], use: "กลางคืน", desc: "ออยล์ Squalane หยดผสมครีมหรือใช้ปิดท้ายตอนกลางคืน" },
  { sku: "AUR-MST01", no: "12", cat: "cleanse", name: "Thermal Mist", size: "100 ml", th: "สเปรย์น้ำแร่", price: 790, keys: [], use: "ระหว่างวัน", desc: "สเปรย์น้ำแร่ละอองละเอียด ใช้ได้ทุกช่วงของวัน" },
  { sku: "AUR-LIP01", no: "13", cat: "care", name: "Peptide Lip Treatment", size: "10 ml", th: "ลิปทรีตเมนต์เปปไทด์", price: 590, keys: ["Peptides"], use: "ระหว่างวัน", desc: "ลิปทรีตเมนต์ที่มี Peptides หัวทาปลายตัด" },
  { sku: "AUR-DUO01", no: "", cat: "set", name: "Night Ritual Duo", size: "Elixir 30 ml + Cream 50 ml", th: "เซตบำรุงกลางคืน 2 ชิ้น", price: 3890, keys: ["Retinal 0.1%", "Peptides", "Ceramides"], use: "กลางคืน", badge: "Essential set", desc: "Retinal Night Elixir คู่กับ Peptide Barrier Cream ในกล่องของขวัญ" },
  { sku: "AUR-SET01", no: "", cat: "set", name: "Glow Discovery Set", size: "4 × 5 ml", th: "เซตทดลอง 4 ชิ้น", price: 990, keys: [], use: "", badge: "Discovery", desc: "ขนาดทดลอง 4 ชิ้น: Nº 01, Nº 03, Nº 05 และ Nº 06" },
  { sku: "AUR-LTD01", no: "", cat: "set", name: "Holiday Coffret 2026", size: "Limited edition", th: "กล่องของขวัญลิมิเต็ด 2026", price: 3490, keys: [], use: "", badge: "Limited batch", desc: "กล่องของขวัญประจำปี 2026: Nº 01, Nº 06 และ Nº 13" }
];

// Unique Candles - Supabase-ready storefront
const SUPABASE_URL = "https://aibymrcfyazbvejpzwyg.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_WIWODQq2vpJANTn865Hlcw_ZNCtSyhB";
const STORE_SLUG = "unique-candles"; // نفس الـ slug المستخدم في لوحة التحكم

const sb = (window.supabase && SUPABASE_URL.startsWith("http") && SUPABASE_ANON_KEY.length > 20)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const fallbackProducts = [
  { id: "c1", name: "شمعة فانيليا كلاسيك", category: "شموع كلاسيك", price: 220, scent: "فانيليا", size: "متوسط", badge: "الأكثر طلبًا", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=900&auto=format&fit=crop", description: "شمعة برائحة فانيليا دافئة تمنح المكان إحساسًا بالهدوء والراحة. مناسبة لغرف المعيشة وغرف النوم." },
  { id: "c2", name: "شمعة قهوة لاتيه", category: "شموع كلاسيك", price: 240, scent: "قهوة", size: "متوسط", badge: "رائحة مميزة", image: "https://images.unsplash.com/photo-1631125915902-d8abe9225ff2?q=80&w=900&auto=format&fit=crop", description: "رائحة قهوة غنية تناسب عشاق الأجواء الدافئة والمزاج الهادئ. لمسة مميزة للمكتب والركن المفضل لديك." },
  { id: "c3", name: "شمعة روز إيليجانت", category: "شموع ورد", price: 260, scent: "ورد", size: "متوسط", badge: "هدية جميلة", image: "https://images.unsplash.com/photo-1602523961358-f9f03dd557db?q=80&w=900&auto=format&fit=crop", description: "تصميم أنيق برائحة ورد ناعمة يضيف لمسة رومانسية راقية. اختيار رائع للهدايا والمناسبات." },
  { id: "c4", name: "شمعة بابلز بيج", category: "شموع ديكور", price: 180, scent: "مسك خفيف", size: "صغير", badge: "ترند", image: "https://images.unsplash.com/photo-1635437536607-b8572f443a90?q=80&w=900&auto=format&fit=crop", description: "شمعة بابلز عصرية بتصميم جذاب تناسب الديكور العصري وطاولات التقديم والتصوير." },
  { id: "c5", name: "شمعة عمودية مخططة", category: "شموع ديكور", price: 170, scent: "متاح حسب الاختيار", size: "متوسط", badge: "ديكور شيك", image: "https://images.unsplash.com/photo-1612293905607-b003de9e54fb?q=80&w=900&auto=format&fit=crop", description: "شمعة ديكور بتصميم مخطط أنيق تضيف لمسة فنية لأي مساحة." },
  { id: "c6", name: "شمعة صدفة", category: "شموع ديكور", price: 210, scent: "فانيليا / كراميل", size: "متوسط", badge: "تصميم مميز", image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?q=80&w=900&auto=format&fit=crop", description: "شمعة على شكل صدفة بتفاصيل ناعمة، مثالية كقطعة ديكور أو هدية راقية." },
  { id: "c7", name: "طقم شموع هدية", category: "هدايا", price: 450, scent: "متنوع", size: "طقم", badge: "مناسب للهدايا", image: "https://images.unsplash.com/photo-1543332164-6e82f355badc?q=80&w=900&auto=format&fit=crop", description: "طقم شموع منسق بعناية ليكون هدية جاهزة ومميزة للمناسبات المختلفة." },
  { id: "c8", name: "شمعة برطمان زجاجي", category: "شموع كلاسيك", price: 280, scent: "لافندر", size: "كبير", badge: "استرخاء", image: "https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?q=80&w=900&auto=format&fit=crop", description: "شمعة داخل برطمان زجاجي أنيق برائحة لافندر تساعد على الاسترخاء وتهدئة الأجواء." }
];
let products = [...fallbackProducts];
const STORE = { name: "Unique Candles", whatsapp: "201000000000", currency: "ج.م", facebook: "https://www.facebook.com/share/1EdmsMRbaY/", messenger: "https://m.me/61576298014658" };
let activeCategory = "الكل";
let searchQuery = "";
let sortBy = "featured";
let cart = loadCart();
let activeProduct = null;
const els = {
  grid: document.getElementById("productsGrid"),
  chips: document.getElementById("categoryChips"),
  search: document.getElementById("searchInput"),
  sort: document.getElementById("sortSelect"),
  cartCount: document.getElementById("cartCount"),
  cartItems: document.getElementById("cartItems"),
  cartTotal: document.getElementById("cartTotal"),
  overlay: document.getElementById("overlay"),
  drawer: document.getElementById("cartDrawer"),
  openCart: document.getElementById("openCartBtn"),
  closeCart: document.getElementById("closeCartBtn"),
  modal: document.getElementById("productModal"),
  modalImg: document.getElementById("modalImg"),
  modalCat: document.getElementById("modalCat"),
  modalTitle: document.getElementById("modalTitle"),
  modalDesc: document.getElementById("modalDesc"),
  modalPrice: document.getElementById("modalPrice"),
  modalMeta: document.getElementById("modalMeta"),
  modalAdd: document.getElementById("modalAddBtn"),
  modalWhats: document.getElementById("modalWhatsBtn"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  drawerCheckoutBtn: document.getElementById("drawerCheckoutBtn"),
  name: document.getElementById("custName"),
  phone: document.getElementById("custPhone"),
  address: document.getElementById("custAddress"),
  year: document.getElementById("year")
};
function money(n){ return Number(n||0).toLocaleString("ar-EG") + " " + STORE.currency; }
function escapeHtml(str){ return String(str ?? '').replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;"); }
function getCategories(){ return ["الكل", ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))]; }
function filteredProducts(){
  let list = products.filter(p => {
    const matchCat = activeCategory === "الكل" || p.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const hay = [p.name, p.category, p.scent, p.description, p.badge].join(" ").toLowerCase();
    return matchCat && (!q || hay.includes(q));
  });
  if (sortBy === "price-asc") list.sort((a,b)=>(a.price||0)-(b.price||0));
  if (sortBy === "price-desc") list.sort((a,b)=>(b.price||0)-(a.price||0));
  if (sortBy === "name") list.sort((a,b)=>(a.name||"").localeCompare((b.name||""), "ar"));
  return list;
}
function renderChips(){
  els.chips.innerHTML = getCategories().map(cat => '<button class="chip ' + (cat===activeCategory ? "active":"") + '" data-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>').join("");
  els.chips.querySelectorAll("[data-cat]").forEach(btn => btn.addEventListener("click", () => { activeCategory = btn.dataset.cat; renderChips(); renderProducts(); }));
}
function renderProducts(){
  const list = filteredProducts();
  if (!list.length){ els.grid.innerHTML = '<div class="empty">لا توجد منتجات مطابقة للبحث الحالي.</div>'; return; }
  els.grid.innerHTML = list.map(p => {
    const badge2 = p.scent ? '<span class="badge soft">' + escapeHtml(p.scent) + '</span>' : '';
    return '<article class="card">' +
      '<button class="card-media" onclick="openProduct(\'' + escapeHtml(String(p.id)) + '\')" aria-label="عرض ' + escapeHtml(p.name) + '" style="border:0;padding:0;width:100%;cursor:pointer">' +
        '<img src="' + escapeHtml(p.image || '') + '" alt="' + escapeHtml(p.name) + '" loading="lazy">' +
        '<span class="badge">' + escapeHtml(p.badge || p.category || 'شمعة') + '</span>' + badge2 +
      '</button>' +
      '<div class="card-body">' +
        '<div class="card-cat">' + escapeHtml(p.category || 'Unique Candles') + '</div>' +
        '<h3 class="card-title">' + escapeHtml(p.name) + '</h3>' +
        '<p class="card-desc">' + escapeHtml(p.description || '') + '</p>' +
        '<div class="card-foot">' +
          '<div class="price"><strong>' + money(p.price) + '</strong><span>/ قطعة</span></div>' +
          '<button class="add-btn" type="button" aria-label="إضافة للسلة" onclick="addToCart(\'' + escapeHtml(String(p.id)) + '\', 1)">+</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join("");
}
function openProduct(id){
  const p = products.find(x => String(x.id) === String(id)); if (!p) return; activeProduct = p;
  els.modalImg.src = p.image || ''; els.modalImg.alt = p.name || '';
  els.modalCat.textContent = p.category || ''; els.modalTitle.textContent = p.name || '';
  els.modalDesc.textContent = p.description || ''; els.modalPrice.textContent = money(p.price);
  let meta = ''; if (p.scent) meta += '<span class="pill">الرائحة: ' + escapeHtml(p.scent) + '</span>';
  if (p.size) meta += '<span class="pill">الحجم: ' + escapeHtml(p.size) + '</span>';
  meta += '<span class="pill">Unique Candles</span>'; els.modalMeta.innerHTML = meta;
  els.modal.classList.add("show"); els.modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
}
function closeModal(){ els.modal.classList.remove("show"); els.modal.setAttribute("aria-hidden", "true"); if (!els.drawer.classList.contains("show")) document.body.style.overflow = ""; }
function openCart(){ els.overlay.classList.add("show"); els.drawer.classList.add("show"); els.drawer.setAttribute("aria-hidden","false"); document.body.style.overflow = "hidden"; }
function closeCart(){ els.overlay.classList.remove("show"); els.drawer.classList.remove("show"); els.drawer.setAttribute("aria-hidden","true"); if (!els.modal.classList.contains("show")) document.body.style.overflow = ""; }
function loadCart(){ try { return JSON.parse(localStorage.getItem("uc_cart") || "[]"); } catch { return []; } }
function saveCart(){ localStorage.setItem("uc_cart", JSON.stringify(cart)); }
function addToCart(id, qty){ qty = qty || 1; const p = products.find(x=>String(x.id)===String(id)); if(!p) return; const item = cart.find(x=>String(x.id)===String(id)); if(item) item.qty += qty; else cart.push({id:p.id, name:p.name, price:p.price, image:p.image, qty:qty}); saveCart(); renderCart(); openCart(); }
function updateQty(id, delta){ const item = cart.find(x=>String(x.id)===String(id)); if(!item) return; item.qty += delta; if(item.qty <= 0) cart = cart.filter(x=>String(x.id)!==String(id)); saveCart(); renderCart(); }
function removeItem(id){ cart = cart.filter(x=>String(x.id)!==String(id)); saveCart(); renderCart(); }
function cartTotal(){ return cart.reduce((s,i)=>s + (Number(i.price)||0) * (Number(i.qty)||0), 0); }
function cartCount(){ return cart.reduce((s,i)=>s + (Number(i.qty)||0), 0); }
function renderCart(){
  els.cartCount.textContent = cartCount(); els.cartTotal.textContent = money(cartTotal());
  if(!cart.length){ els.cartItems.innerHTML = '<div class="cart-empty"><div class="big">🕯️</div><div>السلة فارغة حاليًا</div><div style="font-size:12px;margin-top:6px;color:#8a7b72">أضيفي الشموع اللي تعجبك وابدئي الطلب بسهولة.</div></div>'; return; }
  els.cartItems.innerHTML = cart.map(item => '<div class="cart-item">' +
    '<img src="' + escapeHtml(item.image || '') + '" alt="' + escapeHtml(item.name) + '">' +
    '<div style="flex:1;min-width:0">' +
      '<h4>' + escapeHtml(item.name) + '</h4>' +
      '<div class="meta">' + money(item.price) + '</div>' +
      '<div class="row">' +
        '<div class="qty">' +
          '<button type="button" aria-label="تقليل" onclick="updateQty(\'' + escapeHtml(String(item.id)) + '\', -1)">−</button>' +
          '<span>' + item.qty + '</span>' +
          '<button type="button" aria-label="زيادة" onclick="updateQty(\'' + escapeHtml(String(item.id)) + '\', 1)">+</button>' +
        '</div>' +
        '<button class="remove" type="button" onclick="removeItem(\'' + escapeHtml(String(item.id)) + '\')">حذف</button>' +
      '</div></div></div>').join("");
}
function buildOrderMessage(){
  const name = els.name.value.trim(); const phone = els.phone.value.trim(); const address = els.address.value.trim();
  const lines = ["مرحبًا Unique Candles 👋","أرغب في طلب المنتجات التالية:",""];
  if (cart.length){ cart.forEach((item, idx) => { lines.push((idx+1) + '- ' + item.name + ' × ' + item.qty + ' = ' + money(item.price * item.qty)); }); lines.push(""); lines.push('الإجمالي: ' + money(cartTotal())); }
  else { lines.push("- (لم يتم اختيار منتجات بعد، أريد الاستفسار/طلب منتج)"); }
  lines.push(""); if (name) lines.push('الاسم: ' + name); if (phone) lines.push('رقم الموبايل: ' + phone); if (address) lines.push('العنوان/ملاحظات: ' + address);
  lines.push(""); lines.push("من فضلكم أكدوا التوفر والتكلفة والتوصيل."); return lines.join("\n");
}
function checkout(){ window.open('https://wa.me/' + STORE.whatsapp + '?text=' + encodeURIComponent(buildOrderMessage()), '_blank'); }
function orderSingleProduct(p){ const msg = ["مرحبًا Unique Candles 👋","أرغب في طلب هذا المنتج:","",'- ' + p.name,'- السعر: ' + money(p.price),"","من فضلكم أكدوا التوفر والتوصيل."].join('\n'); window.open('https://wa.me/' + STORE.whatsapp + '?text=' + encodeURIComponent(msg), '_blank'); }
function normalizeProduct(row, idx){
  const id = row.id ?? row.product_id ?? row.sku ?? ('p' + (idx+1));
  return {
    id: String(id),
    name: row.name ?? row.title ?? row.product_name ?? 'شمعة',
    category: row.category ?? row.section ?? row.type ?? 'شموع',
    price: Number(row.price ?? row.sale_price ?? row.amount ?? 0),
    scent: row.scent ?? row.fragrance ?? row.smell ?? row.notes ?? '',
    size: row.size ?? row.weight ?? row.variant ?? '',
    badge: row.badge ?? row.tag ?? (row.featured ? 'مميز' : ''),
    image: row.image ?? row.image_url ?? row.img ?? row.photo ?? row.thumbnail ?? '',
    description: row.description ?? row.desc ?? row.details ?? 'شمعة مميزة من Unique Candles.'
  };
}
async function loadFromSupabase(){
  if (!sb) return false;
  try {
    try {
      const { data, error } = await sb.rpc('store_catalog', { p_slug: STORE_SLUG });
      if (!error && data) {
        const rows = Array.isArray(data) ? data : (data.products || data.items || data.data || []);
        if (Array.isArray(rows) && rows.length) {
          products = rows.map(normalizeProduct).filter(p=>p.name);
          if (data.store && data.store.whatsapp) STORE.whatsapp = String(data.store.whatsapp).replace(/[^0-9]/g,'') || STORE.whatsapp;
          if (data.store && data.store.currency) STORE.currency = data.store.currency;
          if (data.store && data.store.name) STORE.name = data.store.name;
          return true;
        }
      }
    } catch(e) {}
    const tables = ['products', 'store_products', 'items'];
    for (const table of tables) {
      const { data, error } = await sb.from(table).select('*').limit(200);
      if (!error && Array.isArray(data) && data.length) { products = data.map(normalizeProduct).filter(p=>p.name); return true; }
    }
    return false;
  } catch (err) { console.warn('Supabase load failed, using fallback products.', err); return false; }
}
els.openCart.addEventListener("click", openCart);
els.closeCart.addEventListener("click", closeCart);
els.overlay.addEventListener("click", () => { closeCart(); closeModal(); });
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
els.modal.addEventListener("click", (e)=>{ if(e.target === els.modal) closeModal(); });
document.addEventListener("keydown", (e)=>{ if(e.key === "Escape"){ closeCart(); closeModal(); } });
els.search.addEventListener("input", (e)=>{ searchQuery = e.target.value; renderProducts(); });
els.sort.addEventListener("change", (e)=>{ sortBy = e.target.value; renderProducts(); });
els.modalAdd.addEventListener("click", ()=>{ if(activeProduct){ addToCart(activeProduct.id,1); closeModal(); } });
els.modalWhats.addEventListener("click", ()=>{ if(activeProduct) orderSingleProduct(activeProduct); });
els.checkoutBtn.addEventListener("click", checkout);
els.drawerCheckoutBtn.addEventListener("click", checkout);
(async function init(){
  document.getElementById("year").textContent = new Date().getFullYear();
  await loadFromSupabase();
  document.getElementById("waContactLink").href = 'https://wa.me/' + STORE.whatsapp;
  document.getElementById("floatingWa").href = 'https://wa.me/' + STORE.whatsapp;
  renderChips(); renderProducts(); renderCart();
})();
window.addToCart = addToCart; window.updateQty = updateQty; window.removeItem = removeItem; window.openProduct = openProduct;

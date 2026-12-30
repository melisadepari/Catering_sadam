/* =========================================
   SADAMÉ CATERING
   Website Menu, Cart & Order System
   (Menu/Paket & Pesanan terhubung ke Supabase)
========================================= */

/* =========================================
   KONFIGURASI & KONSTANTA
========================================= */

const WHATSAPP_NUMBER = "6281234567890";
const CART_STORAGE_KEY = "sadameCart";
const ITEMS_PER_PAGE = 8;
const ORDER_ID_PREFIX = "SDM-";
const STATUS_PENDING = "Menunggu Konfirmasi";
const STATUS_PROCESSING = "Diproses";
const STATUS_SHIPPED = "Dikirim";
const STATUS_COMPLETED = "Selesai";
const STATUS_CANCELLED = "Dibatalkan";
const ORDER_STATUSES = [
  STATUS_PENDING,
  STATUS_PROCESSING,
  STATUS_SHIPPED,
  STATUS_COMPLETED,
  STATUS_CANCELLED
];
const CUSTOMER_TABS = ["beranda", "menu", "keranjang", "bantuan"];
const DEFAULT_MENU_IMAGE =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80";
const STATUS_BADGE_CLASSES = {
  selesai: "status-selesai",
  batal: "status-dibatalkan",
  kirim: "status-dikirim",
  proses: "status-diproses"
};
const CATEGORY_RULES = [
  { key: "Lauk", pattern: /ayam|iga|sapi|rendang|teri|telur/ },
  { key: "Nasi", pattern: /nasi/ },
  { key: "Sayur", pattern: /tumis|sayur|capcay|sop|tahu|tempe/ },
  { key: "Sambal", pattern: /sambal/ },
  { key: "Minuman", pattern: /es|teh|jeruk|kopi|minum/ },
  { key: "Dessert", pattern: /pisang|buah|puding|dessert/ }
];

const SUPABASE_URL = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) || "";
const SUPABASE_ANON_KEY = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.anonKey) || "";
const supabaseClient =
  window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

/* =========================================
   DATA MENU (fallback/default)
========================================= */

let menuData = [
  {
    id: 1,
    name: "Nasi Ayam Bumbu",
    category: "Nasi Kotak",
    price: 25000,
    description: "Nasi dengan ayam bumbu pilihan dan pelengkap.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    favorite: true
  },
  {
    id: 2,
    name: "Nasi Box Nusantara",
    category: "Nasi Kotak",
    price: 30000,
    description: "Paket nasi lengkap dengan cita rasa nusantara.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    favorite: true
  },
  {
    id: 3,
    name: "Risol Mayo",
    category: "Cemilan",
    price: 15000,
    description: "Risol gurih dengan isian mayo yang creamy.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
    favorite: true
  },
  {
    id: 4,
    name: "Mie Ayam",
    category: "Aneka Mie",
    price: 18000,
    description: "Mie ayam dengan topping ayam gurih.",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    favorite: true
  },
  {
    id: 5,
    name: "Nasi Kotak Spesial",
    category: "Nasi Kotak",
    price: 25000,
    description: "Nasi kotak praktis dengan lauk pilihan.",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
    favorite: false
  },
  {
    id: 6,
    name: "Rice Bowl Ayam",
    category: "Rice Bowl",
    price: 22000,
    description: "Rice bowl ayam lezat dengan saus spesial.",
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
    favorite: false
  },
  {
    id: 7,
    name: "Tumpeng Mini",
    category: "Tumpeng",
    price: 35000,
    description: "Tumpeng mini untuk acara dan momen spesial.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    favorite: false
  },
  {
    id: 8,
    name: "Nasi Bungkus",
    category: "Nasi Bungkus",
    price: 15000,
    description: "Nasi bungkus sederhana dengan lauk pilihan.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    favorite: false
  },
  {
    id: 9,
    name: "Es Teh",
    category: "Es Teh",
    price: 5000,
    description: "Minuman teh manis segar.",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
    favorite: false
  },
  {
    id: 10,
    name: "Temu Lawak",
    category: "Temu Lawak",
    price: 8000,
    description: "Minuman tradisional dengan cita rasa khas.",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80",
    favorite: false
  }
];

/* =========================================
   DATA PAKET CATERING (fallback/default)
========================================= */

let packageData = [
  {
    id: 101,
    name: "Paket Hemat",
    label: "SIMPLE & PRAKTIS",
    price: 25000,
    description: "Paket praktis untuk kebutuhan harian.",
    features: ["Nasi putih", "Satu lauk utama", "Sayuran", "Sambal atau kerupuk"],
    featured: false
  },
  {
    id: 102,
    name: "Paket Premium",
    label: "PALING POPULER",
    price: 45000,
    description: "Pilihan lengkap untuk acara istimewa.",
    features: ["Nasi putih", "Dua pilihan lauk", "Sayuran dan pelengkap", "Buah atau dessert"],
    featured: true
  },
  {
    id: 103,
    name: "Paket Spesial",
    label: "SPECIAL OCCASION",
    price: 60000,
    description: "Sajian spesial untuk momen berharga.",
    features: ["Nasi putih", "Dua lauk premium", "Sayuran dan pelengkap", "Dessert spesial"],
    featured: false
  }
];

/* =========================================
   STATE WEBSITE
========================================= */

function readCartFromStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.warn("Gagal membaca keranjang dari localStorage:", error);
    return [];
  }
}

let cart = readCartFromStorage();
let selectedCategory = "Semua";
let searchKeyword = "";
let showAll = false;
let activeCustomerTab = "beranda";
let activeAdminTab = "penghasilan";
let incomePeriod = "all";
let adminStatusFilter = "Semua";
let pendingDeleteAction = null;
let lastOrder = null;
let adminOrders = [];
let adminSession = null;

/* =========================================
   HELPER UMUM
========================================= */

function escapeHtml(value) {
  return String(value === null || value === undefined ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(price);
}

function shortRp(value) {
  const amount = Number(value) || 0;
  if (amount >= 1000000) {
    return "Rp" + (amount / 1000000).toFixed(amount % 1000000 === 0 ? 0 : 1) + "jt";
  }
  if (amount >= 1000) {
    return "Rp" + Math.round(amount / 1000) + "rb";
  }
  return "Rp" + amount;
}

function getInputValue(id) {
  const element = document.getElementById(id);
  return element ? element.value : "";
}

function setElementText(id, text) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = text;
  }
}

function setInputValue(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.value = value;
  }
}

function resetForm(id) {
  const form = document.getElementById(id);
  if (form) {
    form.reset();
  }
}

function getSupabaseError() {
  return supabaseClient ? "" : "Supabase belum dikonfigurasi.";
}

/* =========================================
   MODAL & NOTIFIKASI (memakai style existing)
========================================= */

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) {
    return;
  }
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) {
    return;
  }
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal-overlay.show")) {
    document.body.style.overflow = "";
  }
}

function closeAllModals() {
  document.querySelectorAll(".modal-overlay.show").forEach((modal) => closeModal(modal.id));
}

function getNotifyElements(isSuccess) {
  const prefix = isSuccess ? "success" : "error";
  return {
    modalId: prefix + "Modal",
    title: document.getElementById(prefix + "ModalTitle"),
    message: document.getElementById(prefix + "ModalMessage"),
    okBtn: document.getElementById(prefix + "ModalOkBtn")
  };
}

function showNotify(type, title, message, onClose) {
  const isSuccess = type === "success";
  const elements = getNotifyElements(isSuccess);
  if (!elements.okBtn) {
    return;
  }
  elements.title.textContent = title || (isSuccess ? "Berhasil" : "Gagal");
  elements.message.textContent = message || "";
  elements.okBtn.onclick = () => {
    closeModal(elements.modalId);
    if (typeof onClose === "function") {
      onClose();
    }
  };
  openModal(elements.modalId);
}

function resolveConfirmOptions(options) {
  return {
    title: options.title || "Konfirmasi Hapus",
    message: options.message || "Tindakan ini tidak dapat dibatalkan.",
    okText: options.okText || "Ya, Hapus",
    onConfirm: options.onConfirm || null
  };
}

function showConfirm(options) {
  const okBtn = document.getElementById("confirmDeleteBtn");
  if (!okBtn) {
    return;
  }
  const config = resolveConfirmOptions(options);
  setElementText("confirmDeleteTitle", config.title);
  setElementText("confirmDeleteMessage", config.message);
  okBtn.textContent = config.okText;
  pendingDeleteAction = config.onConfirm;
  openModal("confirmDeleteModal");
}

/* =========================================
   SUPABASE: LOAD KATALOG
========================================= */

function mapDbMenu(item) {
  return {
    id: Number(item.id),
    name: item.name,
    category: item.category,
    price: Number(item.price),
    description: item.description || "",
    image: item.image || "",
    favorite: Boolean(item.favorite)
  };
}

function mapDbPackage(item) {
  return {
    id: Number(item.id),
    name: item.name,
    label: item.label || "",
    price: Number(item.price),
    description: item.description || "",
    features: Array.isArray(item.features) ? item.features : [],
    featured: Boolean(item.featured)
  };
}

async function loadMenusFromSupabase() {
  if (!supabaseClient) {
    return false;
  }
  const { data, error } = await supabaseClient
    .from("menus")
    .select("id, name, category, price, description, image, favorite")
    .order("id", { ascending: true });
  if (error || !Array.isArray(data) || data.length === 0) {
    console.warn("Gagal memuat menu dari Supabase, memakai data lokal.", error);
    return false;
  }
  menuData = data.map(mapDbMenu);
  return true;
}

async function loadPackagesFromSupabase() {
  if (!supabaseClient) {
    return false;
  }
  const { data, error } = await supabaseClient
    .from("packages")
    .select("id, name, label, price, description, features, featured")
    .order("id", { ascending: true });
  if (error || !Array.isArray(data) || data.length === 0) {
    console.warn("Gagal memuat paket dari Supabase, memakai data lokal.", error);
    return false;
  }
  packageData = data.map(mapDbPackage);
  return true;
}

/* =========================================
   RENDER KATALOG (satu sumber createMenuCard)
========================================= */

function createMenuCard(menu) {
  return `
        <article class="menu-card">
            <img
                src="${menu.image}"
                alt="${menu.name}"
                loading="lazy"
            >
            <div class="menu-card-content">
                <h3>${menu.name}</h3>
                <p>${menu.description}</p>
                <div class="price">
                    ${formatPrice(menu.price)}
                </div>
                <button
                    class="button button-primary add-cart-button"
                    data-id="${menu.id}"
                >
                    + Tambah
                </button>
            </div>
        </article>
    `;
}

function renderFavoriteMenu() {
  const container = document.getElementById("favoriteMenuGrid");
  if (!container) {
    return;
  }
  container.innerHTML = menuData
    .filter((menu) => menu.favorite)
    .map((menu) => createMenuCard(menu))
    .join("");
}

function filterMenu() {
  return menuData.filter((menu) => {
    const matchesCategory = selectedCategory === "Semua" || menu.category === selectedCategory;
    const matchesSearch =
      menu.name.toLowerCase().includes(searchKeyword) ||
      menu.category.toLowerCase().includes(searchKeyword) ||
      menu.description.toLowerCase().includes(searchKeyword);
    return matchesCategory && matchesSearch;
  });
}

function updateShowAllButton(filteredCount) {
  const button = document.getElementById("showAllMenu");
  if (!button) {
    return;
  }
  button.style.display = filteredCount > ITEMS_PER_PAGE ? "flex" : "none";
  button.textContent = showAll ? "Tampilkan Lebih Sedikit" : "Lihat Semua Menu";
}

function renderCatalog() {
  const container = document.getElementById("menuGrid");
  if (!container) {
    return;
  }
  const filteredMenu = filterMenu();
  const displayedMenu = showAll ? filteredMenu : filteredMenu.slice(0, ITEMS_PER_PAGE);
  if (displayedMenu.length === 0) {
    container.innerHTML = `
            <p class="empty-menu">
                Menu tidak ditemukan. Coba kata kunci lain.
            </p>
        `;
  } else {
    container.innerHTML = displayedMenu.map((menu) => createMenuCard(menu)).join("");
  }
  updateShowAllButton(filteredMenu.length);
}

function renderCategories() {
  const container = document.getElementById("categoryList");
  if (!container) {
    return;
  }
  const categories = ["Semua", ...new Set(menuData.map((menu) => menu.category))];
  container.innerHTML = categories
    .map(
      (category) => `
        <button
            class="${selectedCategory === category ? "active" : ""}"
            data-category="${category}"
        >
            ${category}
        </button>
    `
    )
    .join("");
}

function fillOrderPackageSelect() {
  const select = document.getElementById("orderPackage");
  if (!select) {
    return;
  }
  select.innerHTML = packageData
    .map((pkg) => `<option value="${pkg.id}">${escapeHtml(pkg.name)}</option>`)
    .join("");
}

function renderPackages() {
  const container = document.getElementById("packagesGrid");
  if (!container) {
    return;
  }
  container.innerHTML = packageData
    .map(
      (pkg) => `
        <article class="package-card ${pkg.featured ? "featured" : ""}">
            <span class="eyebrow">
                ${pkg.label}
            </span>
            <h3>${pkg.name}</h3>
            <p>${pkg.description}</p>
            <div class="price">
                ${formatPrice(pkg.price)}
                <small>/ porsi</small>
            </div>
            <ul>
                ${pkg.features
                  .map(
                    (feature) => `
                    <li>✓ ${feature}</li>
                `
                  )
                  .join("")}
            </ul>
            <button
                class="button ${pkg.featured ? "button-primary" : "button-dark"} add-package-button"
                data-id="${pkg.id}"
            >
                Pilih Paket
            </button>
        </article>
    `
    )
    .join("");
  fillOrderPackageSelect();
}

function refreshCustomerCatalog() {
  renderFavoriteMenu();
  renderCategories();
  renderCatalog();
  renderPackages();
}

/* =========================================
   KERANJANG
========================================= */

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function calculateTotal(items = cart) {
  return items.reduce((total, item) => total + Number(item.price) * Number(item.quantity), 0);
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) {
    return;
  }
  const count = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  badge.textContent = String(count);
  badge.style.display = count > 0 ? "inline-flex" : "none";
}

function updateAdminOrderBadge() {
  const badge = document.getElementById("adminOrderBadge");
  if (!badge) {
    return;
  }
  const count = adminOrders.length;
  badge.textContent = String(count);
  badge.style.display = count > 0 ? "inline-flex" : "none";
}

function addItemToCart(entry, type) {
  const existing = cart.find((item) => item.id === entry.id && item.type === type);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: entry.id,
      name: entry.name,
      price: entry.price,
      image: entry.image || "",
      quantity: 1,
      type
    });
  }
  saveCart();
  renderCart();
}

function addToCart(id) {
  const menu = menuData.find((item) => item.id === id);
  if (!menu) {
    return;
  }
  addItemToCart(menu, "menu");
  showNotify("success", "Berhasil", `${menu.name} berhasil ditambahkan ke keranjang!`);
}

function addPackageToCart(id) {
  const pkg = packageData.find((item) => item.id === id);
  if (!pkg) {
    return;
  }
  addItemToCart(pkg, "package");
  showNotify("success", "Berhasil", `${pkg.name} berhasil ditambahkan ke keranjang!`);
}

function createCartQuantityControls(item) {
  return `
                <div class="cart-quantity">
                    <button
                        class="quantity-button"
                        data-id="${item.id}"
                        data-action="minus"
                        data-type="${item.type}"
                    >
                        −
                    </button>
                    <span>${item.quantity}</span>
                    <button
                        class="quantity-button"
                        data-id="${item.id}"
                        data-action="plus"
                        data-type="${item.type}"
                    >
                        +
                    </button>
                    <button
                        class="remove-cart-button"
                        data-id="${item.id}"
                        data-type="${item.type}"
                    >
                        Hapus
                    </button>
                </div>
    `;
}

function createCartItemCard(item) {
  return `
        <article class="cart-item">
            ${
              item.image
                ? `
                <img src="${item.image}" alt="${item.name}">
            `
                : ""
            }
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>${formatPrice(item.price)} / porsi</p>${createCartQuantityControls(item)}
            </div>
            <strong>
                ${formatPrice(item.price * item.quantity)}
            </strong>
        </article>
    `;
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const totalElement = document.getElementById("cartTotal");
  if (!container || !totalElement) {
    return;
  }
  if (cart.length === 0) {
    container.innerHTML = `
            <div class="empty-cart">
                <p>Keranjangmu masih kosong.</p>
                <a href="#menu" class="button button-dark">
                    Pilih Menu
                </a>
            </div>
        `;
    totalElement.textContent = formatPrice(0);
  } else {
    container.innerHTML = cart.map((item) => createCartItemCard(item)).join("");
    totalElement.textContent = formatPrice(calculateTotal(cart));
  }
  setElementText("cartSubtotal", formatPrice(calculateTotal(cart)));
  updateCartBadge();
}

function updateCartQuantity(id, action, type) {
  const item = cart.find((entry) => entry.id === id && entry.type === type);
  if (!item) {
    return;
  }
  if (action === "plus") {
    item.quantity += 1;
  }
  if (action === "minus") {
    item.quantity -= 1;
  }
  if (item.quantity <= 0) {
    cart = cart.filter((entry) => !(entry.id === id && entry.type === type));
  }
  saveCart();
  renderCart();
}

function removeCartItem(id, type) {
  cart = cart.filter((entry) => !(entry.id === id && entry.type === type));
  saveCart();
  renderCart();
}

function checkout() {
  if (cart.length === 0) {
    showNotify(
      "error",
      "Keranjang Kosong",
      "Keranjangmu masih kosong. Silakan pilih menu terlebih dahulu."
    );
    return;
  }
  switchCustomerTab("keranjang", { preserveScroll: true });
  const orderSection = document.getElementById("order");
  if (orderSection) {
    orderSection.scrollIntoView({ behavior: "smooth" });
  }
  setTimeout(() => {
    const target = document.getElementById("order");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 120);
}

/* =========================================
   CHECKOUT: FORM, SUPABASE RPC, WHATSAPP
========================================= */

function readOrderForm() {
  return {
    customerName: getInputValue("customerName").trim(),
    customerPhone: getInputValue("customerPhone").trim(),
    customerAddress: getInputValue("customerAddress").trim(),
    orderDate: getInputValue("orderDate").trim(),
    orderTime: getInputValue("orderTime").trim(),
    orderNotes: getInputValue("orderNotes").trim()
  };
}

function validateOrder(formData) {
  if (!formData.customerName) {
    return "Nama pemesan wajib diisi.";
  }
  if (!formData.customerPhone) {
    return "Nomor WhatsApp wajib diisi.";
  }
  if (!formData.customerAddress) {
    return "Alamat pengantaran wajib diisi.";
  }
  if (!formData.orderDate) {
    return "Tanggal acara wajib diisi.";
  }
  return "";
}

function buildOrder(formData) {
  return {
    orderId: ORDER_ID_PREFIX + Date.now(),
    customerName: formData.customerName,
    customerPhone: formData.customerPhone,
    customerAddress: formData.customerAddress,
    orderDate: formData.orderDate,
    orderTime: formData.orderTime,
    orderNotes: formData.orderNotes,
    items: cart.map((item) => Object.assign({}, item)),
    total: calculateTotal(cart),
    status: STATUS_PENDING,
    createdAt: new Date().toISOString()
  };
}

function buildOrderRpcPayload(order) {
  return {
    p_order_number: order.orderId,
    p_customer_name: order.customerName,
    p_customer_phone: order.customerPhone,
    p_customer_address: order.customerAddress,
    p_order_date: order.orderDate,
    p_order_notes: order.orderNotes || null,
    p_total: order.total,
    p_items: order.items.map((item) => ({
      id: item.id,
      name: item.name,
      type: item.type,
      price: item.price,
      quantity: item.quantity
    }))
  };
}

function buildLegacyOrderRow(order) {
  return {
    order_number: order.orderId,
    customer_name: order.customerName,
    customer_phone: order.customerPhone,
    customer_address: order.customerAddress,
    order_date: order.orderDate,
    order_notes: order.orderNotes || null,
    total: order.total,
    status: STATUS_PENDING
  };
}

function buildLegacyOrderItems(order, orderId) {
  return order.items.map((item) => ({
    order_id: orderId,
    item_id: item.id,
    item_name: item.name,
    item_type: item.type,
    price: item.price,
    quantity: item.quantity,
    subtotal: item.price * item.quantity
  }));
}

async function saveOrderLegacy(order) {
  const orderResult = await supabaseClient
    .from("orders")
    .insert([buildLegacyOrderRow(order)])
    .select("id")
    .single();
  if (orderResult.error || !orderResult.data) {
    const message = orderResult.error ? orderResult.error.message : "Gagal menyimpan pesanan.";
    return { success: false, reason: message };
  }
  const items = buildLegacyOrderItems(order, orderResult.data.id);
  const itemResult = await supabaseClient.from("order_items").insert(items);
  if (itemResult.error) {
    return { success: false, reason: itemResult.error.message };
  }
  return { success: true };
}

function isMissingRpcError(error) {
  return Boolean(
    error && (error.code === "PGRST202" || error.message || "").includes("create_sadame_order")
  );
}

function saveOrderError(error) {
  return { success: false, reason: error.message || "Gagal menyimpan pesanan." };
}

async function saveOrderToSupabase(order) {
  const configError = getSupabaseError();
  if (configError) {
    return { success: false, reason: configError };
  }
  try {
    const { error } = await supabaseClient.rpc("create_sadame_order", buildOrderRpcPayload(order));
    if (!error) {
      return { success: true };
    }
    return isMissingRpcError(error) ? saveOrderLegacy(order) : saveOrderError(error);
  } catch (error) {
    return saveOrderError(error);
  }
}

function buildWhatsAppMessage(order) {
  const itemsText = order.items
    .map((item) => `- ${item.name}\n  ${item.quantity} porsi x ${formatPrice(item.price)}\n`)
    .join("");
  return `
Halo SADAMÉ Catering, saya ingin melakukan pemesanan.

Nomor Pesanan: ${order.orderId}

Nama: ${order.customerName}

Nomor HP: ${order.customerPhone}

Alamat: ${order.customerAddress}

Tanggal Pesanan: ${order.orderDate}

Detail Pesanan:
${itemsText}
Total: ${formatPrice(order.total)}

Catatan:
${order.orderNotes || "-"}

Mohon konfirmasi pesanan saya. Terima kasih.
`;
}

function buildWhatsAppUrl(order) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(order))}`;
}

function openWhatsAppOrder(order = lastOrder) {
  if (!order) {
    return;
  }
  window.open(buildWhatsAppUrl(order), "_blank", "noopener");
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function showOrderSummary(order) {
  lastOrder = order;
  const section = document.getElementById("orderSuccess");
  const detail = document.getElementById("successOrderDetail");
  if (!section || !detail) {
    return;
  }
  switchCustomerTab("beranda", { preserveScroll: true });
  detail.innerHTML = `
        <div class="success-order-detail">
            <p>
                <strong>Nomor Pesanan:</strong>
                ${escapeHtml(order.orderId)}
            </p>
            <p>
                <strong>Nama:</strong>
                ${escapeHtml(order.customerName)}
            </p>
            <p>
                <strong>Tanggal:</strong>
                ${escapeHtml(order.orderDate)}
            </p>
            <p>
                <strong>Total:</strong>
                ${formatPrice(order.total)}
            </p>
        </div>
    `;
  const whatsappBtn = document.getElementById("successWhatsAppBtn");
  if (whatsappBtn) {
    whatsappBtn.href = buildWhatsAppUrl(order);
  }
  section.style.display = "block";
  section.scrollIntoView({ behavior: "smooth" });
}

async function submitOrder(event) {
  event.preventDefault();
  if (cart.length === 0) {
    showNotify("error", "Keranjang Kosong", "Keranjangmu masih kosong.");
    return;
  }
  const formData = readOrderForm();
  const validationError = validateOrder(formData);
  if (validationError) {
    showNotify("error", "Data Belum Lengkap", validationError);
    return;
  }
  const order = buildOrder(formData);
  const dbResult = await saveOrderToSupabase(order);
  if (!dbResult.success) {
    showNotify(
      "error",
      "Penyimpanan Database Gagal",
      "Pesanan tetap bisa dikirim ke WhatsApp, namun belum tersimpan di database. " +
        dbResult.reason
    );
  }
  clearCart();
  showOrderSummary(order);
  openWhatsAppOrder(order);
}

function setupCustomerService() {
  const button = document.getElementById("customerServiceButton");
  if (!button) {
    return;
  }
  const message = "Halo SADAMÉ Catering, saya ingin bertanya mengenai menu dan paket catering.";
  button.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* =========================================
   NAVIGASI PELANGGAN (4 tab, tanpa Pesanan)
========================================= */

function applyWorkspaceVisibility(isAdmin) {
  const pairs = [
    ["customerWorkspace", "adminWorkspace"],
    ["customerHeader", "adminHeader"],
    ["customerBottomNav", "adminBottomNav"]
  ];
  pairs.forEach(([customerId, adminId]) => {
    const customerEl = document.getElementById(customerId);
    const adminEl = document.getElementById(adminId);
    if (customerEl) {
      customerEl.classList.toggle("hidden", isAdmin);
    }
    if (adminEl) {
      adminEl.classList.toggle("hidden", !isAdmin);
    }
  });
}

function hideCustomerConfirmation() {
  const success = document.getElementById("orderSuccess");
  if (success) {
    success.style.display = "none";
  }
}

function switchCustomerTab(tabName, opts) {
  const tab = CUSTOMER_TABS.includes(tabName) ? tabName : "beranda";
  activeCustomerTab = tab;
  applyWorkspaceVisibility(false);
  hideCustomerConfirmation();
  document.querySelectorAll(".tab-page").forEach((page) => {
    page.classList.toggle("active", page.id === "tab-" + tab);
  });
  document.querySelectorAll("#customerBottomNav .bottom-nav-item[data-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tab);
  });
  if (tab === "keranjang") {
    renderCart();
  }
  if (!opts || !opts.preserveScroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function toggleFaq(button) {
  const item = button.closest(".faq-item");
  if (!item) {
    return;
  }
  const wasOpen = item.classList.contains("open");
  document.querySelectorAll(".faq-item").forEach((entry) => {
    entry.classList.remove("open");
    const icon = entry.querySelector(".faq-icon");
    if (icon) {
      icon.textContent = "+";
    }
  });
  if (!wasOpen) {
    item.classList.add("open");
    const icon = item.querySelector(".faq-icon");
    if (icon) {
      icon.textContent = "\u2212";
    }
  }
}

/* =========================================
   ADMIN AUTH (Supabase Auth)
========================================= */

function getEmailName(email) {
  return email ? email.split("@")[0] : "Admin";
}

function getAdminName(session) {
  const user = session && session.user ? session.user : {};
  const metadata = user.user_metadata || {};
  return metadata.name || getEmailName(user.email);
}

function setAdminSession(session) {
  adminSession = session || null;
  setElementText("adminGreetingName", adminSession ? getAdminName(adminSession) : "Admin Sadame");
}

async function restoreAdminSession() {
  if (!supabaseClient) {
    return;
  }
  const { data } = await supabaseClient.auth.getSession();
  setAdminSession(data && data.session ? data.session : null);
}

async function openAdminAuthModal(tab) {
  if (supabaseClient) {
    const { data } = await supabaseClient.auth.getSession();
    if (data && data.session) {
      setAdminSession(data.session);
      await setWorkspaceMode("admin");
      showNotify(
        "success",
        "Mode Admin Aktif",
        "Anda masuk sebagai " + getAdminName(data.session) + "."
      );
      return;
    }
  }
  switchAdminAuthTab(tab || "login");
  openModal("adminAuthModal");
}

function switchAdminAuthTab(tab) {
  const panels = {
    login: "adminAuthLogin",
    register: "adminAuthRegister",
    forgot: "adminAuthForgot"
  };
  Object.keys(panels).forEach((key) => {
    const panel = document.getElementById(panels[key]);
    if (panel) {
      panel.classList.toggle("hidden", key !== tab);
    }
  });
}

function fillDemoAdmin() {
  const email = document.getElementById("adminLoginEmail");
  if (email) {
    email.focus();
  }
  showNotify(
    "error",
    "Akun Admin",
    "Buat akun admin melalui Supabase Authentication > Users, lalu login di sini."
  );
}

function getLoginError(email, password) {
  if (!email || !password) {
    return "Email dan password wajib diisi.";
  }
  return getSupabaseError();
}

async function handleAdminLogin(event) {
  event.preventDefault();
  const email = getInputValue("adminLoginEmail").trim().toLowerCase();
  const password = getInputValue("adminLoginPassword");
  const validationError = getLoginError(email, password);
  if (validationError) {
    showNotify("error", "Login Gagal", validationError);
    return;
  }
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error || !data.session) {
    showNotify("error", "Login Gagal", error ? error.message : "Email atau password tidak sesuai.");
    return;
  }
  setAdminSession(data.session);
  closeModal("adminAuthModal");
  resetForm("adminLoginForm");
  await setWorkspaceMode("admin");
  showNotify(
    "success",
    "Login Berhasil",
    "Selamat datang, " + getAdminName(data.session) + ". Mode admin aktif."
  );
}

function getRegisterError(name, email, password) {
  if (!name || !email || !password) {
    return "Semua field pendaftaran wajib diisi.";
  }
  return password.length < 6 ? "Password minimal 6 karakter." : "";
}

async function handleAdminRegister(event) {
  event.preventDefault();
  const name = getInputValue("adminRegName").trim();
  const email = getInputValue("adminRegEmail").trim().toLowerCase();
  const password = getInputValue("adminRegPassword").trim();
  const errorText = getRegisterError(name, email, password) || getSupabaseError();
  if (errorText) {
    showNotify("error", "Pendaftaran Gagal", errorText);
    return;
  }
  const { error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: { data: { name } }
  });
  if (error) {
    showNotify("error", "Pendaftaran Gagal", error.message);
    return;
  }
  resetForm("adminRegisterForm");
  switchAdminAuthTab("login");
  setInputValue("adminLoginEmail", email);
  showNotify("success", "Akun Admin Dibuat", "Verifikasi email jika diperlukan, lalu login.");
}

async function handleAdminForgot(event) {
  event.preventDefault();
  const email = getInputValue("adminForgotEmail").trim().toLowerCase();
  const errorText = email ? getSupabaseError() : "Masukkan email admin yang terdaftar.";
  if (errorText) {
    showNotify("error", "Reset Gagal", errorText);
    return;
  }
  const { error } = await supabaseClient.auth.resetPasswordForEmail(email);
  if (error) {
    showNotify("error", "Reset Gagal", error.message);
    return;
  }
  resetForm("adminForgotForm");
  switchAdminAuthTab("login");
  showNotify("success", "Instruksi Terkirim", "Link reset password dikirim ke " + email + ".");
}

async function performAdminLogout() {
  if (supabaseClient) {
    await supabaseClient.auth.signOut();
  }
  setAdminSession(null);
  adminOrders = [];
  await setWorkspaceMode("customer");
  showNotify(
    "success",
    "Logout Berhasil",
    "Mode admin ditutup. Anda kembali ke tampilan pelanggan."
  );
}

function handleAdminLogout() {
  showConfirm({
    title: "Logout Admin?",
    message: "Anda akan keluar dari mode admin dan kembali ke tampilan pelanggan.",
    okText: "Ya, Logout",
    onConfirm: performAdminLogout
  });
}

/* =========================================
   ADMIN TAB & DATA PESANAN (Supabase)
========================================= */

async function setWorkspaceMode(mode) {
  const isAdmin = mode === "admin";
  applyWorkspaceVisibility(isAdmin);
  if (isAdmin) {
    await loadAdminOrders();
    switchAdminTab(activeAdminTab || "penghasilan", { preserveScroll: true });
    renderAdminDashboard();
    renderAdminOrders();
    renderAdminMenu();
  } else {
    switchCustomerTab(activeCustomerTab || "beranda", { preserveScroll: true });
  }
}

function refreshAdminTab() {
  if (activeAdminTab === "penghasilan") {
    renderAdminDashboard();
  } else if (activeAdminTab === "history") {
    renderAdminOrders();
  } else if (activeAdminTab === "menu") {
    renderAdminMenu();
  }
}

function switchAdminTab(tabName, opts) {
  activeAdminTab = tabName || "penghasilan";
  applyWorkspaceVisibility(true);
  hideCustomerConfirmation();
  closeAllModals();
  document.querySelectorAll(".admin-page").forEach((page) => {
    const id = page.id || "";
    const match = id === "admin-page-" + activeAdminTab || id === "admin-tab-" + activeAdminTab;
    page.classList.toggle("active", match);
  });
  document.querySelectorAll("#adminBottomNav .bottom-nav-item[data-admin-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-admin-tab") === activeAdminTab);
  });
  refreshAdminTab();
  if (!opts || !opts.preserveScroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function mapDbOrder(row) {
  const items = Array.isArray(row.order_items)
    ? row.order_items.map((item) => ({
        id: item.item_id,
        name: item.item_name,
        type: item.item_type,
        price: Number(item.price),
        quantity: Number(item.quantity)
      }))
    : [];
  return {
    orderId: row.order_number,
    customerName: row.customer_name,
    customerPhone: row.customer_phone,
    customerAddress: row.customer_address,
    orderDate: row.order_date,
    orderTime: "",
    orderNotes: row.order_notes || "",
    total: Number(row.total),
    status: row.status || STATUS_PENDING,
    items,
    createdAt: row.created_at
  };
}

async function loadAdminOrders() {
  if (!supabaseClient) {
    adminOrders = [];
    return;
  }
  const { data, error } = await supabaseClient
    .from("orders")
    .select(
      "id, order_number, customer_name, customer_phone, customer_address, order_date, order_notes, total, status, created_at, order_items(id, item_id, item_name, item_type, price, quantity, subtotal)"
    )
    .order("created_at", { ascending: true });
  if (error || !Array.isArray(data)) {
    console.warn("Gagal memuat pesanan admin:", error);
    adminOrders = [];
    return;
  }
  adminOrders = data.map(mapDbOrder);
}

/* =========================================
   ADMIN: HELPER TANGGAL & STATUS
========================================= */

function parseCreatedAt(value) {
  const created = new Date(value);
  return isNaN(created) ? null : created;
}

function orderDateObj(order) {
  const date = order.orderDate;
  if (date && /^\d{4}-\d{2}-\d{2}/.test(String(date))) {
    return new Date(date + "T00:00:00");
  }
  return order.createdAt ? parseCreatedAt(order.createdAt) : null;
}

function isSameDay(first, second) {
  return (
    first &&
    second &&
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

function isInCurrentWeek(date) {
  if (!date) {
    return false;
  }
  const now = new Date();
  const day = (now.getDay() + 6) % 7;
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7);
  return date >= start && date < end;
}

function isInCurrentMonth(date) {
  if (!date) {
    return false;
  }
  const now = new Date();
  return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
}

function statusBadgeClass(status) {
  const text = String(status || "").toLowerCase();
  const keys = Object.keys(STATUS_BADGE_CLASSES);
  for (const key of keys) {
    if (text.indexOf(key) >= 0) {
      return STATUS_BADGE_CLASSES[key];
    }
  }
  return "status-menunggu";
}

function isCompletedStatus(status) {
  return (status || "").toLowerCase().indexOf("selesai") >= 0;
}

function isOngoingStatus(status) {
  const text = (status || "").toLowerCase();
  return text.indexOf("batal") < 0 && text.indexOf("selesai") < 0;
}

function matchesPeriod(date) {
  if (incomePeriod === "today") {
    return isSameDay(date, new Date());
  }
  if (incomePeriod === "week") {
    return isInCurrentWeek(date);
  }
  return isInCurrentMonth(date);
}

function getFilteredOrdersByPeriod() {
  return adminOrders.filter((order) => {
    if (incomePeriod === "all") {
      return true;
    }
    const date = orderDateObj(order);
    return date ? matchesPeriod(date) : false;
  });
}

function setIncomePeriod(period) {
  incomePeriod = period || "all";
  document.querySelectorAll(".period-btn[data-period]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-period") === incomePeriod);
  });
  renderAdminDashboard();
}

/* =========================================
   ADMIN: DASHBOARD PENGHASILAN
========================================= */

function sumOrderTotals(orders) {
  return orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
}

function setDashboardKpis(orders, all) {
  const totalIncome = sumOrderTotals(orders);
  const completed = orders.filter((order) => isCompletedStatus(order.status));
  const ongoing = orders.filter((order) => isOngoingStatus(order.status));
  const avg = orders.length ? Math.round(totalIncome / orders.length) : 0;
  setElementText("kpiTotalIncome", formatPrice(totalIncome));
  setElementText("kpiTotalOrders", String(orders.length) + " pesanan");
  setElementText("kpiCompletedIncome", formatPrice(sumOrderTotals(completed)));
  setElementText("kpiCompletedCount", String(completed.length) + " pesanan selesai");
  setElementText("kpiOngoingIncome", formatPrice(sumOrderTotals(ongoing)));
  setElementText("kpiOngoingCount", String(ongoing.length) + " pesanan berjalan");
  setElementText("kpiAvgOrder", "Rata-rata: " + formatPrice(avg));
  const monthCount = all.filter((order) => isInCurrentMonth(orderDateObj(order))).length;
  setElementText("kpiMonthCount", String(monthCount) + " pesanan bulan ini");
}

function renderAdminDashboard() {
  const orders = getFilteredOrdersByPeriod();
  setDashboardKpis(orders, adminOrders);
  renderWeeklyIncomeChart(adminOrders);
  renderCategoryBreakdown(orders.length ? orders : adminOrders);
  renderIncomeReport(orders);
  renderRecentAdminOrders(adminOrders);
  updateAdminOrderBadge();
}

function createChartColumn(value, index, max, labels) {
  const height = Math.max(6, Math.round((value / max) * 180));
  return (
    '<div class="chart-col">' +
    '<div class="chart-bar-wrap"><div class="chart-bar" style="height:' +
    height +
    'px" title="' +
    escapeHtml(formatPrice(value)) +
    '"></div></div>' +
    '<div class="chart-label">' +
    labels[index] +
    "</div>" +
    '<div class="chart-value">' +
    escapeHtml(shortRp(value)) +
    "</div></div>"
  );
}

function renderWeeklyIncomeChart(orders) {
  const chart = document.getElementById("weeklyIncomeChart");
  if (!chart) {
    return;
  }
  const labels = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const now = new Date();
  const day = (now.getDay() + 6) % 7;
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);
  const totals = [0, 0, 0, 0, 0, 0, 0];
  orders.forEach((order) => {
    const date = orderDateObj(order);
    if (!date) {
      return;
    }
    const diff = Math.floor(
      (new Date(date.getFullYear(), date.getMonth(), date.getDate()) - start) / 86400000
    );
    if (diff >= 0 && diff < 7) {
      totals[diff] += Number(order.total) || 0;
    }
  });
  const max = Math.max.apply(null, totals.concat([1]));
  chart.innerHTML = totals
    .map((value, index) => createChartColumn(value, index, max, labels))
    .join("");
}

function categorizeItemName(name, type) {
  if (type === "package") {
    return "Paket";
  }
  const text = String(name || "").toLowerCase();
  const match = CATEGORY_RULES.find((rule) => rule.pattern.test(text));
  return match ? match.key : "Lainnya";
}

function createBreakdownRow(entry, max) {
  const percent = Math.round((entry.value / max) * 100);
  return (
    '<div class="breakdown-row">' +
    '<div class="breakdown-label">' +
    escapeHtml(entry.label) +
    "</div>" +
    '<div class="breakdown-track"><div class="breakdown-fill" style="width:' +
    percent +
    '%"></div></div>' +
    '<div class="breakdown-val">' +
    escapeHtml(formatPrice(entry.value)) +
    "</div></div>"
  );
}

function renderCategoryBreakdown(orders) {
  const container = document.getElementById("categoryBreakdown");
  if (!container) {
    return;
  }
  const totals = {};
  orders.forEach((order) => {
    (order.items || []).forEach((item) => {
      const key = categorizeItemName(item.name, item.type);
      totals[key] = (totals[key] || 0) + (Number(item.price) || 0) * (Number(item.quantity) || 0);
    });
  });
  const entries = Object.keys(totals)
    .map((label) => ({ label, value: totals[label] }))
    .sort((first, second) => second.value - first.value);
  if (!entries.length) {
    container.innerHTML =
      '<p style="color:#796a5d;font-size:13px;">Belum ada data kategori dari pesanan.</p>';
    return;
  }
  const max = Math.max.apply(null, entries.map((entry) => entry.value).concat([1]));
  container.innerHTML = entries
    .slice(0, 6)
    .map((entry) => createBreakdownRow(entry, max))
    .join("");
}

function createIncomeReportRow(order) {
  const items = order.items || [];
  const itemCount = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  return (
    "<tr>" +
    "<td>" +
    escapeHtml(order.orderDate) +
    "</td>" +
    "<td>" +
    escapeHtml(order.orderId) +
    "</td>" +
    "<td>" +
    escapeHtml(order.customerName) +
    "</td>" +
    "<td>" +
    itemCount +
    " item</td>" +
    '<td><span class="status-badge ' +
    statusBadgeClass(order.status) +
    '">' +
    escapeHtml(order.status) +
    "</span></td>" +
    "<td><strong>" +
    escapeHtml(formatPrice(order.total)) +
    "</strong></td>" +
    "</tr>"
  );
}

function renderIncomeReport(orders) {
  const body = document.getElementById("incomeReportBody");
  if (!body) {
    return;
  }
  if (!orders.length) {
    body.innerHTML =
      '<tr><td colspan="6" style="padding:18px;color:#796a5d;">Belum ada data untuk periode ini.</td></tr>';
    return;
  }
  const rows = orders
    .slice()
    .sort((first, second) => String(second.orderDate).localeCompare(String(first.orderDate)));
  body.innerHTML = rows.slice(0, 30).map(createIncomeReportRow).join("");
}

function createRecentOrderRow(order) {
  return (
    '<div class="recent-order-row">' +
    '<div><div class="recent-order-id">' +
    escapeHtml(order.orderId) +
    "</div>" +
    '<div class="recent-order-name">' +
    escapeHtml(order.customerName) +
    "</div></div>" +
    '<div><span class="status-badge ' +
    statusBadgeClass(order.status) +
    '">' +
    escapeHtml(order.status) +
    "</span></div>" +
    '<div class="recent-order-total">' +
    escapeHtml(formatPrice(order.total)) +
    "</div></div>"
  );
}

function renderRecentAdminOrders(orders) {
  const container = document.getElementById("adminRecentOrders");
  if (!container) {
    return;
  }
  const recent = (orders || adminOrders).slice().reverse().slice(0, 5);
  if (!recent.length) {
    container.innerHTML =
      '<div class="empty-state" style="padding:18px 0;"><h3>Belum ada pesanan</h3><p>Pesanan baru akan muncul di sini.</p></div>';
    return;
  }
  container.innerHTML = recent.map(createRecentOrderRow).join("");
}

/* =========================================
   ADMIN: HISTORY PESANAN
========================================= */

function createAdminOrderItemsHtml(order) {
  const itemsHtml = (order.items || [])
    .map(
      (item) =>
        "<p>" +
        escapeHtml(item.name) +
        ' <span style="color:#796a5d;">x' +
        (Number(item.quantity) || 0) +
        "</span></p>"
    )
    .join("");
  return itemsHtml || "<p>-</p>";
}

function createAdminOrderOptions(order) {
  return ORDER_STATUSES.map(
    (status) =>
      '<option value="' +
      escapeHtml(status) +
      '"' +
      (status === order.status ? " selected" : "") +
      ">" +
      escapeHtml(status) +
      "</option>"
  ).join("");
}

function createAdminOrderHeader(order, safeId) {
  return (
    '<div class="order-card-header"><div>' +
    '<div class="order-code">' +
    safeId +
    "</div>" +
    "<h3>" +
    escapeHtml(order.customerName) +
    "</h3>" +
    '<div class="order-meta">' +
    escapeHtml(order.orderDate) +
    " &bull; " +
    escapeHtml(order.customerPhone) +
    "</div>" +
    '<div class="order-meta">' +
    escapeHtml(order.customerAddress) +
    "</div>" +
    "</div>" +
    '<span class="status-badge ' +
    statusBadgeClass(order.status) +
    '">' +
    escapeHtml(order.status) +
    "</span></div>"
  );
}

function createAdminOrderFooter(order, safeId, options) {
  return (
    '<div class="order-card-footer admin-order-footer">' +
    '<div><span class="order-total-label">Total</span>' +
    '<div class="order-total-val">' +
    escapeHtml(formatPrice(order.total)) +
    "</div></div>" +
    '<div class="admin-order-controls">' +
    '<select class="status-select" data-status-select="' +
    safeId +
    '">' +
    options +
    "</select>" +
    '<button type="button" class="btn-sm btn-sm-outline" data-order-detail="' +
    safeId +
    '">Detail</button>' +
    '<button type="button" class="btn-sm btn-sm-danger" data-order-delete="' +
    safeId +
    '">Hapus</button>' +
    "</div></div></article>"
  );
}

function createAdminOrderCard(order) {
  const safeId = escapeHtml(order.orderId);
  const options = createAdminOrderOptions(order);
  return (
    '<article class="order-card admin-order-card">' +
    createAdminOrderHeader(order, safeId) +
    '<div class="order-items-summary">' +
    createAdminOrderItemsHtml(order) +
    "</div>" +
    createAdminOrderFooter(order, safeId, options)
  );
}

function matchesOrderSearch(order, query) {
  const fields = [order.orderId, order.customerName, order.customerPhone];
  return fields.some(
    (field) =>
      String(field || "")
        .toLowerCase()
        .indexOf(query) >= 0
  );
}

function getFilteredAdminOrders() {
  const searchInput = document.getElementById("adminOrderSearch");
  const query = (searchInput ? searchInput.value : "").toLowerCase().trim();
  let orders = adminOrders.slice().reverse();
  if (adminStatusFilter && adminStatusFilter !== "Semua") {
    orders = orders.filter((order) => (order.status || "") === adminStatusFilter);
  }
  return query ? orders.filter((order) => matchesOrderSearch(order, query)) : orders;
}

function setAdminStatusFilter(status) {
  adminStatusFilter = status || "Semua";
  document.querySelectorAll(".status-filter-btn[data-status]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-status") === adminStatusFilter);
  });
  renderAdminOrders();
}

function renderAdminOrders() {
  const container = document.getElementById("adminOrderList");
  if (!container) {
    return;
  }
  const orders = getFilteredAdminOrders();
  updateAdminOrderBadge();
  if (!orders.length) {
    container.innerHTML =
      '<div class="empty-state"><h3>Tidak ada pesanan</h3><p>Belum ada data yang cocok dengan filter/pencarian.</p></div>';
    return;
  }
  container.innerHTML = orders.map(createAdminOrderCard).join("");
}

function createDetailItemRow(item) {
  const qty = Number(item.quantity) || 0;
  const price = Number(item.price) || 0;
  return (
    '<div class="detail-item-row">' +
    '<div><div class="detail-item-name">' +
    escapeHtml(item.name) +
    "</div>" +
    '<div class="detail-item-sub">' +
    qty +
    " x " +
    formatPrice(price) +
    "</div></div>" +
    '<div class="detail-item-price">' +
    formatPrice(price * qty) +
    "</div></div>"
  );
}

function createOrderDetailBody(order) {
  const items = order.items && order.items.length ? order.items : [];
  const itemsHtml = items.length
    ? items.map(createDetailItemRow).join("")
    : '<div class="detail-item-row"><div class="detail-item-name">-</div><div class="detail-item-price">-</div></div>';
  return (
    '<div class="detail-grid">' +
    '<div class="detail-box"><span class="detail-label">Nomor Pesanan</span><div class="detail-value">' +
    escapeHtml(order.orderId) +
    "</div></div>" +
    '<div class="detail-box"><span class="detail-label">Status</span><div class="detail-value">' +
    '<span class="status-badge ' +
    statusBadgeClass(order.status) +
    '">' +
    escapeHtml(order.status) +
    "</span></div></div>" +
    '<div class="detail-box"><span class="detail-label">Nama Pemesan</span><div class="detail-value">' +
    escapeHtml(order.customerName) +
    "</div></div>" +
    '<div class="detail-box"><span class="detail-label">No. WhatsApp</span><div class="detail-value">' +
    escapeHtml(order.customerPhone) +
    "</div></div>" +
    '<div class="detail-box" style="grid-column:1/-1;"><span class="detail-label">Alamat Pengantaran</span><div class="detail-value">' +
    escapeHtml(order.customerAddress) +
    "</div></div>" +
    '<div class="detail-box"><span class="detail-label">Tanggal Pesanan</span><div class="detail-value">' +
    escapeHtml(order.orderDate) +
    "</div></div>" +
    '<div class="detail-box"><span class="detail-label">Catatan</span><div class="detail-value">' +
    escapeHtml(order.orderNotes || "-") +
    "</div></div>" +
    "</div>" +
    '<div class="detail-items">' +
    itemsHtml +
    "</div>" +
    '<div class="detail-total"><span>Total Pesanan</span><strong>' +
    formatPrice(order.total) +
    "</strong></div>"
  );
}

function openOrderDetail(orderId) {
  const order = adminOrders.find((entry) => String(entry.orderId) === String(orderId));
  if (!order) {
    showNotify("error", "Pesanan Tidak Ditemukan", "Detail pesanan tidak tersedia.");
    return;
  }
  const body = document.getElementById("orderDetailBody");
  if (!body) {
    return;
  }
  body.innerHTML = createOrderDetailBody(order);
  openModal("orderDetailModal");
}

async function updateOrderStatus(orderId, newStatus) {
  const configError = getSupabaseError();
  if (configError) {
    showNotify("error", "Gagal Memperbarui", configError);
    return;
  }
  const { error } = await supabaseClient
    .from("orders")
    .update({ status: newStatus })
    .eq("order_number", orderId);
  if (error) {
    showNotify("error", "Gagal Memperbarui", error.message);
    await loadAdminOrders();
  } else {
    const target = adminOrders.find((order) => order.orderId === orderId);
    if (target) {
      target.status = newStatus;
    }
    showNotify(
      "success",
      "Status Diperbarui",
      "Status pesanan " + orderId + " diubah menjadi " + newStatus + "."
    );
  }
  renderAdminOrders();
  renderAdminDashboard();
}

async function deleteOrdersByIds(ids) {
  const configError = getSupabaseError();
  if (configError) {
    showNotify("error", "Gagal Menghapus", configError);
    return;
  }
  let query = supabaseClient.from("orders").delete();
  query = ids ? query.eq("order_number", ids) : query.neq("order_number", "");
  const { error } = await query;
  if (error) {
    showNotify("error", "Gagal Menghapus", error.message);
    return;
  }
  await loadAdminOrders();
  refreshAdminTab();
}

function requestDeleteHistory(orderId) {
  showConfirm({
    title: "Hapus History Pesanan?",
    message: "Pesanan " + orderId + " akan dihapus dari database.",
    okText: "Ya, Hapus",
    onConfirm: async () => {
      await deleteOrdersByIds(orderId);
      showNotify("success", "History Dihapus", "Riwayat pesanan berhasil dihapus.");
    }
  });
}

function requestDeleteAllHistory() {
  if (!adminOrders.length) {
    showNotify("error", "Tidak Ada History", "Belum ada riwayat pesanan untuk dihapus.");
    return;
  }
  showConfirm({
    title: "Hapus Semua History?",
    message:
      "Semua riwayat pesanan akan dihapus dari database. Tindakan ini tidak dapat dibatalkan.",
    okText: "Hapus Semua",
    onConfirm: async () => {
      await deleteOrdersByIds(null);
      showNotify("success", "Semua History Dihapus", "Riwayat pesanan berhasil dikosongkan.");
    }
  });
}

/* =========================================
   ADMIN: KELOLA MENU (Supabase CRUD)
========================================= */

function createAdminMenuImage(item) {
  if (item.image) {
    return (
      '<img class="admin-menu-thumb" src="' +
      escapeHtml(item.image) +
      '" alt="' +
      escapeHtml(item.name) +
      '" onerror="this.style.display=\'none\'">'
    );
  }
  return '<div class="admin-menu-thumb admin-menu-thumb-fallback">Menu</div>';
}

function createAdminMenuCard(item) {
  const safeKind = escapeHtml(item.kind);
  const safeId = escapeHtml(String(item.id));
  return (
    '<article class="admin-menu-card">' +
    createAdminMenuImage(item) +
    '<div class="admin-menu-body">' +
    '<div class="admin-menu-top"><span class="menu-badge">' +
    escapeHtml(item.label) +
    "</span>" +
    '<span class="admin-menu-kind">' +
    safeKind +
    "</span></div>" +
    "<h3>" +
    escapeHtml(item.name) +
    "</h3>" +
    '<p class="admin-menu-cat">' +
    escapeHtml(item.category) +
    "</p>" +
    '<p class="admin-menu-desc">' +
    escapeHtml(item.desc || "-") +
    "</p>" +
    '<div class="admin-menu-foot"><strong>' +
    escapeHtml(formatPrice(item.price)) +
    "</strong>" +
    '<button type="button" class="btn-sm btn-sm-danger" data-admin-delete-item="' +
    safeKind +
    ":" +
    safeId +
    '">Hapus</button>' +
    "</div></div></article>"
  );
}

function renderAdminMenu() {
  const container = document.getElementById("adminMenuGrid");
  if (!container) {
    return;
  }
  const items = menuData
    .map((menu) => ({
      kind: "menu",
      id: menu.id,
      name: menu.name,
      category: menu.category,
      price: menu.price,
      image: menu.image,
      desc: menu.description,
      label: menu.favorite ? "Favorit" : "Menu"
    }))
    .concat(
      packageData.map((pkg) => ({
        kind: "paket",
        id: pkg.id,
        name: pkg.name,
        category: "Paket",
        price: pkg.price,
        image: "",
        desc: pkg.description,
        label: pkg.label || "Paket"
      }))
    );
  if (!items.length) {
    container.innerHTML =
      '<div class="empty-state"><h3>Belum ada menu</h3><p>Tambahkan menu baru untuk ditampilkan ke pelanggan.</p></div>';
    return;
  }
  container.innerHTML = items.map(createAdminMenuCard).join("");
}

function openAddMenuModal() {
  openModal("addMenuModal");
}

function readAddMenuForm() {
  return {
    name: getInputValue("addMenuName").trim(),
    category: getInputValue("addMenuCategory").trim(),
    type: getInputValue("addMenuType").trim() || "menu",
    price: Number(getInputValue("addMenuPrice") || 0),
    label: getInputValue("addMenuLabel").trim(),
    desc: getInputValue("addMenuDesc").trim(),
    image: getInputValue("addMenuImage").trim()
  };
}

function validateAddMenuForm(formData) {
  if (!formData.name || !formData.category || !formData.price) {
    return "Nama, kategori, dan harga menu wajib diisi.";
  }
  return getSupabaseError();
}

function buildMenuPayload(formData) {
  return {
    name: formData.name,
    category: formData.category,
    price: formData.price,
    description: formData.desc || "Menu khas Sadame Catering.",
    image: formData.image || DEFAULT_MENU_IMAGE,
    favorite: /favorit|best|rekom/i.test(formData.label || "")
  };
}

function buildPackageFeatures(desc) {
  if (!desc) {
    return ["Menu pilihan", "Porsi sesuai paket", "Siap untuk acara"];
  }
  return desc
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .slice(0, 6);
}

function buildPackagePayload(formData) {
  return {
    name: formData.name,
    label: formData.label || "Paket",
    price: formData.price,
    description: formData.desc || "Paket menu pilihan.",
    features: buildPackageFeatures(formData.desc),
    featured: /best/i.test(formData.label || "")
  };
}

async function insertCatalogRow(table, payload, columns) {
  const { data, error } = await supabaseClient.from(table).insert(payload).select(columns).single();
  if (error || !data) {
    throw new Error(error ? error.message : "Gagal menyimpan item.");
  }
  return data;
}

async function insertMenu(formData) {
  const columns = "id, name, category, price, description, image, favorite";
  const data = await insertCatalogRow("menus", buildMenuPayload(formData), columns);
  menuData.push(mapDbMenu(data));
}

async function insertPackage(formData) {
  const columns = "id, name, label, price, description, features, featured";
  const data = await insertCatalogRow("packages", buildPackagePayload(formData), columns);
  packageData.push(mapDbPackage(data));
}

async function handleAddMenuSubmit(event) {
  event.preventDefault();
  const formData = readAddMenuForm();
  const errorText = validateAddMenuForm(formData);
  if (errorText) {
    showNotify("error", "Data Belum Lengkap", errorText);
    return;
  }
  try {
    if (formData.type === "package") {
      await insertPackage(formData);
    } else {
      await insertMenu(formData);
    }
  } catch (error) {
    showNotify("error", "Gagal Menyimpan", error.message);
    return;
  }
  refreshCustomerCatalog();
  renderAdminMenu();
  closeModal("addMenuModal");
  resetForm("addMenuForm");
  showNotify(
    "success",
    "Menu Berhasil Ditambahkan",
    formData.name + " berhasil ditambahkan ke daftar menu."
  );
}

async function deleteMenuItem(kind, id) {
  const configError = getSupabaseError();
  if (configError) {
    showNotify("error", "Gagal Menghapus", configError);
    return;
  }
  const table = kind === "menu" ? "menus" : "packages";
  const { error } = await supabaseClient.from(table).delete().eq("id", Number(id));
  if (error) {
    showNotify("error", "Gagal Menghapus", error.message);
    return;
  }
  if (kind === "menu") {
    menuData = menuData.filter((item) => String(item.id) !== String(id));
  } else {
    packageData = packageData.filter((item) => String(item.id) !== String(id));
  }
  refreshCustomerCatalog();
  renderAdminMenu();
  showNotify("success", "Menu Dihapus", "Item berhasil dihapus dari daftar.");
}

function handleDeleteMenuItem(value) {
  const parts = String(value || "").split(":");
  const kind = parts[0];
  const id = parts.slice(1).join(":");
  const list = kind === "menu" ? menuData : packageData;
  const found = list.find((item) => String(item.id) === String(id));
  const name = found ? found.name : "item ini";
  showConfirm({
    title: "Hapus Item Menu?",
    message:
      name + " akan dihapus dari daftar. Item yang sudah ada di keranjang tidak otomatis berubah.",
    okText: "Ya, Hapus",
    onConfirm: () => deleteMenuItem(kind, id)
  });
}

/* =========================================
   EVENT LISTENERS
========================================= */

function bindOrderButtons() {
  document.addEventListener("click", (event) => {
    const addMenuButton = event.target.closest(".add-cart-button");
    if (addMenuButton) {
      addToCart(Number(addMenuButton.dataset.id));
      return;
    }
    const addPackageButton = event.target.closest(".add-package-button");
    if (addPackageButton) {
      addPackageToCart(Number(addPackageButton.dataset.id));
    }
  });
}

function bindCartControls() {
  document.addEventListener("click", (event) => {
    const categoryButton = event.target.closest("[data-category]");
    if (categoryButton) {
      selectedCategory = categoryButton.dataset.category;
      renderCategories();
      renderCatalog();
      return;
    }
    const quantityButton = event.target.closest(".quantity-button");
    if (quantityButton) {
      updateCartQuantity(
        Number(quantityButton.dataset.id),
        quantityButton.dataset.action,
        quantityButton.dataset.type
      );
      return;
    }
    const removeButton = event.target.closest(".remove-cart-button");
    if (removeButton) {
      removeCartItem(Number(removeButton.dataset.id), removeButton.dataset.type);
    }
  });
}

function bindTabTargets() {
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-tab-target]");
    if (!target) {
      return;
    }
    const tab = target.getAttribute("data-tab-target");
    if (!tab) {
      return;
    }
    event.preventDefault();
    switchCustomerTab(tab);
    const scrollTo = target.getAttribute("data-scroll-to");
    if (scrollTo) {
      setTimeout(() => {
        const section = document.getElementById(scrollTo);
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 140);
    }
  });
}

function bindModalEvents() {
  document.addEventListener("click", (event) => {
    const overlay = event.target.closest(".modal-overlay");
    if (overlay && event.target === overlay) {
      closeModal(overlay.id);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllModals();
    }
  });
  const confirmBtn = document.getElementById("confirmDeleteBtn");
  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      const action = pendingDeleteAction;
      closeModal("confirmDeleteModal");
      pendingDeleteAction = null;
      if (typeof action === "function") {
        action();
      }
    });
  }
}

function bindAdminOrderEvents() {
  document.addEventListener("change", (event) => {
    const select = event.target.closest("[data-status-select]");
    if (select) {
      updateOrderStatus(select.getAttribute("data-status-select"), select.value);
      return;
    }
    if (event.target.closest("#adminOrderSearch")) {
      renderAdminOrders();
    }
  });
  document.addEventListener("click", (event) => {
    const detailBtn = event.target.closest("[data-order-detail]");
    if (detailBtn) {
      openOrderDetail(detailBtn.getAttribute("data-order-detail"));
      return;
    }
    const deleteBtn = event.target.closest("[data-order-delete]");
    if (deleteBtn) {
      requestDeleteHistory(deleteBtn.getAttribute("data-order-delete"));
      return;
    }
    const menuBtn = event.target.closest("[data-admin-delete-item]");
    if (menuBtn) {
      handleDeleteMenuItem(menuBtn.getAttribute("data-admin-delete-item"));
    }
  });
}

function bindCustomerFormEvents() {
  const menuSearch = document.getElementById("menuSearch");
  if (menuSearch) {
    menuSearch.addEventListener("input", () => {
      searchKeyword = menuSearch.value.toLowerCase().trim();
      showAll = false;
      renderCatalog();
    });
  }
  const showAllButton = document.getElementById("showAllMenu");
  if (showAllButton) {
    showAllButton.addEventListener("click", () => {
      showAll = !showAll;
      renderCatalog();
    });
  }
  const checkoutButton = document.getElementById("checkoutButton");
  if (checkoutButton) {
    checkoutButton.addEventListener("click", checkout);
  }
  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", submitOrder);
  }
}

function bindEvents() {
  bindOrderButtons();
  bindCartControls();
  bindTabTargets();
  bindModalEvents();
  bindAdminOrderEvents();
  bindCustomerFormEvents();
}

/* =========================================
   GLOBAL HANDLERS (dipakai inline onclick)
========================================= */

Object.assign(window, {
  switchCustomerTab,
  switchAdminTab,
  toggleFaq,
  openModal,
  closeModal,
  openAdminAuthModal,
  switchAdminAuthTab,
  fillDemoAdmin,
  handleAdminLogin,
  handleAdminRegister,
  handleAdminForgot,
  handleAdminLogout,
  setIncomePeriod,
  setAdminStatusFilter,
  renderAdminOrders,
  requestDeleteAllHistory,
  openAddMenuModal,
  handleAddMenuSubmit,
  showOrderSummary,
  openWhatsAppOrder
});

/* =========================================
   INITIALIZE WEBSITE
========================================= */

async function initWebsite() {
  await Promise.all([loadMenusFromSupabase(), loadPackagesFromSupabase()]);
  refreshCustomerCatalog();
  renderCart();
  setupCustomerService();
  bindEvents();
  await restoreAdminSession();
}

initWebsite();

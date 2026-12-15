/* =========================================
   SADAMÉ CATERING
   Website Menu, Cart & Order System
   (Menu/Paket & Pesanan terhubung ke Supabase)
========================================= */

/* =========================================
   KONFIGURASI
========================================= */

// Ganti dengan nomor WhatsApp Customer Service SADAMÉ
// Format: 628xxxxxxxxxx
const WHATSAPP_NUMBER = "6281234567890";

// Supabase (publishable/anon key aman untuk frontend)
const SUPABASE_URL = window.SUPABASE_CONFIG?.url || "";
const SUPABASE_ANON_KEY = window.SUPABASE_CONFIG?.anonKey || "";
const supabaseClient =
    (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY)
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
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
        favorite: true
    },
    {
        id: 2,
        name: "Nasi Box Nusantara",
        category: "Nasi Kotak",
        price: 30000,
        description: "Paket nasi lengkap dengan cita rasa nusantara.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
        favorite: true
    },
    {
        id: 3,
        name: "Risol Mayo",
        category: "Cemilan",
        price: 15000,
        description: "Risol gurih dengan isian mayo yang creamy.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
        favorite: true
    },
    {
        id: 4,
        name: "Mie Ayam",
        category: "Aneka Mie",
        price: 18000,
        description: "Mie ayam dengan topping ayam gurih.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
        favorite: true
    },
    {
        id: 5,
        name: "Nasi Kotak Spesial",
        category: "Nasi Kotak",
        price: 25000,
        description: "Nasi kotak praktis dengan lauk pilihan.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
        favorite: false
    },
    {
        id: 6,
        name: "Rice Bowl Ayam",
        category: "Rice Bowl",
        price: 22000,
        description: "Rice bowl ayam lezat dengan saus spesial.",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
        favorite: false
    },
    {
        id: 7,
        name: "Tumpeng Mini",
        category: "Tumpeng",
        price: 35000,
        description: "Tumpeng mini untuk acara dan momen spesial.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
        favorite: false
    },
    {
        id: 8,
        name: "Nasi Bungkus",
        category: "Nasi Bungkus",
        price: 15000,
        description: "Nasi bungkus sederhana dengan lauk pilihan.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
        favorite: false
    },
    {
        id: 9,
        name: "Es Teh",
        category: "Es Teh",
        price: 5000,
        description: "Minuman teh manis segar.",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
        favorite: false
    },
    {
        id: 10,
        name: "Temu Lawak",
        category: "Temu Lawak",
        price: 8000,
        description: "Minuman tradisional dengan cita rasa khas.",
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80",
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
        features: [
            "Nasi putih",
            "Satu lauk utama",
            "Sayuran",
            "Sambal atau kerupuk"
        ],
        featured: false
    },
    {
        id: 102,
        name: "Paket Premium",
        label: "PALING POPULER",
        price: 45000,
        description: "Pilihan lengkap untuk acara istimewa.",
        features: [
            "Nasi putih",
            "Dua pilihan lauk",
            "Sayuran dan pelengkap",
            "Buah atau dessert"
        ],
        featured: true
    },
    {
        id: 103,
        name: "Paket Spesial",
        label: "SPECIAL OCCASION",
        price: 60000,
        description: "Sajian spesial untuk momen berharga.",
        features: [
            "Nasi putih",
            "Dua lauk premium",
            "Sayuran dan pelengkap",
            "Dessert spesial"
        ],
        featured: false
    }
];


/* =========================================
   STATE WEBSITE
========================================= */

let cart = JSON.parse(localStorage.getItem("sadameCart")) || [];

let selectedCategory = "Semua";
let searchKeyword = "";
let showAll = false;


/* =========================================
   SUPABASE: LOAD DATA
========================================= */

async function loadMenusFromSupabase() {
    if (!supabaseClient) return false;

    const { data, error } = await supabaseClient
        .from("menus")
        .select("id, name, category, price, description, image, favorite")
        .order("id", { ascending: true });

    if (error || !Array.isArray(data) || data.length === 0) {
        console.warn("Gagal memuat menu dari Supabase, memakai data lokal.", error);
        return false;
    }

    menuData = data.map(item => ({
        id: Number(item.id),
        name: item.name,
        category: item.category,
        price: Number(item.price),
        description: item.description || "",
        image: item.image || "",
        favorite: Boolean(item.favorite)
    }));

    return true;
}

async function loadPackagesFromSupabase() {
    if (!supabaseClient) return false;

    const { data, error } = await supabaseClient
        .from("packages")
        .select("id, name, label, price, description, features, featured")
        .order("id", { ascending: true });

    if (error || !Array.isArray(data) || data.length === 0) {
        console.warn("Gagal memuat paket dari Supabase, memakai data lokal.", error);
        return false;
    }

    packageData = data.map(item => ({
        id: Number(item.id),
        name: item.name,
        label: item.label || "",
        price: Number(item.price),
        description: item.description || "",
        features: Array.isArray(item.features) ? item.features : [],
        featured: Boolean(item.featured)
    }));

    return true;
}

async function saveOrderToSupabase(order) {
    if (!supabaseClient) {
        return { success: false, reason: "Supabase belum dikonfigurasi." };
    }

    const orderPayload = {
        order_number: order.orderId,
        customer_name: order.customerName,
        customer_phone: order.customerPhone,
        customer_address: order.customerAddress,
        order_date: order.orderDate,
        order_notes: order.orderNotes || null,
        total: order.total,
        status: "Menunggu Konfirmasi"
    };

    const { data: insertedOrder, error: orderError } = await supabaseClient
        .from("orders")
        .insert(orderPayload)
        .select("id")
        .single();

    if (orderError || !insertedOrder) {
        console.error("Gagal menyimpan pesanan ke Supabase:", orderError);
        return { success: false, reason: orderError?.message || "Gagal menyimpan pesanan." };
    }

    const itemsPayload = order.items.map(item => ({
        order_id: insertedOrder.id,
        item_id: item.id,
        item_name: item.name,
        item_type: item.type,
        price: item.price,
        quantity: item.quantity,
        subtotal: item.price * item.quantity
    }));

    const { error: itemsError } = await supabaseClient
        .from("order_items")
        .insert(itemsPayload);

    if (itemsError) {
        console.error("Pesanan tersimpan, tapi item gagal disimpan:", itemsError);
        return { success: false, reason: itemsError.message || "Item pesanan gagal disimpan." };
    }

    return { success: true };
}


/* =========================================
   FORMAT HARGA
========================================= */

function formatPrice(price) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(price);
}


/* =========================================
   SIMPAN KERANJANG
========================================= */

function saveCart() {
    localStorage.setItem("sadameCart", JSON.stringify(cart));
}


/* =========================================
   RENDER MENU CARD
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


/* =========================================
   RENDER MENU FAVORIT
========================================= */

function renderFavorites() {
    const container = document.getElementById("favoriteMenuGrid");

    if (!container) return;

    const favorites = menuData.filter(menu => menu.favorite);

    container.innerHTML = favorites
        .map(menu => createMenuCard(menu))
        .join("");
}


/* =========================================
   RENDER KATEGORI
========================================= */

function renderCategories() {
    const container = document.getElementById("categoryList");

    if (!container) return;

    const categories = [
        "Semua",
        ...new Set(menuData.map(menu => menu.category))
    ];

    container.innerHTML = categories.map(category => `
        <button
            class="${selectedCategory === category ? "active" : ""}"
            data-category="${category}"
        >
            ${category}
        </button>
    `).join("");
}


/* =========================================
   FILTER DAN SEARCH MENU
========================================= */

function getFilteredMenu() {
    return menuData.filter(menu => {
        const matchesCategory =
            selectedCategory === "Semua" ||
            menu.category === selectedCategory;

        const matchesSearch =
            menu.name.toLowerCase().includes(searchKeyword) ||
            menu.category.toLowerCase().includes(searchKeyword) ||
            menu.description.toLowerCase().includes(searchKeyword);

        return matchesCategory && matchesSearch;
    });
}


/* =========================================
   RENDER KATALOG
========================================= */

function renderMenu() {
    const container = document.getElementById("menuGrid");

    if (!container) return;

    const filteredMenu = getFilteredMenu();

    const displayedMenu = showAll
        ? filteredMenu
        : filteredMenu.slice(0, 8);

    if (displayedMenu.length === 0) {
        container.innerHTML = `
            <p class="empty-menu">
                Menu tidak ditemukan. Coba kata kunci lain.
            </p>
        `;
    } else {
        container.innerHTML = displayedMenu
            .map(menu => createMenuCard(menu))
            .join("");
    }

    const showAllButton = document.getElementById("showAllMenu");

    if (showAllButton) {
        showAllButton.style.display =
            filteredMenu.length > 8 ? "flex" : "none";

        showAllButton.textContent = showAll
            ? "Tampilkan Lebih Sedikit"
            : "Lihat Semua Menu";
    }
}


/* =========================================
   RENDER PAKET
========================================= */

function renderPackages() {
    const container = document.getElementById("packagesGrid");

    if (!container) return;

    container.innerHTML = packageData.map(pkg => `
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
                ${pkg.features.map(feature => `
                    <li>✓ ${feature}</li>
                `).join("")}
            </ul>

            <button
                class="button ${pkg.featured ? "button-primary" : "button-dark"} add-package-button"
                data-id="${pkg.id}"
            >
                Pilih Paket
            </button>

        </article>
    `).join("");
}


/* =========================================
   TAMBAH MENU KE KERANJANG
========================================= */

function addToCart(id) {
    const menu = menuData.find(item => item.id === id);

    if (!menu) return;

    const existingItem = cart.find(item =>
        item.id === id && item.type === "menu"
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: menu.id,
            name: menu.name,
            price: menu.price,
            image: menu.image,
            quantity: 1,
            type: "menu"
        });
    }

    saveCart();
    renderCart();

    alert(`${menu.name} berhasil ditambahkan ke keranjang!`);
}


/* =========================================
   TAMBAH PAKET KE KERANJANG
========================================= */

function addPackageToCart(id) {
    const pkg = packageData.find(item => item.id === id);

    if (!pkg) return;

    const existingItem = cart.find(item =>
        item.id === id && item.type === "package"
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: pkg.id,
            name: pkg.name,
            price: pkg.price,
            image: "",
            quantity: 1,
            type: "package"
        });
    }

    saveCart();
    renderCart();

    alert(`${pkg.name} berhasil ditambahkan ke keranjang!`);
}


/* =========================================
   HITUNG TOTAL KERANJANG
========================================= */

function getCartTotal() {
    return cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);
}


/* =========================================
   RENDER KERANJANG
========================================= */

function renderCart() {
    const container = document.getElementById("cartItems");
    const totalElement = document.getElementById("cartTotal");

    if (!container || !totalElement) return;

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
        return;
    }

    container.innerHTML = cart.map(item => `
        <article class="cart-item">

            ${item.image ? `
                <img src="${item.image}" alt="${item.name}">
            ` : ""}

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                <p>${formatPrice(item.price)} / porsi</p>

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

            </div>

            <strong>
                ${formatPrice(item.price * item.quantity)}
            </strong>

        </article>
    `).join("");

    totalElement.textContent = formatPrice(getCartTotal());
}


/* =========================================
   UPDATE JUMLAH ITEM
========================================= */

function updateCartQuantity(id, action, type) {
    const item = cart.find(item =>
        item.id === id && item.type === type
    );

    if (!item) return;

    if (action === "plus") {
        item.quantity += 1;
    }

    if (action === "minus") {
        item.quantity -= 1;
    }

    if (item.quantity <= 0) {
        cart = cart.filter(item =>
            !(item.id === id && item.type === type)
        );
    }

    saveCart();
    renderCart();
}


/* =========================================
   HAPUS ITEM
========================================= */

function removeCartItem(id, type) {
    cart = cart.filter(item =>
        !(item.id === id && item.type === type)
    );

    saveCart();
    renderCart();
}


/* =========================================
   CHECKOUT
========================================= */

function checkout() {
    if (cart.length === 0) {
        alert("Keranjangmu masih kosong. Silakan pilih menu terlebih dahulu.");
        return;
    }

    const orderSection = document.getElementById("order");

    if (orderSection) {
        orderSection.scrollIntoView({
            behavior: "smooth"
        });
    }
}


/* =========================================
   KONFIRMASI PESANAN
========================================= */

async function submitOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Keranjangmu masih kosong.");
        return;
    }

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const customerAddress =
        document.getElementById("customerAddress").value.trim();

    const orderDate =
        document.getElementById("orderDate").value;

    const orderNotes =
        document.getElementById("orderNotes").value.trim();

    if (!customerName || !customerPhone || !customerAddress || !orderDate) {
        alert("Mohon lengkapi semua data pemesanan.");
        return;
    }

    const orderId = "SDM-" + Date.now();

    const order = {
        orderId,
        customerName,
        customerPhone,
        customerAddress,
        orderDate,
        orderNotes,
        items: [...cart],
        total: getCartTotal(),
        createdAt: new Date().toISOString()
    };

    // Simpan ke Supabase (database)
    const dbResult = await saveOrderToSupabase(order);
    if (!dbResult.success) {
        console.warn("Pesanan belum tersimpan ke database:", dbResult.reason);
        // Tetap lanjutkan agar pesanan bisa dikirim via WhatsApp,
        // tapi beri tahu pengguna.
        alert("Pesanan akan tetap dikirim ke WhatsApp, namun penyimpanan ke database gagal. Silakan coba lagi atau hubungi admin.");
    }

    // Menyimpan riwayat order lokal di browser (cadangan)
    const orderHistory =
        JSON.parse(localStorage.getItem("sadameOrders")) || [];

    orderHistory.push(order);

    localStorage.setItem(
        "sadameOrders",
        JSON.stringify(orderHistory)
    );

    showOrderSuccess(order);

    sendOrderToWhatsApp(order);
}


/* =========================================
   TAMPILKAN PESAN BERHASIL
========================================= */

function showOrderSuccess(order) {
    const successSection = document.getElementById("orderSuccess");
    const detailContainer = document.getElementById("successOrderDetail");

    if (!successSection || !detailContainer) return;

    detailContainer.innerHTML = `
        <div class="success-order-detail">

            <p>
                <strong>Nomor Pesanan:</strong>
                ${order.orderId}
            </p>

            <p>
                <strong>Nama:</strong>
                ${order.customerName}
            </p>

            <p>
                <strong>Tanggal:</strong>
                ${order.orderDate}
            </p>

            <p>
                <strong>Total:</strong>
                ${formatPrice(order.total)}
            </p>

        </div>
    `;

    successSection.style.display = "block";

    successSection.scrollIntoView({
        behavior: "smooth"
    });
}


/* =========================================
   KIRIM PESANAN KE WHATSAPP
========================================= */

function sendOrderToWhatsApp(order) {
    let message = `
Halo SADAMÉ Catering, saya ingin melakukan pemesanan.

Nomor Pesanan: ${order.orderId}

Nama: ${order.customerName}
Nomor HP: ${order.customerPhone}
Alamat: ${order.customerAddress}
Tanggal Pesanan: ${order.orderDate}

Detail Pesanan:
`;

    order.items.forEach(item => {
        message += `
- ${item.name}
  ${item.quantity} porsi x ${formatPrice(item.price)}
`;
    });

    message += `
Total: ${formatPrice(order.total)}

Catatan:
${order.orderNotes || "-"}

Mohon konfirmasi pesanan saya. Terima kasih.
`;

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    // Kosongkan keranjang setelah order
    cart = [];

    saveCart();
    renderCart();
}


/* =========================================
   CUSTOMER SERVICE
========================================= */

function setupCustomerService() {
    const button = document.getElementById("customerServiceButton");

    if (!button) return;

    const message = "Halo SADAMÉ Catering, saya ingin bertanya mengenai menu dan paket catering.";

    button.href =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}


/* =========================================
   EVENT LISTENERS
========================================= */

document.addEventListener("click", function(event) {

    // Tambah menu
    const addMenuButton = event.target.closest(".add-cart-button");

    if (addMenuButton) {
        const id = Number(addMenuButton.dataset.id);
        addToCart(id);
        return;
    }

    // Tambah paket
    const addPackageButton = event.target.closest(".add-package-button");

    if (addPackageButton) {
        const id = Number(addPackageButton.dataset.id);
        addPackageToCart(id);
        return;
    }

    // Filter kategori
    const categoryButton = event.target.closest("[data-category]");

    if (categoryButton) {
        selectedCategory = categoryButton.dataset.category;

        renderCategories();
        renderMenu();
        return;
    }

    // Tambah atau kurangi jumlah
    const quantityButton = event.target.closest(".quantity-button");

    if (quantityButton) {
        updateCartQuantity(
            Number(quantityButton.dataset.id),
            quantityButton.dataset.action,
            quantityButton.dataset.type
        );

        return;
    }

    // Hapus item
    const removeButton = event.target.closest(".remove-cart-button");

    if (removeButton) {
        removeCartItem(
            Number(removeButton.dataset.id),
            removeButton.dataset.type
        );
    }

});


/* =========================================
   SEARCH MENU
========================================= */

const menuSearch = document.getElementById("menuSearch");

if (menuSearch) {
    menuSearch.addEventListener("input", function() {
        searchKeyword = this.value.toLowerCase().trim();

        showAll = false;

        renderMenu();
    });
}


/* =========================================
   SHOW ALL MENU
========================================= */

const showAllButton = document.getElementById("showAllMenu");

if (showAllButton) {
    showAllButton.addEventListener("click", function() {
        showAll = !showAll;

        renderMenu();
    });
}


/* =========================================
   CHECKOUT BUTTON
========================================= */

const checkoutButton = document.getElementById("checkoutButton");

if (checkoutButton) {
    checkoutButton.addEventListener("click", checkout);
}


/* =========================================
   ORDER FORM
========================================= */

const orderForm = document.getElementById("orderForm");

if (orderForm) {
    orderForm.addEventListener("submit", submitOrder);
}


/* =========================================
   NAVIGATION ACTIVE STATE
========================================= */

const navLinks = document.querySelectorAll(
    ".nav-link, .mobile-nav-item"
);

navLinks.forEach(link => {
    link.addEventListener("click", function() {

        navLinks.forEach(nav => {
            nav.classList.remove("active");
        });

        this.classList.add("active");
    });
});


/* =========================================
   INITIALIZE WEBSITE
========================================= */

async function initWebsite() {
    // Coba muat data dari Supabase (fallback ke data lokal bila gagal)
    await Promise.all([
        loadMenusFromSupabase(),
        loadPackagesFromSupabase()
    ]);

    renderFavorites();
    renderCategories();
    renderMenu();
    renderPackages();
    renderCart();
    setupCustomerService();
}

initWebsite();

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



    const orderTimeEl = document.getElementById("orderTime");

    const orderTime = orderTimeEl ? orderTimeEl.value : "";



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

        orderTime,

        orderNotes,

        items: [...cart],

        total: getCartTotal(),

        status: "Menunggu Konfirmasi",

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



    // Sinkronkan status ke object order lokal (untuk riwayat UI)

    order.status = order.status || "Menunggu Konfirmasi";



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



/* =========================================
   UI/UX ENHANCEMENT LAYER (non-breaking)
   - Tabs, modals, badges, history, admin workspace
   - Keeps existing logic/vars/functions intact
========================================= */
(function () {
    "use strict";

    function escapeHtml(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function openModal(id) {
        var modal = document.getElementById(id);
        if (!modal) return;
        modal.classList.add("show");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }
    function closeModal(id) {
        var modal = document.getElementById(id);
        if (!modal) return;
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
        if (!document.querySelector(".modal-overlay.show")) document.body.style.overflow = "";
    }

    function showNotify(type, title, message, options) {
        var isSuccess = type === "success";
        var modalId = isSuccess ? "successModal" : "errorModal";
        var titleEl = document.getElementById(isSuccess ? "successModalTitle" : "errorModalTitle");
        var msgEl = document.getElementById(isSuccess ? "successModalMessage" : "errorModalMessage");
        var okBtn = document.getElementById(isSuccess ? "successModalOkBtn" : "errorModalOkBtn");
        if (!titleEl || !msgEl || !okBtn) {
            (window.__nativeAlert || window.alert)(String((title ? title + "\n" : "") + (message || "")));
            if (options && typeof options.onClose === "function") options.onClose();
            return;
        }
        titleEl.textContent = title || (isSuccess ? "Berhasil" : "Gagal");
        msgEl.textContent = message || "";
        okBtn.textContent = (options && options.buttonText) || "Tutup";
        okBtn.onclick = function () {
            closeModal(modalId);
            if (options && typeof options.onClose === "function") options.onClose();
        };
        openModal(modalId);
    }

    var pendingDeleteAction = null;
    function showConfirm(options) {
        var modal = document.getElementById("confirmDeleteModal");
        var titleEl = document.getElementById("confirmDeleteTitle");
        var msgEl = document.getElementById("confirmDeleteMessage");
        var okBtn = document.getElementById("confirmDeleteBtn");
        if (!modal || !titleEl || !msgEl || !okBtn) {
            if (confirm(options.message || "Yakin?")) { if (options.onConfirm) options.onConfirm(); }
            return;
        }
        titleEl.textContent = options.title || "Konfirmasi Hapus";
        msgEl.textContent = options.message || "Tindakan ini tidak dapat dibatalkan.";
        okBtn.textContent = options.okText || "Ya, Hapus";
        pendingDeleteAction = options.onConfirm || null;
        okBtn.onclick = function () {
            var action = pendingDeleteAction;
            closeModal("confirmDeleteModal");
            pendingDeleteAction = null;
            if (typeof action === "function") action();
        };
        openModal("confirmDeleteModal");
    }

    window.openModal = openModal;
    window.closeModal = closeModal;
    window.showNotify = showNotify;
    window.showConfirm = showConfirm;

    document.addEventListener("click", function (e) {
        var overlay = e.target.closest(".modal-overlay");
        if (overlay && e.target === overlay) closeModal(overlay.id);
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            document.querySelectorAll(".modal-overlay.show").forEach(function (m) { closeModal(m.id); });
        }
    });

    /* Branded alert fallback (keeps existing alert() calls non-breaking) */
    window.__nativeAlert = window.alert.bind(window);
    window.alert = function (msg) {
        var text = String(msg || "");
        var isSuccess = /berhasil ditambahkan|berhasil dibuat|berhasil disimpan|berhasil dihapus|berhasil dikosongkan/i.test(text) && !/gagal|belum|tidak|kosong|mohon|lengkapi/i.test(text);
        showNotify(isSuccess ? "success" : "error", isSuccess ? "Berhasil" : "Perhatian", text);
    };

    /* ---------- Helpers: data ---------- */
    function getLocalOrdersSafe() {
        try { return JSON.parse(localStorage.getItem("sadameOrders")) || []; } catch (e) { return []; }
    }
    function saveLocalOrdersSafe(orders) {
        localStorage.setItem("sadameOrders", JSON.stringify(orders || []));
    }
    function normalizeOrder(o) {
        o = o || {};
        return {
            orderId: o.orderId || o.order_number || "-",
            customerName: o.customerName || o.customer_name || "-",
            customerPhone: o.customerPhone || o.customer_phone || "-",
            customerAddress: o.customerAddress || o.customer_address || "-",
            orderDate: o.orderDate || o.order_date || "-",
            orderTime: o.orderTime || o.order_time || "",
            orderNotes: o.orderNotes || o.order_notes || "",
            total: Number(o.total) || 0,
            status: o.status || "Menunggu Konfirmasi",
            items: Array.isArray(o.items) ? o.items : [],
            createdAt: o.createdAt || o.created_at || null
        };
    }
    function formatPriceSafe(n) {
        if (typeof window.formatPrice === "function") return window.formatPrice(n);
        return "Rp" + Number(n || 0).toLocaleString("id-ID");
    }
    function statusBadgeClass(status) {
        var s = (status || "").toLowerCase();
        if (s.indexOf("selesai") >= 0) return "status-selesai";
        if (s.indexOf("batal") >= 0) return "status-dibatalkan";
        if (s.indexOf("kirim") >= 0) return "status-dikirim";
        if (s.indexOf("proses") >= 0) return "status-diproses";
        return "status-menunggu";
    }
    function orderDateObj(order) {
        var d = order.orderDate;
        if (d && /^\d{4}-\d{2}-\d{2}/.test(String(d))) return new Date(d + "T00:00:00");
        var c = order.createdAt ? new Date(order.createdAt) : null;
        return c && !isNaN(c) ? c : null;
    }
    function isSameDay(a,b){ return a && b && a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate(); }
    function isInCurrentWeek(d) {
        if (!d) return false;
        var now = new Date();
        var day = (now.getDay() + 6) % 7; // monday=0
        var start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);
        var end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7);
        return d >= start && d < end;
    }
    function isInCurrentMonth(d) {
        if (!d) return false;
        var now = new Date();
        return d.getFullYear()===now.getFullYear() && d.getMonth()===now.getMonth();
    }


    /* ---------- Badges ---------- */
    function updateCartBadge() {
        var badge = document.getElementById("cartBadge");
        if (!badge) return;
        var cartRef = (typeof cart !== 'undefined' && Array.isArray(cart)) ? cart : (window.cart || []);
        var count = cartRef.reduce(function (s, i) { return s + (Number(i.quantity) || 0); }, 0);
        badge.textContent = String(count);
        badge.style.display = count > 0 ? "inline-flex" : "none";
    }
    function updateOrderBadge() {
        var orders = getLocalOrdersSafe();
        var count = orders.length;
        var badge = document.getElementById("orderBadge");
        var adminBadge = document.getElementById("adminOrderBadge");
        if (badge) { badge.textContent = String(count); badge.style.display = count > 0 ? "inline-flex" : "none"; }
        if (adminBadge) { adminBadge.textContent = String(count); adminBadge.style.display = count > 0 ? "inline-flex" : "none"; }
    }
    window.updateCartBadge = updateCartBadge;
    window.updateOrderBadge = updateOrderBadge;

    /* ---------- Customer Tabs ---------- */
    var activeCustomerTab = "beranda";
    function switchCustomerTab(tabName, opts) {
        if (!tabName) tabName = "beranda";
        if (window.__adminMode) { /* keep admin mode isolated */ }
        activeCustomerTab = tabName;
        document.querySelectorAll(".tab-page").forEach(function (p) {
            p.classList.toggle("active", p.id === "tab-" + activeCustomerTab);
        });
        document.querySelectorAll("#customerBottomNav .bottom-nav-item[data-tab]").forEach(function (btn) {
            btn.classList.toggle("active", btn.getAttribute("data-tab") === activeCustomerTab);
        });
        var cw = document.getElementById("customerWorkspace");
        var aw = document.getElementById("adminWorkspace");
        var ch = document.getElementById("customerHeader");
        var ah = document.getElementById("adminHeader");
        var cbn = document.getElementById("customerBottomNav");
        var abn = document.getElementById("adminBottomNav");
        if (cw) cw.classList.remove("hidden");
        if (aw) aw.classList.add("hidden");
        if (ch) ch.classList.remove("hidden");
        if (ah) ah.classList.add("hidden");
        if (cbn) cbn.classList.remove("hidden");
        if (abn) abn.classList.add("hidden");

        if (activeCustomerTab === "pesanan") renderCustomerOrders();
        if (activeCustomerTab === "keranjang") { try { if (typeof window.renderCart === "function") window.renderCart(); } catch (e) {} }
        if (!opts || !opts.preserveScroll) window.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.switchCustomerTab = switchCustomerTab;

    document.addEventListener("click", function (e) {
        var el = e.target.closest("[data-tab-target]");
        if (!el) return;
        var tab = el.getAttribute("data-tab-target");
        if (!tab) return;
        e.preventDefault();
        var scrollTo = el.getAttribute("data-scroll-to");
        switchCustomerTab(tab);
        if (scrollTo) {
            setTimeout(function () {
                var target = document.getElementById(scrollTo);
                if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 140);
        }
    });

    /* ---------- FAQ ---------- */
    function toggleFaq(btn) {
        var item = btn.closest(".faq-item");
        if (!item) return;
        var wasOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach(function (i) {
            i.classList.remove("open");
            var icon = i.querySelector(".faq-icon");
            if (icon) icon.textContent = "+";
        });
        if (!wasOpen) {
            item.classList.add("open");
            var icon2 = item.querySelector(".faq-icon");
            if (icon2) icon2.textContent = "\u2212";
        }
    }
    window.toggleFaq = toggleFaq;


    /* ---------- Customer Order History ---------- */
    function renderCustomerOrders() {
        var container = document.getElementById("customerOrderList");
        if (!container) return;
        var orders = getLocalOrdersSafe().map(normalizeOrder).reverse();
        updateOrderBadge();
        if (orders.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>Belum Ada Pesanan</h3><p>Riwayat pesananmu akan muncul di sini setelah checkout.</p><button type="button" class="button button-primary" onclick="switchCustomerTab(\'menu\')">Mulai Pesan</button></div>';
            return;
        }
        container.innerHTML = orders.map(function (order) {
            var itemsHtml = (order.items || []).map(function (it) {
                return '<p>' + escapeHtml(it.name) + ' <span style="color:#796a5d;">x' + (Number(it.quantity) || 0) + '</span></p>';
            }).join("");
            var totalText = formatPriceSafe(order.total);
            var safeId = escapeHtml(order.orderId);
            return '' +
            '<article class="order-card">' +
              '<div class="order-card-header">' +
                '<div>' +
                  '<div class="order-code">' + safeId + '</div>' +
                  '<h3>' + escapeHtml(order.customerName) + '</h3>' +
                  '<div class="order-meta">' + escapeHtml(order.orderDate) + ' &bull; ' + escapeHtml(order.customerPhone) + '</div>' +
                '</div>' +
                '<span class="status-badge ' + statusBadgeClass(order.status) + '">' + escapeHtml(order.status) + '</span>' +
              '</div>' +
              '<div class="order-items-summary">' + (itemsHtml || '<p>-</p>') + '</div>' +
              '<div class="order-card-footer">' +
                '<div><span class="order-total-label">Total Pesanan</span><div class="order-total-val">' + totalText + '</div></div>' +
                '<div class="order-card-actions">' +
                  '<button type="button" class="btn-sm btn-sm-outline" data-order-detail="' + safeId + '">Detail</button>' +
                  '<button type="button" class="btn-sm btn-sm-danger" data-order-delete="' + safeId + '">Hapus</button>' +
                '</div>' +
              '</div>' +
            '</article>';
        }).join("");
    }
    window.renderCustomerOrders = renderCustomerOrders;

    function openOrderDetail(orderId) {
        var orders = getLocalOrdersSafe().map(normalizeOrder);
        var order = orders.find(function (o) { return String(o.orderId) === String(orderId); });
        if (!order) { showNotify("error", "Pesanan Tidak Ditemukan", "Detail pesanan tidak tersedia."); return; }
        window.__lastOrderDetail = order;
        var body = document.getElementById("orderDetailBody");
        if (!body) return;
        var totalText = formatPriceSafe(order.total);
        var items = (order.items && order.items.length) ? order.items : [];
        var itemsHtml = items.map(function (it) {
            var qty = Number(it.quantity) || 0;
            var price = Number(it.price) || 0;
            return '<div class="detail-item-row">' +
                '<div><div class="detail-item-name">' + escapeHtml(it.name) + '</div><div class="detail-item-sub">' + qty + ' x ' + formatPriceSafe(price) + '</div></div>' +
                '<div class="detail-item-price">' + formatPriceSafe(price * qty) + '</div>' +
            '</div>';
        }).join("");
        if (!itemsHtml) itemsHtml = '<div class="detail-item-row"><div class="detail-item-name">-</div><div class="detail-item-price">-</div></div>';

        body.innerHTML =
            '<div class="detail-grid">' +
              '<div class="detail-box"><span class="detail-label">Nomor Pesanan</span><div class="detail-value">' + escapeHtml(order.orderId) + '</div></div>' +
              '<div class="detail-box"><span class="detail-label">Status</span><div class="detail-value"><span class="status-badge ' + statusBadgeClass(order.status) + '">' + escapeHtml(order.status) + '</span></div></div>' +
              '<div class="detail-box"><span class="detail-label">Nama Pemesan</span><div class="detail-value">' + escapeHtml(order.customerName) + '</div></div>' +
              '<div class="detail-box"><span class="detail-label">No. WhatsApp</span><div class="detail-value">' + escapeHtml(order.customerPhone) + '</div></div>' +
              '<div class="detail-box" style="grid-column:1/-1;"><span class="detail-label">Alamat Pengantaran</span><div class="detail-value">' + escapeHtml(order.customerAddress) + '</div></div>' +
              '<div class="detail-box"><span class="detail-label">Tanggal Pesanan</span><div class="detail-value">' + escapeHtml(order.orderDate) + '</div></div>' +
              '<div class="detail-box"><span class="detail-label">Catatan</span><div class="detail-value">' + escapeHtml(order.orderNotes || "-") + '</div></div>' +
            '</div>' +
            '<div class="detail-items">' + itemsHtml + '</div>' +
            '<div class="detail-total"><span>Total Pesanan</span><strong>' + totalText + '</strong></div>';
        openModal("orderDetailModal");
    }
    window.openOrderDetail = openOrderDetail;
    window.openOrderDetailModal = openOrderDetail;

    function requestDeleteHistory(orderId) {
        showConfirm({
            title: "Hapus History Pesanan?",
            message: "Pesanan " + orderId + " akan dihapus dari riwayat perangkat ini.",
            okText: "Ya, Hapus",
            onConfirm: function () {
                var orders = getLocalOrdersSafe().filter(function (o) { return String(o.orderId || o.order_number) !== String(orderId); });
                saveLocalOrdersSafe(orders);
                renderCustomerOrders();
                renderAdminOrders();
                renderAdminDashboard();
                showNotify("success", "History Dihapus", "Riwayat pesanan berhasil dihapus.");
            }
        });
    }
    window.requestDeleteHistory = requestDeleteHistory;

    function requestDeleteAllHistory() {
        var orders = getLocalOrdersSafe();
        if (!orders.length) { showNotify("error", "Tidak Ada History", "Belum ada riwayat pesanan untuk dihapus."); return; }
        showConfirm({
            title: "Hapus Semua History?",
            message: "Semua riwayat pesanan di perangkat ini akan dihapus. Tindakan ini tidak dapat dibatalkan.",
            okText: "Hapus Semua",
            onConfirm: function () {
                saveLocalOrdersSafe([]);
                renderCustomerOrders();
                renderAdminOrders();
                renderAdminDashboard();
                showNotify("success", "Semua History Dihapus", "Riwayat pesanan berhasil dikosongkan.");
            }
        });
    }
    window.requestDeleteAllHistory = requestDeleteAllHistory;

    document.addEventListener("click", function (e) {
        var detailBtn = e.target.closest("[data-order-detail]");
        if (detailBtn) { openOrderDetail(detailBtn.getAttribute("data-order-detail")); return; }
        var delBtn = e.target.closest("[data-order-delete]");
        if (delBtn) { requestDeleteHistory(delBtn.getAttribute("data-order-delete")); return; }
    });


    /* ---------- Admin Auth (demo/local) ---------- */
    var ADMIN_SESSION_KEY = "sadameAdminSession";
    var ADMIN_ACCOUNTS_KEY = "sadameAdminAccounts";
    var DEFAULT_ADMIN = { name: "Admin Sadame", email: "admin@sadame.id", password: "admin123" };

    function getAdminAccounts() {
        var accounts = [];
        try { accounts = JSON.parse(localStorage.getItem(ADMIN_ACCOUNTS_KEY)) || []; } catch (e) { accounts = []; }
        if (!accounts.some(function (a) { return (a.email || "").toLowerCase() === DEFAULT_ADMIN.email; })) {
            accounts.unshift(DEFAULT_ADMIN);
            localStorage.setItem(ADMIN_ACCOUNTS_KEY, JSON.stringify(accounts));
        }
        return accounts;
    }
    function saveAdminAccounts(accounts) { localStorage.setItem(ADMIN_ACCOUNTS_KEY, JSON.stringify(accounts || [])); }
    function getAdminSession() { try { return JSON.parse(localStorage.getItem(ADMIN_SESSION_KEY)); } catch (e) { return null; } }
    function setAdminSession(session) {
        if (session) localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
        else localStorage.removeItem(ADMIN_SESSION_KEY);
    }

    window.__adminMode = false;
    var activeAdminTab = "penghasilan";

    function setWorkspaceMode(mode) {
        var isAdmin = mode === "admin";
        window.__adminMode = isAdmin;
        var cw = document.getElementById("customerWorkspace");
        var aw = document.getElementById("adminWorkspace");
        var ch = document.getElementById("customerHeader");
        var ah = document.getElementById("adminHeader");
        var cbn = document.getElementById("customerBottomNav");
        var abn = document.getElementById("adminBottomNav");
        if (cw) cw.classList.toggle("hidden", isAdmin);
        if (aw) aw.classList.toggle("hidden", !isAdmin);
        if (ch) ch.classList.toggle("hidden", isAdmin);
        if (ah) ah.classList.toggle("hidden", !isAdmin);
        if (cbn) cbn.classList.toggle("hidden", isAdmin);
        if (abn) abn.classList.toggle("hidden", !isAdmin);
        if (isAdmin) {
            var sess = getAdminSession();
            var nameEl = document.getElementById("adminGreetingName");
            if (nameEl) nameEl.textContent = (sess && sess.name) ? sess.name : "Admin";
            switchAdminTab(activeAdminTab || "penghasilan", { preserveScroll: true });
            renderAdminDashboard();
            renderAdminOrders();
            renderAdminMenu();
        } else {
            switchCustomerTab(activeCustomerTab || "beranda", { preserveScroll: true });
        }
    }

    function openAdminAuthModal(tab) {
        var sess = getAdminSession();
        if (sess && sess.email) {
            setWorkspaceMode("admin");
            showNotify("success", "Mode Admin Aktif", "Anda masuk sebagai " + (sess.name || "Admin") + ".");
            return;
        }
        switchAdminAuthTab(tab || "login");
        openModal("adminAuthModal");
    }
    window.openAdminAuthModal = openAdminAuthModal;

    function switchAdminAuthTab(tab) {
        var tabs = { login: "adminLoginForm", register: "adminRegisterForm", forgot: "adminForgotForm" };
        Object.keys(tabs).forEach(function (k) {
            var form = document.getElementById(tabs[k]);
            var btn = document.querySelector('.auth-tab-btn[data-auth-tab="' + k + '"]');
            if (form) form.classList.toggle("active", k === tab);
            if (btn) btn.classList.toggle("active", k === tab);
        });
    }
    window.switchAdminAuthTab = switchAdminAuthTab;

    function fillDemoAdmin() {
        var e = document.getElementById("adminLoginEmail");
        var p = document.getElementById("adminLoginPassword");
        if (e) e.value = DEFAULT_ADMIN.email;
        if (p) p.value = DEFAULT_ADMIN.password;
    }
    window.fillDemoAdmin = fillDemoAdmin;

    function handleAdminLogin(event) {
        event.preventDefault();
        var email = (document.getElementById("adminLoginEmail").value || "").trim().toLowerCase();
        var password = (document.getElementById("adminLoginPassword").value || "").trim();
        if (!email || !password) { showNotify("error", "Login Gagal", "Email dan password wajib diisi."); return; }
        var account = getAdminAccounts().find(function (a) { return (a.email || "").toLowerCase() === email && a.password === password; });
        if (!account) { showNotify("error", "Login Gagal", "Email atau password admin tidak sesuai."); return; }
        setAdminSession({ name: account.name || "Admin", email: account.email });
        closeModal("adminAuthModal");
        document.getElementById("adminLoginForm").reset();
        setWorkspaceMode("admin");
        showNotify("success", "Login Berhasil", "Selamat datang, " + (account.name || "Admin") + ". Mode admin aktif.");
    }
    window.handleAdminLogin = handleAdminLogin;

    function handleAdminRegister(event) {
        event.preventDefault();
        var name = (document.getElementById("adminRegName").value || "").trim();
        var email = (document.getElementById("adminRegEmail").value || "").trim().toLowerCase();
        var password = (document.getElementById("adminRegPassword").value || "").trim();
        if (!name || !email || !password) { showNotify("error", "Pendaftaran Gagal", "Semua field pendaftaran wajib diisi."); return; }
        if (password.length < 6) { showNotify("error", "Pendaftaran Gagal", "Password minimal 6 karakter."); return; }
        var accounts = getAdminAccounts();
        if (accounts.some(function (a) { return (a.email || "").toLowerCase() === email; })) {
            showNotify("error", "Pendaftaran Gagal", "Email admin sudah terdaftar. Silakan login."); return;
        }
        accounts.push({ name: name, email: email, password: password });
        saveAdminAccounts(accounts);
        document.getElementById("adminRegisterForm").reset();
        switchAdminAuthTab("login");
        var loginEmail = document.getElementById("adminLoginEmail");
        if (loginEmail) loginEmail.value = email;
        showNotify("success", "Akun Admin Dibuat", "Pendaftaran berhasil. Silakan login menggunakan akun admin baru.");
    }
    window.handleAdminRegister = handleAdminRegister;

    function handleAdminForgot(event) {
        event.preventDefault();
        var email = (document.getElementById("adminForgotEmail").value || "").trim().toLowerCase();
        if (!email) { showNotify("error", "Reset Gagal", "Masukkan email admin yang terdaftar."); return; }
        var account = getAdminAccounts().find(function (a) { return (a.email || "").toLowerCase() === email; });
        if (!account) { showNotify("error", "Email Tidak Ditemukan", "Email admin tidak ditemukan di perangkat ini."); return; }
        // Demo: tampilkan password secara aman di perangkat lokal (tanpa backend)
        showNotify("success", "Info Akun Admin", "Akun ditemukan: " + account.email + ". Password demo: " + account.password);
        document.getElementById("adminForgotForm").reset();
        switchAdminAuthTab("login");
    }
    window.handleAdminForgot = handleAdminForgot;

    function handleAdminLogout() {
        showConfirm({
            title: "Logout Admin?",
            message: "Anda akan keluar dari mode admin dan kembali ke tampilan pelanggan.",
            okText: "Ya, Logout",
            onConfirm: function () {
                setAdminSession(null);
                setWorkspaceMode("customer");
                showNotify("success", "Logout Berhasil", "Mode admin ditutup. Anda kembali ke tampilan pelanggan.");
            }
        });
    }
    window.handleAdminLogout = handleAdminLogout;


    /* ---------- Admin Tabs ---------- */
    function switchAdminTab(tabName, opts) {
        activeAdminTab = tabName || "penghasilan";
        // Ensure admin workspace is visible when switching admin tabs
        var cw = document.getElementById("customerWorkspace");
        var aw = document.getElementById("adminWorkspace");
        var ch = document.getElementById("customerHeader");
        var ah = document.getElementById("adminHeader");
        var cbn = document.getElementById("customerBottomNav");
        var abn = document.getElementById("adminBottomNav");
        if (cw) cw.classList.add("hidden");
        if (aw) aw.classList.remove("hidden");
        if (ch) ch.classList.add("hidden");
        if (ah) ah.classList.remove("hidden");
        if (cbn) cbn.classList.add("hidden");
        if (abn) abn.classList.remove("hidden");
        window.__adminMode = true;

        document.querySelectorAll(".admin-page").forEach(function (p) {
            var id = p.id || "";
            var match = (id === "admin-page-" + activeAdminTab) || (id === "admin-tab-" + activeAdminTab);
            p.classList.toggle("active", match);
        });
        document.querySelectorAll("#adminBottomNav .bottom-nav-item[data-admin-tab]").forEach(function (btn) {
            btn.classList.toggle("active", btn.getAttribute("data-admin-tab") === activeAdminTab);
        });
        if (activeAdminTab === "penghasilan") renderAdminDashboard();
        if (activeAdminTab === "history") renderAdminOrders();
        if (activeAdminTab === "menu") renderAdminMenu();
        if (!opts || !opts.preserveScroll) window.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.switchAdminTab = switchAdminTab;

    /* ---------- Admin Dashboard (Penghasilan) ---------- */
    var incomePeriod = "all";
    function setIncomePeriod(period) {
        incomePeriod = period || "all";
        document.querySelectorAll(".period-btn[data-period]").forEach(function (btn) {
            btn.classList.toggle("active", btn.getAttribute("data-period") === incomePeriod);
        });
        renderAdminDashboard();
    }
    window.setIncomePeriod = setIncomePeriod;

    function getFilteredOrdersByPeriod() {
        var orders = getLocalOrdersSafe().map(normalizeOrder);
        return orders.filter(function (o) {
            if (incomePeriod === "all") return true;
            var d = orderDateObj(o);
            if (!d) return incomePeriod === "all";
            if (incomePeriod === "today") return isSameDay(d, new Date());
            if (incomePeriod === "week") return isInCurrentWeek(d);
            if (incomePeriod === "month") return isInCurrentMonth(d);
            return true;
        });
    }

    function isCompletedStatus(status) { var s=(status||'').toLowerCase(); return s.indexOf('selesai')>=0; }
    function isOngoingStatus(status) { var s=(status||'').toLowerCase(); return s.indexOf('batal')<0 && s.indexOf('selesai')<0; }

    function renderAdminDashboard() {
        var orders = getFilteredOrdersByPeriod();
        var all = getLocalOrdersSafe().map(normalizeOrder);
        var totalIncome = orders.reduce(function (s,o){ return s + (Number(o.total)||0); }, 0);
        var completedOrders = orders.filter(function(o){ return isCompletedStatus(o.status); });
        var ongoingOrders = orders.filter(function(o){ return isOngoingStatus(o.status); });
        var completedIncome = completedOrders.reduce(function(s,o){ return s + (Number(o.total)||0); }, 0);
        var ongoingIncome = ongoingOrders.reduce(function(s,o){ return s + (Number(o.total)||0); }, 0);
        var avg = orders.length ? Math.round(totalIncome / orders.length) : 0;

        var setText = function(id, val){ var el=document.getElementById(id); if(el) el.textContent = val; };
        setText("kpiTotalIncome", formatPriceSafe(totalIncome));
        setText("kpiTotalOrders", String(orders.length) + " pesanan");
        setText("kpiCompletedIncome", formatPriceSafe(completedIncome));
        setText("kpiCompletedCount", String(completedOrders.length) + " pesanan selesai");
        setText("kpiOngoingIncome", formatPriceSafe(ongoingIncome));
        setText("kpiOngoingCount", String(ongoingOrders.length) + " pesanan berjalan");
        setText("kpiAvgOrder", "Rata-rata: " + formatPriceSafe(avg));
        var monthOrders = all.filter(function(o){ return isInCurrentMonth(orderDateObj(o)); });
        var monthEl = document.getElementById("kpiMonthCount");
        if (monthEl) monthEl.textContent = String(monthOrders.length) + " pesanan bulan ini";

        renderWeeklyIncomeChart(all);
        renderCategoryBreakdown(orders.length ? orders : all);
        renderIncomeReport(orders);
        renderRecentAdminOrders(all);
        updateOrderBadge();
    }
    window.renderAdminDashboard = renderAdminDashboard;

    function renderWeeklyIncomeChart(orders) {
        var chart = document.getElementById("weeklyIncomeChart");
        if (!chart) return;
        var labels = ["Sen","Sel","Rab","Kam","Jum","Sab","Min"];
        var now = new Date();
        var day = (now.getDay() + 6) % 7; // monday 0
        var start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);
        var totals = [0,0,0,0,0,0,0];
        orders.forEach(function(o){
            var d = orderDateObj(o);
            if (!d) return;
            var diff = Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate()) - start) / 86400000);
            if (diff >=0 && diff < 7) totals[diff] += (Number(o.total)||0);
        });
        var max = Math.max.apply(null, totals.concat([1]));
        chart.innerHTML = totals.map(function(v,i){
            var h = Math.max(6, Math.round((v/max) * 180));
            return '<div class="chart-col">' +
                '<div class="chart-bar-wrap"><div class="chart-bar" style="height:' + h + 'px" title="' + escapeHtml(formatPriceSafe(v)) + '"></div></div>' +
                '<div class="chart-label">' + labels[i] + '</div>' +
                '<div class="chart-value">' + escapeHtml(shortRp(v)) + '</div>' +
            '</div>';
        }).join("");
    }
    function shortRp(n){
        n = Number(n)||0;
        if (n >= 1000000) return 'Rp' + (n/1000000).toFixed(n%1000000===0?0:1) + 'jt';
        if (n >= 1000) return 'Rp' + Math.round(n/1000) + 'rb';
        return 'Rp' + n;
    }

    function renderCategoryBreakdown(orders) {
        var container = document.getElementById("categoryBreakdown");
        if (!container) return;
        var map = {};
        orders.forEach(function(o){
            (o.items||[]).forEach(function(it){
                var name = it.name || 'Item';
                var key = categorizeItemName(name, it.type);
                map[key] = (map[key]||0) + ((Number(it.price)||0) * (Number(it.quantity)||0));
            });
        });
        var entries = Object.keys(map).map(function(k){ return {label:k, value:map[k]}; }).sort(function(a,b){ return b.value-a.value; });
        if (!entries.length) { container.innerHTML = '<p style="color:#796a5d;font-size:13px;">Belum ada data kategori dari pesanan.</p>'; return; }
        var max = Math.max.apply(null, entries.map(function(e){return e.value;}).concat([1]));
        container.innerHTML = entries.slice(0,6).map(function(e){
            var pct = Math.round((e.value/max)*100);
            return '<div class="breakdown-row">' +
                '<div class="breakdown-label">' + escapeHtml(e.label) + '</div>' +
                '<div class="breakdown-track"><div class="breakdown-fill" style="width:' + pct + '%"></div></div>' +
                '<div class="breakdown-val">' + escapeHtml(formatPriceSafe(e.value)) + '</div>' +
            '</div>';
        }).join("");
    }
    function categorizeItemName(name, type){
        if (type === 'package') return 'Paket';
        var n = (name||'').toLowerCase();
        if (/ayam|iga|sapi|rendang|teri|telur/.test(n)) return 'Lauk';
        if (/nasi/.test(n)) return 'Nasi';
        if (/tumis|sayur|capcay|sop|tahu|tempe/.test(n)) return 'Sayur';
        if (/sambal/.test(n)) return 'Sambal';
        if (/es|teh|jeruk|kopi|minum/.test(n)) return 'Minuman';
        if (/pisang|buah|puding|dessert/.test(n)) return 'Dessert';
        return 'Lainnya';
    }

    function renderIncomeReport(orders) {
        var body = document.getElementById("incomeReportBody");
        if (!body) return;
        if (!orders.length) { body.innerHTML = '<tr><td colspan="6" style="padding:18px;color:#796a5d;">Belum ada data untuk periode ini.</td></tr>'; return; }
        var rows = orders.map(normalizeOrder).sort(function(a,b){ return String(b.orderDate).localeCompare(String(a.orderDate)); });
        body.innerHTML = rows.slice(0, 30).map(function(o){
            var itemCount = (o.items||[]).reduce(function(s,i){ return s + (Number(i.quantity)||0); }, 0);
            return '<tr>' +
                '<td>' + escapeHtml(o.orderDate) + '</td>' +
                '<td>' + escapeHtml(o.orderId) + '</td>' +
                '<td>' + escapeHtml(o.customerName) + '</td>' +
                '<td>' + itemCount + ' item</td>' +
                '<td><span class="status-badge ' + statusBadgeClass(o.status) + '">' + escapeHtml(o.status) + '</span></td>' +
                '<td><strong>' + escapeHtml(formatPriceSafe(o.total)) + '</strong></td>' +
            '</tr>';
        }).join("");
    }


    /* ---------- Admin Order History / Status ---------- */
    var adminStatusFilter = "Semua";
    function setAdminStatusFilter(status) {
        adminStatusFilter = status || "Semua";
        document.querySelectorAll(".status-filter-btn[data-status]").forEach(function(btn){
            btn.classList.toggle("active", btn.getAttribute("data-status") === adminStatusFilter);
        });
        renderAdminOrders();
    }
    window.setAdminStatusFilter = setAdminStatusFilter;

    function renderRecentAdminOrders(allOrders) {
        var container = document.getElementById("adminRecentOrders");
        if (!container) return;
        var orders = (allOrders || getLocalOrdersSafe()).map(normalizeOrder).slice().reverse().slice(0,5);
        if (!orders.length) { container.innerHTML = '<div class="empty-state" style="padding:18px 0;"><h3>Belum ada pesanan</h3><p>Pesanan baru akan muncul di sini.</p></div>'; return; }
        container.innerHTML = orders.map(function(o){
            return '<div class="recent-order-row">' +
                '<div><div class="recent-order-id">' + escapeHtml(o.orderId) + '</div><div class="recent-order-name">' + escapeHtml(o.customerName) + '</div></div>' +
                '<div><span class="status-badge ' + statusBadgeClass(o.status) + '">' + escapeHtml(o.status) + '</span></div>' +
                '<div class="recent-order-total">' + escapeHtml(formatPriceSafe(o.total)) + '</div>' +
            '</div>';
        }).join("");
    }

    function renderAdminOrders() {
        var container = document.getElementById("adminOrderList");
        if (!container) return;
        var q = ((document.getElementById("adminOrderSearch") || {}).value || "").toLowerCase().trim();
        var orders = getLocalOrdersSafe().map(normalizeOrder).slice().reverse();
        if (adminStatusFilter && adminStatusFilter !== "Semua") {
            orders = orders.filter(function(o){ return (o.status || "") === adminStatusFilter; });
        }
        if (q) {
            orders = orders.filter(function(o){
                return (o.orderId||"").toLowerCase().indexOf(q) >= 0 || (o.customerName||"").toLowerCase().indexOf(q) >= 0 || (o.customerPhone||"").toLowerCase().indexOf(q) >= 0;
            });
        }
        updateOrderBadge();
        if (!orders.length) {
            container.innerHTML = '<div class="empty-state"><h3>Tidak ada pesanan</h3><p>Belum ada data yang cocok dengan filter/pencarian.</p></div>';
            return;
        }
        container.innerHTML = orders.map(function(order){
            var itemsHtml = (order.items||[]).map(function(it){ return '<p>' + escapeHtml(it.name) + ' <span style="color:#796a5d;">x' + (Number(it.quantity)||0) + '</span></p>'; }).join("");
            var safeId = escapeHtml(order.orderId);
            return '<article class="order-card admin-order-card">' +
              '<div class="order-card-header">' +
                '<div>' +
                  '<div class="order-code">' + safeId + '</div>' +
                  '<h3>' + escapeHtml(order.customerName) + '</h3>' +
                  '<div class="order-meta">' + escapeHtml(order.orderDate) + ' &bull; ' + escapeHtml(order.customerPhone) + '</div>' +
                  '<div class="order-meta">' + escapeHtml(order.customerAddress) + '</div>' +
                '</div>' +
                '<span class="status-badge ' + statusBadgeClass(order.status) + '">' + escapeHtml(order.status) + '</span>' +
              '</div>' +
              '<div class="order-items-summary">' + (itemsHtml || '<p>-</p>') + '</div>' +
              '<div class="order-card-footer admin-order-footer">' +
                '<div><span class="order-total-label">Total</span><div class="order-total-val">' + escapeHtml(formatPriceSafe(order.total)) + '</div></div>' +
                '<div class="admin-order-controls">' +
                  '<select class="status-select" data-status-select="' + safeId + '">' +
                    ['Menunggu Konfirmasi','Diproses','Dikirim','Selesai','Dibatalkan'].map(function(s){
                      return '<option value="' + escapeHtml(s) + '"' + (s===order.status ? ' selected' : '') + '>' + escapeHtml(s) + '</option>';
                    }).join('') +
                  '</select>' +
                  '<button type="button" class="btn-sm btn-sm-outline" data-order-detail="' + safeId + '">Detail</button>' +
                  '<button type="button" class="btn-sm btn-sm-danger" data-order-delete="' + safeId + '">Hapus</button>' +
                '</div>' +
              '</div>' +
            '</article>';
        }).join("");
    }
    window.renderAdminOrders = renderAdminOrders;

    document.addEventListener("change", function(e){
        var sel = e.target.closest("[data-status-select]");
        if (!sel) return;
        var orderId = sel.getAttribute("data-status-select");
        var newStatus = sel.value;
        var orders = getLocalOrdersSafe().map(normalizeOrder);
        var idx = orders.findIndex(function(o){ return String(o.orderId) === String(orderId); });
        if (idx < 0) return;
        orders[idx].status = newStatus;
        saveLocalOrdersSafe(orders);
        updateOrderBadge();
        renderCustomerOrders();
        renderAdminOrders();
        renderAdminDashboard();
        showNotify("success", "Status Diperbarui", "Status pesanan " + orderId + " diubah menjadi " + newStatus + ".");
    });

    // adminOrderSearch binding handled on DOMContentLoaded/init


    /* ---------- Admin Menu Management ---------- */
    function getMenuDataSafe(){ return (typeof menuData !== 'undefined' && Array.isArray(menuData)) ? menuData : (Array.isArray(window.menuData) ? window.menuData : []); }
    function getPackageDataSafe(){ return (typeof packageData !== 'undefined' && Array.isArray(packageData)) ? packageData : (Array.isArray(window.packageData) ? window.packageData : []); }

    function renderAdminMenu() {
        var container = document.getElementById("adminMenuGrid");
        if (!container) return;
        var menus = getMenuDataSafe();
        var pkgs = getPackageDataSafe();
        var items = menus.map(function(m){ return { kind:'menu', id:m.id, name:m.name, category:m.category, price:m.price, image:m.image, desc:m.description, label:m.favorite?'Favorit':'Menu' }; })
            .concat(pkgs.map(function(p){ return { kind:'paket', id:p.id, name:p.name, category:p.category||'Paket', price:p.price, image:'', desc:p.description, label:p.label||'Paket' }; }));
        if (!items.length) { container.innerHTML = '<div class="empty-state"><h3>Belum ada menu</h3><p>Tambahkan menu baru untuk ditampilkan ke pelanggan.</p></div>'; return; }
        container.innerHTML = items.map(function(item){
            var safeKind = escapeHtml(item.kind);
            var safeId = escapeHtml(String(item.id));
            var img = item.image ? '<img class="admin-menu-thumb" src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" onerror="this.style.display=\'none\'">' : '<div class="admin-menu-thumb admin-menu-thumb-fallback">Menu</div>';
            return '<article class="admin-menu-card">' +
                img +
                '<div class="admin-menu-body">' +
                  '<div class="admin-menu-top"><span class="menu-badge">' + escapeHtml(item.label) + '</span><span class="admin-menu-kind">' + safeKind + '</span></div>' +
                  '<h3>' + escapeHtml(item.name) + '</h3>' +
                  '<p class="admin-menu-cat">' + escapeHtml(item.category) + '</p>' +
                  '<p class="admin-menu-desc">' + escapeHtml(item.desc || '-') + '</p>' +
                  '<div class="admin-menu-foot"><strong>' + escapeHtml(formatPriceSafe(item.price)) + '</strong>' +
                    '<button type="button" class="btn-sm btn-sm-danger" data-admin-delete-item="' + safeKind + ':' + safeId + '">Hapus</button>' +
                  '</div>' +
                '</div>' +
            '</article>';
        }).join("");
    }
    window.renderAdminMenu = renderAdminMenu;

    function openAddMenuModal() { openModal('addMenuModal'); }
    window.openAddMenuModal = openAddMenuModal;

    function handleAddMenuSubmit(event) {
        event.preventDefault();
        var name = (document.getElementById('addMenuName').value || '').trim();
        var category = (document.getElementById('addMenuCategory').value || '').trim();
        var type = (document.getElementById('addMenuType').value || 'menu').trim();
        var price = Number(document.getElementById('addMenuPrice').value || 0);
        var label = (document.getElementById('addMenuLabel').value || '').trim();
        var desc = (document.getElementById('addMenuDesc').value || '').trim();
        var image = (document.getElementById('addMenuImage').value || '').trim();
        if (!name || !category || !price) { showNotify('error','Data Belum Lengkap','Nama, kategori, dan harga menu wajib diisi.'); return; }
        if (type === 'paket') {
            var pkgs = getPackageDataSafe();
            var newPkg = { id: Date.now(), name:name, label: label||'Paket', description: desc||'Paket menu pilihan.', price: price, featured: /best/i.test(label||''), features: desc ? desc.split(',').map(function(s){return s.trim();}).filter(Boolean).slice(0,6) : ['Menu pilihan', 'Porsi sesuai paket', 'Siap untuk acara'] };
            pkgs.push(newPkg); if (typeof packageData !== 'undefined') { packageData = pkgs; } window.packageData = pkgs;
            try { if (typeof window.renderPackages === 'function') window.renderPackages(); } catch(e) {}
        } else {
            var menus = getMenuDataSafe();
            var newMenu = { id: Date.now(), name:name, category:category, price:price, image: image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80', description: desc||'Menu khas Sadame Catering.', favorite: /favorit|best|rekom/i.test(label||'') };
            menus.push(newMenu); if (typeof menuData !== 'undefined') { menuData = menus; } window.menuData = menus;
            try { if (typeof window.renderFavorites === 'function') window.renderFavorites(); } catch(e) {}
            try { if (typeof window.renderCategories === 'function') window.renderCategories(); } catch(e) {}
            try { if (typeof window.renderMenu === 'function') window.renderMenu(); } catch(e) {}
        }
        renderAdminMenu();
        closeModal('addMenuModal');
        var form = document.getElementById('addMenuForm'); if (form) form.reset();
        showNotify('success','Menu Berhasil Ditambahkan', name + ' berhasil ditambahkan ke daftar menu.');
    }
    window.handleAddMenuSubmit = handleAddMenuSubmit;

    document.addEventListener('click', function(e){
        var btn = e.target.closest('[data-admin-delete-item]');
        if (!btn) return;
        var val = btn.getAttribute('data-admin-delete-item') || '';
        var parts = val.split(':');
        var kind = parts[0]; var id = parts.slice(1).join(':');
        var name = 'item ini';
        if (kind === 'menu') { var m = getMenuDataSafe().find(function(x){ return String(x.id)===String(id); }); if (m) name = m.name; }
        else { var p = getPackageDataSafe().find(function(x){ return String(x.id)===String(id); }); if (p) name = p.name; }
        showConfirm({
            title: 'Hapus Item Menu?',
            message: name + ' akan dihapus dari daftar. Item yang sudah ada di keranjang tidak otomatis berubah.',
            okText: 'Ya, Hapus',
            onConfirm: function(){
                if (kind === 'menu') {
                    var _nm = getMenuDataSafe().filter(function(x){ return String(x.id)!==String(id); }); if (typeof menuData !== 'undefined') { menuData = _nm; } window.menuData = _nm;
                    try { if (typeof window.renderFavorites === 'function') window.renderFavorites(); } catch(e) {}
                    try { if (typeof window.renderCategories === 'function') window.renderCategories(); } catch(e) {}
                    try { if (typeof window.renderMenu === 'function') window.renderMenu(); } catch(e) {}
                } else {
                    var _np = getPackageDataSafe().filter(function(x){ return String(x.id)!==String(id); }); if (typeof packageData !== 'undefined') { packageData = _np; } window.packageData = _np;
                    try { if (typeof window.renderPackages === 'function') window.renderPackages(); } catch(e) {}
                }
                renderAdminMenu();
                showNotify('success','Menu Dihapus', name + ' berhasil dihapus.');
            }
        });
    });


    /* ---------- Non-breaking integration hooks ---------- */
    function safeCall(fnName) {
        var fn = window[fnName];
        if (typeof fn === "function") {
            try { return fn.apply(window, Array.prototype.slice.call(arguments, 1)); } catch (e) { console.error("UI hook error for", fnName, e); }
        }
    }

    // Wrap renderCart to keep existing logic and update badges/subtotal visibility
    if (typeof window.renderCart === "function" && !window.__renderCartWrapped) {
        var __origRenderCart = window.renderCart;
        window.renderCart = function () {
            var result = __origRenderCart.apply(this, arguments);
            try { updateCartBadge(); } catch (e) {}
            try {
                var subtotalEl = document.getElementById('cartSubtotal');
                if (subtotalEl && typeof getCartTotal === 'function' && typeof formatPrice === 'function') {
                    subtotalEl.textContent = formatPrice(getCartTotal());
                }
            } catch (e) {}
            try {
                // Make "Pilih Menu" empty-cart link work with tabs (non-breaking enhancement)
                var cartItems = document.getElementById('cartItems');
                if (cartItems) {
                    cartItems.querySelectorAll('a[href="#menu"]').forEach(function(a){
                        a.addEventListener('click', function(ev){ ev.preventDefault(); switchCustomerTab('menu'); }, { once: true });
                    });
                }
            } catch (e) {}
            return result;
        };
        try { renderCart = window.renderCart; } catch(e) {} // update global binding for internal calls
        window.__renderCartWrapped = true;
    }

    // Wrap checkout: preserve original validation/message, but also switch to Keranjang tab so form is visible
    if (typeof window.checkout === "function" && !window.__checkoutWrapped) {
        var __origCheckout = window.checkout;
        window.checkout = function () {
            var cartRef2 = (typeof cart !== 'undefined') ? cart : window.cart;
            if (!cartRef2 || cartRef2.length === 0) {
                return __origCheckout.apply(this, arguments);
            }
            // Ensure cart tab is visible then run original (original scrolls to #order)
            try { switchCustomerTab('keranjang', { preserveScroll: true }); } catch (e) {}
            var r = __origCheckout.apply(this, arguments);
            // Ensure the form is in view after tab paint
            setTimeout(function(){
                var orderSection = document.getElementById('order');
                if (orderSection) orderSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 120);
            return r;
        };
        try { checkout = window.checkout; } catch(e) {}
        window.__checkoutWrapped = true;
    }


    // Wrap catalog renders so admin "Kelola Menu" stays in sync after async init/load
    ['renderMenu','renderFavorites','renderCategories','renderPackages'].forEach(function(name){
        var fn = window[name];
        if (typeof fn === 'function' && !fn.__uiCatalogWrapped) {
            var orig = fn;
            var wrapped = function(){
                var r = orig.apply(this, arguments);
                try { renderAdminMenu(); } catch(e) {}
                return r;
            };
            wrapped.__uiCatalogWrapped = true;
            window[name] = wrapped;
            try {
                if (name === 'renderMenu') renderMenu = wrapped;
                else if (name === 'renderFavorites') renderFavorites = wrapped;
                else if (name === 'renderCategories') renderCategories = wrapped;
                else if (name === 'renderPackages') renderPackages = wrapped;
            } catch(e) {}
        }
    });

    // If initWebsite exists (async), refresh admin panels after it completes
    if (typeof window.initWebsite === 'function' && !window.__initWebsiteWrapped) {
        var __origInitWebsite = window.initWebsite;
        var wrappedInit = async function(){
            var r = await __origInitWebsite.apply(this, arguments);
            try { renderAdminMenu(); } catch(e) {}
            try { renderAdminDashboard(); } catch(e) {}
            try { renderAdminOrders(); } catch(e) {}
            try { updateCartBadge(); updateOrderBadge(); } catch(e) {}
            return r;
        };
        window.initWebsite = wrappedInit;
        try { initWebsite = wrappedInit; } catch(e) {}
        window.__initWebsiteWrapped = true;
    }

    // Wrap showOrderSuccess to also refresh order badges/history UI
    if (typeof window.showOrderSuccess === "function" && !window.__showOrderSuccessWrapped) {
        var __origShowOrderSuccess = window.showOrderSuccess;
        window.showOrderSuccess = function () {
            // Ensure success section (in Beranda tab) is visible
            try { switchCustomerTab('beranda', { preserveScroll: true }); } catch (e) {}
            var result = __origShowOrderSuccess.apply(this, arguments);
            try { updateOrderBadge(); renderCustomerOrders(); renderAdminOrders(); renderAdminDashboard(); } catch (e) {}
            try {
                var success = document.getElementById('orderSuccess');
                if (success) {
                    success.style.display = 'block';
                    success.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            } catch (e) {}
            return result;
        };
        try { showOrderSuccess = window.showOrderSuccess; } catch(e) {}
        window.__showOrderSuccessWrapped = true;
    }

    // Ensure cart badge is updated after any cart mutation functions that may be called directly
    ['addToCart','addPackageToCart','updateCartQuantity','removeCartItem'].forEach(function(name){
        var fn = window[name];
        if (typeof fn === 'function' && !fn.__uiWrapped) {
            var orig = fn;
            var wrapped = function(){
                var r = orig.apply(this, arguments);
                try { updateCartBadge(); } catch(e) {}
                return r;
            };
            wrapped.__uiWrapped = true;
            window[name] = wrapped;
            try {
                if (name === 'addToCart') { addToCart = wrapped; }
                else if (name === 'addPackageToCart') { addPackageToCart = wrapped; }
                else if (name === 'updateCartQuantity') { updateCartQuantity = wrapped; }
                else if (name === 'removeCartItem') { removeCartItem = wrapped; }
            } catch(e) { /* ignore */ }
        }
    });

    // When order is submitted successfully, existing submitOrder calls saveOrderToSupabase + localStorage push + showOrderSuccess + sendOrderToWhatsApp.
    // We also refresh badges after submit by wrapping submitOrder.
    if (typeof window.submitOrder === "function" && !window.__submitOrderWrapped) {
        var __origSubmitOrder = window.submitOrder;
        window.submitOrder = async function () {
            var r = await __origSubmitOrder.apply(this, arguments);
            try { updateOrderBadge(); renderCustomerOrders(); renderAdminOrders(); renderAdminDashboard(); updateCartBadge(); } catch (e) {}
            return r;
        };
        try { submitOrder = window.submitOrder; } catch(e) {}
        window.__submitOrderWrapped = true;
    }

    // Make the #orderSuccess action buttons work with tabs (they use inline onclick already in new HTML)
    // Also hide success block when switching tabs? keep as-is.

    // Rebind handlers that were attached by reference in original code, so wrappers apply.
    function rebindCoreHandlers() {
        try {
            var checkoutBtn = document.getElementById('checkoutButton');
            if (checkoutBtn && !checkoutBtn.__uiRebound) {
                var c2 = checkoutBtn.cloneNode(true);
                checkoutBtn.parentNode.replaceChild(c2, checkoutBtn);
                c2.addEventListener('click', function(){ if (typeof window.checkout === 'function') window.checkout(); });
                c2.__uiRebound = true;
            }
        } catch (e) {}
        try {
            var form = document.getElementById('orderForm');
            if (form && !form.__uiRebound) {
                var f2 = form.cloneNode(true);
                form.parentNode.replaceChild(f2, form);
                f2.addEventListener('submit', function(ev){ ev.preventDefault(); if (typeof window.submitOrder === 'function') return window.submitOrder(ev); });
                f2.__uiRebound = true;
            }
        } catch (e) {}
        try {
            var showAllBtn = document.getElementById('showAllMenu');
            if (showAllBtn && !showAllBtn.__uiRebound) {
                // original bound by reference to inline anonymous; leave it (it calls renderMenu which we didn't wrap badly)
                // but ensure it still works after potential clone? no clone here.
                showAllBtn.__uiRebound = true;
            }
        } catch (e) {}
    }

    // Admin search input may not exist at bind time; bind safely on DOM ready too
    function bindAdminSearch(){
        var s = document.getElementById('adminOrderSearch');
        if (s && !s.__bound) { s.addEventListener('input', function(){ renderAdminOrders(); }); s.__bound = true; }
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function(){ bindAdminSearch(); rebindCoreHandlers(); });
    } else {
        bindAdminSearch();
        rebindCoreHandlers();
    }

    // Expose for inline handlers safety
    window.switchCustomerTab = window.switchCustomerTab || switchCustomerTab;
    window.switchAdminTab = window.switchAdminTab || switchAdminTab;
    window.openAdminAuthModal = window.openAdminAuthModal || openAdminAuthModal;

    // Initial UI sync after existing initWebsite() renders
    function initialUISync() {
        try { updateCartBadge(); } catch(e) {}
        try { updateOrderBadge(); } catch(e) {}
        try { renderCustomerOrders(); } catch(e) {}
        try { renderAdminOrders(); } catch(e) {}
        try { renderAdminDashboard(); } catch(e) {}
        try { renderAdminMenu(); } catch(e) {}
        try { if (typeof window.renderCart === 'function') window.renderCart(); } catch(e) {} // sync subtotal/badges after wrappers
        // Admin remains locked by default
        try {
            var sess = getAdminSession();
            if (sess && sess.email) {
                // keep customer mode by default on load for safety; admin can click login to enter
            }
        } catch(e) {}
        // Ensure default tab (don't override admin mode if active)
        try { if (!window.__adminMode) switchCustomerTab(activeCustomerTab || 'beranda', { preserveScroll: true }); } catch(e) {}
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function(){ setTimeout(initialUISync, 60); });
    } else {
        setTimeout(initialUISync, 60);
    }

    // Also sync after window load in case initWebsite is async
    window.addEventListener('load', function(){ setTimeout(initialUISync, 120); });

})();

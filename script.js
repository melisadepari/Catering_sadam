
/* =========================================
   SADAME CATERING - JAVASCRIPT
   ========================================= */

/* =========================================
   1. DATA MENU CATERING
   ========================================= */

const menuData = [
  
  // ===================================
  // MENU FAVORIT
  // ===================================
  {
    id: 1,
    name: "Nasi Ayam Bumbu",
    category: "Menu Favorit",
    price: 25000,
    description: "Nasi putih dengan ayam berbumbu khas dan pelengkap pilihan.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    favorite: true
  },
  {
    id: 2,
    name: "Nasi Box Nusantara",
    category: "Menu Favorit",
    price: 30000,
    description: "Nasi box dengan hidangan khas Nusantara yang menggugah selera.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    favorite: true
  },
  {
    id: 3,
    name: "Risol Mayo",
    category: "Menu Favorit",
    price: 15000,
    description: "Risol renyah dengan isian mayo yang creamy.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80",
    favorite: true
  },
  {
    id: 4,
    name: "Mie Ayam",
    category: "Menu Favorit",
    price: 18000,
    description: "Mie dengan topping ayam berbumbu dan pelengkap.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    favorite: true
  },

  // ===================================
  // KATALOG MENU
  // ===================================
  {
    id: 5,
    name: "Nasi Kotak",
    category: "Nasi Kotak",
    price: 25000,
    description: "Paket nasi lengkap untuk rapat dan berbagai acara.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Rice Bowl",
    category: "Rice Bowl",
    price: 22000,
    description: "Sajian nasi praktis dengan lauk pilihan.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "Aneka Cemilan",
    category: "Cemilan",
    price: 15000,
    description: "Pilihan camilan gurih dan manis untuk berbagai acara.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Tumpeng",
    category: "Tumpeng",
    price: 350000,
    description: "Hidangan nasi tumpeng untuk perayaan dan acara spesial.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9,
    name: "Nasi Bungkus",
    category: "Nasi Bungkus",
    price: 15000,
    description: "Nasi dengan lauk dan pelengkap dalam kemasan praktis.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10,
    name: "Aneka Mie",
    category: "Aneka Mie",
    price: 18000,
    description: "Berbagai pilihan olahan mie dengan topping lezat.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 11,
    name: "Es Teh",
    category: "Minuman",
    price: 5000,
    description: "Minuman teh manis dingin yang menyegarkan.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 12,
    name: "Temu Lawak",
    category: "Minuman",
    price: 8000,
    description: "Minuman herbal tradisional berbahan temu lawak.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80"
  }
];


/* =========================================
   2. DATA PAKET CATERING
   ========================================= */

const packageData = [
  {
    name: "Paket Hemat",
    label: "SIMPLE & PRAKTIS",
    price: 25000,
    description: "Pilihan sederhana untuk kebutuhan acara kecil.",
    features: [
      "Nasi putih",
      "Satu lauk utama",
      "Sayuran",
      "Sambal dan kerupuk"
    ]
  },
  {
    name: "Paket Premium",
    label: "PALING POPULER",
    price: 45000,
    description: "Pilihan lengkap untuk acara keluarga dan kantor.",
    features: [
      "Nasi putih",
      "Dua pilihan lauk",
      "Sayuran dan pelengkap",
      "Buah atau dessert"
    ],
    featured: true
  },
  {
    name: "Paket Spesial",
    label: "SPECIAL OCCASION",
    price: 60000,
    description: "Pilihan istimewa untuk acara yang lebih spesial.",
    features: [
      "Nasi putih",
      "Dua lauk premium",
      "Sayuran pilihan",
      "Dessert dan pelengkap"
    ]
  }
];


/* =========================================
   3. FORMAT HARGA RUPIAH
   ========================================= */

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
}


/* =========================================
   4. MENAMPILKAN MENU
   ========================================= */

const menuGrid = document.getElementById("menuGrid");
const categoryFilters = document.getElementById("categoryFilters");
const menuSearch = document.getElementById("menuSearch");
const showAllMenu = document.getElementById("showAllMenu");

let selectedCategory = "Semua";
let showAll = false;


function renderCategories() {
    if (!categoryFilters) return;

    // Ambil kategori dari menu yang bukan favorit
    const categories = [
        "Semua",
        ...new Set(
            menuData
                .filter(menu => !menu.favorite)
                .map(menu => menu.category)
        )
    ];

    // Jika kategori sebelumnya tidak tersedia, kembali ke Semua
    if (!categories.includes(selectedCategory)) {
        selectedCategory = "Semua";
    }

    categoryFilters.innerHTML = categories.map(category => `
        <button
            class="filter-chip ${category === selectedCategory ? "active" : ""}"
            type="button"
            data-category="${category}">
            ${category}
        </button>
    `).join("");

    categoryFilters.querySelectorAll(".filter-chip").forEach(button => {
        button.addEventListener("click", () => {
            selectedCategory = button.dataset.category;

            renderCategories();
            renderMenu();
        });
    });
}


function renderMenu() {
  

    if (!menuGrid) return;

    const favoriteMenuGrid = document.getElementById("favoriteMenuGrid");

    // MENAMPILKAN MENU FAVORIT
    if (favoriteMenuGrid) {
        const favoriteMenus = menuData.filter(menu => menu.favorite);

        favoriteMenuGrid.innerHTML = favoriteMenus.map(menu => `
            <article class="menu-card">
                <div class="menu-card-image">
                    <img src="${menu.image}" alt="${menu.name}" loading="lazy">
                    <span class="menu-card-category">${menu.category}</span>
                </div>

                <div class="menu-card-content">
                    <h3>${menu.name}</h3>
                    <p>${menu.description}</p>

                    <div class="menu-card-bottom">
                        <span class="menu-price">
                            ${formatRupiah(menu.price)}
                        </span>

                        <button type="button"
                            class="order-menu-button"
                            data-menu-id="${menu.id}">
                            Pesan
                        </button>
                    </div>
                </div>
            </article>
        `).join("");
    }

    // PENCARIAN DAN FILTER KATALOG
    const keyword = menuSearch
        ? menuSearch.value.toLowerCase().trim()
        : "";

    const filteredMenu = menuData.filter(menu => {
        if (menu.favorite) return false;

        const matchesCategory =
            selectedCategory === "Semua" ||
            menu.category === selectedCategory;

        const matchesSearch =
            menu.name.toLowerCase().includes(keyword) ||
            menu.category.toLowerCase().includes(keyword) ||
            menu.description.toLowerCase().includes(keyword);

        return matchesCategory && matchesSearch;
    });

    const displayedMenu = showAll
        ? filteredMenu
        : filteredMenu.slice(0, 6);

    // MENAMPILKAN MENU KATALOG
    if (displayedMenu.length === 0) {
        menuGrid.innerHTML = `
            <div class="empty-state">
                Menu tidak ditemukan. Coba kata kunci lain.
            </div>
        `;
    } else {
        menuGrid.innerHTML = displayedMenu.map(menu => `
            <article class="menu-card">
                <div class="menu-card-image">
                    <img src="${menu.image}" alt="${menu.name}" loading="lazy">
                    <span class="menu-card-category">${menu.category}</span>
                </div>

                <div class="menu-card-content">
                    <h3>${menu.name}</h3>
                    <p>${menu.description}</p>

                    <div class="menu-card-bottom">
                        <span class="menu-price">
                            ${formatRupiah(menu.price)}
                        </span>

                        <button type="button"
                            class="order-menu-button"
                            data-menu-id="${menu.id}">
                            Pesan
                        </button>
                    </div>
                </div>
            </article>
        `).join("");
    }

    // TOMBOL LIHAT SEMUA MENU
    if (showAllMenu) {
        showAllMenu.textContent = showAll
            ? "Tampilkan Lebih Sedikit"
            : "Lihat Semua Menu";

        showAllMenu.style.display =
            filteredMenu.length > 6 ? "inline-flex" : "none";
    }

    // TOMBOL PESAN MENU
    document.querySelectorAll(".order-menu-button").forEach(button => {
        button.addEventListener("click", () => {
            const orderForm = document.getElementById("orderForm");

            if (orderForm) {
                orderForm.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
}


/* =========================================
   8. NAVIGASI MOBILE
   ========================================= */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("show");

    const isOpen = mainNav.classList.contains("show");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("show");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* =========================================
   9. TOMBOL PELACAKAN PESANAN
   ========================================= */

const trackOpen = document.getElementById("trackOpen");

if (trackOpen) {
  trackOpen.addEventListener("click", () => {
    const contactSection = document.getElementById("contact");

    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
}


/* =========================================
   10. TAHUN OTOMATIS DI FOOTER
   ========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


renderCategories();
renderMenu();
renderPackages();

const orderForm = document.getElementById("orderForm");

if (orderForm) {
    orderForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Mengambil data dari formulir
        const customerName = document.getElementById("customerName").value.trim();
        const customerPhone = document.getElementById("customerPhone").value.trim();
        const orderDate = document.getElementById("orderDate").value;
        const orderPackage = document.getElementById("orderPackage").value;
        const orderQuantity = Number(document.getElementById("orderQuantity").value);
        const orderAddress = document.getElementById("orderAddress").value.trim();
        const orderNotes = document.getElementById("orderNotes").value.trim();

        // Mencari harga paket
        const selectedPackage = packageData.find(function (item) {
            return item.name === orderPackage;
        });

        if (!selectedPackage) {
            alert("Silakan pilih paket catering terlebih dahulu.");
            return;
        }

        if (!Number.isInteger(orderQuantity) || orderQuantity < 1) {
            alert("Jumlah pesanan minimal 1.");
            return;
        }

        // Menghitung total harga
        const totalPrice = selectedPackage.price * orderQuantity;

        // Membuat nomor pesanan otomatis
        const orderId = "SDM-" + Date.now();

        // Menyimpan data pesanan
        const orderData = {
            id: orderId,
            customerName: customerName,
            customerPhone: customerPhone,
            orderDate: orderDate,
            orderPackage: orderPackage,
            orderQuantity: orderQuantity,
            orderAddress: orderAddress,
            orderNotes: orderNotes,
            totalPrice: totalPrice,
            status: "Menunggu Konfirmasi",
            createdAt: new Date().toISOString()
        };

        // Mengambil pesanan yang sudah tersimpan
        const savedOrders = JSON.parse(
            localStorage.getItem("sadameOrders") || "[]"
        );

        // Menambahkan pesanan baru
        savedOrders.push(orderData);

        // Menyimpan kembali ke browser
        localStorage.setItem(
            "sadameOrders",
            JSON.stringify(savedOrders)
        );

        // Menampilkan informasi pesanan
        alert(
            "PESANAN BERHASIL DIBUAT!\n\n" +
            "Nomor Pesanan: " + orderId + "\n" +
            "Nama: " + customerName + "\n" +
            "Paket: " + orderPackage + "\n" +
            "Jumlah: " + orderQuantity + "\n" +
            "Total Estimasi: " + formatRupiah(totalPrice) + "\n" +
            "Status: Menunggu Konfirmasi"
        );

        // Mengosongkan formulir
        orderForm.reset();
    });
}

// ===================================
// SISTEM TRACKING PESANAN
// ===================================

const trackingForm = document.getElementById("trackingForm");

if (trackingForm) {
    trackingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const trackingNumber = document
            .getElementById("trackingNumber")
            .value.trim();

        const trackingResult = document.getElementById("trackingResult");

        // Mengambil data pesanan dari localStorage
        const savedOrders = JSON.parse(
            localStorage.getItem("sadameOrders") || "[]"
        );

        // Mencari nomor pesanan
        const order = savedOrders.find(function (item) {
            return item.id.toLowerCase() === trackingNumber.toLowerCase();
        });

        // Jika pesanan tidak ditemukan
        if (!order) {
            trackingResult.innerHTML = `
                <div class="tracking-card">
                    <h3>Pesanan Tidak Ditemukan</h3>
                    <p>Periksa kembali nomor pesanan Anda.</p>
                </div>
            `;
            return;
        }

        // Jika pesanan ditemukan
        trackingResult.innerHTML = `
            <div class="tracking-card">
                <h3>Detail Pesanan</h3>

                <p><strong>Nomor Pesanan:</strong> ${order.id}</p>
                <p><strong>Nama:</strong> ${order.customerName}</p>
                <p><strong>Paket:</strong> ${order.orderPackage}</p>
                <p><strong>Jumlah:</strong> ${order.orderQuantity}</p>
                <p><strong>Tanggal Acara:</strong> ${order.orderDate}</p>
                <p><strong>Total:</strong> ${formatRupiah(order.totalPrice)}</p>

                <p><strong>Status Pesanan:</strong></p>
                <span class="tracking-status">
                    ${order.status}
                </span>
            </div>
        `;
    });
}


console.log("SADAME Catering website berhasil dimuat!");

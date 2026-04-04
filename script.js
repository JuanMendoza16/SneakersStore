/* ─────────────────────────────────────────────────────────
   SNEAKERSSTORE — script.js
   ─────────────────────────────────────────────────────────
   Para agregar productos: editá el array `products` abajo.
   Para cambiar el número de WhatsApp: buscá WA_NUMBER.
   ───────────────────────────────────────────────────────── */

// ══════════════════════════════════════════════
// 📞 CONFIGURACIÓN GLOBAL
// ══════════════════════════════════════════════
const WA_NUMBER = "5491135140787"; // ← Cambiá este número por el tuyo (sin + ni espacios)

// ══════════════════════════════════════════════
// 🛒 BASE DE DATOS DE PRODUCTOS
// ══════════════════════════════════════════════
const products = [
  {
    id: 1,
    name: "Air Rebel X Pro",
    category: "lifestyle",
    price: 89990,
    originalPrice: 119990,
    image: "images/product_1.png",
    stock: 5,
    badge: "NUEVO",
    sizes: ["38", "39", "40", "41", "42", "43"],
    description: "El clásico redefinido. Upper en mesh transpirable con suela de goma vulcanizada. Ideal para el día a día con máximo estilo streetwear.",
  },
  {
    id: 2,
    name: "Urban Shadow Elite",
    category: "lifestyle",
    price: 74990,
    originalPrice: null,
    image: "images/product_2.png",
    stock: 1,
    badge: "ÚLTIMA UNIDAD",
    sizes: ["40", "41", "42"],
    description: "Negras, chunky, brutales. Suela de plataforma de 5cm con detalles en relieve. La zapatilla que domina cualquier look.",
  },
  {
    id: 3,
    name: "Boost Nova Limited",
    category: "running",
    price: 112000,
    originalPrice: 145000,
    image: "images/product_3.png",
    stock: 3,
    badge: "OFERTA",
    sizes: ["37", "38", "39", "40", "41", "42", "43", "44"],
    description: "Tecnología Boost de máxima amortiguación. Upper en Primeknit ultra liviano. Para runners y amantes del estilo premium.",
  },
  {
    id: 4,
    name: "High Court Legend",
    category: "basketball",
    price: 98500,
    originalPrice: 128000,
    image: "images/product_4.png",
    stock: 0,
    badge: "AGOTADO",
    sizes: ["40", "41", "42", "43", "44"],
    description: "Alta caña para máximo soporte en cancha y en la calle. Cuero premium, amortiguación Air Max. Un ícono del basketball culture.",
  },
  {
    id: 5,
    name: "Storm Runner V2",
    category: "running",
    price: 67000,
    originalPrice: 89000,
    image: "images/product_3.png", // placeholder: reemplazá con product_5.png
    stock: 8,
    badge: "POPULAR",
    sizes: ["37", "38", "39", "40", "41", "42", "43"],
    description: "Diseñada para conquista tu mejor marca. Entresuela EVA ultraliviana, upper respirante. Tu nuevo compañero de entrenamiento.",
  },
  {
    id: 6,
    name: "Classic White Force",
    category: "lifestyle",
    price: 55000,
    originalPrice: 72000,
    image: "images/product_1.png", // placeholder: reemplazá con product_6.png
    stock: 12,
    badge: "CLÁSICO",
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    description: "La blanca que nunca falla. Cuero sintético premium, suela de goma. Un clásico atemporal que va con todo.",
  },
];

// ══════════════════════════════════════════════
// 🎨 UTILIDADES
// ══════════════════════════════════════════════
function formatPrice(price) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
  }).format(price);
}

function getStockConfig(stock) {
  if (stock === 0) return { label: "SIN STOCK", cls: "stock--out", dot: "🔴" };
  if (stock === 1) return { label: "Última unidad", cls: "stock--low", dot: "🟠" };
  if (stock <= 3) return { label: `Solo ${stock} disponibles`, cls: "stock--limited", dot: "🟡" };
  return { label: `Disponible (${stock})`, cls: "stock--ok", dot: "🟢" };
}

function buildWaLink(productName, size = "") {
  const msg = size
    ? `Hola, quiero comprar *${productName}* en talle ${size}`
    : `Hola, quiero comprar *${productName}*`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// ══════════════════════════════════════════════
// 🃏 RENDER DE CARDS
// ══════════════════════════════════════════════
function createProductCard(product) {
  const stockCfg = getStockConfig(product.stock);
  const isOut = product.stock === 0;
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const card = document.createElement("article");
  card.className = `product-card ${isOut ? "product-card--out" : ""}`;
  card.dataset.category = product.category;
  card.dataset.id = product.id;

  card.innerHTML = `
    <div class="product-card__img-wrap">
      <img
        src="${product.image}"
        alt="${product.name}"
        class="product-card__img"
        loading="lazy"
        onerror="this.onerror=null;this.src='';"
      />
      ${product.badge ? `<span class="product-card__badge">${product.badge}</span>` : ""}
      ${discount ? `<span class="product-card__discount">-${discount}%</span>` : ""}
      <button class="product-card__quick" data-id="${product.id}" aria-label="Vista rápida">
        👁 Vista rápida
      </button>
    </div>

    <div class="product-card__body">
      <p class="product-card__category">${product.category.toUpperCase()}</p>
      <h3 class="product-card__name">${product.name}</h3>

      <div class="product-card__pricing">
        <span class="product-card__price">${formatPrice(product.price)}</span>
        ${product.originalPrice ? `<span class="product-card__original">${formatPrice(product.originalPrice)}</span>` : ""}
      </div>

      <div class="product-card__stock ${stockCfg.cls}">
        <span class="stock-dot"></span>
        ${stockCfg.label}
      </div>

      <button
        class="btn btn--primary product-card__buy${isOut ? " btn--disabled" : ""}"
        data-id="${product.id}"
        ${isOut ? "disabled" : ""}
      >
        ${isOut ? "Sin stock" : "🛒 Comprar por WhatsApp"}
      </button>
    </div>
  `;

  // Buy button click → WhatsApp
  const buyBtn = card.querySelector(".product-card__buy");
  if (buyBtn && !isOut) {
    buyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal(product.id);
    });
  }

  // Quick view
  const quickBtn = card.querySelector(".product-card__quick");
  quickBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openModal(product.id);
  });

  return card;
}

// ══════════════════════════════════════════════
// 🗂 RENDER GRID + FILTROS
// ══════════════════════════════════════════════
let currentFilter = "all";

function renderProducts(filter = "all") {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";

  const filtered = filter === "all" ? products : products.filter((p) => p.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="no-products">No hay productos en esta categoría.</p>`;
    return;
  }

  filtered.forEach((p, i) => {
    const card = createProductCard(p);
    card.style.animationDelay = `${i * 0.08}s`;
    card.classList.add("card-enter");
    grid.appendChild(card);
    // Trigger animation
    requestAnimationFrame(() => card.classList.add("card-enter--visible"));
  });
}

function initFilters() {
  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentFilter = tab.dataset.filter;
      renderProducts(currentFilter);
    });
  });
}

// ══════════════════════════════════════════════
// 🔍 MODAL VISTA RÁPIDA
// ══════════════════════════════════════════════
function openModal(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const stockCfg = getStockConfig(product.stock);
  const isOut = product.stock === 0;
  const modal = document.getElementById("productModal");
  const body = document.getElementById("modalBody");

  body.innerHTML = `
    <div class="modal__product">
      <div class="modal__img-col">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="modal__info-col">
        <p class="modal__cat">${product.category.toUpperCase()}</p>
        <h2 class="modal__name">${product.name}</h2>
        <div class="modal__pricing">
          <span class="modal__price">${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="modal__original">${formatPrice(product.originalPrice)}</span>` : ""}
        </div>
        <div class="product-card__stock ${stockCfg.cls}" style="margin: 12px 0;">
          <span class="stock-dot"></span>
          ${stockCfg.label}
        </div>
        <p class="modal__desc">${product.description}</p>

        ${!isOut ? `
        <div class="modal__sizes">
          <p class="modal__sizes-label">Elegí tu talle:</p>
          <div class="modal__sizes-grid">
            ${product.sizes.map((s) => `<button class="size-btn" data-size="${s}">${s}</button>`).join("")}
          </div>
        </div>
        <button class="btn btn--primary btn--lg modal__buy" id="modalBuyBtn" disabled>
          Elegí un talle primero
        </button>
        ` : `<button class="btn btn--disabled btn--lg" disabled>Sin stock disponible</button>`}
      </div>
    </div>
  `;

  if (!isOut) {
    const buyBtn = body.querySelector("#modalBuyBtn");
    const sizeBtns = body.querySelectorAll(".size-btn");
    let selectedSize = null;

    sizeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        sizeBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedSize = btn.dataset.size;
        buyBtn.disabled = false;
        buyBtn.textContent = `🛒 Comprar talle ${selectedSize}`;
      });
    });

    buyBtn.addEventListener("click", () => {
      window.open(buildWaLink(product.name, selectedSize), "_blank");
    });
  }

  modal.classList.add("modal--open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("productModal").classList.remove("modal--open");
  document.body.style.overflow = "";
}

function initModal() {
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// ══════════════════════════════════════════════
// 🍔 NAVBAR + HAMBURGER
// ══════════════════════════════════════════════
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("navMenu");

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    if (scrollY > 80) {
      navbar.classList.add("navbar--scrolled");
    } else {
      navbar.classList.remove("navbar--scrolled");
    }
    // Hide/show on scroll direction
    if (scrollY > lastScroll && scrollY > 300) {
      navbar.classList.add("navbar--hidden");
    } else {
      navbar.classList.remove("navbar--hidden");
    }
    lastScroll = scrollY;
  });

  // Hamburger toggle
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("hamburger--open");
    menu.classList.toggle("navbar__menu--open");
  });

  // Close menu on link click
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("hamburger--open");
      menu.classList.remove("navbar__menu--open");
    });
  });
}

// ══════════════════════════════════════════════
// 🖱 SMOOTH SCROLL
// ══════════════════════════════════════════════
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

// ══════════════════════════════════════════════
// 📜 INTERSECTION OBSERVER (fade in)
// ══════════════════════════════════════════════
function initObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".section-header, .contact__card, .offers__inner").forEach((el) => {
    el.classList.add("fade-up");
    observer.observe(el);
  });
}

// ══════════════════════════════════════════════
// 🌗 THEME TOGGLE (Light / Dark)
// ══════════════════════════════════════════════
function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const STORAGE = "ss-theme";

  // Restore saved preference, fallback to light
  const saved = localStorage.getItem(STORAGE) || "light";
  root.setAttribute("data-theme", saved);

  // Helper: apply theme + animate icon
  function applyTheme(theme, animate = false) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE, theme);

    if (animate && btn) {
      btn.style.transform = "rotate(360deg) scale(1.2)";
      btn.style.transition = "transform 0.45s cubic-bezier(0.34,1.56,0.64,1)";
      setTimeout(() => {
        btn.style.transform = "";
        btn.style.transition = "";
      }, 450);
    }
  }

  // Toggle on click
  if (btn) {
    btn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "light";
      applyTheme(current === "light" ? "dark" : "light", true);
    });
  }

  // Sync with OS preference if no saved choice
  if (!localStorage.getItem(STORAGE)) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.matches) applyTheme("dark");
    mq.addEventListener("change", (e) => {
      if (!localStorage.getItem(STORAGE)) applyTheme(e.matches ? "dark" : "light");
    });
  }
}

// ══════════════════════════════════════════════
// 🚀 INIT
// ══════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  initTheme();        // ← First: set theme before rendering anything
  renderProducts();
  initFilters();
  initModal();
  initNavbar();
  initSmoothScroll();
  initObserver();
});

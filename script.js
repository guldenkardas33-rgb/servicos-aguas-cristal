/* =========================================================
   AGUAS DE CRISTAL — script.js
   Autor: (programador sênior)
   Padrões: IIFE + módulos por responsabilidade, sem dependências
   ========================================================= */

(() => {
  "use strict";

  /* ---------------------------------------------------------
     1. DADOS (produtos) — em produção viria de API/CMS
     --------------------------------------------------------- */
  const PRODUCTS = [
    {
      id: 1,
      name: "Café Torrado Premium 500g",
      desc: "Blend especial, torra média, aroma marcante.",
      price: 24.9,
      cat: "alimentos",
      media: "media--alimentos",
      icon: "coffee",
      tag: "Mais vendido",
    },
    {
      id: 2,
      name: "Arroz Tipo 1 5kg",
      desc: "Grão longo fino, pacote família.",
      price: 32.5,
      cat: "alimentos",
      media: "media--alimentos",
      icon: "rice",
    },
    {
      id: 3,
      name: "Feijão Carioca 1kg",
      desc: "Grão selecionado, cozimento rápido.",
      price: 8.9,
      cat: "alimentos",
      media: "media--alimentos",
      icon: "beans",
    },
    {
      id: 4,
      name: "Azeite Extra Virgem 500ml",
      desc: "Acidez 0,3%, sabor frutado.",
      price: 39.9,
      cat: "alimentos",
      media: "media--alimentos",
      icon: "oil",
      tag: "Novo",
    },
    {
      id: 5,
      name: "Perfume Floral 100ml",
      desc: "Notas de jasmim e baunilha, alta fixação.",
      price: 149.9,
      cat: "perfumes",
      media: "media--perfumes",
      icon: "perfume",
      tag: "Destaque",
    },
    {
      id: 6,
      name: "Colônia Masculina 100ml",
      desc: "Amadeirado com toque cítrico.",
      price: 89.9,
      cat: "perfumes",
      media: "media--perfumes",
      icon: "perfume",
    },
    {
      id: 7,
      name: "Hidratante Corporal 200ml",
      desc: "Pele macia, fragrância suave.",
      price: 34.9,
      cat: "perfumes",
      media: "media--perfumes",
      icon: "lotion",
    },
    {
      id: 8,
      name: "Kit Presente Perfumaria",
      desc: "Perfume + hidratante + embalagem especial.",
      price: 219.9,
      cat: "perfumes",
      media: "media--perfumes",
      icon: "gift",
      tag: "Presente",
    },
    {
      id: 9,
      name: "Vinho Tinto Reserva 750ml",
      desc: "Cabernet Sauvignon, safra selecionada.",
      price: 79.9,
      cat: "bebidas",
      media: "media--bebidas",
      icon: "wine",
      tag: "Premium",
    },
    {
      id: 10,
      name: "Cerveja Artesanal 500ml",
      desc: "Puro malte, IPA, notas cítricas.",
      price: 18.9,
      cat: "bebidas",
      media: "media--bebidas",
      icon: "beer",
    },
    {
      id: 11,
      name: "Suco Natural 1L",
      desc: "Uva integral, sem adição de açúcar.",
      price: 12.9,
      cat: "bebidas",
      media: "media--bebidas",
      icon: "juice",
    },
    {
      id: 12,
      name: "Detergente Neutro 500ml",
      desc: "Alta performance, fragrância suave.",
      price: 3.49,
      cat: "limpeza",
      media: "media--limpeza",
      icon: "cleaner",
    },
    {
      id: 13,
      name: "Sabão em Pó 1kg",
      desc: "Remove manchas, perfume duradouro.",
      price: 14.9,
      cat: "limpeza",
      media: "media--limpeza",
      icon: "soap",
    },
    {
      id: 14,
      name: "Desinfetante Lavanda 2L",
      desc: "Limpeza profunda, aroma relaxante.",
      price: 9.9,
      cat: "limpeza",
      media: "media--limpeza",
      icon: "spray",
    },
    {
      id: 15,
      name: "Pão Francês (un)",
      desc: "Assado diariamente na casa.",
      price: 0.9,
      cat: "alimentos",
      media: "media--padaria",
      icon: "bread",
    },
    {
      id: 16,
      name: "Água Mineral 500ml",
      desc: "Gelada para levar, prática e refrescante.",
      price: 2.5,
      cat: "bebidas",
      media: "media--conveniencia",
      icon: "water",
    },
  ];

  /* ---------------------------------------------------------
     2. ÍCONES SVG (paths minimalistas reutilizáveis)
     --------------------------------------------------------- */
  const ICONS = {
    coffee: '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>',
    rice: '<path d="M4 20h16"/><path d="M6 20c0-6 3-12 6-12s6 6 6 12"/><path d="M9 8c0-2 1-4 3-4s3 2 3 4"/>',
    beans: '<circle cx="8" cy="10" r="3"/><circle cx="16" cy="10" r="3"/><circle cx="12" cy="16" r="3"/>',
    oil: '<path d="M9 2h6v3H9z"/><path d="M8 5h8l1 4v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9z"/>',
    perfume: '<rect x="8" y="8" width="8" height="14" rx="2"/><path d="M10 8V5a2 2 0 0 1 4 0v3"/><path d="M12 2v1"/>',
    lotion: '<rect x="7" y="9" width="10" height="13" rx="2"/><path d="M9 9V6h6v3"/><path d="M10 4h4v2"/>',
    gift: '<path d="M20 12v10H4V12"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    wine: '<path d="M8 22h8"/><path d="M12 15v7"/><path d="M5 2h14l-1.5 9a3 3 0 0 1-3 2.6h-5A3 3 0 0 1 6.5 11z"/>',
    beer: '<path d="M17 11h1a3 3 0 0 1 0 6h-1"/><path d="M3 11h14v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="7" y1="7" x2="7" y2="3"/><line x1="11" y1="7" x2="11" y2="3"/><line x1="15" y1="7" x2="15" y2="3"/>',
    juice: '<path d="M6 2h12l-2 20H8z"/><line x1="5" y1="8" x2="19" y2="8"/>',
    cleaner: '<path d="M9 3h6v4H9z"/><path d="M6 7h12l-1 15H7z"/><line x1="10" y1="12" x2="14" y2="12"/>',
    soap: '<rect x="4" y="8" width="16" height="12" rx="2"/><circle cx="12" cy="14" r="2"/>',
    spray: '<rect x="8" y="9" width="8" height="13" rx="1"/><path d="M10 9V5h4v4"/><line x1="16" y1="6" x2="20" y2="4"/><line x1="16" y1="8" x2="21" y2="8"/>',
    bread: '<path d="M4 12c0-4 4-8 8-8s8 4 8 8"/><path d="M2 12h20l-2 8H4z"/>',
    water: '<path d="M12 2s-6 7-6 12a6 6 0 0 0 12 0c0-5-6-12-6-12z"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  };

  const svg = (path, size = 56) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}" aria-hidden="true">${path}</svg>`;

  /* ---------------------------------------------------------
     3. HELPERS
     --------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const formatBRL = (n) =>
    n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const debounce = (fn, ms = 200) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  };

  /* ---------------------------------------------------------
     4. TOAST
     --------------------------------------------------------- */
  const toastEl = $("#toast");
  let toastTimer;
  const toast = (msg, type = "success") => {
    toastEl.textContent = msg;
    toastEl.className = `toast show ${type}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.className = "toast";
    }, 2600);
  };

  /* ---------------------------------------------------------
     5. RENDER DE PRODUTOS
     --------------------------------------------------------- */
  const productsGrid = $("#productsGrid");
  let currentFilter = "all";
  let currentSearch = "";

  const renderProducts = (list) => {
    if (!list.length) {
      productsGrid.innerHTML = `<div class="empty-state">Nenhum produto encontrado. Tente outra busca.</div>`;
      return;
    }
    productsGrid.innerHTML = list
      .map(
        (p) => `
      <article class="product" data-id="${p.id}">
        <div class="product__media ${p.media}">
          ${p.tag ? `<span class="product__tag">${p.tag}</span>` : ""}
          ${svg(ICONS[p.icon] || ICONS.gift)}
        </div>
        <div class="product__body">
          <span class="product__cat">${p.cat}</span>
          <h3 class="product__name">${p.name}</h3>
          <p class="product__desc">${p.desc}</p>
          <div class="product__foot">
            <div class="product__price">
              ${formatBRL(p.price)}
              <small>à vista</small>
            </div>
            <button class="product__add" data-add="${p.id}" aria-label="Adicionar ${p.name} ao carrinho">
              ${svg(ICONS.cart, 14)}
              Adicionar
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");
  };

  const applyFilters = () => {
    const term = currentSearch.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = currentFilter === "all" || p.cat === currentFilter;
      const matchSearch =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.desc.toLowerCase().includes(term) ||
        p.cat.toLowerCase().includes(term);
      return matchCat && matchSearch;
    });
    renderProducts(list);
  };

  /* ---------------------------------------------------------
     6. FILTROS + BUSCA
     --------------------------------------------------------- */
  $$(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      currentFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  // Cards de categoria disparam filtro
  $$(".cat-card").forEach((card) => {
    card.addEventListener("click", () => {
      const filter = card.dataset.filter;
      const target = $$(".filter").find((b) => b.dataset.filter === filter);
      if (target) target.click();
      $("#produtos")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Busca
  const searchToggle = $("#searchToggle");
  const searchBar = $("#searchBar");
  const searchInput = $("#searchInput");
  const searchClose = $("#searchClose");

  searchToggle.addEventListener("click", () => {
    const isOpen = !searchBar.hidden;
    searchBar.hidden = isOpen;
    searchToggle.setAttribute("aria-expanded", String(!isOpen));
    if (!isOpen) searchInput.focus();
  });
  searchClose.addEventListener("click", () => {
    searchBar.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
    searchInput.value = "";
    currentSearch = "";
    applyFilters();
  });
  searchInput.addEventListener(
    "input",
    debounce((e) => {
      currentSearch = e.target.value;
      applyFilters();
    }, 180)
  );

  /* ---------------------------------------------------------
     7. CARRINHO (localStorage)
     --------------------------------------------------------- */
  const CART_KEY = "aguasdecristal_cart_v1";
  let cart = [];

  const loadCart = () => {
    try {
      cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      cart = [];
    }
  };
  const saveCart = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));

  const cartBadge = $("#cartBadge");
  const cartItemsEl = $("#cartItems");
  const cartTotalEl = $("#cartTotal");
  const cartDrawer = $("#cartDrawer");
  const cartToggle = $("#cartToggle");
  const cartClose = $("#cartClose");
  const cartCheckout = $("#cartCheckout");

  const totals = () => {
    const qty = cart.reduce((s, i) => s + i.qty, 0);
    const value = cart.reduce((s, i) => s + i.qty * i.price, 0);
    return { qty, value };
  };

  const updateCartBadge = () => {
    const { qty } = totals();
    cartBadge.textContent = qty;
    cartBadge.classList.remove("bump");
    void cartBadge.offsetWidth;
    cartBadge.classList.add("bump");
  };

  const renderCart = () => {
    if (!cart.length) {
      cartItemsEl.innerHTML = `<div class="cart-empty">Seu carrinho está vazio.<br/>Adicione produtos para começar.</div>`;
    } else {
      cartItemsEl.innerHTML = cart
        .map(
          (i) => `
        <div class="cart-item" data-id="${i.id}">
          <div class="cart-item__name">${i.name}</div>
          <div class="cart-item__controls">
            <button data-dec="${i.id}" aria-label="Diminuir">−</button>
            <span class="cart-item__qty">${i.qty}</span>
            <button data-inc="${i.id}" aria-label="Aumentar">+</button>
          </div>
          <div class="cart-item__price">${formatBRL(i.price * i.qty)}</div>
          <button class="cart-item__remove" data-remove="${i.id}" aria-label="Remover">Remover</button>
        </div>`
        )
        .join("");
    }
    cartTotalEl.textContent = formatBRL(totals().value);
    updateCartBadge();
  };

  const addToCart = (id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    const existing = cart.find((i) => i.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, name: product.name, price: product.price, qty: 1 });
    saveCart();
    renderCart();
    toast(`"${product.name}" adicionado ao carrinho.`, "success");
  };

  const changeQty = (id, delta) => {
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
    saveCart();
    renderCart();
  };

  const removeItem = (id) => {
    cart = cart.filter((i) => i.id !== id);
    saveCart();
    renderCart();
  };

  // Delegação de eventos do grid e do carrinho
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      addToCart(Number(addBtn.dataset.add));
      return;
    }
    const inc = e.target.closest("[data-inc]");
    if (inc) return changeQty(Number(inc.dataset.inc), +1);
    const dec = e.target.closest("[data-dec]");
    if (dec) return changeQty(Number(dec.dataset.dec), -1);
    const rem = e.target.closest("[data-remove]");
    if (rem) return removeItem(Number(rem.dataset.remove));
  });

  const openCart = () => {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  };
  const closeCart = () => {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  };
  cartToggle.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);

  cartCheckout.addEventListener("click", () => {
    const { qty, value } = totals();
    if (!qty) {
      toast("Seu carrinho está vazio.", "error");
      return;
    }
    const msg = `Olá! Gostaria de fazer um pedido na Aguas de Cristal:\n\n${cart
      .map((i) => `• ${i.qty}x ${i.name} — ${formatBRL(i.price * i.qty)}`)
      .join("\n")}\n\nTotal: ${formatBRL(value)}`;
    const url = `https://wa.me/555500000000?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener");
    toast("Pedido enviado para o WhatsApp!", "success");
  });

  /* ---------------------------------------------------------
     8. MODAIS (Privacidade / Termos / Cookies) + focus trap
     --------------------------------------------------------- */
  const modalMap = {
    privacy: $("#privacyModal"),
    terms: $("#termsModal"),
    cookies: $("#cookiesModal"),
  };

  let lastFocused = null;

  const getFocusable = (el) =>
    $$(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      el
    ).filter((n) => n.offsetParent !== null);

  const openModal = (which) => {
    const modal = modalMap[which];
    if (!modal) return;
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const focusables = getFocusable(modal);
    (focusables[1] || focusables[0] || modal).focus();

    const trap = (e) => {
      if (e.key === "Escape") {
        closeModal(which);
        return;
      }
      if (e.key !== "Tab") return;
      const f = getFocusable(modal);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    modal._trap = trap;
    document.addEventListener("keydown", trap);
  };

  const closeModal = (which) => {
    const modal = modalMap[which];
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (modal._trap) document.removeEventListener("keydown", modal._trap);
    lastFocused?.focus?.();
  };

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-privacy]");
    if (openBtn) return openModal("privacy");
    const termsBtn = e.target.closest("[data-open-terms]");
    if (termsBtn) return openModal("terms");
    const cookiesBtn = e.target.closest("[data-open-cookies]");
    if (cookiesBtn) return openModal("cookies");
    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      const modal = closeBtn.closest(".modal");
      const key = Object.keys(modalMap).find((k) => modalMap[k] === modal);
      if (key) closeModal(key);
    }
  });

  // Data dinâmica na política
  const privacyDate = $("#privacyDate");
  if (privacyDate) {
    privacyDate.textContent = new Date().toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  /* ---------------------------------------------------------
     9. BANNER LGPD
     --------------------------------------------------------- */
  const COOKIE_KEY = "aguasdecristal_cookies_v1";
  const cookieBanner = $("#cookieBanner");
  const cookieAccept = $("#cookieAccept");
  const cookieReject = $("#cookieReject");

  const setCookiePref = (value) => {
    localStorage.setItem(COOKIE_KEY, value);
    cookieBanner.hidden = true;
    toast(
      value === "accepted"
        ? "Preferências salvas. Obrigado!"
        : "Cookies opcionais recusados.",
      value === "accepted" ? "success" : "error"
    );
  };

  if (cookieBanner && !localStorage.getItem(COOKIE_KEY)) {
    setTimeout(() => (cookieBanner.hidden = false), 900);
  }
  cookieAccept?.addEventListener("click", () => setCookiePref("accepted"));
  cookieReject?.addEventListener("click", () => setCookiePref("rejected"));

  /* ---------------------------------------------------------
     10. MENU MOBILE
     --------------------------------------------------------- */
  const navToggle = $("#navToggle");
  const navList = $("#navList");

  navToggle?.addEventListener("click", () => {
    const open = navList.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  $$("#navList a").forEach((a) =>
    a.addEventListener("click", () => {
      navList.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------------------------------------------------------
     11. HEADER SHADOW ON SCROLL
     --------------------------------------------------------- */
  const header = $("#siteHeader");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------------------------------------------------------
     12. FORM CONTATO (fake submit + validação)
     --------------------------------------------------------- */
  const contactForm = $("#contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk || !subject || !message) {
      toast("Preencha todos os campos corretamente.", "error");
      return;
    }
    // Aqui faria fetch POST para API real. Simulando sucesso:
    toast(`Obrigado, ${name.split(" ")[0]}! Mensagem enviada.`, "success");
    contactForm.reset();
  });

  /* ---------------------------------------------------------
     13. FECHAR CARRINHO CLICANDO FORA
     --------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    if (!cartDrawer.classList.contains("open")) return;
    const inside =
      cartDrawer.contains(e.target) || e.target.closest("#cartToggle");
    if (!inside) closeCart();
  });

  /* ---------------------------------------------------------
     14. YEAR AUTOMÁTICO NO FOOTER
     --------------------------------------------------------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     15. INICIALIZAÇÃO
     --------------------------------------------------------- */
  const init = () => {
    loadCart();
    renderCart();
    applyFilters();
  };
  init();
})();

/* app.js - global app bootstrap and page feature modules */
const APP = {
  async init() {
    Theme.init();
    this.updateMetaUrls();
    this.renderLayout();
    this.bindGlobalEvents();
    this.bindFloatingActions();
    this.bindMapEmbeds();
    this.bindSocialLinks();
    this.bindReveal();
    this.bindLightbox();
    this.bindTestimonialAutoScroll();

    await this.initPageModules();
    this.renderConfigDrivenSections();
    this.bindCounters();
    this.applyLanguage(localStorage.getItem("language") || CONFIG.site.defaultLanguage);
    this.cleanupSkeletons();

    injectSchema("schema-local-business", buildLocalBusinessSchema());
  },

  // Keep canonical/OG URLs deployment-safe across root/subfolder hosts.
  updateMetaUrls() {
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = window.location.href;

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", window.location.href);

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute("content", CONFIG.media.hero);

    const twImage = document.querySelector('meta[name="twitter:image"]');
    if (twImage) twImage.setAttribute("content", CONFIG.media.hero);
  },

  renderLayout() {
    const headerSlot = document.querySelector("[data-site-header]");
    const footerSlot = document.querySelector("[data-site-footer]");
    const page = document.body.dataset.page || "home";

    if (headerSlot) {
      headerSlot.innerHTML = `
        <header class="site-header">
          <div class="container nav-wrap">
            <a class="brand" href="${PATHS.getPagePath("")}" aria-label="R K Electronics Home">
              <img src="${PATHS.getAssetPath("assets/icons/logo.svg")}" alt="R K Electronics logo" width="182" height="44" />
            </a>
            <nav class="nav-links hide-mobile-nav" aria-label="Main Navigation">
              ${this.navLink("", "nav_home", page === "home")}
              ${this.navLink("pages/products.html", "nav_products", page === "products" || page === "product-detail")}
              ${this.navLink("pages/services.html", "nav_services", page === "services")}
              ${this.navLink("pages/gallery.html", "nav_gallery", page === "gallery")}
              ${this.navLink("pages/about.html", "nav_about", page === "about")}
              ${this.navLink("pages/faq.html", "nav_faq", page === "faq")}
              ${this.navLink("pages/contact.html", "nav_contact", page === "contact")}
            </nav>
            <div class="flex items-center gap-2">
              <div class="social-inline hide-mobile" aria-label="Social Links">
                <a class="social-chip" data-social="facebook" href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
                <a class="social-chip" data-social="instagram" href="#" aria-label="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>
                <a class="social-chip" data-social="whatsapp" href="#" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>
                <a class="social-chip" data-social="youtube" href="#" aria-label="YouTube"><i class="fa-brands fa-youtube" aria-hidden="true"></i></a>
              </div>
              <select class="select-control" data-language-switch aria-label="Language switch">
                <option value="en">EN</option>
                <option value="hi">HI</option>
              </select>
              <button class="icon-btn" type="button" data-theme-toggle aria-label="Toggle dark mode"><i class="fa-solid fa-circle-half-stroke" aria-hidden="true"></i></button>
              <button class="icon-btn mobile-menu-toggle" type="button" data-menu-toggle aria-label="Toggle menu" aria-expanded="false"><i class="fa-solid fa-bars" aria-hidden="true"></i></button>
            </div>
          </div>
          <div class="container mobile-menu" data-mobile-menu>
            ${this.mobileNavLink("", "nav_home")}
            ${this.mobileNavLink("pages/products.html", "nav_products")}
            ${this.mobileNavLink("pages/services.html", "nav_services")}
            ${this.mobileNavLink("pages/gallery.html", "nav_gallery")}
            ${this.mobileNavLink("pages/about.html", "nav_about")}
            ${this.mobileNavLink("pages/faq.html", "nav_faq")}
            ${this.mobileNavLink("pages/contact.html", "nav_contact")}
          </div>
        </header>
      `;
    }

    if (footerSlot) {
      footerSlot.innerHTML = `
        <footer class="footer">
          <div class="container grid grid-3 gap-4">
            <div>
              <h3>R K Electronics</h3>
              <p data-i18n="footer_text">Trusted electronics showroom and service center in Biraul, Darbhanga.</p>
              <p><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${CONFIG.business.fullAddress}</p>
              <p>
                <i class="fa-solid fa-phone" aria-hidden="true"></i>
                <a href="tel:${this.cleanPhone(CONFIG.business.phones[0])}">${CONFIG.business.phones[0]}</a><br />
                <a href="tel:${this.cleanPhone(CONFIG.business.phones[1])}">${CONFIG.business.phones[1]}</a>
              </p>
            </div>

            <div>
              <h3 data-i18n="footer_company">Company</h3>
              <p><a href="${PATHS.getPagePath("pages/about.html")}" data-i18n="nav_about">About</a></p>
              <p><a href="${PATHS.getPagePath("pages/products.html")}" data-i18n="nav_products">Products</a></p>
              <p><a href="${PATHS.getPagePath("pages/services.html")}" data-i18n="nav_services">Services</a></p>
              <p><a href="${PATHS.getPagePath("pages/contact.html")}" data-i18n="nav_contact">Contact</a></p>
            </div>

            <div>
              <h3 data-i18n="footer_follow">Follow Us</h3>
              <div class="social-inline mb-2">
                <a class="social-chip" data-social="facebook" href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
                <a class="social-chip" data-social="instagram" href="#" aria-label="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>
                <a class="social-chip" data-social="whatsapp" href="#" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>
                <a class="social-chip" data-social="youtube" href="#" aria-label="YouTube"><i class="fa-brands fa-youtube" aria-hidden="true"></i></a>
              </div>
              <p>${CONFIG.hours.weekdays}</p>
              <p>${CONFIG.hours.sunday}</p>
            </div>
          </div>
          <div class="container mt-4">
            <p>© <span data-year></span> ${CONFIG.site.name}. <span data-i18n="copyright">All Rights Reserved</span>.</p>
          </div>
        </footer>
      `;
    }

    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  },

  navLink(href, key, active) {
    return `<a class="nav-link ${active ? "is-active" : ""}" href="${PATHS.getPagePath(href)}" data-i18n="${key}">${t(key, "en")}</a>`;
  },

  mobileNavLink(href, key) {
    return `<a class="mobile-link" href="${PATHS.getPagePath(href)}" data-i18n="${key}">${t(key, "en")}</a>`;
  },

  bindGlobalEvents() {
    const toggle = document.querySelector("[data-theme-toggle]");
    const switcher = document.querySelector("[data-language-switch]");
    const menuToggle = document.querySelector("[data-menu-toggle]");
    const mobileMenu = document.querySelector("[data-mobile-menu]");

    if (toggle) toggle.addEventListener("click", () => Theme.toggle());

    if (switcher) {
      const savedLang = localStorage.getItem("language") || CONFIG.site.defaultLanguage;
      switcher.value = savedLang;
      switcher.addEventListener("change", (e) => this.applyLanguage(e.target.value));
    }

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => {
        mobileMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(mobileMenu.classList.contains("open")));
      });
    }

    document.querySelectorAll("[data-contact-form]").forEach((form) => {
      form.addEventListener("submit", (event) => this.handleContactSubmit(event));
    });
  },

  bindFloatingActions() {
    if (!document.querySelector(".floating-whatsapp")) {
      const wa = document.createElement("a");
      wa.href = CONFIG.social.whatsapp;
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      wa.className = "floating-whatsapp";
      wa.setAttribute("aria-label", "Chat on WhatsApp");
      wa.innerHTML = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>';
      document.body.appendChild(wa);
    }

    if (!document.querySelector(".floating-call")) {
      const call = document.createElement("a");
      call.href = `tel:${this.cleanPhone(CONFIG.business.phones[0])}`;
      call.className = "floating-call";
      call.setAttribute("aria-label", "Call R K Electronics");
      call.innerHTML = '<i class="fa-solid fa-phone" aria-hidden="true"></i>';
      document.body.appendChild(call);
    }

    if (!document.querySelector(".scroll-top")) {
      const top = document.createElement("button");
      top.className = "scroll-top";
      top.type = "button";
      top.setAttribute("aria-label", "Scroll to top");
      top.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
      top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
      document.body.appendChild(top);

      window.addEventListener("scroll", () => {
        top.classList.toggle("show", window.scrollY > 350);
      });
    }

    if (!document.querySelector(".sticky-enquiry")) {
      const sticky = document.createElement("div");
      sticky.className = "sticky-enquiry";
      sticky.innerHTML = `
        <a class="btn btn-dark" href="tel:${this.cleanPhone(CONFIG.business.phones[0])}" data-i18n="cta_call"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call Now</a>
        <a class="btn btn-primary" href="${CONFIG.social.whatsapp}" target="_blank" rel="noopener noreferrer" data-i18n="cta_whatsapp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp Enquiry</a>
      `;
      document.body.appendChild(sticky);
    }
  },

  bindSocialLinks() {
    const map = {
      facebook: CONFIG.social.facebook,
      instagram: CONFIG.social.instagram,
      whatsapp: CONFIG.social.whatsapp,
      youtube: CONFIG.social.youtube,
    };

    document.querySelectorAll("[data-social]").forEach((el) => {
      const key = el.getAttribute("data-social");
      if (map[key]) {
        el.href = map[key];
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
    });
  },

  bindMapEmbeds() {
    document.querySelectorAll("iframe[data-map]").forEach((frame) => {
      frame.src = CONFIG.business.mapEmbedUrl;
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer-when-downgrade";
    });
  },

  // Render sections from centralized config for maintainability.
  renderConfigDrivenSections() {
    const statsRoot = document.querySelector("[data-trust-stats]");
    if (statsRoot && Array.isArray(CONFIG.trustStats)) {
      statsRoot.innerHTML = CONFIG.trustStats.map((item) => `
        <article class="card stat-card reveal">
          <p class="stat-value" data-counter="${item.value}" data-suffix="${item.suffix || ""}">0${item.suffix || ""}</p>
          <p>${item.label}</p>
        </article>
      `).join("");
    }

    const techRoot = document.querySelector("[data-technicians]");
    if (techRoot && Array.isArray(CONFIG.technicians)) {
      techRoot.innerHTML = CONFIG.technicians.map((tech) => `
        <article class="card reveal">
          <img src="${PATHS.getImagePath(tech.image)}" alt="${tech.name} technician" class="rounded-lg" loading="lazy" width="900" height="600" />
          <h3 class="mt-2">${tech.name}</h3>
          <p>${tech.qualification} | ${tech.experience}</p>
          <p>${tech.expertise}</p>
        </article>
      `).join("");
    }

    const heroImg = document.querySelector("[data-hero-image]");
    if (heroImg) {
      heroImg.src = CONFIG.media.hero;
    }

    const shopImg = document.querySelector("[data-shop-image]");
    if (shopImg) {
      shopImg.src = CONFIG.media.shop;
    }

    const galleryNodes = document.querySelectorAll("[data-gallery-slot]");
    if (galleryNodes.length && CONFIG.media.gallery?.length) {
      galleryNodes.forEach((node, idx) => {
        const img = node.querySelector("img");
        if (img) img.src = CONFIG.media.gallery[idx % CONFIG.media.gallery.length];
      });
    }
  },

  bindCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;

    const runCounter = (el) => {
      const target = Number(el.dataset.counter || 0);
      const suffix = el.dataset.suffix || "";
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = `${current}${suffix}`;
      }, 20);
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach((counter) => observer.observe(counter));
  },

  bindReveal() {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("in");
      });
    }, { threshold: 0.16 });

    nodes.forEach((node) => observer.observe(node));
  },

  bindLightbox() {
    document.querySelectorAll("[data-lightbox]").forEach((img) => {
      img.addEventListener("click", () => {
        const overlay = document.createElement("div");
        overlay.className = "lightbox";
        overlay.innerHTML = `<img src="${img.src}" alt="${img.alt}" />`;
        overlay.addEventListener("click", () => overlay.remove());
        document.body.appendChild(overlay);
      });
    });
  },

  bindTestimonialAutoScroll() {
    const track = document.querySelector("[data-testimonial-track]");
    if (!track) return;

    let index = 0;
    setInterval(() => {
      const cards = track.children.length;
      if (!cards) return;
      index = (index + 1) % cards;
      track.scrollTo({ left: track.clientWidth * index, behavior: "smooth" });
    }, 3500);
  },

  // Remove skeleton placeholders after initial content is available.
  cleanupSkeletons() {
    setTimeout(() => {
      document.querySelectorAll("[data-skeleton-group]").forEach((group) => {
        group.classList.add("in");
      });
      document.querySelectorAll(".skeleton").forEach((item) => item.remove());
    }, 650);
  },

  handleContactSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.querySelector("[name='name']")?.value?.trim();
    const phone = form.querySelector("[name='mobile']")?.value?.trim();
    const interest = form.querySelector("[name='interest']")?.value?.trim() || "General Enquiry";
    const message = form.querySelector("[name='message']")?.value?.trim() || "";

    if (!name || !phone) {
      window.alert("Please fill Name and Mobile.");
      return;
    }

    const text = `Hello R K Electronics,\n\nName: ${name}\nMobile: ${phone}\nProduct Interest: ${interest}\nMessage: ${message}`;
    const link = `https://wa.me/${CONFIG.business.whatsappNumbers[0]}?text=${encodeURIComponent(text)}`;
    window.open(link, "_blank", "noopener");
    form.reset();
  },

  async initPageModules() {
    const page = document.body.dataset.page;

    if (["home", "products", "product-detail"].includes(page)) {
      await productStore.init();
    }

    if (page === "home") this.renderHomeProducts();
    if (page === "products") this.renderProductsPage();
    if (page === "product-detail") this.renderProductDetail();
    if (page === "faq") this.addFaqSchemaFromDom();
  },

  renderHomeProducts() {
    const root = document.querySelector("[data-featured-products]");
    if (!root) return;

    const featuredIds = [1, 2, 3, 4];
    const items = productStore.products.filter((item) => featuredIds.includes(item.id));
    root.innerHTML = items.map((item) => productStore.cardTemplate(item)).join("");
    this.bindQuickView();
  },

  renderProductsPage() {
    const container = document.querySelector("[data-products-grid]");
    const chips = document.querySelectorAll("[data-filter]");
    const skeleton = document.querySelector("[data-products-skeleton]");
    if (!container) return;

    setTimeout(() => {
      if (skeleton) skeleton.style.display = "none";
      render("all");
    }, 420);

    const render = (category = "all") => {
      const items = productStore.filter(category);
      container.innerHTML = items.map((item) => productStore.cardTemplate(item)).join("");
      this.bindQuickView();
      this.bindReveal();
      this.applyLanguage(localStorage.getItem("language") || CONFIG.site.defaultLanguage);
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((node) => node.classList.remove("active"));
        chip.classList.add("active");
        render(chip.dataset.filter);
      });
    });
  },

  renderProductDetail() {
    const id = new URLSearchParams(window.location.search).get("id") || "1";
    const product = productStore.getById(id);
    const root = document.querySelector("[data-product-detail]");
    if (!root || !product) return;

    const images = product.images?.length ? product.images : [product.image];

    root.innerHTML = `
      <div class="grid grid-2 gap-4">
        <div>
          <div class="card">
            <img id="main-detail-image" src="${PATHS.getImagePath(images[0])}" alt="${product.name}" class="rounded-lg" data-lightbox loading="eager" width="1200" height="800" />
          </div>
          <div class="grid grid-3 mt-2">
            ${images.map((img, idx) => `<button class="btn btn-soft" type="button" data-thumb="${idx}"><img src="${PATHS.getImagePath(img)}" alt="${product.name} view ${idx + 1}" loading="lazy" width="360" height="240" /></button>`).join("")}
          </div>
        </div>

        <div class="detail-sticky">
          <div class="badge-inline">${product.badge || "Popular"}</div>
          <h1 class="mt-2">${product.name}</h1>
          <p>${product.description}</p>
          <p class="product-price">${product.price > 0 ? `₹${product.price.toLocaleString("en-IN")}` : "Price on Request"}</p>
          <div class="product-actions mb-3">
            <a class="btn btn-primary" href="${productStore.whatsappLink(product.name)}" target="_blank" rel="noopener noreferrer" data-i18n="cta_enquire_whatsapp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Enquire on WhatsApp</a>
            <a class="btn btn-soft" href="tel:${this.cleanPhone(CONFIG.business.phones[0])}" data-i18n="cta_call"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call Now</a>
          </div>
          <div class="card">
            <h3>Specifications</h3>
            <div class="grid gap-1">
            ${Object.entries(product.specifications || {}).map(([key, value]) => `<p><strong>${this.toTitleCase(key)}:</strong> ${value}</p>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-2 gap-4 mt-4">
        <article class="card">
          <h3>Features</h3>
          <ul>${(product.features || []).map((feature) => `<li>${feature}</li>`).join("")}</ul>
        </article>
        <article class="card">
          <h3>Benefits</h3>
          <ul>
            <li>Trusted local dealer support</li>
            <li>Installation assistance available</li>
            <li>Fast service response in local area</li>
            <li>Guidance by experienced technicians</li>
          </ul>
        </article>
      </div>

      <div class="grid grid-3 gap-3 mt-4">
        <article class="card"><h4>Warranty Info</h4><p>Brand warranty and service commitment explained at purchase.</p></article>
        <article class="card"><h4>Installation Support</h4><p>On-site demo and basic setup support for local customers.</p></article>
        <article class="card"><h4>Service Availability</h4><p>Home support available based on distance and schedule.</p></article>
      </div>

      <section class="mt-4">
        <h2>Product FAQs</h2>
        <div class="grid gap-2">
          <details class="faq-item" open><summary class="faq-question">Do you provide installation for this product?</summary><p class="faq-answer">Yes, local installation and usage guidance are available.</p></details>
          <details class="faq-item"><summary class="faq-question">Is warranty support available?</summary><p class="faq-answer">Yes, manufacturer/service warranty guidance is provided at purchase.</p></details>
          <details class="faq-item"><summary class="faq-question">Can I book through WhatsApp?</summary><p class="faq-answer">Yes, use the enquiry button for instant WhatsApp communication.</p></details>
        </div>
      </section>

      <section class="mt-4">
        <h2>Customer Reviews</h2>
        <div class="grid grid-3" data-skeleton-group>
          <div class="card"><p>"Genuine product and very good service."</p><strong>- Local Buyer</strong></div>
          <div class="card"><p>"TV repair done quickly and honestly."</p><strong>- Darbhanga Customer</strong></div>
          <div class="card"><p>"Installation support was very helpful."</p><strong>- Biraul Family</strong></div>
        </div>
      </section>

      <section class="mt-4">
        <h2>Related Products</h2>
        <div class="product-grid" data-related-products></div>
      </section>
    `;

    const mainImage = document.getElementById("main-detail-image");
    root.querySelectorAll("[data-thumb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = Number(btn.dataset.thumb);
        mainImage.src = PATHS.getImagePath(images[index]);
      });
    });

    const relatedRoot = root.querySelector("[data-related-products]");
    const related = productStore.related(product);
    relatedRoot.innerHTML = related.map((item) => productStore.cardTemplate(item, false)).join("");

    this.bindLightbox();
    this.bindReveal();
    injectSchema("schema-product", buildProductSchema(product));
  },

  bindQuickView() {
    let modal = document.querySelector("[data-quickview-modal]");
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "quickview";
      modal.setAttribute("data-quickview-modal", "");
      modal.innerHTML = `<div class="quickview-panel" data-quickview-panel></div>`;
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });
      document.body.appendChild(modal);
    }

    document.querySelectorAll("[data-quickview]").forEach((button) => {
      button.addEventListener("click", () => {
        const product = productStore.getById(button.dataset.quickview);
        const panel = modal.querySelector("[data-quickview-panel]");
        panel.innerHTML = `
          <img src="${PATHS.getImagePath(product.image)}" alt="${product.name}" width="1200" height="800" />
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <p class="product-price">${product.price > 0 ? `₹${product.price.toLocaleString("en-IN")}` : "Price on Request"}</p>
          <div class="product-actions">
            <a class="btn btn-soft" href="${PATHS.getPagePath(`pages/product-detail.html?id=${product.id}`)}" data-i18n="cta_view_details">View Details</a>
            <a class="btn btn-primary" href="${productStore.whatsappLink(product.name)}" target="_blank" rel="noopener noreferrer" data-i18n="cta_enquire_whatsapp">Enquire on WhatsApp</a>
          </div>
        `;
        modal.classList.add("open");
        this.applyLanguage(localStorage.getItem("language") || CONFIG.site.defaultLanguage);
      });
    });
  },

  addFaqSchemaFromDom() {
    const items = Array.from(document.querySelectorAll("[data-faq-item]"))
      .map((item) => ({
        q: item.querySelector("summary")?.textContent?.trim(),
        a: item.querySelector("p")?.textContent?.trim(),
      }))
      .filter((it) => it.q && it.a);

    if (items.length) injectSchema("schema-faq", buildFAQSchema(items));
  },

  applyLanguage(lang) {
    localStorage.setItem("language", lang);
    applyTranslations(lang);
  },

  cleanPhone(phone) {
    return String(phone).replace(/\s+/g, "");
  },

  toTitleCase(value) {
    return String(value)
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase());
  },
};

document.addEventListener("DOMContentLoaded", () => {
  APP.init().catch((error) => console.error("App init error:", error));
});

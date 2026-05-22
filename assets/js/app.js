/**
 * Main Application File
 * Initializes all components and handles global app logic
 */

// Initialize app when DOM is ready
document.addEventListener("DOMContentLoaded", function () {
    initializeApp();
});

/**
 * Initialize application
 */
function initializeApp() {
    console.log("R K Electronics - Initializing Application");

    // Initialize modules
    initializeTheme();
    initializeLanguage();
    initializeNavigation();
    initializeScrollReveal();
    initializeWhatsAppButtons();
    initializeFloatingButton();
    initializeScrollToTop();

    // Load products if on product page
    if (document.querySelector("[data-products-container]")) {
        loadProducts();
    }

    // Setup event listeners
    setupEventListeners();
}

/**
 * Initialize theme based on user preference or saved setting
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
    ).matches;
    const theme = savedTheme || (prefersDark ? "dark" : "light");

    setTheme(theme);

    // Listen for system theme changes
    window
        .matchMedia("(prefers-color-scheme: dark)")
        .addEventListener("change", (e) => {
            if (!localStorage.getItem("theme")) {
                setTheme(e.matches ? "dark" : "light");
            }
        });
}

/**
 * Initialize language from saved preference
 */
function initializeLanguage() {
    const savedLanguage = localStorage.getItem("language") || "en";
    const html = document.documentElement;
    html.lang = savedLanguage;
    updatePageTranslations(savedLanguage);
}

/**
 * Initialize navigation interactions
 */
function initializeNavigation() {
    const hamburger = document.querySelector("[data-hamburger]");
    const navMenu = document.querySelector("[data-nav-menu]");
    const navLinks = document.querySelectorAll("[data-nav-link]");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", function () {
            navMenu.classList.toggle("active");
            hamburger.classList.toggle("active");
        });
    }

    // Close menu when link is clicked
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu?.classList.remove("active");
            hamburger?.classList.remove("active");
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (!e.target.closest("[data-nav-wrapper]")) {
            navMenu?.classList.remove("active");
            hamburger?.classList.remove("active");
        }
    });
}

/**
 * Initialize scroll reveal animations
 */
function initializeScrollReveal() {
    const revealElements = document.querySelectorAll(".scroll-reveal");

    if (revealElements.length === 0) return;

    const revealOnScroll = () => {
        revealElements.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const isVisible =
                elementTop < window.innerHeight && elementBottom > 0;

            if (isVisible) {
                element.classList.add("active");
            }
        });
    };

    // Use Intersection Observer for better performance
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                }
            });
        });

        revealElements.forEach((el) => observer.observe(el));
    } else {
        window.addEventListener("scroll", revealOnScroll);
        revealOnScroll();
    }
}

/**
 * Initialize WhatsApp buttons
 */
function initializeWhatsAppButtons() {
    const whatsappButtons = document.querySelectorAll("[data-whatsapp-btn]");

    whatsappButtons.forEach((btn) => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            const phone = this.dataset.whatsappBtn;
            const message =
                this.dataset.message ||
                "Hello, I am interested in your products.";
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
            window.open(whatsappUrl, "_blank");
        });
    });
}

/**
 * Initialize floating WhatsApp button
 */
function initializeFloatingButton() {
    const floatingBtn = document.querySelector("[data-floating-whatsapp]");

    if (floatingBtn) {
        const phone = floatingBtn.dataset.floatingWhatsapp;
        const message =
            floatingBtn.dataset.message ||
            "Hello, I would like to know more about R K Electronics.";

        floatingBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
            window.open(whatsappUrl, "_blank");
        });
    }
}

/**
 * Initialize scroll to top button
 */
function initializeScrollToTop() {
    const scrollBtn = document.querySelector("[data-scroll-top]");

    if (scrollBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                scrollBtn.classList.add("visible");
            } else {
                scrollBtn.classList.remove("visible");
            }
        });

        scrollBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        });
    }
}

/**
 * Setup global event listeners
 */
function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.querySelector("[data-theme-toggle]");
    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const currentTheme =
                document.documentElement.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            setTheme(newTheme);
            localStorage.setItem("theme", newTheme);
        });
    }

    // Language toggle
    const languageToggle = document.querySelector("[data-language-toggle]");
    if (languageToggle) {
        languageToggle.addEventListener("change", function () {
            setLanguage(this.value);
        });
    }

    // Contact form submission
    const contactForm = document.querySelector("[data-contact-form]");
    if (contactForm) {
        contactForm.addEventListener("submit", handleContactFormSubmit);
    }

    // Product filters
    const filterButtons = document.querySelectorAll("[data-filter]");
    if (filterButtons.length > 0) {
        filterButtons.forEach((btn) => {
            btn.addEventListener("click", function () {
                const category = this.dataset.filter;
                filterProducts(category);

                // Update active state
                filterButtons.forEach((b) => b.classList.remove("active"));
                this.classList.add("active");
            });
        });
    }
}

/**
 * Handle contact form submission
 */
function handleContactFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const name = form.querySelector('[name="name"]')?.value;
    const phone = form.querySelector('[name="phone"]')?.value;
    const message = form.querySelector('[name="message"]')?.value;

    if (!name || !phone) {
        alert("Please fill in all required fields");
        return;
    }

    // Create WhatsApp message
    const whatsappMessage = `*New Inquiry from Website*\n\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const businessPhone = CONFIG.business.whatsapp[0].replace("+", "");
    const whatsappUrl = `https://wa.me/${businessPhone}?text=${encodedMessage}`;

    // Redirect to WhatsApp or show success message
    window.open(whatsappUrl, "_blank");
    form.reset();

    // Show success message
    const successMsg = document.createElement("div");
    successMsg.className = "alert alert-success";
    successMsg.textContent =
        "Thank you! Your enquiry has been sent via WhatsApp.";
    form.parentElement.insertBefore(successMsg, form);

    setTimeout(() => {
        successMsg.remove();
    }, 3000);
}

/**
 * Load products dynamically
 */
function loadProducts() {
    const container = document.querySelector("[data-products-container]");

    fetch("/data/products.json")
        .then((response) => response.json())
        .then((data) => {
            window.productsData = data;
            displayProducts(data.products);
        })
        .catch((error) => {
            console.error("Error loading products:", error);
            container.innerHTML =
                "<p>Error loading products. Please try again.</p>";
        });
}

/**
 * Display products in container
 */
function displayProducts(products) {
    const container = document.querySelector("[data-products-container]");
    container.innerHTML = "";

    products.forEach((product, index) => {
        const productCard = createProductCard(product);
        productCard.style.animationDelay = `${index * 0.1}s`;
        container.appendChild(productCard);
    });
}

/**
 * Create product card element
 */
function createProductCard(product) {
    const card = document.createElement("div");
    card.className = "product-card scroll-reveal";
    card.innerHTML = `
    <div class="product-image-container">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
    </div>
    <div class="product-info">
      <span class="product-category">${product.category}</span>
      <h3 class="product-name">${product.name}</h3>
      ${product.price > 0 ? `<div class="product-price">₹${product.price.toLocaleString()}</div>` : ""}
      <p class="product-description">${product.description}</p>
      <div class="product-actions">
        <a href="/pages/product-detail.html?id=${product.id}" class="btn btn-primary btn-sm">View Details</a>
        <button class="btn btn-accent btn-sm" data-whatsapp-btn="${CONFIG.business.whatsapp[0]}" data-message="Hello, I am interested in ${product.name} from R K Electronics.">
          WhatsApp
        </button>
      </div>
    </div>
  `;

    // Reinitialize WhatsApp button
    const whatsappBtn = card.querySelector("[data-whatsapp-btn]");
    whatsappBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const phone = this.dataset.whatsappBtn;
        const message = this.dataset.message;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
        window.open(whatsappUrl, "_blank");
    });

    return card;
}

/**
 * Filter products by category
 */
function filterProducts(category) {
    const products = window.productsData?.products || [];
    const filtered =
        category === "all"
            ? products
            : products.filter((p) => p.category === category);
    displayProducts(filtered);
}

/**
 * Set theme
 */
function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    // Update toggle switch if exists
    const themeToggle = document.querySelector("[data-theme-toggle]");
    if (themeToggle) {
        themeToggle.checked = theme === "dark";
    }

    // Trigger custom event
    window.dispatchEvent(
        new CustomEvent("themeChanged", { detail: { theme } }),
    );
}

/**
 * Utility: Add page transition animation
 */
function pageTransition(duration = 300) {
    const overlay = document.createElement("div");
    overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--primary);
    z-index: 9999;
    animation: fadeOut ${duration}ms ease-in-out forwards;
  `;
    document.body.appendChild(overlay);
}

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        initializeApp,
        setTheme,
        loadProducts,
        displayProducts,
        filterProducts,
    };
}

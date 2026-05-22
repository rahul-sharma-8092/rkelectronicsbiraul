/**
 * Products Manager
 * Handle product loading, filtering, and display
 */

class ProductsManager {
    constructor() {
        this.products = [];
        this.filteredProducts = [];
        this.currentCategory = "all";
    }

    /**
     * Load products from JSON
     */
    async loadProducts() {
        try {
            const response = await fetch("/data/products.json");
            const data = await response.json();
            this.products = data.products;
            this.filteredProducts = this.products;
            return data;
        } catch (error) {
            console.error("Error loading products:", error);
            return null;
        }
    }

    /**
     * Get product by ID
     */
    getProductById(id) {
        return this.products.find((p) => parseInt(p.id) === parseInt(id));
    }

    /**
     * Filter products by category
     */
    filterByCategory(category) {
        this.currentCategory = category;
        if (category === "all") {
            this.filteredProducts = this.products;
        } else {
            this.filteredProducts = this.products.filter(
                (p) => p.category === category,
            );
        }
        return this.filteredProducts;
    }

    /**
     * Search products
     */
    search(query) {
        const searchTerm = query.toLowerCase();
        return this.products.filter(
            (p) =>
                p.name.toLowerCase().includes(searchTerm) ||
                p.description.toLowerCase().includes(searchTerm) ||
                (p.category && p.category.toLowerCase().includes(searchTerm)),
        );
    }

    /**
     * Get related products
     */
    getRelatedProducts(productId, limit = 4) {
        const product = this.getProductById(productId);
        if (!product) return [];

        return this.products
            .filter(
                (p) => p.id !== productId && p.category === product.category,
            )
            .slice(0, limit);
    }

    /**
     * Get products by category
     */
    getByCategory(category) {
        return this.products.filter((p) => p.category === category);
    }

    /**
     * Get featured products
     */
    getFeaturedProducts(limit = 4) {
        return this.products
            .filter(
                (p) =>
                    p.badge === "Best Seller" || p.badge === "Popular Service",
            )
            .slice(0, limit);
    }

    /**
     * Get categories
     */
    getCategories() {
        const categories = new Set(this.products.map((p) => p.category));
        return Array.from(categories);
    }

    /**
     * Sort products
     */
    sort(sortBy = "name") {
        const products = [...this.filteredProducts];

        switch (sortBy) {
            case "price-asc":
                return products.sort((a, b) => a.price - b.price);
            case "price-desc":
                return products.sort((a, b) => b.price - a.price);
            case "name-asc":
                return products.sort((a, b) => a.name.localeCompare(b.name));
            case "name-desc":
                return products.sort((a, b) => b.name.localeCompare(a.name));
            case "newest":
                return products.reverse();
            default:
                return products;
        }
    }

    /**
     * Get product count
     */
    getProductCount() {
        return this.filteredProducts.length;
    }

    /**
     * Create product card HTML
     */
    createProductCard(product) {
        const card = document.createElement("div");
        card.className = "product-card scroll-reveal";
        card.innerHTML = `
      <div class="product-image-container">
        <img src="${product.image || "/assets/images/placeholder.jpg"}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <span class="product-category" data-translate="${product.category}">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        ${product.specifications?.capacity ? `<div class="product-specs"><span>${product.specifications.capacity}</span></div>` : ""}
        ${product.price > 0 ? `<div class="product-price">₹${product.price.toLocaleString()}</div>` : ""}
        <div class="product-actions">
          <a href="/pages/product-detail.html?id=${product.id}" class="btn btn-primary btn-sm">View Details</a>
          <button class="btn btn-accent btn-sm" data-whatsapp-btn="${CONFIG.business.whatsapp[0]}" data-message="Hello, I am interested in ${product.name} from R K Electronics.">
            WhatsApp
          </button>
        </div>
      </div>
    `;

        return card;
    }

    /**
     * Display products in container
     */
    displayProducts(container, products = null) {
        const productsList = products || this.filteredProducts;
        container.innerHTML = "";

        if (productsList.length === 0) {
            container.innerHTML =
                '<p class="text-center">No products found.</p>';
            return;
        }

        productsList.forEach((product, index) => {
            const card = this.createProductCard(product);
            card.style.animationDelay = `${index * 0.1}s`;
            container.appendChild(card);
        });
    }
}

// Initialize globally
const productsManager = new ProductsManager();

// Export for module use
if (typeof module !== "undefined" && module.exports) {
    module.exports = ProductsManager;
}

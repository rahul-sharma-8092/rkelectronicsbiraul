/* products.js - product loading, filtering and detail utilities */
class ProductStore {
  constructor() {
    this.products = [];
    this.categories = [];
  }

  // Fetch product catalog from json file.
  async init() {
    const response = await fetch(PATHS.getAssetPath("data/products.json"));
    const data = await response.json();
    this.products = data.products || [];
    this.categories = data.categories || [];
    return data;
  }

  // Return a product by id.
  getById(id) {
    return this.products.find((p) => String(p.id) === String(id));
  }

  // Return category-matched products.
  filter(category) {
    if (!category || category === "all") return this.products;
    return this.products.filter((p) => p.category === category);
  }

  // Return related products by category.
  related(product, limit = 4) {
    if (!product) return [];
    return this.products
      .filter((item) => item.category === product.category && item.id !== product.id)
      .slice(0, limit);
  }

  // Build WhatsApp link for a specific product.
  whatsappLink(productName) {
    const msg = `Hello, I am interested in ${productName} from R K Electronics.`;
    return `https://wa.me/${CONFIG.business.whatsappNumbers[0]}?text=${encodeURIComponent(msg)}`;
  }

  // Build reusable product card html.
  cardTemplate(product, includeQuickView = true) {
    const price = product.price && product.price > 0 ? `₹${Number(product.price).toLocaleString("en-IN")}` : "Price on Request";
    const categoryText = product.categoryLabel || product.category;

    return `
      <article class="product-card reveal" data-product-id="${product.id}">
        <div class="product-thumb">
          <img src="${PATHS.getImagePath(product.image)}" alt="${product.name}" loading="lazy" width="1200" height="800" />
        </div>
        <div class="product-content">
          <span class="badge-inline">${categoryText}</span>
          <h3 class="mt-2">${product.name}</h3>
          <p class="product-meta">${product.shortSpecs || product.description}</p>
          <p class="product-price">${price}</p>
          <div class="product-actions">
            <a class="btn btn-soft" href="${PATHS.getPagePath(`pages/product-detail.html?id=${product.id}`)}" data-i18n="cta_view_details">View Details</a>
            ${includeQuickView ? `<button class="btn btn-soft" type="button" data-quickview="${product.id}" data-i18n="cta_quick_view">Quick View</button>` : ""}
            <a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="${this.whatsappLink(product.name)}" data-i18n="cta_enquire_whatsapp">Enquire on WhatsApp</a>
          </div>
        </div>
      </article>
    `;
  }
}

const productStore = new ProductStore();

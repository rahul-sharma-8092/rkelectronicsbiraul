/* seo.js - helper methods for JSON-LD schema blocks */
function injectSchema(id, schema) {
  let script = document.getElementById(id);
  if (!script) {
    script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: CONFIG.site.name,
    image: `${CONFIG.site.url}/assets/icons/logo.svg`,
    url: CONFIG.site.url,
    telephone: CONFIG.business.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: CONFIG.business.addressLine1,
      addressLocality: "Biraul",
      addressRegion: "Bihar",
      postalCode: "847103",
      addressCountry: "IN"
    },
    areaServed: "Darbhanga, Bihar",
    sameAs: [CONFIG.social.facebook, CONFIG.social.instagram, CONFIG.social.youtube],
    openingHours: "Mo-Sa 09:00-18:00"
  };
}

function buildBreadcrumbSchema(crumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${CONFIG.site.url}${item.url}`
    }))
  };
}

function buildFAQSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: it.a
      }
    }))
  };
}

function buildProductSchema(product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [`${CONFIG.site.url}${product.image}`],
    brand: {
      "@type": "Brand",
      name: CONFIG.site.name
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price > 0 ? product.price : "0",
      availability: "https://schema.org/InStock"
    }
  };
}

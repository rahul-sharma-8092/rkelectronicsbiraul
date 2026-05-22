/**
 * SEO Manager
 * Handles SEO implementation including structured data, meta tags, and schema
 */

class SEOManager {
    constructor() {
        this.siteConfig = CONFIG;
    }

    /**
     * Set meta tags for page
     */
    setMeta(title, description, keywords, image = null, url = null) {
        // Title
        document.title = title;
        this.setMetaTag("name", "description", description);
        this.setMetaTag("name", "keywords", keywords);

        // Open Graph
        this.setMetaTag("property", "og:title", title);
        this.setMetaTag("property", "og:description", description);
        this.setMetaTag("property", "og:type", "website");
        if (image) {
            this.setMetaTag("property", "og:image", image);
        }
        if (url) {
            this.setMetaTag("property", "og:url", url);
        }

        // Twitter
        this.setMetaTag("name", "twitter:title", title);
        this.setMetaTag("name", "twitter:description", description);
        if (image) {
            this.setMetaTag("name", "twitter:image", image);
        }

        // Canonical
        if (url) {
            this.setCanonicalUrl(url);
        }
    }

    /**
     * Set individual meta tag
     */
    setMetaTag(type, name, content) {
        let tag = document.querySelector(`meta[${type}="${name}"]`);
        if (!tag) {
            tag = document.createElement("meta");
            tag.setAttribute(type, name);
            document.head.appendChild(tag);
        }
        tag.setAttribute("content", content);
    }

    /**
     * Set canonical URL
     */
    setCanonicalUrl(url) {
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.rel = "canonical";
            document.head.appendChild(canonical);
        }
        canonical.href = url;
    }

    /**
     * Add structured data (JSON-LD)
     */
    addStructuredData(data, id = "structured-data") {
        let script = document.getElementById(id);
        if (!script) {
            script = document.createElement("script");
            script.type = "application/ld+json";
            script.id = id;
            document.head.appendChild(script);
        }
        script.textContent = JSON.stringify(data);
    }

    /**
     * Add LocalBusiness schema
     */
    addLocalBusinessSchema() {
        const schema = {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: this.siteConfig.business.name,
            image: "/assets/images/logo.png",
            description: this.siteConfig.seo.description,
            url: window.location.origin,
            telephone: this.siteConfig.business.phone[0],
            address: {
                "@type": "PostalAddress",
                streetAddress: this.siteConfig.business.address.split(",")[0],
                addressLocality: "Darbhanga",
                addressRegion: "Bihar",
                postalCode: "847103",
                addressCountry: "IN",
            },
            geo: {
                "@type": "GeoCoordinates",
                latitude: "26.1648",
                longitude: "85.8798",
            },
            openingHoursSpecification: [
                {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                    ],
                    opens: "09:00",
                    closes: "18:00",
                },
            ],
            sameAs: [
                this.siteConfig.social.facebook,
                this.siteConfig.social.instagram,
                this.siteConfig.social.youtube,
            ],
        };

        this.addStructuredData(schema, "local-business-schema");
    }

    /**
     * Add Organization schema
     */
    addOrganizationSchema() {
        const schema = {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: this.siteConfig.business.name,
            url: window.location.origin,
            logo: "/assets/images/logo.png",
            description: this.siteConfig.seo.description,
            contactPoint: {
                "@type": "ContactPoint",
                contactType: "Customer Service",
                telephone: this.siteConfig.business.phone[0],
                areaServed: "IN",
            },
            sameAs: [
                this.siteConfig.social.facebook,
                this.siteConfig.social.instagram,
                this.siteConfig.social.youtube,
            ],
        };

        this.addStructuredData(schema, "organization-schema");
    }

    /**
     * Add Product schema
     */
    addProductSchema(product) {
        const schema = {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: product.image,
            brand: {
                "@type": "Brand",
                name: product.brand || this.siteConfig.business.name,
            },
            offers: {
                "@type": "Offer",
                url: window.location.href,
                priceCurrency: "INR",
                price: product.price.toString(),
                availability: product.inStock
                    ? "https://schema.org/InStock"
                    : "https://schema.org/OutOfStock",
            },
        };

        if (product.specifications) {
            schema.specifications = Object.entries(product.specifications).map(
                ([key, value]) => ({
                    "@type": "PropertyValue",
                    name: key,
                    value: value,
                }),
            );
        }

        this.addStructuredData(schema, "product-schema");
    }

    /**
     * Add FAQ schema
     */
    addFAQSchema(faqs) {
        const mainEntity = faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        }));

        const schema = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity,
        };

        this.addStructuredData(schema, "faq-schema");
    }

    /**
     * Add Breadcrumb schema
     */
    addBreadcrumbSchema(breadcrumbs) {
        const itemListElement = breadcrumbs.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: window.location.origin + item.url,
        }));

        const schema = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement,
        };

        this.addStructuredData(schema, "breadcrumb-schema");
    }

    /**
     * Add Review schema
     */
    addReviewSchema(reviews) {
        const aggregateRating = {
            "@type": "AggregateRating",
            ratingValue: (
                reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
            ).toFixed(1),
            reviewCount: reviews.length,
        };

        const review = reviews.map((r) => ({
            "@type": "Review",
            reviewRating: {
                "@type": "Rating",
                ratingValue: r.rating,
            },
            reviewBody: r.text,
            author: {
                "@type": "Person",
                name: r.author,
            },
        }));

        const schema = {
            "@context": "https://schema.org",
            "@type": "Product",
            name: this.siteConfig.business.name,
            aggregateRating,
            review,
        };

        this.addStructuredData(schema, "review-schema");
    }

    /**
     * Generate sitemap
     */
    generateSitemap(pages) {
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages
      .map(
          (page) => `
  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod || new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>${page.changefreq || "weekly"}</changefreq>
    <priority>${page.priority || 0.8}</priority>
  </url>
  `,
      )
      .join("")}
</urlset>`;

        return sitemap;
    }

    /**
     * Generate robots.txt
     */
    generateRobotsTxt() {
        return `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /private/

Sitemap: ${window.location.origin}/sitemap.xml

# Allow Google
User-agent: Googlebot
Allow: /

# Allow Bing
User-agent: Bingbot
Allow: /
`;
    }

    /**
     * Track page view (for analytics)
     */
    trackPageView(pageTitle, pagePath) {
        if (typeof gtag !== "undefined") {
            gtag("event", "page_view", {
                page_title: pageTitle,
                page_path: pagePath,
            });
        }
    }

    /**
     * Track event
     */
    trackEvent(eventName, eventData = {}) {
        if (typeof gtag !== "undefined") {
            gtag("event", eventName, eventData);
        }
    }

    /**
     * Optimize images
     */
    optimizeImages() {
        const images = document.querySelectorAll("img");
        images.forEach((img) => {
            // Add lazy loading
            if (!img.hasAttribute("loading")) {
                img.setAttribute("loading", "lazy");
            }

            // Add alt text if missing
            if (!img.hasAttribute("alt")) {
                img.setAttribute("alt", "R K Electronics product image");
            }

            // Add title for accessibility
            if (!img.hasAttribute("title")) {
                img.setAttribute("title", img.alt);
            }
        });
    }

    /**
     * Get local SEO keywords
     */
    getLocalKeywords() {
        return this.siteConfig.localKeywords;
    }
}

// Initialize globally
const seoManager = new SEOManager();

// Export for module use
if (typeof module !== "undefined" && module.exports) {
    module.exports = SEOManager;
}

/* config.js - centralized business and UI settings with deployment-safe path helpers */
const PATHS = {
  // Dynamic base path is required for GitHub Pages subdirectory deployments.
  // Example: https://username.github.io/repo-name/
  // On Vercel/Netlify/custom domain root, basePath resolves to '/'.
  detectBasePath() {
    const { hostname, pathname } = window.location;
    if (hostname.includes("github.io")) {
      const parts = pathname.split("/").filter(Boolean);
      return parts.length ? `/${parts[0]}/` : "/";
    }
    return "/";
  },

  basePath: "/",

  init() {
    this.basePath = this.detectBasePath();
  },

  clean(path) {
    return String(path || "").replace(/^\/+/, "");
  },

  getAssetPath(path) {
    return `${this.basePath}${this.clean(path)}`;
  },

  getPagePath(path) {
    return `${this.basePath}${this.clean(path)}`;
  },

  getImagePath(path) {
    // External CDN images should pass through unchanged.
    if (/^https?:\/\//i.test(path)) return path;
    return this.getAssetPath(path);
  },

  getAbsoluteUrl(path = "") {
    return `${window.location.origin}${this.basePath}${this.clean(path)}`;
  }
};

PATHS.init();

const CONFIG = {
  site: {
    name: "R K Electronics",
    url: window.location.origin,
    defaultLanguage: "en",
    supportedLanguages: ["en", "hi"]
  },
  business: {
    addressLine1: "Bus Stand Supaul Bazar",
    addressLine2: "Biraul, Darbhanga",
    state: "Bihar - 847103",
    fullAddress: "Bus Stand Supaul Bazar, Biraul, Darbhanga, Bihar - 847103",
    mapShortUrl: "https://maps.app.goo.gl/b7eYXT1uk4NYb8WS8",
    mapEmbedUrl: "https://www.google.com/maps?q=Bus%20Stand%20Supaul%20Bazar%2C%20Biraul%2C%20Darbhanga%2C%20Bihar%20847103&output=embed",
    phones: ["+91 8210742587", "+91 9508162024"],
    whatsappNumbers: ["918210742587", "919508162024"],
    proprietor: "Surendra Sharma",
    email: "contact@rkelectronics.live"
  },
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    whatsapp: "https://wa.me/918210742587",
    youtube: "https://youtube.com/"
  },
  // Realistic temporary images until original business images are added.
  media: {
    hero: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1400&q=80",
    shop: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?auto=format&fit=crop&w=1200&q=80",
    technician1: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
    technician2: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1601944179066-29786cb9d32a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1571415060716-baff5f717c37?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  // Central technician data for easy future rendering/upgrades.
  technicians: [
    {
      name: "Surendra Sharma",
      qualification: "ITI West Bengal",
      experience: "20+ years",
      expertise: "Expert in TV repairing & electronics servicing",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80"
    },
    {
      name: "Rohan Sharma",
      qualification: "ITI Darbhanga",
      experience: "4+ years",
      expertise: "TV maintenance & electronic troubleshooting",
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80"
    }
  ],
  // Trust stats can drive homepage counters dynamically.
  trustStats: [
    { value: 20, suffix: "+", label: "Years Experience" },
    { value: 1000, suffix: "+", label: "Customers Served" },
    { value: 98, suffix: "%", label: "Service Satisfaction" },
    { value: 1, suffix: "", label: "Trusted in Biraul" }
  ],
  // Local SEO keyword cluster for meta or schema enhancements.
  keywords: [
    "Atta chakki shop in Biraul",
    "TV repair in Darbhanga",
    "Smart TV repair near me",
    "Automatic flour mill dealer in Bihar",
    "LED TV shop in Biraul",
    "Electronics repair shop near Biraul bus stand"
  ],
  hours: {
    weekdays: "Monday - Saturday: 9:00 AM - 6:00 PM",
    sunday: "Sunday: Closed"
  }
};

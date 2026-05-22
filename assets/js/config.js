/**
 * Global Configuration File
 * Centralized settings for the entire website
 */

const CONFIG = {
    // Business Information
    business: {
        name: "R K Electronics",
        address: "Bus Stand Supaul Bazar, Biraul, Darbhanga, Bihar - 847103",
        phone: ["+91 8210742587", "+91 9508162024"],
        whatsapp: ["+918210742587", "+919508162024"],
        proprietor: "Surendra Sharma",
        email: "contact@rkelectronics.com", // Placeholder
        googleMapUrl: "https://maps.app.goo.gl/b7eYXT1uk4NYb8WS8",
        googleMapEmbed: "https://www.google.com/maps/embed?pb=...", // To be updated with actual embed
    },

    // Social Media Links
    social: {
        facebook: "https://facebook.com/rkelectronics", // Update with actual
        instagram: "https://instagram.com/rkelectronics", // Update with actual
        whatsapp: "https://wa.me/918210742587",
        youtube: "https://youtube.com", // Optional
        phone: "tel:+918210742587",
    },

    // Business Hours
    hours: {
        monday: "9:00 AM - 6:00 PM",
        tuesday: "9:00 AM - 6:00 PM",
        wednesday: "9:00 AM - 6:00 PM",
        thursday: "9:00 AM - 6:00 PM",
        friday: "9:00 AM - 6:00 PM",
        saturday: "9:00 AM - 6:00 PM",
        sunday: "Closed",
    },

    // Technicians
    technicians: [
        {
            id: 1,
            name: "Surendra Sharma",
            qualification: "ITI West Bengal",
            experience: "20+ years",
            expertise: "TV repairing & electronics servicing",
            role: "Proprietor & Lead Technician",
            image: "/assets/images/technician-1.jpg",
        },
        {
            id: 2,
            name: "Rohan Sharma",
            qualification: "ITI Darbhanga",
            experience: "4+ years",
            expertise: "TV maintenance & repair",
            role: "Technician",
            image: "/assets/images/technician-2.jpg",
        },
    ],

    // Branding
    theme: {
        primaryColor: "#1e3a8a", // Dark blue
        accentColor: "#f97316", // Orange
        secondaryColor: "#64748b", // Slate
        lightBg: "#f8fafc",
        darkBg: "#0f172a",
    },

    // SEO
    seo: {
        siteName: "R K Electronics",
        description:
            "Authorized Orient & Saffron Atta Chakki Dealer | LED TV Sales, Repair & Installation in Biraul, Darbhanga",
        keywords:
            "atta chakki, LED TV, smart TV repair, Darbhanga, Biraul, electronics shop",
        author: "Surendra Sharma",
        twitterHandle: "@rkelectronics", // Update with actual
    },

    // Local SEO Keywords
    localKeywords: [
        "Atta chakki shop in Biraul",
        "TV repair in Darbhanga",
        "Smart TV repair near me",
        "Automatic flour mill dealer in Bihar",
        "LED TV shop in Biraul",
        "Electronics repair shop near Biraul bus stand",
    ],

    // Analytics (placeholder for future implementation)
    analytics: {
        googleAnalyticsId: "G-XXXXXXXXXX", // To be updated
        measurementId: "G-XXXXXXXXXX", // To be updated
    },
};

// Export for module use
if (typeof module !== "undefined" && module.exports) {
    module.exports = CONFIG;
}

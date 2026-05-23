/* config.js - centralized business and UI settings */
const CONFIG = {
  site: {
    name: "R K Electronics",
    url: "https://rkelectronics.live",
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
  technicians: [
    {
      name: "Surendra Sharma",
      qualification: "ITI West Bengal",
      experience: "20+ years",
      expertise: "Expert in TV repairing & electronics servicing",
      image: "/assets/images/technician-surendra.svg"
    },
    {
      name: "Rohan Sharma",
      qualification: "ITI Darbhanga",
      experience: "4+ years",
      expertise: "TV maintenance & electronic troubleshooting",
      image: "/assets/images/technician-rohan.svg"
    }
  ],
  trustStats: [
    { value: 20, suffix: "+", label: "Years Experience" },
    { value: 5000, suffix: "+", label: "Happy Local Customers" },
    { value: 98, suffix: "%", label: "Service Satisfaction" },
    { value: 2, suffix: "", label: "Certified Technicians" }
  ],
  hours: {
    weekdays: "Monday - Saturday: 9:00 AM - 6:00 PM",
    sunday: "Sunday: Closed"
  },
  keywords: [
    "Atta chakki shop in Biraul",
    "TV repair in Darbhanga",
    "Smart TV repair near me",
    "Automatic flour mill dealer in Bihar",
    "LED TV shop in Biraul",
    "Electronics repair shop near Biraul bus stand"
  ]
};

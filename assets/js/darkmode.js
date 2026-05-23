/* darkmode.js - theme storage and toggle helpers */
const Theme = {
  key: "rk_theme",

  get() {
    return localStorage.getItem(this.key);
  },

  set(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(this.key, theme);
  },

  init() {
    const saved = this.get();
    if (saved) {
      this.set(saved);
      return;
    }

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    this.set(prefersDark ? "dark" : "light");
  },

  toggle() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    this.set(current === "light" ? "dark" : "light");
  }
};

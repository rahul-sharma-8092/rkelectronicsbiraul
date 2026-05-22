/**
 * Dark Mode Manager
 * Handles theme switching and persistence
 */

class DarkModeManager {
    constructor() {
        this.STORAGE_KEY = "theme-preference";
        this.DARK_CLASS = "dark";
        this.init();
    }

    /**
     * Initialize dark mode
     */
    init() {
        this.setupTheme();
        this.setupListeners();
    }

    /**
     * Setup initial theme based on preference
     */
    setupTheme() {
        const savedTheme = this.getSavedTheme();
        const prefersDark = this.getSystemPreference();
        const theme = savedTheme || (prefersDark ? "dark" : "light");

        this.setTheme(theme);
    }

    /**
     * Get saved theme preference
     */
    getSavedTheme() {
        return localStorage.getItem(this.STORAGE_KEY);
    }

    /**
     * Get system theme preference
     */
    getSystemPreference() {
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    /**
     * Set theme and save preference
     */
    setTheme(theme) {
        const html = document.documentElement;
        html.setAttribute("data-theme", theme);
        localStorage.setItem(this.STORAGE_KEY, theme);

        // Update meta theme-color
        const metaThemeColor = document.querySelector(
            'meta[name="theme-color"]',
        );
        if (metaThemeColor) {
            metaThemeColor.setAttribute(
                "content",
                theme === "dark" ? "#0f172a" : "#ffffff",
            );
        }

        // Dispatch event
        this.dispatchThemeEvent(theme);
    }

    /**
     * Get current theme
     */
    getTheme() {
        return document.documentElement.getAttribute("data-theme") || "light";
    }

    /**
     * Toggle theme
     */
    toggle() {
        const currentTheme = this.getTheme();
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        this.setTheme(newTheme);
    }

    /**
     * Setup event listeners
     */
    setupListeners() {
        // Theme toggle button
        const toggleButton = document.querySelector("[data-theme-toggle]");
        if (toggleButton) {
            toggleButton.addEventListener("click", () => this.toggle());
        }

        // System theme change listener
        window
            .matchMedia("(prefers-color-scheme: dark)")
            .addEventListener("change", (e) => {
                if (!this.getSavedTheme()) {
                    this.setTheme(e.matches ? "dark" : "light");
                }
            });
    }

    /**
     * Dispatch theme changed event
     */
    dispatchThemeEvent(theme) {
        window.dispatchEvent(
            new CustomEvent("themeChanged", {
                detail: { theme },
            }),
        );
    }

    /**
     * Apply theme transition
     */
    enableTransition() {
        document.documentElement.style.colorScheme = this.getTheme();
    }

    /**
     * Get CSS variable value
     */
    getCSSVariable(varName) {
        return getComputedStyle(document.documentElement)
            .getPropertyValue(varName)
            .trim();
    }

    /**
     * Set CSS variable value
     */
    setCSSVariable(varName, value) {
        document.documentElement.style.setProperty(varName, value);
    }
}

// Initialize dark mode manager globally
const darkModeManager = new DarkModeManager();

// Export for module use
if (typeof module !== "undefined" && module.exports) {
    module.exports = DarkModeManager;
}

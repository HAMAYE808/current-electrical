/* ===================================
   CURRENT — SHARED THEME SYSTEM
   =================================== */

function applyTheme(theme) {

    const isLight = theme === "light";

    document.body.classList.toggle("light-mode", isLight);

    const button = document.getElementById("themeToggle");

    if (button) {

        button.textContent = isLight ? "☾" : "☀";

        button.setAttribute(
            "aria-label",
            isLight
                ? "Switch to dark mode"
                : "Switch to light mode"
        );

        button.title = isLight
            ? "Switch to dark mode"
            : "Switch to light mode";

    }

}

function toggleTheme() {

    const isLight =
        document.body.classList.contains("light-mode");

    const newTheme = isLight ? "dark" : "light";

    applyTheme(newTheme);

    try {

        localStorage.setItem("currentTheme", newTheme);

    } catch (error) {

        console.warn("Theme preference could not be saved.");

    }

}

function initializeTheme() {

    let savedTheme = "dark";

    try {

        savedTheme =
            localStorage.getItem("currentTheme") || "dark";

    } catch (error) {

        savedTheme = "dark";

    }

    applyTheme(savedTheme);

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeTheme
    );

} else {

    initializeTheme();

}
/* =====================================================
   THEME.JS
   Dark / Light Theme
===================================================== */

const themeButton = document.getElementById("themeBtn");

/* ===========================================
   APPLY THEME
=========================================== */

function applyTheme(theme) {

    if (theme === "dark") {

        document.body.classList.add("dark-mode");

        themeButton.textContent = "☀️";

    } else {

        document.body.classList.remove("dark-mode");

        themeButton.textContent = "🌙";

    }

}

/* ===========================================
   SAVE THEME
=========================================== */

function saveTheme(theme) {

    localStorage.setItem("calculatorTheme", theme);

}

/* ===========================================
   LOAD THEME
=========================================== */

function loadTheme() {

    const savedTheme = localStorage.getItem("calculatorTheme");

    if (savedTheme) {

        applyTheme(savedTheme);

    } else {

        applyTheme("light");

    }

}

/* ===========================================
   TOGGLE THEME
=========================================== */

themeButton.addEventListener("click", () => {

    const darkModeEnabled = document.body.classList.contains("dark-mode");

    if (darkModeEnabled) {

        applyTheme("light");

        saveTheme("light");

    } else {

        applyTheme("dark");

        saveTheme("dark");

    }

});

/* ===========================================
   INITIALIZE
=========================================== */

loadTheme();

console.log("Theme loaded.");
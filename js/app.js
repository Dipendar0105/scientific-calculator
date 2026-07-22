/* =====================================================
   APP.JS
   Application Initialization
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("=======================================");
    console.log("Scientific Calculator Started");
    console.log("Version : 1.0.0");
    console.log("Created for Students");
    console.log("=======================================");

    initializeCalculator();

});

/* ===========================================
   INITIALIZE
=========================================== */

function initializeCalculator() {

    checkElements();

    showWelcomeMessage();

}

/* ===========================================
   CHECK REQUIRED HTML ELEMENTS
=========================================== */

function checkElements() {

    const requiredElements = [

        "expression",
        "result",
        "themeBtn",
        "historyBtn",
        "historyList",
        "clearHistory",
        "mode"

    ];

    requiredElements.forEach(id => {

        const element = document.getElementById(id);

        if (!element) {

            console.error(`Missing HTML Element : ${id}`);

        }

    });

}

/* ===========================================
   WELCOME MESSAGE
=========================================== */

function showWelcomeMessage() {

    const now = new Date();

    const hour = now.getHours();

    let greeting = "";

    if (hour < 12) {

        greeting = "Good Morning";

    } else if (hour < 17) {

        greeting = "Good Afternoon";

    } else {

        greeting = "Good Evening";

    }

    console.log(`${greeting}! Happy Studying 📚`);

}

/* ===========================================
   VERSION
=========================================== */

const APP_INFO = {

    name: "Scientific Calculator",

    version: "1.0.0",

    author: "Dipendar Singh",

    description: "A Study Friendly Scientific Calculator"

};

console.table(APP_INFO);

/* ===========================================
   FUTURE FEATURES PLACEHOLDER
=========================================== */

/*

Upcoming Features

✔ Graph Plotter

✔ Matrix Calculator

✔ Unit Converter

✔ Currency Converter

✔ Equation Solver

✔ Complex Numbers

✔ Statistics

✔ Scientific Notation

✔ Themes

✔ Export History

✔ Import History

✔ Voice Input

✔ AI Math Assistant

*/

/* ===========================================
   GLOBAL ERROR HANDLER
=========================================== */

window.addEventListener("error", (event) => {

    console.error("Application Error");

    console.error(event.message);

});

/* ===========================================
   END
=========================================== */

console.log("Application Ready.");
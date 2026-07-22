/* =====================================================
   HISTORY.JS
===================================================== */

const historyList = document.getElementById("historyList");
const clearHistoryButton = document.getElementById("clearHistory");

let calculatorHistory = [];

/* ===========================================
   LOAD HISTORY
=========================================== */

function loadHistory() {

    const saved = localStorage.getItem("scientificCalculatorHistory");

    if (saved) {

        calculatorHistory = JSON.parse(saved);

        renderHistory();

    }

}

/* ===========================================
   SAVE HISTORY
=========================================== */

function saveHistory() {

    localStorage.setItem(
        "scientificCalculatorHistory",
        JSON.stringify(calculatorHistory)
    );

}

/* ===========================================
   ADD HISTORY
=========================================== */

function addHistory(expression, answer) {

    calculatorHistory.unshift({

        expression,
        answer,
        time: new Date().toLocaleTimeString()

    });

    if (calculatorHistory.length > 50) {

        calculatorHistory.pop();

    }

    saveHistory();

    renderHistory();

}

/* ===========================================
   RENDER HISTORY
=========================================== */

function renderHistory() {

    historyList.innerHTML = "";

    if (calculatorHistory.length === 0) {

        historyList.innerHTML = `
            <li style="text-align:center;color:#888;">
                No calculations yet
            </li>
        `;

        return;

    }

    calculatorHistory.forEach((item) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${item.expression}</strong><br>
            = ${item.answer}
            <br>
            <small>${item.time}</small>
        `;

        li.style.cursor = "pointer";

        li.title = "Click to reuse answer";

        li.addEventListener("click", () => {

            expression = item.answer.toString();

            updateDisplay();

        });

        historyList.appendChild(li);

    });

}

/* ===========================================
   CLEAR HISTORY
=========================================== */

function clearHistory() {

    calculatorHistory = [];

    saveHistory();

    renderHistory();

}

clearHistoryButton.addEventListener("click", clearHistory);

/* ===========================================
   HISTORY PANEL TOGGLE
=========================================== */

const historyButton = document.getElementById("historyBtn");

const historyPanel = document.querySelector(".history-panel");

historyButton.addEventListener("click", () => {

    historyPanel.classList.toggle("hidden");

});

/* ===========================================
   INITIALIZE
=========================================== */

loadHistory();


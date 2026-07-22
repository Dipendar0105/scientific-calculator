/* =====================================================
   KEYBOARD.JS
   Keyboard Shortcuts
===================================================== */

document.addEventListener("keydown", (event) => {

    const key = event.key;

    /* ---------------------------
       Numbers
    --------------------------- */

    if (!isNaN(key)) {

        append(key);
        return;
    }

    /* ---------------------------
       Operators
    --------------------------- */

    switch (key) {

        case "+":
        case "-":
        case "*":
        case "/":
        case ".":
        case "(":
        case ")":
        case "%":

            append(key);
            return;

    }

    /* ---------------------------
       Enter
    --------------------------- */

    if (key === "Enter") {

        event.preventDefault();

        evaluateExpression();

        return;

    }

    /* ---------------------------
       Backspace
    --------------------------- */

    if (key === "Backspace") {

        deleteCharacter();

        return;

    }

    /* ---------------------------
       Escape or Delete
    --------------------------- */

    if (key === "Escape" || key === "Delete") {

        clearDisplay();

        return;

    }

});

/* =====================================================
   OPTIONAL SHORTCUTS
===================================================== */

document.addEventListener("keydown", (event) => {

    if (event.ctrlKey && event.key.toLowerCase() === "h") {

        event.preventDefault();

        document
            .querySelector(".history-panel")
            .classList.toggle("hidden");

    }

    if (event.ctrlKey && event.key.toLowerCase() === "m") {

        event.preventDefault();

        document
            .getElementById("mode")
            .click();

    }

});
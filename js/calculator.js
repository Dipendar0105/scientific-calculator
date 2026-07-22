/* =====================================================
   SCIENTIFIC CALCULATOR
   Core Engine
===================================================== */

let expression = "";
let lastAnswer = 0;
let memory = 0;
let isDegreeMode = true;

const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");

const buttons = document.querySelectorAll(".button-grid button");

/* ===========================================
   DISPLAY
=========================================== */

function updateDisplay() {

    expressionDisplay.textContent = expression;

    resultDisplay.value = expression || "0";

}

/* ===========================================
   EXPRESSION
=========================================== */

function append(value) {

    expression += value;

    updateDisplay();

}

function clearDisplay() {

    expression = "";

    updateDisplay();

}

function deleteCharacter() {

    expression = expression.slice(0, -1);

    updateDisplay();

}

/* ===========================================
   CONSTANTS
=========================================== */

function replaceConstants(exp) {

    exp = exp.replaceAll("π", Math.PI);

    exp = exp.replaceAll("e", Math.E);

    return exp;

}

/* ===========================================
   CALCULATE
=========================================== */

function evaluateExpression() {

    if (expression.trim() === "") return;

    try {

        let exp = replaceConstants(expression);

        exp = exp.replace(/×/g, "*");

        exp = exp.replace(/÷/g, "/");

        exp = exp.replace(/\^/g, "**");

        const answer = Function(
            `"use strict"; return (${exp})`
        )();

        if (!isFinite(answer))
            throw Error();

        lastAnswer = answer;

        if (typeof addHistory === "function") {

            addHistory(expression, answer);

        }

        expression = answer.toString();

        updateDisplay();

    }

    catch {

        resultDisplay.value = "Error";

        setTimeout(() => {

            clearDisplay();

        },1000);

    }

}

/* ===========================================
   BUTTONS
=========================================== */

buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        const value = button.innerText;

        switch(value){

            case "AC":

                clearDisplay();

                break;

            case "DEL":

                deleteCharacter();

                break;

            case "=":

                evaluateExpression();

                break;

            case "Ans":

                append(lastAnswer);

                break;

            default:

                if(typeof scientificInput==="function"){

                    const handled = scientificInput(value);

                    if(handled) return;

                }

                append(value);

        }

    });

});

/* ===========================================
   INIT
=========================================== */

updateDisplay();
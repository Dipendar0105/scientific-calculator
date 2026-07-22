/* =====================================================
   SCIENTIFIC FUNCTIONS
   Part 1
===================================================== */

/* -----------------------------
   Degree / Radian
----------------------------- */

function toRadians(value) {

    return isDegreeMode
        ? value * Math.PI / 180
        : value;

}

function toDegrees(value) {

    return isDegreeMode
        ? value
        : value * 180 / Math.PI;

}

/* -----------------------------
   Factorial
----------------------------- */

function factorial(n){

    n = Number(n);

    if(n < 0)
        return NaN;

    if(n === 0 || n === 1)
        return 1;

    let result = 1;

    for(let i=2;i<=n;i++){

        result *= i;

    }

    return result;

}

/* -----------------------------
   Current Number
----------------------------- */

function currentValue(){

    return Number(resultDisplay.value);

}

/* -----------------------------
   Set Result
----------------------------- */

function setResult(value){

    if(!isFinite(value)){

        resultDisplay.value = "Error";

        return;

    }

    expression = value.toString();

    updateDisplay();

}

/* -----------------------------
   Memory
----------------------------- */

function memoryAdd(){

    memory += currentValue();

}

function memorySubtract(){

    memory -= currentValue();

}

function memoryRecall(){

    expression += memory;

    updateDisplay();

}

function memoryClear(){

    memory = 0;

}

/* -----------------------------
   Scientific Router
----------------------------- */

function scientificInput(value){

    switch(value){

        case "π":

            append(Math.PI);

            return true;

        case "e":

            append(Math.E);

            return true;

        case "MC":

            memoryClear();

            return true;

        case "MR":

            memoryRecall();

            return true;

        case "M+":

            memoryAdd();

            return true;

        case "M-":

            memorySubtract();

            return true;

        case "√":

            setResult(Math.sqrt(currentValue()));

            return true;

        case "∛":

            setResult(Math.cbrt(currentValue()));

            return true;

        case "x²":

            setResult(Math.pow(currentValue(),2));

            return true;

        case "x³":

            setResult(Math.pow(currentValue(),3));

            return true;

        case "|x|":

            setResult(Math.abs(currentValue()));

            return true;

        case "1/x":

            setResult(1/currentValue());

            return true;

        case "!":

            setResult(factorial(currentValue()));

            return true;

        default:

            return false;

    }

}

/* =====================================================
   SCIENTIFIC FUNCTIONS
   Part 2
===================================================== */

/* -----------------------------
   Trigonometric Functions
----------------------------- */

function calculateTrig(type){

    const value = currentValue();

    let answer = 0;

    switch(type){

        case "sin":
            answer = Math.sin(toRadians(value));
            break;

        case "cos":
            answer = Math.cos(toRadians(value));
            break;

        case "tan":
            answer = Math.tan(toRadians(value));
            break;

    }

    setResult(Number(answer.toFixed(12)));

}

/* -----------------------------
   Logarithms
----------------------------- */

function calculateLog(type){

    const value = currentValue();

    if(value <= 0){

        resultDisplay.value = "Error";

        return;

    }

    switch(type){

        case "log":
            setResult(Math.log10(value));
            break;

        case "ln":
            setResult(Math.log(value));
            break;

    }

}

/* -----------------------------
   Power xʸ
----------------------------- */

function powerXY(){

    const exponent = prompt("Enter Power (y)");

    if(exponent === null) return;

    const answer = Math.pow(currentValue(), Number(exponent));

    setResult(answer);

}

/* -----------------------------
   Modulus
----------------------------- */

function modulus(){

    const second = prompt("Mod with");

    if(second === null) return;

    setResult(currentValue() % Number(second));

}

/* -----------------------------
   Exponential
----------------------------- */

function exponential(){

    const exponent = prompt("Exponent");

    if(exponent === null) return;

    setResult(currentValue() * Math.pow(10, Number(exponent)));

}

/* -----------------------------
   Degree / Radian Switch
----------------------------- */

const modeSwitch = document.getElementById("mode");

if(modeSwitch){

    modeSwitch.addEventListener("change",()=>{

        isDegreeMode = !modeSwitch.checked;

        const label = document.querySelector(".bottom span");

        if(label){

            label.textContent = isDegreeMode
                ? "Degree Mode"
                : "Radian Mode";

        }

    });

}

/* -----------------------------
   Extend Router
----------------------------- */

const previousScientificInput = scientificInput;

scientificInput = function(value){

    if(previousScientificInput(value))
        return true;

    switch(value){

        case "sin":

            calculateTrig("sin");
            return true;

        case "cos":

            calculateTrig("cos");
            return true;

        case "tan":

            calculateTrig("tan");
            return true;

        case "log":

            calculateLog("log");
            return true;

        case "ln":

            calculateLog("ln");
            return true;

        case "xʸ":

            powerXY();
            return true;

        case "EXP":

            exponential();
            return true;

        case "Mod":

            modulus();
            return true;

        default:

            return false;

    }

};

/* -----------------------------
   End
----------------------------- */

console.log("Scientific functions loaded successfully.");
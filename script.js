const calculatorButtons = document.querySelectorAll(".calculator-buttons");
const clearButton = document.getElementById("clear-button");
const equation = document.getElementById("equation");

let firstNumber = "";
let secondNumber = "";
let operator = "";

function add(firstNumber, secondNumber) {
    return firstNumber + secondNumber;
}

function subtract(firstNumber, secondNumber) {
    return firstNumber - secondNumber;
}

function multiply(firstNumber, secondNumber) {
    return firstNumber * secondNumber;
}

function divide(firstNumber, secondNumber) {
    return firstNumber / secondNumber;
}

function operate(operator, firstNumber, secondNumber) {
    if(operator === "+") {
        equation.textContent = add(firstNumber, secondNumber);
    } else if(operator === "-") {
        equation.textContent = subtract(firstNumber, secondNumber);
    } else if(operator === "x") {
        equation.textContent = multiply(firstNumber, secondNumber);
    } else if(operator === "÷") {
        equation.textContent = divide(firstNumber, secondNumber);
    }
}

function sortEquation() {
    const sortedEquation = equation.textContent.split(operator);

    firstNumber = Number(sortedEquation[0]);
    secondNumber = Number(sortedEquation[1]);
}

function displayNumber(e) {
    if(e.target.id == "equal") {
        sortEquation();
        operate(operator, firstNumber, secondNumber);
        operator = "";
    } else {
        evaluateInput(e);
    }
}

function evaluateInput(e) {
    if(!isNumber(e.target.textContent)) {
        if(operator != "") {
            sortEquation();
            operate(operator, firstNumber, secondNumber);
        } else {
            operator = e.target.textContent;
            console.log(operator);
        }
    }

    equation.textContent += e.target.textContent;
}

function clearDisplay() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    equation.textContent = "";
}

function isNumber(n) { return /^-?[\d.]+(?:e-?\d+)?$/.test(n); }

calculatorButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        displayNumber(e);
    });
});

clearButton.addEventListener('click', () => clearDisplay());
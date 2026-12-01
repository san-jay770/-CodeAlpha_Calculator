
const currentOperand = document.getElementById("currentOperand");
const previousOperand = document.getElementById("previousOperand");
const buttons = document.querySelector(".buttons");

let currentValue = "0";
let previousValue = "";
let operation = null;
let shouldResetScreen = false;

function updateDisplay() {
    currentOperand.textContent = currentValue;

    if (operation !== null && previousValue !== "") {
        previousOperand.textContent =
            `${previousValue} ${getOperatorSymbol(operation)}`;
    } else {
        previousOperand.textContent = "";
    }
}

function getOperatorSymbol(operator) {
    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷",
        "%": "%"
    };

    return symbols[operator] || operator;
}

function appendNumber(number) {
    if (currentValue === "Error") {
        currentValue = "0";
    }

    if (shouldResetScreen) {
        currentValue = number;
        shouldResetScreen = false;
    } else {
        currentValue =
            currentValue === "0" ? number : currentValue + number;
    }

    updateDisplay();
}

function addDecimal() {
    if (currentValue === "Error" || shouldResetScreen) {
        currentValue = "0";
        shouldResetScreen = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

function chooseOperation(operator) {
    if (currentValue === "Error") return;

    if (operation !== null && !shouldResetScreen) {
        calculate();
    }

    previousValue = currentValue;
    operation = operator;
    shouldResetScreen = true;

    updateDisplay();
}

function calculate() {
    if (operation === null || previousValue === "") return;

    const firstNumber = Number(previousValue);
    const secondNumber = Number(currentValue);

    let result;

    switch (operation) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentValue = "Error";
                resetCalculation();
                updateDisplay();
                shouldResetScreen = true;
                return;
            }

            result = firstNumber / secondNumber;
            break;

        case "%":
            result = firstNumber % secondNumber;
            break;

        default:
            return;
    }

    currentValue = String(
        Number.parseFloat(result.toPrecision(12))
    );

    resetCalculation();
    shouldResetScreen = true;

    updateDisplay();
}

function resetCalculation() {
    previousValue = "";
    operation = null;
}

function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operation = null;
    shouldResetScreen = false;

    updateDisplay();
}

function deleteNumber() {
    if (currentValue === "Error" || shouldResetScreen) {
        currentValue = "0";
        shouldResetScreen = false;
    } else if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = "0";
    }

    updateDisplay();
}

buttons.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) return;

    const action = button.dataset.action;
    const value = button.dataset.value;

    switch (action) {
        case "number":
            appendNumber(value);
            break;

        case "decimal":
            addDecimal();
            break;

        case "operator":
            chooseOperation(value);
            break;

        case "calculate":
            calculate();
            break;

        case "clear":
            clearCalculator();
            break;

        case "delete":
            deleteNumber();
            break;
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key >= "0" && event.key <= "9") {
        appendNumber(event.key);
    }

    if (event.key === ".") {
        addDecimal();
    }

    if (["+", "-", "*", "/", "%"].includes(event.key)) {
        chooseOperation(event.key);
    }

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    if (event.key === "Backspace") {
        deleteNumber();
    }

    if (event.key === "Escape") {
        clearCalculator();
    }
});

updateDisplay();

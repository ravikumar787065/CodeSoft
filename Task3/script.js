let display = document.getElementById('result');
let currentInput = '';
let lastResult = null;

function appendNumber(num) {
    if (num === '.' && currentInput.includes('.')) return; // prevent multiple decimals
    currentInput += num;
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === '' && op === '-') {
        // Allow negative numbers
        currentInput = '-';
        updateDisplay();
        return;
    }
    if (currentInput === '' || currentInput === '-') return;
    // Replace last operator if any (except for minus sign at beginning)
    let lastChar = currentInput[currentInput.length - 1];
    if (['+', '-', '*', '/'].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + op;
    } else {
        currentInput += op;
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '';
    updateDisplay();
}

function backspace() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (currentInput === '') return;
    try {
        // Replace × and ÷ with * and / for eval
        let expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
        let result = eval(expression);
        if (result === Infinity || isNaN(result)) {
            throw new Error('Invalid calculation');
        }
        lastResult = result;
        currentInput = result.toString();
    } catch (error) {
        currentInput = 'Error';
    }
    updateDisplay();
}

function updateDisplay() {
    if (currentInput === '') {
        display.value = '0';
    } else {
        display.value = currentInput;
    }
}
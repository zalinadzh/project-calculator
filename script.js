const btnNumber = document.querySelectorAll('.number');
const btnOperator = document.querySelectorAll('.operator');
const newDisplay = document.querySelector('#display');
const btnEqual = document.querySelectorAll('.equal');
const btnClear = document.querySelectorAll('.clear');
const btnDot = document.querySelectorAll('.dot');
let firstOperand = null;
let currentOperator = null;
let secondOperand = null;
let result = false;

btnNumber.forEach((number) => {
    number.addEventListener('click', () => {
       if (result === true) {
            newDisplay.textContent = '';
            result = false;
        }
        newDisplay.textContent += number.textContent;
        
    });
});

btnOperator.forEach((operator) => {
    operator.addEventListener('click', () => {
        firstOperand = parseFloat(newDisplay.textContent);
        currentOperator = operator.textContent;
        newDisplay.textContent = '';
    });
});

btnEqual.forEach((equal) => {
    equal.addEventListener('click', () => {
        result = true;
        const secondOperand = parseFloat(newDisplay.textContent);
        if (currentOperator === '+') {
            newDisplay.textContent = firstOperand + secondOperand;
        } else if (currentOperator === '-') {
            newDisplay.textContent = firstOperand - secondOperand;
        } else if (currentOperator === '*') {
            newDisplay.textContent = firstOperand * secondOperand;
        } else if (currentOperator === '/') {
            newDisplay.textContent = firstOperand / secondOperand;
        }
        
    });
});


btnClear.forEach((clear) => {
    clear.addEventListener('click', () => {
    newDisplay.textContent = '';
});
});

btnDot.forEach((dot) => {
    dot.addEventListener('click', () => {
        if (!newDisplay.textContent.includes('.')) {
            newDisplay.textContent += '.';
        }
    });
});

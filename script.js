"use strict";

function checkEvenOrOdd(value) {
  if (!Number.isInteger(value)) return "Please enter a whole number.";
  return value % 2 === 0 ? `${value} is even.` : `${value} is odd.`;
}

function calculate(firstNumber, operator, secondNumber) {
  if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
    return "Please enter both numbers.";
  }

  if (operator === "/" && secondNumber === 0) {
    return "Division by zero is not allowed.";
  }

  const operations = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => a / b
  };

  const answer = operations[operator](firstNumber, secondNumber);
  return `${firstNumber} ${operator} ${secondNumber} = ${answer}`;
}

const numberInput = document.querySelector("#number-input");
const numberResult = document.querySelector("#number-result");

document.querySelector("#check-number").addEventListener("click", () => {
  numberResult.textContent = numberInput.value.trim() === ""
    ? "Please enter a whole number."
    : checkEvenOrOdd(Number(numberInput.value));
});

const palette = ["#375dfb", "#e04f83", "#0e9f6e", "#d97706", "#7c3aed"];
const colorButton = document.querySelector("#color-button");
const colorResult = document.querySelector("#color-result");
let colorIndex = 0;

colorButton.addEventListener("click", () => {
  colorIndex = (colorIndex + 1) % palette.length;
  const nextColor = palette[colorIndex];
  colorButton.style.backgroundColor = nextColor;
  colorResult.textContent = `Current color: ${nextColor}`;
});

document.querySelector("#calculate").addEventListener("click", () => {
  const firstInput = document.querySelector("#first-number").value;
  const secondInput = document.querySelector("#second-number").value;
  const firstNumber = firstInput.trim() === "" ? Number.NaN : Number(firstInput);
  const secondNumber = secondInput.trim() === "" ? Number.NaN : Number(secondInput);
  const operator = document.querySelector("#operation").value;
  document.querySelector("#calculator-result").textContent = calculate(firstNumber, operator, secondNumber);
});

const formattedDate = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
}).format(new Date());

document.querySelector("#today-date").textContent = formattedDate;

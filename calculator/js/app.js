const numberButtons = document.querySelectorAll("[data-number]");
const display = document.querySelector("#currentOperand");

numberButtons.forEach((numbers) => {
  numbers.addEventListener("click", () => {
    const kumpulanNumbers = numbers.dataset.number;

    if (display.textContent === "0" || isNaN(Number(display.textContent))) {
      display.textContent = kumpulanNumbers;
    } else {
      display.textContent += kumpulanNumbers;
    }
  });
});

const clear = document.querySelector('[data-action="clear"]');

clear.addEventListener("click", () => {
  display.textContent = "0";
  previousDisplay.textContent = "";
  previousValue = null;
  selectedOperator = null;
  result = 0;
});

const delate = document.querySelector('[data-action="delete"]');

delate.addEventListener("click", () => {
  display.textContent = display.textContent.slice(0, -1);
  if (display.textContent === "") {
    display.textContent = "0";
  }
});

const decimal = document.querySelector('[data-action="decimal"]');

decimal.addEventListener("click", () => {
  if (display.textContent.includes(".")) {
    return;
  } else {
    display.textContent += ".";
  }
});

const operatorPelabuhan = document.querySelectorAll("[data-operator]");
const previousDisplay = document.querySelector("#previousOperand");

let previousValue = null;
let selectedOperator = null;

operatorPelabuhan.forEach((operator) => {
  operator.addEventListener("click", () => {
    const operatorValue = operator.dataset.operator;

    previousValue = Number(display.textContent);
    selectedOperator = operatorValue;

    previousDisplay.textContent = `  ${previousValue}  ${selectedOperator}`;
    display.textContent = "0";
  });
});

const calculasi = document.querySelector('[data-action="calculate"]');

let curentValue = null;
let result = 0;

calculasi.addEventListener("click", () => {
  if (selectedOperator === null || previousValue === null) return;
  curentValue = Number(display.textContent);

  switch (selectedOperator) {
    case "+":
      result = "hallo sayang ku  🤪🫣";
      break;

    case "-":
      result = previousValue - curentValue;
      break;

    case "*":
      result = previousValue * curentValue;
      break;

    case "/":
      if (curentValue === 0) {
        result = "Tidak bisa dibagi 0 monyett";
      } else {
        result = previousValue / curentValue;
      }
      break;
  }

  display.textContent = result;
  previousDisplay.textContent = "";
  previousValue = null;
  selectedOperator = null;
});

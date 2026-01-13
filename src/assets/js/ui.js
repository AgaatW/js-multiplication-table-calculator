import { operate } from "./calculator.js";

// DOM refs
const clearButton = document.querySelector(".clear");
const operatorButton = document.querySelectorAll(".operator");
const numberButton = document.querySelectorAll(".number");
const currentNumber = document.querySelector(".current-number");
const previousNumber = document.querySelector(".previous-number p");
const mathSing = document.querySelector(".math-sing");
const equalsButton = document.querySelector(".equals");
const historyBtn = document.querySelector(".history-btn");
const calculatorHistory = document.querySelector(".history");

// state
let result = "";

// display number
function displayNumber() {
  if (this.textContent === "." && currentNumber.innerHTML.includes(".")) return;
  if (this.textContent === "." && currentNumber.innerHTML === "") return currentNumber.innerHTML = ".0";
  currentNumber.innerHTML += this.textContent;
}

// operator handler
function operateHandler() {
  if (currentNumber.innerHTML === "" && this.textContent === "-") {
    currentNumber.innerHTML = "-";
    return;
  } else if (currentNumber.innerHTML === "") {
    return;
  }

  if (mathSing.innerHTML !== "") {
    showResult();
  }

  previousNumber.innerHTML = currentNumber.innerHTML;
  mathSing.innerHTML = this.textContent;
  currentNumber.innerHTML = "";
}

// compute result and update UI
function showResult() {
  if (previousNumber.innerHTML === "" || currentNumber.innerHTML === "") return;

  const a = currentNumber.innerHTML;
  const b = previousNumber.innerHTML;
  const operator = mathSing.innerHTML;

  try {
    result = operate(a, b, operator);
    if (result === undefined || Number.isNaN(Number(result))) {
      showToast("Operation error");
      return;
    }
  } catch (err) {
    showToast(err?.message ?? "Error");
    return;
  }

  addToHistory();
  historyBtn.classList.add("active");
  currentNumber.innerHTML = result;
  previousNumber.innerHTML = "";
  mathSing.innerHTML = "";
}

function addToHistory() {
  const newHistoryItem = document.createElement("li");
  newHistoryItem.innerHTML = `${currentNumber.innerHTML} ${mathSing.innerHTML} ${previousNumber.innerHTML} = ${result}`;
  newHistoryItem.classList.add("history-item");
  calculatorHistory.appendChild(newHistoryItem);
}

function clearScreen() {
  currentNumber.innerHTML = "";
  previousNumber.innerHTML = "";
  mathSing.innerHTML = "";
  result = "";
  showToast("Screen cleared");
}

function clearHistory() {
  while (calculatorHistory.firstChild) {
    calculatorHistory.removeChild(calculatorHistory.firstChild);
  }
  historyBtn.classList.remove("active");
  showToast("History cleared");
}

// toast helper
function showToast(message = "Done", ms = 1400) {
  const existing = document.querySelector(".toast");
  if (existing) {
    existing.textContent = message;
    existing.classList.remove("show");
    void existing.offsetWidth;
    existing.classList.add("show");
    clearTimeout(existing._hideTimeout);
    existing._hideTimeout = setTimeout(() => existing.classList.remove("show"), ms);
    return;
  }

  const toast = document.createElement("div");
  toast.className = "toast show";
  toast.textContent = message;
  document.body.appendChild(toast);
  toast._hideTimeout = setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, ms);
}

// multiplication table (kept as-is)
function multiTable() {
  const tables = [
    "#table-one","#table-two","#table-three","#table-four","#table-five",
    "#table-six","#table-seven","#table-eight","#table-nine","#table-ten"
  ];
  tables.forEach((sel, idx) => {
    const table = document.querySelector(sel);
    if (!table) return;
    const n = idx + 1;
    for (let i = 1; i <= 10; i++) {
      const row = document.createElement("tr");
      const multiCell = document.createElement("td");
      const resultCell = document.createElement("td");
      multiCell.textContent = `${n} x ${i} =`;
      resultCell.textContent = n * i;
      row.appendChild(multiCell);
      row.appendChild(resultCell);
      table.appendChild(row);
    }
  });
}

// wire events
operatorButton.forEach((button) => button.addEventListener("click", operateHandler));
equalsButton.addEventListener("click", showResult);
clearButton.addEventListener("click", clearScreen);
numberButton.forEach((button) => button.addEventListener("click", displayNumber));
historyBtn.addEventListener("click", clearHistory);

// keep hover scaling from original app
const multiDiv = document.querySelectorAll(".multiplication-card");
multiDiv.forEach(div => {
  div.addEventListener("mouseover", function () {
    if (div === null) return;
    div.classList.add('indexz');
    this.style.transform = 'scale(1.5)';
  });
  div.addEventListener('mouseout', function () {
    if (div === null) return;
    div.classList.remove('indexz');
    this.style.transform = 'scale(1)';
  });
});

multiTable();

// Export for testing (optional)
export const _test = {
  operateHandler,
  showResult,
  displayNumber
};
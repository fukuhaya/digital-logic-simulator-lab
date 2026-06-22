let inputA = 0;
let inputB = 0;

const toggleAButton = document.getElementById("toggleA");
const toggleBButton = document.getElementById("toggleB");
const resetButton = document.getElementById("resetButton");

const andOutput = document.getElementById("andOutput");
const orOutput = document.getElementById("orOutput");
const xorOutput = document.getElementById("xorOutput");
const nandOutput = document.getElementById("nandOutput");
const norOutput = document.getElementById("norOutput");
const notAOutput = document.getElementById("notAOutput");

const truthTableBody = document.getElementById("truthTableBody");

function andGate(a, b) {
  return a === 1 && b === 1 ? 1 : 0;
}

function orGate(a, b) {
  return a === 1 || b === 1 ? 1 : 0;
}

function xorGate(a, b) {
  return a !== b ? 1 : 0;
}

function notGate(a) {
  return a === 1 ? 0 : 1;
}

function nandGate(a, b) {
  return notGate(andGate(a, b));
}

function norGate(a, b) {
  return notGate(orGate(a, b));
}

function updateSwitchButton(button, value) {
  button.textContent = value;

  if (value === 1) {
    button.classList.add("on");
  } else {
    button.classList.remove("on");
  }
}

function updateLed(element, value) {
  element.textContent = value;

  if (value === 1) {
    element.classList.add("on");
  } else {
    element.classList.remove("on");
  }
}

function calculateOutputs() {
  return {
    and: andGate(inputA, inputB),
    or: orGate(inputA, inputB),
    xor: xorGate(inputA, inputB),
    nand: nandGate(inputA, inputB),
    nor: norGate(inputA, inputB),
    notA: notGate(inputA),
  };
}

function updateDisplay() {
  updateSwitchButton(toggleAButton, inputA);
  updateSwitchButton(toggleBButton, inputB);

  const outputs = calculateOutputs();

  updateLed(andOutput, outputs.and);
  updateLed(orOutput, outputs.or);
  updateLed(xorOutput, outputs.xor);
  updateLed(nandOutput, outputs.nand);
  updateLed(norOutput, outputs.nor);
  updateLed(notAOutput, outputs.notA);

  renderTruthTable();
}

function renderTruthTable() {
  truthTableBody.innerHTML = "";

  const inputPatterns = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ];

  for (const [a, b] of inputPatterns) {
    const row = document.createElement("tr");

    if (a === inputA && b === inputB) {
      row.classList.add("current-row");
    }

    const values = [
      a,
      b,
      andGate(a, b),
      orGate(a, b),
      xorGate(a, b),
      nandGate(a, b),
      norGate(a, b),
    ];

    for (const value of values) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    }

    truthTableBody.appendChild(row);
  }
}

toggleAButton.addEventListener("click", () => {
  inputA = inputA === 0 ? 1 : 0;
  updateDisplay();
});

toggleBButton.addEventListener("click", () => {
  inputB = inputB === 0 ? 1 : 0;
  updateDisplay();
});

resetButton.addEventListener("click", () => {
  inputA = 0;
  inputB = 0;
  updateDisplay();
});

updateDisplay();
// DOM selectors for inputs
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");

// DOM selectors for buttons
const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");
const squareBtn = document.getElementById("squareBtn");
const cubeBtn = document.getElementById("cubeBtn");
const clearBtn = document.getElementById("clearBtn");

// DOM selector for result paragraph
const result = document.getElementById("result");

// Function for addition
function addNumbers() {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);

  if (num1Input.value === "" || num2Input.value === "") {
    result.innerText = "Please enter both numbers";
  } else {
    result.innerText = num1 + num2;
  }
}

// Function for subtraction
function subtractNumbers() {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);

  if (num1Input.value === "" || num2Input.value === "") {
    result.innerText = "Please enter both numbers";
  } else {
    result.innerText = num1 - num2;
  }
}

// Function for multiplication
function multiplyNumbers() {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);

  if (num1Input.value === "" || num2Input.value === "") {
    result.innerText = "Please enter both numbers";
  } else {
    result.innerText = num1 * num2;
  }
}

// Function for division
function divideNumbers() {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);

  if (num1Input.value === "" || num2Input.value === "") {
    result.innerText = "Please enter both numbers";
  } else if (num2 === 0) {
    result.innerText = "Cannot divide by zero";
  } else {
    result.innerText = num1 / num2;
  }
}

// Function for square
function squareNumber() {
  const num1 = Number(num1Input.value);

  if (num1Input.value === "") {
    result.innerText = "Please enter first number";
  } else {
    result.innerText = num1 * num1;
  }
}

// Function for cube
function cubeNumber() {
  const num1 = Number(num1Input.value);

  if (num1Input.value === "") {
    result.innerText = "Please enter first number";
  } else {
    result.innerText = num1 * num1 * num1;
  }
}

// Function to clear inputs and result
function clearAll() {
  num1Input.value = "";
  num2Input.value = "";
  result.innerText = "Your answer will appear here";
}

// Event listeners for button clicks
addBtn.addEventListener("click", addNumbers);
subBtn.addEventListener("click", subtractNumbers);
mulBtn.addEventListener("click", multiplyNumbers);
divBtn.addEventListener("click", divideNumbers);
squareBtn.addEventListener("click", squareNumber);
cubeBtn.addEventListener("click", cubeNumber);
clearBtn.addEventListener("click", clearAll);
// Array to store calculation history
const calculationHistory = [];

// Function to add a calculation to history
function addToHistory(num1, operator, num2, result) {
  const calculation = {
    operand1: num1,
    operator: operator,
    operand2: num2,
    result: result
  };
  calculationHistory.push(calculation);
}

// Addition
function add(num1, num2) {
  const result = num1 + num2;
  addToHistory(num1, '+', num2, result);
  return result;
}

// Subtraction
function subtract(num1, num2) {
  const result = num1 - num2;
  addToHistory(num1, '-', num2, result);
  return result;
}

// Multiplication
function multiply(num1, num2) {
  const result = num1 * num2;
  addToHistory(num1, '*', num2, result);
  return result;
}

// Division
function divide(num1, num2) {
  if (num2 === 0) {
    console.log("Error Cannot divide by zero") 
    return null;
  }
  const result = num1 / num2;
  addToHistory(num1, '/', num2, result);
  return result;
}

// Function to display calculation history
function displayHistory() {
  if (calculationHistory.length === 0) {
    console.log("No calculations yet.");
    return;
  }
// Display each calculation in history
  console.log("=== Calculation History ===");
  calculationHistory.forEach((calc, index) => {
    console.log(
      `${index + 1}: ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`
    );
  });
}

//tests
console.log(add(89, 375));
console.log(subtract(500, 23423));
console.log(multiply(232,43));
console.log(divide(12,4));
console.log(divide(400,0));

// Display the calculation history
displayHistory();

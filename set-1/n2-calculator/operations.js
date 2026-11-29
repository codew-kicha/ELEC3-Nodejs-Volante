// Name: King Charles Arwin C. Volante
// Section: IV-BSIT B
// Activity: N2 - Modular Calculator (operations.js)
// Date: November 29, 2026


function add(a, b) {                 s
  return a + b;                      
}

function subtract(a, b) {
  return a - b;                      
}

function multiply(a, b) {
  return a * b;                      
}

function divide(a, b) {
  if (b === 0) {                     
    return null;                     
  }
  return a / b;                      
}

function average(numbers) {          
  let total = 0;                     
  for (let i = 0; i < numbers.length; i++) {   
    total = total + numbers[i];      
  }
  return total / numbers.length;     
}

module.exports = { add, subtract, multiply, divide, average };

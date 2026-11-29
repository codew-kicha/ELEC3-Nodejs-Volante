// Name: King Charles Arwin C. Volante
// Section: IV-BSIT B
// Activity: N2 - Modular Calculator (formatter.js)
// Date: November 29, 2026


function formatResult(operation, numbers, result) {
  if (operation === "average") {                 
    return "Average of " + numbers.join(", ") + " = " + result;   
  }

  let symbol = "";                                
  if (operation === "add") {
    symbol = "+";
  } else if (operation === "subtract") {
    symbol = "-";
  } else if (operation === "multiply") {
    symbol = "*";
  } else if (operation === "divide") {
    symbol = "/";
  }

  return numbers[0] + " " + symbol + " " + numbers[1] + " = " + result;  
}

module.exports = { formatResult };             

// Name: King Charles Arwin C. Volante
// Section: IV-BSIT B
// Activity: N2 - Modular Calculator (index.js)
// Date: November 29, 2026

const os = require("os");                        
const operations = require("./operations");       
const formatter = require("./formatter");         

const operation = process.argv[2];                
const numbers = [];                               
for (let i = 3; i < process.argv.length; i++) {  
  numbers.push(Number(process.argv[i]));          
}


if (operation === undefined || numbers.length === 0) {    
  console.log("Usage: node index.js <operation> <number> <number>");
  console.log("Operations: add, subtract, multiply, divide, average");
  process.exit(1);                                
}

for (let i = 0; i < numbers.length; i++) {        
  if (isNaN(numbers[i])) {                        
    console.log("Error: '" + process.argv[i + 3] + "' is not a number.");
    process.exit(1);
  }
}

const needsTwoNumbers =                           
  operation === "add" ||
  operation === "subtract" ||
  operation === "multiply" ||
  operation === "divide";

if (needsTwoNumbers && numbers.length !== 2) {    
  console.log("Error: " + operation + " needs exactly two numbers.");
  process.exit(1);
}


let result;                                      
if (operation === "add") {
  result = operations.add(numbers[0], numbers[1]);
} else if (operation === "subtract") {
  result = operations.subtract(numbers[0], numbers[1]);
} else if (operation === "multiply") {
  result = operations.multiply(numbers[0], numbers[1]);
} else if (operation === "divide") {
  result = operations.divide(numbers[0], numbers[1]);
  if (result === null) {                        
    console.log("Error: cannot divide by zero.");
    process.exit(1);
  }
} else if (operation === "average") {
  result = operations.average(numbers);
} else {                                          
  console.log("Error: unknown operation '" + operation + "'.");
  console.log("Operations: add, subtract, multiply, divide, average");
  process.exit(1);
}

console.log(formatter.formatResult(operation, numbers, result));  
console.log("Calculated on: " + os.platform());  

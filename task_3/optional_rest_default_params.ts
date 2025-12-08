// you can express an optional parameter by using a ? after the parameter name.
// It provides flexibility in your function definition and calls, allowing you to adapt to a variety of use cases without the need for overloading.
function greet(name: string, salute?: string): void {
  if (salute) {
    console.log(`Hello, ${name}! ${salute}`);
  } else {
    console.log(`Hello, ${name}!`);
  }
}

greet("John", "Nice to meet you"); // Outputs: Hello, John! Nice to meet you
greet("Sarah"); // Outputs: Hello, Sarah!

// Default parameters allow you to specify default values for your function parameters.
// If a function call omits such arguments or passes undefined, the function uses the default parameter value instead.

function greet(name: string, salute: string = "How do you do?"): void {
  console.log(`Hello, ${name}! ${salute}`);
}

greet("John"); // Outputs: Hello, John! How do you do?
greet("Sarah", "Nice to meet you"); // Outputs: Hello, Sarah! Nice to meet you

// Rest parameters allow functions to handle an indefinite number of arguments. You denote a rest parameter by prefixing it with ... in the function definition.
// Inside the function, the rest parameter is an array containing all additional arguments.

function findSum(...numbers: number[]): number {
  let sum = 0;
  for (let num of numbers) {
    sum += num;
  }
  return sum;
}

console.log(findSum(1, 2, 3, 4, 5)); // Outputs: 15

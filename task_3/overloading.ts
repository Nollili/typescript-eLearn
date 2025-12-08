// Function overloading
// a powerful feature in TypeScript that allows developers to create several functions with the same name but with
// different parameter lists or return types. This functionality is beneficial when you need to perform similar tasks but with a different
// number or type of arguments.

function multiply(a: number, b: number): number;
function multiply(a: number, b: number, c: number): number;
function multiply(a: number, b: number, c?: number): number {
  if (c) return a * b * c;
  return a * b;
}

console.log(multiply(10, 20)); // Outputs: 200 (2 number inputs)
console.log(multiply(10, 20, 30)); // Outputs: 6000 (3 number inputs)

function info(name: string): void;
function info(age: number): void;
function info(isMarried: boolean): void;
function info(value: any) {
  switch (typeof value) {
    case "string":
      console.log("My name is " + value + ".");
      break;
    case "number":
      console.log("I am " + value + " years old.");
      break;
    case "boolean":
      console.log("Am I married? " + (value ? "Yes" : "No") + ".");
      break;
  }
}

info("John"); // Outputs: My name is John.
info(33); // Outputs: I am 33 years old.
info(true); // Outputs: Am I married? Yes.

// Function Overriding:

class BaseCalculator {
  add(a: number, b: number): number {
    return a + b;
  }
}

class AdvancedCalculator extends BaseCalculator {
  // Overriding the `add` function to handle three numbers
  add(a: number, b: number, c?: number): number {
    if (c !== undefined) return super.add(a, b) + c;
    return super.add(a, b);
  }
}

const baseCalc = new BaseCalculator();
console.log(baseCalc.add(10, 20)); // Outputs: 30

const advancedCalc = new AdvancedCalculator();
console.log(advancedCalc.add(10, 20)); // Outputs: 30 (2 arguments)
console.log(advancedCalc.add(10, 20, 10)); // Outputs: 40 (3 arguments)

// In AdvancedCalculator, which inherits BaseCalculator, we override the add function to potentially handle a third argument.
// When a third argument is provided, it adds all three, otherwise it defaults to the original add method functionality.

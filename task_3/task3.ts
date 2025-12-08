// Combines two strings or two numbers. Throws error for mixed types.
function combine(a: string, b: string): string; // Overload for string arguments
function combine(a: number, b: number): number; // Overload for number arguments
function combine(a: string | number, b: string | number): string | number {
  if (typeof a === "string" && typeof b === "string") {
    return a + b; // Concatenates strings
  }
  if (typeof a === "number" && typeof b === "number") {
    return a + b; // Adds numbers
  }
  throw new Error("Invalid argument types"); // Error for mixed types
}

export { combine };

/**
 * Sums all numbers in the array and optionally divides the result by the divisor.
 * @param numbers Array of numbers to sum.
 * @param divisor Optional divisor to divide the sum.
 * @returns The sum, optionally divided by the divisor.
 */
function sumWithOptionalDivision(numbers: number[], divisor?: number): number {
  const sum = numbers.reduce((acc, curr) => acc + curr, 0); // Sums all numbers in the array
  return divisor !== undefined ? sum / divisor : sum; // Divides sum if divisor is provided
}

export { sumWithOptionalDivision };

// Decorator that logs method calls and their arguments
function LogMethodCalls<T extends { new (...args: any[]): {} }>(
  constructor: T,
) {
  return class extends constructor {
    constructor(...args: any[]) {
      super(...args);
      const propertyNames = Object.getOwnPropertyNames(constructor.prototype);
      for (const name of propertyNames) {
        if (
          name !== "constructor" &&
          typeof (this as any)[name] === "function"
        ) {
          const originalMethod = (this as any)[name];
          (this as any)[name] = (...methodArgs: any[]) => {
            console.log(`Called ${name} with arguments:`, methodArgs); // Logs method name and arguments
            return originalMethod.apply(this, methodArgs); // Calls the original method
          };
        }
      }
    }
  };
}

@LogMethodCalls // Applies the decorator to log method calls
class Calculator {
  add(a: number, b: number): number {
    return a + b; // Returns the sum of a and b
  }
  subtract(a: number, b: number): number {
    return a - b; // Returns the difference of a and b
  }
  multiply(a: number, b: number): number {
    return a * b; // Returns the product of a and b
  }
  divide(a: number, b: number): number {
    if (b === 0) throw new Error("Division by zero"); // Prevents division by zero
    return a / b; // Returns the quotient of a and b
  }
}

const calc = new Calculator();
calc.add(2, 3); // Adds 2 and 3
calc.subtract(5, 2); // Subtracts 2 from 5
calc.multiply(3, 4); // Multiplies 3 and 4
calc.divide(10, 2); // Divides 10 by 2

export { Calculator, LogMethodCalls };

// deduce the types of variables and expressions without explicit annotations

function add(a: number, b: number) {
  return a + b; // TypeScript infers return type 'number'
}

let user = {
  name: "John",
  age: 25,
}; // TypeScript infers 'string' for 'name' and 'number' for 'age'

// type compatibility
// Type Compatibility in TypeScript is based on structural typing, which evaluates the shape and structure of types rather than their explicit declarations.
// This approach allows for increased flexibility and code reuse.

// Define a simple interface
interface Person {
  name: string;
  age: number;
}

// Create an object that matches the interface
let person1: Person = { name: "Alice", age: 30 };

// Create another object with the same structure
let person2 = { name: "Bob", age: 25 };

// Both objects are compatible with the Person interface
person1 = person2; // This assignment is valid because person2 has the same properties as person1

let x = (a: number) => 0;
let y = (b: number, s: string) => 0;

y = x; // OK because y can ignore the extra parameter
// x = y; // Error: Cannot assign a function with more parameters to one expecting fewer

// Basic Type Assertion:

let userInput: any = "Hello, TypeScript!";
let strLength: number = (userInput as string).length;

// Type Assertion with Object:
interface Employee {
  name: string;
  age: number;
}

let employeeData: any = { name: "John", age: 30, position: "Developer" };
let employee: Employee = employeeData as Employee;

console.log(employee.name); // OK
console.log(employee.age); // OK
// console.log(employee.position); // Error: Property 'position' does not exist on type 'Employee'

/**
 * While Type Assertion can be advantageous in certain scenarios, it is essential to consider its potential drawbacks.
 * One notable disadvantage is the risk of compromising type safety.
 * By instructing the TypeScript compiler to trust the developer's judgment on a variable's type,
 * there's a potential for runtime errors if the assertion proves incorrect, undermining TypeScript's built-in type checking.
 */

let someData: any = "123";
let numericValue: number = someData as number; // This assertion may lead to a runtime error

// overreliance on Type Assertion can introduce challenges in code maintenance

// ENUMS

// Numeric enums are auto-incremented from zero or a specified number:

enum Status {
  Pending, // 0
  Active, // 1
  Finished, // 2
}

// String enums require explicit initialization for each member:

enum State {
  Start = "START",
  InProgress = "IN_PROGRESS",
  Done = "DONE",
}

// Gotchas with Enums
enum Fruit {
  Apple,
  Banana,
}

enum Color {
  Red,
  Yellow,
}

let fruit: Fruit = Fruit.Apple;

console.log(fruit); // Output: 0

// ❌ Error: Type 'Fruit' is not assignable to type 'Color'
// let color: Color = Fruit.Apple;

enum NumericExample {
  One, // 0
  Two, // 1
}

enum StringExample {
  First = "FIRST",
  // ❌ Error if you forget to initialize the next member
  // Second  // <-- Compile-time error
}

// Reverse Mapping Works Only with Numeric Enums

enum KeyCode {
  Enter = 13,
}

console.log(KeyCode[13]); // ✅ Outputs: "Enter"

enum State {
  Start = "START",
}

// ❌ No reverse mapping for string enums
// console.log(State['START']); // undefined

//  TOUPLE - A tuple is an ordered collection of elements of different types. TypeScript allows you to define tuples using a fixed-length array with elements of known types.
// Basic Tuple:

let person: [string, number] = ["John", 30];

// Function Returning Tuple:

function getCoordinates(): [number, number] {
  return [10, 20];
}

const [x, y] = getCoordinates();

// UNKNOWN - To put it simply, unknown type means that the type of variable is not known. It is the type-safe counterpart of any. You can assign anything to an unknown type. But cannot assign unknown to any other types.
let userInput: unknown;
let userName: string;

userInput = 5;
userInput = "John";

// Type check before assigning to string
if (typeof userInput === "string") {
  userName = userInput; // No error
}

// NEVER - The never type represents values that never occur. It is used to indicate unreachable code or functions that never return (e.g., throw an error or enter an infinite loop). Here's an example:
function throwError(message: string): never {
  throw new Error(message);
}

// 10 VOID - The void type is used to indicate that a function does not return a value. It is commonly used as the return type of functions that perform side effects but do not produce a result.
function logMessage(message: string): void {
  console.log(message);
}

let result: void = logMessage("Hello, TypeScript!");

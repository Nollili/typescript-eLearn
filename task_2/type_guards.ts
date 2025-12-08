// The typeof type guard leverages the JavaScript typeof operator to determine the type of a variable at runtime.
//  It's particularly useful when dealing with primitive types.

function printType(input: string | number): void {
  if (typeof input === "string") {
    console.log("Input is a string:", input.toUpperCase());
  } else {
    console.log("Input is a number:", input.toFixed(2));
  }
}

printType("hello"); // Outputs: Input is a string: HELLO
printType(42); // Outputs: Input is a number: 42.00

// Using the instanceof operator to check if an object is an instance of a specific class or constructor function.

class Dog {
  bark(): void {
    console.log("Dog barks");
  }
}

class Cat {
  meow(): void {
    console.log("Cat meows");
  }
}

function petSound(pet: Dog | Cat): void {
  if (pet instanceof Dog) {
    pet.bark();
  } else {
    pet.meow();
  }
}

let myDog = new Dog();
let myCat = new Cat();

petSound(myDog); // Outputs: Dog barks
petSound(myCat); // Outputs: Cat meows

// Using Assertion Functions in Type Guards:

function assertIsNumber(val: any): asserts val is number {
  if (typeof val !== "number") {
    throw new Error("Not a number!");
  }
}

function double(input: any): number {
  assertIsNumber(input);
  return input * 2;
}

double(4); // Returns: 8
double("2"); // Throws error: Not a number!

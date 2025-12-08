// ??????
// They allow you to write functions, classes, and interfaces that can operate with various data types.
// Syntax: The syntax for declaring generics uses angle brackets (< >) with type variables:

function identity<T>(value: T): T {
  return value;
}

const result = identity("Hello, TypeScript!"); // result is of type string

// Crafting flexible container classes with generic types.

class Box<T> {
  private content: T;

  constructor(initialContent: T) {
    this.content = initialContent;
  }

  getContent(): T {
    return this.content;
  }
}

const numberBox = new Box(42); // Box<number>
const stringBox = new Box("Hello"); // Box<string>

// Defining generic interfaces for adaptable contracts.

interface Pair<T, U> {
  first: T;
  second: U;
}

const stringNumberPair: Pair<string, number> = { first: "one", second: 2 };

// Consider a simple identity function that returns whatever input it is given. Without generics, you would lose the type information of the input. With generics, the type is preserved:

function identity<T>(arg: T): T {
  return arg;
}

let outputString = identity<string>("myString");
let outputNumber = identity<number>(100);

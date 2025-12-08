/*
JavaScript features eight data types:
  Seven primitive types: number, string, boolean, bigint, symbol, undefined, null
  One non-primitive type: object (includes arrays, functions, etc.)

TypeScript, boasting a comprehensive type system, encompasses all these types while introducing its own:
  unknown, any, void, never
*/

// 1 NUMBER
let count: number = 10;
let price: number = 99.99;

// 2 STRING
let productName: string = "Laptop";
let message: string = `The price of the ${productName} is $${price}.`;

// 3 BOOLEAN
let isAvailable: boolean = true;
let isOnSale: boolean = false;

// 4 UNDEFINED and NULL
let data: undefined = undefined;
let error: null = null;

// 5 ARRAY
let numbers: number[] = [1, 2, 3, 4, 5];
let fruits: Array<string> = ["Apple", "Banana", "Cherry"];

// 6 OBJECT
let person: object = {
  name: "John",
  age: 30,
  isActive: true,
};

// 7 ANY
let myVariable: any = "Hello, TypeScript!";
myVariable = 10;
myVariable = true;

// Type Assertions - Type assertions in TypeScript allow you to assert the type of a variable, overriding the default type inference. It is useful when you know more about the type of a value than TypeScript does.
let someValue: unknown = "This is a string";
let strLength: number = (someValue as string).length;

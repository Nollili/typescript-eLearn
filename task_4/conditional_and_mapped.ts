// Conditional types in TypeScript allow you to create type definitions that depend on a condition.
// This feature is particularly useful for achieving dynamic typing based on the characteristics of the input types.

type Check<T> = T extends string ? true : false;
const isStringCheck: Check<string> = true; // Valid
const isNumberCheck: Check<number> = false; // Valid

type MakeReadOnly<T> = {
  readonly [P in keyof T]: T[P];
};
/*
  readonly [P in keyof T]: This is a mapped type syntax using a readonly modifier. 
  It iterates over all keys (P) in the union of keys (keyof T) of type T. 
  Creates a new type where each property of type T is made readonly.

  T[P]: This accesses the type of the property P in the original type T. 
  It iterates over all properties of T using the keyof T type operator, ensuring that the 
  keys and their corresponding value types are preserved.
*/

type KeysOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

interface Car {
  brand: string;
  model: string;
  year: number;
  price: number;
}

type StringKeysOfCar = KeysOfType<Car, string>; // "brand" | "model"

/**
 In this example, the KeysOfType type is a conditional type that takes two parameters: 
 T (the type to extract keys from) and U (the type to match against). 
 It then creates a mapped type that iterates over the keys of T and checks if each property's value extends the type U. 
 If it does, it includes that key; otherwise, it excludes it. 
 The result is a union of keys whose corresponding values match the specified type.

 In the usage example, StringKeysOfCar will be a union type of string keys from the Car interface, 
 specifically "brand" and "model", as they have values of type string.
 */

// The keyof operator generates a union type consisting of all keys (property names) of a given object type.
// This union type is useful for enforcing type safety and performing operations based on object keys.

interface Person {
  name: string;
  age: number;
  address: string;
}

type PersonKeys = keyof Person; // PersonKeys is "name" | "age" | "address"

// When keyof is used with a union of types, it produces a union of the keys from all types in the union.

interface A {
  foo: number;
}

interface B {
  bar: string;
}

type AorB = A | B;
type KeysOfAorB = keyof AorB; // KeysOfAorB is 'foo' | 'bar'

// When keyof is used with an intersection of types, it produces a union of the keys that are common to all types in the intersection.

interface X {
  common: string;
  uniqueX: number;
}

interface Y {
  common: string;
  uniqueY: boolean;
}

type XandY = X & Y;
type KeysOfXandY = keyof XandY; // KeysOfXandY is 'common' | 'uniqueX' | 'uniqueY'

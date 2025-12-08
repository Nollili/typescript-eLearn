// Record<K, T> creates a type with specified keys of type K and values of type T.
const user: Record<string, number> = { age: 25, score: 90 };

// Omit<T, K> creates a type by excluding specified keys from another type.

interface User {
  name: string;
  age: number;
  email: string;
}

// Instead of defining a new interface
interface UserWithoutEmail {
  name: string;
  age: number;
}

// We can use the Omit utility type
type UserWithoutEmail = Omit<User, "email">;

// Partial<T> creates a type with all properties of T set to optional.

interface User {
  name: string;
  age: number;
}

// Instead of defining a new interface
interface PartialUser {
  name?: string;
  age?: number;
}

// We can use the Partial utility type
type PartialUser = Partial<User>; // { name?: string; age?: number; }

// Required<T> is the opposite of Partial. It creates a type with all properties of T set to required.
// Instead of defining a new interface
interface User {
  name: string;
  age: number;
}

// We can use the Required utility type
type User = Required<PartialUser>; // { name: string; age: number; }

// Readonly<T> creates a type with all properties of T set to readonly.
interface Config {
  apiUrl: string;
  timeout: number;
}

// Instead of defining a new interface
interface ImmutableConfig {
  readonly apiUrl: string;
  readonly timeout: number;
}

// we can use the Readonly utility type
type ImmutableConfig = Readonly<Config>;

// Pick<T, K> creates a type by picking only specified properties K from T. Opposite to Omit

interface Car {
  brand: string;
  model: string;
  year: number;
}

type CarInfo = Pick<Car, "brand" | "model">; // { brand: string; model: string; }

// Extract<T, U> extracts types from T that are assignable to U.
type Numbers = 1 | 2 | 3 | 4 | 5;
type OddNumbers = Extract<Numbers, 1 | 3 | 5>; // results in 1 | 3 | 5

// Exclude<T, U> excludes types from T that are assignable to U.
type Numbers = 1 | 2 | 3 | 4 | 5;
type EvenNumbers = Exclude<Numbers, 1 | 3 | 5>; // results in 2 | 4

// NonNullable<T> removes null and undefined from a type.
type NotNullableString = NonNullable<string | null | undefined>; // results in string

// ReturnType<T> gets the return type of a function type.
function greet(): string {
  return "Hello!";
}
type Greeting = ReturnType<typeof greet>; // results in string

// Parameters<T> gets the parameters of a function type as a tuple.
function multiply(x: number, y: number): number {
  return x * y;
}
type MultiplyParams = Parameters<typeof multiply>; // results in [number, number]

// Awaited<T> unwraps the result of an asynchronous operation, resolving Promise<T> to T.
function fetchData(key: string): string | Promise<string> {
  const cached = cache[key];
  if (cached) {
    return cached;
  }
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch(something).then((response) => {
        cache[key] = response;
        resolve(response);
      });
    }, 2000);
  });
}

type AwaitedResult = Awaited<ReturnType<typeof fetchData>>;

async function fetchDataAndPrint(): Promise<void> {
  const result: AwaitedResult = await fetchData(someKey);
  console.log(result);
}

// Flatten
// a custom type that flattens an array type.

type Flatten<T> = T extends Array<infer U> ? U : T;
type FlattenedArray = Flatten<number[]>; // number
type NotAnArray = Flatten<string>; // string

// In this example, the Flatten type uses a conditional statement to check if the provided type T is an array. If it is, it extracts the element type U, otherwise, it keeps the type as is.

// Transformations
type A = { a: number };
type B = { b: string };
type C = { c: boolean };

type ConditionalType<T> = T extends boolean
  ? A & B
  : T extends string
    ? A & C
    : never;

type Result1 = ConditionalType<boolean>; // results in { a: number; b: string; }
type Result2 = ConditionalType<string>; // results in { a: number; c: boolean; }

// These example illustrates how advanced type operations and transformations in TypeScript can be used to create flexible and powerful type systems that accurately model and manipulate your data structures.

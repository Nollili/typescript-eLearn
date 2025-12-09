/**
 * Pure Function: Returns the sum of two numbers.
 * Pure functions always produce the same output for the same inputs and have no side effects.
 */
function add(a: number, b: number): number {
  return a + b;
}

/**
 * Immutability: Readonly array of numbers.
 * ReadonlyArray ensures the array cannot be modified after creation.
 */
const readonlyArray: ReadonlyArray<number> = [1, 2, 3, 4, 5];

/**
 * Higher-Order Function: Applies a function to each element of an array.
 * mapArray takes a function and applies it to every element in the array.
 */
function mapArray(
  arr: number[],
  fn: (n: number) => number
): number[] {
  return arr.map(fn);
}

/**
 * Currying: Returns a function that multiplies two numbers.
 * Currying transforms a function with multiple arguments into a sequence of functions with a single argument.
 */
function multiply(a: number): (b: number) => number {
  return (b: number) => a * b;
}

/**
 * Function Composition: Composes two functions together.
 * compose creates a new function by combining two functions, passing the result of one as the input to the other.
 */
function compose<A, B, C>(
  f: (b: B) => C,
  g: (a: A) => B
): (a: A) => C {
  return (a: A) => f(g(a));
}

/**
 * IPerson interface defines a contract for classes to implement getFullName.
 */
interface IPerson {
  getFullName(): string;
}

/**
 * Person class implements IPerson and represents a person with a first and last name.
 */
class Person implements IPerson {
  private firstName: string;
  private lastName: string;

  constructor(firstName: string, lastName: string) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  public getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

/**
 * Student class extends Person and adds a grade property.
 * Demonstrates inheritance and interface implementation.
 */
class Student extends Person implements IPerson {
  private grade: number;

  constructor(firstName: string, lastName: string, grade: number) {
    super(firstName, lastName);
    this.grade = grade;
  }

  public getStudentInfo(): string {
    return `${this.getFullName()} - Grade: ${this.grade}`;
  }
}

// Polymorphism demonstration: Both Person and Student can be treated as IPerson.
const people: IPerson[] = [
  new Person("Alice", "Smith"),
  new Student("Bob", "Johnson", 90),
];

for (const person of people) {
  console.log(person.getFullName());
}
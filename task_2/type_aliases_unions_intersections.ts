// They allow you to create new names for a type combination, enhancing code readability and maintainability

type StringOrNumber = string | number;

function logMessage(message: StringOrNumber): void {
  console.log(message);
}

type User = {
  id: number;
  name: string;
  email: string;
};

function createUser(user: User) {
  // Function to create a user
}

// Here, Point is a tuple type representing a coordinate point, making the array's purpose explicit.
type Point = [number, number];

const center: Point = [0, 0];

// union types
// Union Types allow variables to hold values of different types. useful for functions that may accept arguments of more than one type or for variables that may legitimately hold values of different types over their lifetime.

let variable: string | number;
variable = "hello";
variable = 42;

function displayData(data: string | number): void {
  console.log(data);
}

displayData("world");
displayData(123);

// intersection types
// merge multiple types into a single, more versatile type

interface Car {
  brand: string;
  speed: number;
}

interface Electric {
  batteryLife: number;
}

type ElectricCar = Car & Electric;

const tesla: ElectricCar = {
  brand: "Tesla",
  speed: 150,
  batteryLife: 300,
};

type Point = { x: number; y: number };
type Color = { color: string };

type ColoredPoint = Point & Color;

const coloredPoint: ColoredPoint = {
  x: 10,
  y: 20,
  color: "red",
};

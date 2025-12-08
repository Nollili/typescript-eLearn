// Custom Type Guard Function:
// A custom type guard function allows you to define a specific logic to determine whether a variable conforms to a particular type.
// This is done by returning a boolean value alongside a type predicate.

interface Car {
  brand: string;
  model: string;
}

function isConvertible(
  car: Car,
): car is { brand: string; model: string; convertible: boolean } {
  return "convertible" in car;
}

function printCarDetails(car: Car): void {
  console.log(`Brand: ${car.brand}, Model: ${car.model}`);

  if (isConvertible(car)) {
    console.log("Convertible:", car.convertible);
  }
}

let myCar: Car = { brand: "Toyota", model: "Camry" };

printCarDetails(myCar); // Outputs: Brand: Toyota, Model: Camry

// In this example, isConvertible is a custom type guard function that checks if the car object has a convertible property.
// The function signature car is { brand: string; model: string; convertible: boolean } tells TypeScript that if isConvertible returns true,
// then car has not only the properties of Car but also a convertible boolean property.

// as const assertion

// - Treating strings, numbers, and booleans as literal types rather than their broader primitive types.
// - Marking arrays as readonly tuples.
// - Setting objects' properties as readonly and inferring their types as literals.

let car = { brand: "Toyota", model: "Camry" };
car = { brand: "Ford", model: "Fiesta" }; // Allowed

let constCar = { brand: "Toyota", model: "Camry" } as const;
constCar = { brand: "Ford", model: "Fiesta" }; // Error: Cannot reassign a constant.

// In the second case, constCar's properties are inferred as their literal types and are readonly, making the object effectively immutable.

// When to Use User-Defined Type Guards:

// - When dealing with types that cannot be easily distinguished using typeof or instanceof.
// - When working with complex data structures that might have subtle differences, making them difficult to differentiate with standard type guards.
// - In applications where custom validation logic is needed to ascertain the type of an object based on its properties or structure.

// Indexed Access Types allow you to retrieve the type of a specific property from another type
// by using square brackets and the property key.
// §This enables type-safe access to nested properties and facilitates generic type manipulations.

interface Person {
  name: string;
  age: number;
  address: {
    city: string;
    postalCode: number;
  };
}

type AddressCityType = Person["address"]["city"]; // AddressCityType is string

/**
 * Use Cases
 * Nested Property Access: Access deeply nested properties within complex object types.
 * Generic Type Transformations: Use indexed access types in conjunction with generics for dynamic type transformations and operations.
 * Type Safety: Ensure type safety when accessing properties that may or may not exist within an object type.
 */

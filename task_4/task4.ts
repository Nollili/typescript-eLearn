/**
 * Conditional Type: IsString<T>
 * Returns true if T is string, otherwise false.
 */
type IsString<T> = T extends string ? true : false;

/**
 * Mapped Type: Optional<T>
 * Makes all properties of T optional.
 */
type Optional<T> = {
  [P in keyof T]?: T[P];
};

/**
 * Example type for Pick utility type
 */
type User = {
  id: number;
  name: string;
  email: string;
  age: number;
};

/**
 * Utility Type: Pick
 * Creates a new type with only 'id' and 'name' from User.
 */
type UserPreview = Pick<User, "id" | "name">;

// Using IsString to check types
type IsNameString = IsString<string>; // true
type IsAgeString = IsString<number>; // false
type IsEmailString = IsString<boolean>; // false

console.log("IsNameString:", true); // Expected: true
console.log("IsAgeString:", false); // Expected: false
console.log("IsEmailString:", false); // Expected: false

// Sample Person type
type Person = {
  name: string;
  age: number;
  email: string;
};

// All properties optional
type OptionalPerson = Optional<Person>;

// Pick only name and email
type PersonContact = Pick<Person, "name" | "email">;

// Example usage
const optionalPerson: OptionalPerson = { name: "Alice" };
const contact: PersonContact = { name: "Alice", email: "alice@example.com" };

console.log("OptionalPerson:", optionalPerson);
console.log("PersonContact:", contact);

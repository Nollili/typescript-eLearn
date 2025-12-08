type Admin = {
  // object type
  name: string;
  privileges: string[];
};

type Employee = {
  // object type
  name: string;
  startDate: Date;
};

type ElevatedEmployee = Admin & Employee; // intersection type

function createElevatedEmployee(
  name: string,
  privileges: string[],
  startDate: Date,
): ElevatedEmployee {
  return {
    name,
    privileges,
    startDate,
  };
}

type User = Admin | Employee; // union type

function merge<T, U>(objA: T, objB: U): T & U {
  // generic function, intersection type
  return { ...objA, ...objB };
}

// Example usage:
const admin: Admin = { name: "Alice", privileges: ["manage-users"] };
const employee: Employee = { name: "Bob", startDate: new Date() };

const mergedUser = merge(admin, employee); // Type: Admin & Employee

const extra = { age: 30, department: "IT" };
const mergedWithExtra = merge(employee, extra); // Type: Employee & { age: number; department: string }

enum Role {
  // enum type
  ADMIN,
  READ_ONLY,
  AUTHOR,
}

type UserData = [string, Role, Date]; // tuple type

function createAndPrintUserData(
  username: string,
  role: Role,
  createdAt: Date,
): void {
  const userData: UserData = [username, role, createdAt];
  console.log(
    `Username: ${userData[0]}, Role: ${Role[userData[1]]}, Created At: ${userData[2].toISOString()}`,
  );
}

// Example usage:
createAndPrintUserData("Charlie", Role.AUTHOR, new Date());

function isAdmin(user: User): user is Admin {
  // type predicate
  return (user as Admin).privileges !== undefined;
}

function printUserInfo(user: User): void {
  if (isAdmin(user)) {
    console.log(
      `Admin: ${user.name}, Privileges: ${user.privileges.join(", ")}`,
    );
  } else {
    console.log(
      `Employee: ${user.name}, Start Date: ${user.startDate.toISOString()}`,
    );
  }
}

// Example usage:
printUserInfo(admin);
printUserInfo(employee);

// Interfaces in TypeScript serve as blueprints for defining the shape of objects. They allow you to specify the structure and types of properties and methods, promoting a clear contract between different parts of your code.

// Single Interface:
interface Shape {
  calculateArea(): number;
}

class Circle implements Shape {
  constructor(private radius: number) {}

  calculateArea(): number {
    return Math.PI * this.radius ** 2;
  }
}

let circle: Shape = new Circle(5);

// Multiple Interfaces:
interface Printable {
  print(): void;
}

interface Loggable {
  log(): void;
}

class Logger implements Printable, Loggable {
  print(): void {
    console.log("Printing...");
  }

  log(): void {
    console.log("Logging...");
  }
}

let loggerInstance: Logger = new Logger();

// Inheritance and Extending

interface Vehicle {
  start(): void;
  stop(): void;
}

interface ElectricVehicle extends Vehicle {
  charge(): void;
}

class ElectricCar implements ElectricVehicle {
  start(): void {
    console.log("Starting Electric Car...");
  }

  stop(): void {
    console.log("Stopping Electric Car...");
  }

  charge(): void {
    console.log("Charging Electric Car...");
  }
}

let electricCar: ElectricVehicle = new ElectricCar();

// Extending Multiple Interfaces:

interface Employee {
  work(): void;
}

interface Manager {
  manage(): void;
}

interface ManagerEmployee extends Employee, Manager {
  report(): void;
}

class TeamLead implements ManagerEmployee {
  work(): void {
    console.log("TeamLead is working...");
  }

  manage(): void {
    console.log("TeamLead is managing...");
  }

  report(): void {
    console.log("TeamLead is reporting...");
  }
}

let teamLead: ManagerEmployee = new TeamLead();

// Decorators provide a way to add both annotations and a meta-programming syntax for class declarations and members.
// They're an experimental feature of TypeScript and are used extensively in both frontend and backend frameworks, such as Angular and NestJS.

function Logger(constructor: Function) {
  console.log("Logging...");
  console.log(constructor);
}

@Logger
class Person {
  constructor() {
    console.log("Creating person object...");
  }
}

/**
    The decorators can be used in numerous scenarios in TypeScript:

    Class Decorators: Applied to the constructor of the class.
    Method Decorators: Applied to the property descriptor of the method, and can be used to observe, modify, or replace a method definition.
    Property Decorators: Applied to the property of the class.
    Parameter Decorators: Applied to the function for a class constructor or method declaration.
 */

function Log(target: any, propertyName: string | Symbol) {
  console.log("Property decorator!");
  console.log(target, propertyName);
}

class Product {
  @Log
  title: string;

  constructor(t: string) {
    this.title = t;
  }
}

// Real-world examples of decorator usage
// For example, in Angular, decorators like @Component, @NgModule, and @Directive are used to shape different aspects of the application.
// Decorators in Angular

import { Component } from "@angular/core";

@Component({
  selector: "app-root",
  template: `<h1>Hello World!</h1>`,
})
export class AppComponent {}

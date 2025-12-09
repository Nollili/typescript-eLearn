// Basic Structure of a Mixin:
// Mixins are typically implemented as a function that takes a constructor of a class and returns a new class
// extending it, incorporating additional functionality.

function Timestamped<BaseClass extends Constructor>(Base: BaseClass) {
  return class extends Base {
    timestamp = Date.now();
  };
}


// To use a mixin, simply extend your class with the returned class from the mixin function.

class User {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

const TimestampedUser = Timestamped(User);

const user = new TimestampedUser('Alice');
console.log(user.name); // Outputs: Alice
console.log(user.timestamp); // Outputs: [Current timestamp]

// Mixins allow for more flexible code arrangements and can help avoid the complexities of 
// deep inheritance hierarchies by providing a way to share functionality horizontally.
// they may introduce complexities such as conflicts between property names and methods across mixed classes

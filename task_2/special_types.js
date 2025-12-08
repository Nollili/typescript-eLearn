// ENUMS
// Numeric enums are auto-incremented from zero or a specified number:
var Status;
(function (Status) {
  Status[(Status["Pending"] = 0)] = "Pending";
  Status[(Status["Active"] = 1)] = "Active";
  Status[(Status["Finished"] = 2)] = "Finished";
})(Status || (Status = {}));
// String enums require explicit initialization for each member:
var State;
(function (State) {
  State["Start"] = "START";
  State["InProgress"] = "IN_PROGRESS";
  State["Done"] = "DONE";
})(State || (State = {}));
var Fruit;
(function (Fruit) {
  Fruit[(Fruit["Apple"] = 0)] = "Apple";
  Fruit[(Fruit["Banana"] = 1)] = "Banana";
})(Fruit || (Fruit = {}));
var Color;
(function (Color) {
  Color[(Color["Red"] = 0)] = "Red";
  Color[(Color["Yellow"] = 1)] = "Yellow";
})(Color || (Color = {}));
var fruit = Fruit.Apple;
console.log(fruit);
// ❌ Error: Type 'Fruit' is not assignable to type 'Color'
// let color: Color = Fruit.Apple;

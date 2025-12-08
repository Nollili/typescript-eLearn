// allow you to create types by interpolating string literals and expressions

type BaseColor = "Red" | "Green" | "Blue";

type Shade<T extends BaseColor> = `${T} Light` | `${T} Dark`;

type ColorShades = Shade<BaseColor>;

const color: ColorShades = "Red Light"; // Valid

const invalidColor: ColorShades = "Yellow Light"; // Invalid: Type '"Yellow Light"' is not assignable to type 'ColorShades'

// Template Literal Types also allow for advanced string manipulation within types,
// enabling the creation of more sophisticated type constraints.

type EventNames = "click" | "mouseover" | "keydown";

type EventListeners<T extends EventNames> = `${T}Listener`;

const clickListener: EventListeners<"click"> = "clickListener"; // Valid

const mouseOverListener: EventListeners<"mouseover"> = "mouseoverListener"; // Valid

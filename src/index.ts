import { createGreeting } from "./greeting.js";
import type { Person } from "./greeting.js";

const me: Person = {
  name: "Daniel",
  role: "Frontend AI Engineer",
};

console.log(createGreeting(me));

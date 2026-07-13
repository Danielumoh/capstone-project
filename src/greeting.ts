export interface Person {
  name: string;
  role: string;
}

export function createGreeting(person: Person): string {
  return `Hello, ${person.name}! Ready to build as a ${person.role}.`;
}

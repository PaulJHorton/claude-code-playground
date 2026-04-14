// Example file — try asking Claude to review, refactor, or extend this

/** Returns a greeting string for the given name. */
function greet(name: string): string {
  if (!name.trim()) throw new Error("name must not be empty");
  return `Hello, ${name.trim()}!`;
}

/** Returns the sum of two numbers. */
function add(a: number, b: number): number {
  return a + b;
}

// Try: "review this file" to see the custom agent in action
// Try: "add a multiply function" to see Claude edit code
// Try: "write tests for these functions" to see test generation

export { greet, add };

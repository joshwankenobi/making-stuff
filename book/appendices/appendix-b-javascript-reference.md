# Appendix B: JavaScript Quick Reference

---

A concise reference for the JavaScript concepts covered in this book. Not comprehensive -- just the parts you need.

---

## Variables

```javascript
const name = "Alice";     // Cannot be reassigned
let count = 0;            // Can be reassigned
count = 1;                // OK
// name = "Bob";          // Error
```

Use `const` by default. Use `let` only when you need to reassign.

---

## Data Types

```javascript
// Primitives
const str = "hello";           // String
const num = 42;                // Number
const bool = true;             // Boolean
const nothing = null;          // Null
const notDefined = undefined;  // Undefined

// Objects
const obj = { key: "value" };  // Object
const arr = [1, 2, 3];        // Array (also an object)
```

---

## Strings

```javascript
const name = "Alice";

// Template literals (backticks)
const greeting = `Hello, ${name}!`;

// Common methods
name.length;                  // 5
name.toUpperCase();           // "ALICE"
name.toLowerCase();           // "alice"
name.includes("li");          // true
name.startsWith("A");         // true
name.slice(0, 3);             // "Ali"
name.split("");               // ["A", "l", "i", "c", "e"]
"  hello  ".trim();           // "hello"
```

---

## Numbers

```javascript
const x = 10;
const y = 3;

x + y;     // 13
x - y;     // 7
x * y;     // 30
x / y;     // 3.333...
x % y;     // 1 (remainder)
x ** y;    // 1000 (exponent)

Math.round(3.7);   // 4
Math.floor(3.7);   // 3
Math.ceil(3.2);    // 4
Math.max(1, 5, 3); // 5
Math.min(1, 5, 3); // 1
Math.random();     // 0 to 1 (exclusive)

parseInt("42");     // 42
parseFloat("3.14"); // 3.14
```

---

## Arrays

```javascript
const arr = [1, 2, 3, 4, 5];

// Access
arr[0];           // 1
arr.length;       // 5
arr.at(-1);       // 5 (last element)

// Add/Remove
arr.push(6);      // Add to end
arr.pop();        // Remove from end
arr.unshift(0);   // Add to beginning
arr.shift();      // Remove from beginning

// Search
arr.includes(3);           // true
arr.indexOf(3);            // 2
arr.find(x => x > 3);     // 4
arr.findIndex(x => x > 3); // 3

// Transform
arr.map(x => x * 2);          // [2, 4, 6, 8, 10]
arr.filter(x => x > 2);       // [3, 4, 5]
arr.reduce((sum, x) => sum + x, 0); // 15

// Iterate
arr.forEach(x => console.log(x));

// Other
arr.slice(1, 3);         // [2, 3] (does not modify)
arr.join(", ");          // "1, 2, 3, 4, 5"
arr.reverse();           // [5, 4, 3, 2, 1] (modifies!)
arr.sort((a, b) => a - b); // Numeric sort
[...arr1, ...arr2];      // Combine arrays
```

---

## Objects

```javascript
const user = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
};

// Access
user.name;           // "Alice"
user["name"];        // "Alice"

// Modify
user.age = 31;
user.phone = "555-1234";  // Add new property
delete user.phone;         // Remove property

// Check
"name" in user;      // true

// Keys/Values
Object.keys(user);   // ["name", "age", "email"]
Object.values(user); // ["Alice", 31, "alice@example.com"]
Object.entries(user); // [["name","Alice"], ["age",31], ...]

// Spread
const updated = { ...user, age: 32 };

// Destructuring
const { name, age } = user;
```

---

## Functions

```javascript
// Function declaration
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// Default parameters
function greet(name = "World") {
  return `Hello, ${name}!`;
}

// Rest parameters
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

// Destructured parameters
function createUser({ name, email, role = "user" }) {
  return { name, email, role };
}
```

---

## Control Flow

```javascript
// if/else
if (condition) {
  // ...
} else if (otherCondition) {
  // ...
} else {
  // ...
}

// Ternary
const result = condition ? "yes" : "no";

// Switch
switch (value) {
  case "a":
    // ...
    break;
  case "b":
    // ...
    break;
  default:
    // ...
}

// Loops
for (let i = 0; i < 10; i++) { /* ... */ }
for (const item of array) { /* ... */ }
for (const [key, value] of Object.entries(obj)) { /* ... */ }
while (condition) { /* ... */ }
```

---

## Async/Await

```javascript
// Async function
async function fetchData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch failed:", error.message);
    throw error;
  }
}

// Parallel async operations
const [users, posts] = await Promise.all([
  fetchData("/api/users"),
  fetchData("/api/posts"),
]);
```

---

## Error Handling

```javascript
try {
  const result = riskyOperation();
} catch (error) {
  console.error("Error:", error.message);
} finally {
  // Always runs
  cleanup();
}

// Throwing errors
function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}
```

---

## Modules

```javascript
// Named exports
export function add(a, b) { return a + b; }
export const PI = 3.14159;

// Default export
export default class Calculator { /* ... */ }

// Named imports
import { add, PI } from "./math.js";

// Default import
import Calculator from "./Calculator.js";

// Rename on import
import { add as sum } from "./math.js";
```

---

## Useful Patterns

```javascript
// Optional chaining
const city = user?.address?.city;  // undefined if any part is null

// Nullish coalescing
const name = user.name ?? "Anonymous";  // "Anonymous" only if null/undefined

// Short-circuit evaluation
const name = user.name || "Anonymous";  // "Anonymous" if falsy

// Object shorthand
const name = "Alice";
const user = { name };  // { name: "Alice" }

// Computed property names
const key = "email";
const obj = { [key]: "alice@example.com" };

// Array/Object destructuring with rename
const { name: userName } = user;
const [first, , third] = [1, 2, 3];
```

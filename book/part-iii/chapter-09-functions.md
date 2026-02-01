# Chapter 9: Functions, Scope, and Modularity

---

> "Functions are the bread and butter of JavaScript programming." -- Marijn Haverbeke, *Eloquent JavaScript*

---

## Key Topics

- **What functions are** -- and why they matter more than anything else in this chapter
- **Defining and calling functions** -- the syntax in both languages
- **Parameters and arguments** -- passing data into functions
- **Return values** -- getting data out of functions
- **Scope** -- where variables live and die
- **Pure functions vs. side effects** -- a critical distinction
- **The DRY principle** -- Don't Repeat Yourself
- **Breaking problems into pieces** -- thinking in functions
- **Arrow functions and lambdas** -- shorter syntax
- **Callbacks** -- functions as arguments (JavaScript intro)

---

## Why This Chapter Matters

In Chapter 7, you learned to write instructions. In Chapter 8, you learned to make decisions and repeat actions. But as your programs grow beyond a few dozen lines, something happens: they become hard to read, hard to change, and hard to fix.

Functions solve this. A **function** is a named, reusable block of code that performs a specific task. Instead of writing the same ten lines of code in three places, you write them once inside a function and call that function three times. Instead of a 200-line program that is impossible to understand, you have twenty 10-line functions, each with a clear name and purpose.

Functions are the single most important concept in programming. A typical production web application has thousands of them. Every chapter from here forward depends on them. Every professional codebase is built from them. When you ask an AI to generate code, it will generate functions. When you read someone else's code, you will read functions.

By the end of this chapter, you will be able to define functions, pass data in and out of them, understand where variables are visible, and decompose a complex problem into small, manageable pieces. This is the chapter where you start thinking like a programmer.

---

## What Is a Function?

A function is a block of code with a name. You **define** it once, then **call** it whenever you need it.

```
THE FUNCTION CONCEPT

  DEFINE: "Here is a recipe called greet"
  +----------------------------------+
  |  function greet(name) {          |
  |    return "Hello, " + name;      |
  |  }                               |
  +----------------------------------+

  CALL: "Make that recipe with 'Josh'"
  greet("Josh")  ->  "Hello, Josh"
  greet("Sara")  ->  "Hello, Sara"
  greet("World") ->  "Hello, World"
```

One definition, many calls. That is the power of functions.

---

## Defining and Calling Functions

### JavaScript

```
// JavaScript -- defining a function
function greet(name) {
  return `Hello, ${name}!`;
}

// Calling the function
console.log(greet("Josh"));   // Hello, Josh!
console.log(greet("Sara"));   // Hello, Sara!
```

### Python

```
# Python -- defining a function
def greet(name):
    return f"Hello, {name}!"

# Calling the function
print(greet("Josh"))   # Hello, Josh!
print(greet("Sara"))   # Hello, Sara!
```

The anatomy:

```
FUNCTION ANATOMY

  JavaScript:
  function greet(name) {
  ────────  ─────  ────
  keyword   name   parameter

    return `Hello, ${name}!`;
    ──────  ────────────────
    keyword   return value
  }

  Python:
  def greet(name):
  ───  ─────  ────
  keyword name parameter

      return f"Hello, {name}!"
      ──────  ────────────────
      keyword   return value
```

Key pieces:
1. **Keyword:** `function` (JS) or `def` (Python)
2. **Name:** what you call it (`greet`)
3. **Parameters:** inputs the function accepts (`name`)
4. **Body:** the code that runs when called
5. **Return:** the value the function sends back

---

## Parameters and Arguments

**Parameters** are the variable names in the function definition. **Arguments** are the actual values you pass when calling the function.

```
//       parameter
//          v
function add(a, b) {
  return a + b;
}

//     arguments
//      v    v
add(3, 5);  // 8
```

Functions can have zero, one, or many parameters:

```
// JavaScript
function sayHello() {           // 0 parameters
  return "Hello!";
}

function double(n) {            // 1 parameter
  return n * 2;
}

function add(a, b) {            // 2 parameters
  return a + b;
}

function fullName(first, middle, last) {  // 3
  return `${first} ${middle} ${last}`;
}
```

### Default Parameters

You can give parameters default values:

```
// JavaScript
function greet(name = "stranger") {
  return `Hello, ${name}!`;
}
console.log(greet("Josh"));   // Hello, Josh!
console.log(greet());         // Hello, stranger!

# Python
def greet(name="stranger"):
    return f"Hello, {name}!"
print(greet("Josh"))   # Hello, Josh!
print(greet())         # Hello, stranger!
```

Default parameters are useful when a function should work even if some arguments are not provided. You will see them frequently in library code and APIs.

---

## Return Values

The `return` keyword sends a value back to the caller. Think of it as the function's answer:

```
// JavaScript
function calculateTax(amount, rate) {
  let tax = amount * (rate / 100);
  return tax;
}

let myTax = calculateTax(100, 8.5);
console.log(myTax);  // 8.5
```

**Important rules about return:**

1. A function can only return **one value.** (But that value can be an array or object containing many values -- Chapter 10.)
2. Code after a `return` statement **never runs:**

```
function example() {
  return 42;
  console.log("This never prints");  // Dead code
}
```

3. If a function has no `return`, it returns `undefined` (JS) or `None` (Python):

```
// JavaScript
function greet(name) {
  console.log(`Hello, ${name}!`);
  // No return statement
}
let result = greet("Josh");
console.log(result);  // undefined

# Python
def greet(name):
    print(f"Hello, {name}!")
    # No return statement
result = greet("Josh")
print(result)  # None
```

### Returning Early

You can use `return` to exit a function before reaching the end. This is useful for handling edge cases:

```
// JavaScript
function divide(a, b) {
  if (b === 0) {
    return "Error: cannot divide by zero";
  }
  return a / b;
}

console.log(divide(10, 3));  // 3.333...
console.log(divide(10, 0));  // Error: cannot...
```

---

## Scope: Where Variables Live

**Scope** determines where a variable is visible and accessible. This is one of the most important (and most confusing) concepts for beginners.

### Local Scope

Variables declared inside a function are **local** to that function. They do not exist outside it:

```
// JavaScript
function greet() {
  let message = "Hello!";
  console.log(message);  // Works fine
}

greet();
// console.log(message);  // Error! message
                           // is not defined
```

```
SCOPE -- VARIABLES INSIDE FUNCTIONS

  function greet() {
    +-- LOCAL SCOPE ---------------+
    |  let message = "Hello!";     |
    |  // 'message' exists here    |
    +------------------------------+
  }

  // 'message' does NOT exist here
```

### Global Scope

Variables declared outside any function are **global** -- visible everywhere:

```
// JavaScript
let appName = "My App";  // Global

function showName() {
  console.log(appName);  // Can see global
}

showName();  // My App
console.log(appName);  // My App
```

### The Scope Rule

```
THE SCOPE RULE

  Functions CAN see variables from
  OUTSIDE (global scope).

  Functions CANNOT see variables from
  INSIDE other functions (local scope).

  +-- GLOBAL SCOPE ----------------+
  |  let x = 10;                   |
  |                                |
  |  +-- function A() -----------+ |
  |  |  let y = 20;              | |
  |  |  // Can see x (global)    | |
  |  |  // Can see y (local)     | |
  |  |  // CANNOT see z          | |
  |  +---------------------------+ |
  |                                |
  |  +-- function B() -----------+ |
  |  |  let z = 30;              | |
  |  |  // Can see x (global)    | |
  |  |  // Can see z (local)     | |
  |  |  // CANNOT see y          | |
  |  +---------------------------+ |
  +--------------------------------+
```

### Why Scope Matters

Scope prevents variables from accidentally interfering with each other. Imagine a large program with hundreds of variables -- if they were all global, changing one could break something completely unrelated. Local scope keeps variables isolated and safe.

```
// This works correctly because of scope
function calculateArea(width, height) {
  let result = width * height;
  return result;
}

function calculatePerimeter(width, height) {
  let result = 2 * (width + height);
  return result;  // Different 'result'!
}

// Both use 'result' but they don't conflict
let area = calculateArea(5, 3);      // 15
let perimeter = calculatePerimeter(5, 3); // 16
```

> **Minimize global variables.** Beginners often make everything global because it is easier. Resist this habit. Global variables create hidden connections between different parts of your code, making bugs harder to find. In Chapter 22, you will learn more about code quality practices that reinforce this.

---

## Pure Functions vs. Side Effects

A **pure function** always returns the same output for the same input and does nothing else:

```
// Pure function -- same input always gives
// the same output, no side effects
function add(a, b) {
  return a + b;
}

add(3, 5);  // Always 8
add(3, 5);  // Always 8
```

A function with **side effects** changes something outside itself:

```
// Side effect: modifies a global variable
let total = 0;

function addToTotal(amount) {
  total += amount;  // Changes global state
}

addToTotal(10);  // total is now 10
addToTotal(20);  // total is now 30
```

Another common side effect: printing output.

```
// Side effect: prints to the console
function logMessage(msg) {
  console.log(msg);  // Side effect!
}
```

**Pure functions are easier to understand, test, and debug.** When a function depends only on its inputs and produces only its output, you can predict exactly what it does. When it has side effects, you need to consider the entire program's state.

```
PURE FUNCTIONS vs. SIDE EFFECTS

  Pure:
  - Same input = same output, always
  - No changes to outside state
  - Easy to test and understand
  - Example: add(a, b), calculateTax(amount)

  Side effects:
  - May produce different results each time
  - Changes outside state (globals, files, DB)
  - Harder to test and predict
  - Example: console.log(), saving to database

  Rule of thumb: Make functions pure when
  possible. Use side effects only when
  necessary (printing, saving data, etc.)
```

You will encounter this distinction repeatedly in Part IV (React prefers pure components) and Part V (testing pure functions is much easier).

---

## The DRY Principle

**DRY** stands for "Don't Repeat Yourself." If you find yourself writing the same code in multiple places, extract it into a function.

### Before (WET -- "Write Everything Twice"):

```
# Python -- calculating discounts (repetitive)
price1 = 50
discount1 = price1 * 0.1
final1 = price1 - discount1
print(f"Item 1: ${final1:.2f}")

price2 = 30
discount2 = price2 * 0.1
final2 = price2 - discount2
print(f"Item 2: ${final2:.2f}")

price3 = 75
discount3 = price3 * 0.1
final3 = price3 - discount3
print(f"Item 3: ${final3:.2f}")
```

### After (DRY):

```
# Python -- same result, cleaner code
def apply_discount(price, rate=0.1):
    discount = price * rate
    return price - discount

prices = [50, 30, 75]
for i, price in enumerate(prices):
    final = apply_discount(price)
    print(f"Item {i + 1}: ${final:.2f}")
```

The DRY version is shorter, easier to change (want to change the discount rate? Change it in one place), and less likely to contain bugs (if you fix a bug in the function, it is fixed everywhere).

---

## Breaking Problems into Pieces

This is the real art of programming: taking a big, complex problem and breaking it into small, simple functions. Each function does one thing, and the main program orchestrates them.

### Example: Grade Calculator

Instead of one long program:

```
# Python -- monolithic (everything in one place)
name = input("Student name: ")
scores_str = input("Scores (comma separated): ")

parts = scores_str.split(",")
scores = []
for part in parts:
    scores.append(float(part.strip()))

total = 0
for score in scores:
    total += score
average = total / len(scores)

if average >= 90:
    grade = "A"
elif average >= 80:
    grade = "B"
elif average >= 70:
    grade = "C"
elif average >= 60:
    grade = "D"
else:
    grade = "F"

print(f"{name}: average {average:.1f}, grade {grade}")
```

Break it into functions:

```
# Python -- modular (broken into functions)
def parse_scores(scores_str):
    """Convert comma-separated string to list."""
    parts = scores_str.split(",")
    return [float(p.strip()) for p in parts]

def calculate_average(scores):
    """Calculate the average of a list."""
    return sum(scores) / len(scores)

def get_letter_grade(average):
    """Convert a numeric average to a letter."""
    if average >= 90:
        return "A"
    elif average >= 80:
        return "B"
    elif average >= 70:
        return "C"
    elif average >= 60:
        return "D"
    return "F"

# Main program -- reads like a story
name = input("Student name: ")
scores_str = input("Scores (comma separated): ")

scores = parse_scores(scores_str)
average = calculate_average(scores)
grade = get_letter_grade(average)

print(f"{name}: average {average:.1f}, grade {grade}")
```

The second version is longer, but it is dramatically easier to understand, test, and modify. Each function has a clear name and does one thing. The main program reads like a story.

> **This is how professionals write code.** Real-world codebases have thousands of functions, each doing one small thing. When you ask your AI assistant to generate code, it will produce functions. When you read open-source code on GitHub (Chapter 19), you will read functions. Get comfortable writing them now.

---

## Arrow Functions and Lambdas

Both languages have a shorter syntax for simple functions.

### JavaScript: Arrow Functions

```
// Regular function
function add(a, b) {
  return a + b;
}

// Arrow function (same thing)
const add = (a, b) => a + b;

// Arrow function with a body
const greet = (name) => {
  let message = `Hello, ${name}!`;
  return message;
};
```

Arrow functions are more compact and are the preferred style in modern JavaScript, especially for short functions. You will see them everywhere in Part IV when working with React.

### Python: Lambda Functions

```
# Regular function
def add(a, b):
    return a + b

# Lambda function (same thing)
add = lambda a, b: a + b
```

Lambda functions in Python are limited to a single expression. They are mainly used as quick, throwaway functions passed to other functions (like sorting or filtering).

---

## Callbacks: Functions as Arguments

In JavaScript, functions are **first-class** -- they can be stored in variables, passed as arguments, and returned from other functions. This leads to a powerful pattern called **callbacks**.

A **callback** is a function you pass to another function, which then calls it:

```
// JavaScript -- callback example
function processUserInput(callback) {
  let name = "Josh";
  callback(name);
}

function greet(name) {
  console.log(`Hello, ${name}!`);
}

function farewell(name) {
  console.log(`Goodbye, ${name}!`);
}

processUserInput(greet);    // Hello, Josh!
processUserInput(farewell); // Goodbye, Josh!
```

Notice that when you pass a function as an argument, you write its name **without parentheses**: `greet`, not `greet()`. Adding parentheses would *call* the function immediately instead of passing it.

Callbacks are essential in JavaScript because of how it handles things that take time (like loading data from the internet). You will use them extensively with array methods (Chapter 10) and with asynchronous code (Chapter 13).

Python also supports this pattern:

```
# Python -- functions as arguments
def apply_operation(a, b, operation):
    return operation(a, b)

def add(x, y):
    return x + y

def multiply(x, y):
    return x * y

print(apply_operation(5, 3, add))       # 8
print(apply_operation(5, 3, multiply))  # 15
```

---

## Putting It Together: A Temperature Converter

Let us build a small program that uses functions properly:

```
# Python -- temperature converter
def fahrenheit_to_celsius(f):
    """Convert Fahrenheit to Celsius."""
    return (f - 32) * 5 / 9

def celsius_to_fahrenheit(c):
    """Convert Celsius to Fahrenheit."""
    return c * 9 / 5 + 32

def format_temp(value, unit):
    """Format a temperature for display."""
    return f"{value:.1f} degrees {unit}"

# Main program
print("Temperature Converter")
print("1. Fahrenheit to Celsius")
print("2. Celsius to Fahrenheit")

choice = input("\nChoose (1 or 2): ")
temp = float(input("Enter temperature: "))

if choice == "1":
    result = fahrenheit_to_celsius(temp)
    print(format_temp(result, "Celsius"))
elif choice == "2":
    result = celsius_to_fahrenheit(temp)
    print(format_temp(result, "Fahrenheit"))
else:
    print("Invalid choice.")
```

> **Try it now:** Create this file and run it. Then extend it: add a third option for Celsius to Kelvin (subtract 273.15), or add input validation (what happens if the user types "abc" instead of a number?). Each new feature is a new function.

---

## Key Takeaways

- **Functions are named, reusable blocks of code.** Define once, call many times. They are the most important organizing tool in programming.

- **Parameters go in, return values come out.** This input/output model is the key to understanding functions. Pure functions with no side effects are easiest to understand and test.

- **Scope determines where variables are visible.** Local variables exist only inside their function. Global variables are visible everywhere but should be minimized.

- **DRY: Don't Repeat Yourself.** If you write the same code twice, extract it into a function. This makes your code shorter, cleaner, and less error-prone.

- **Break problems into small functions.** Each function should do one thing with a clear name. The main program should read like a story.

- **Arrow functions (JS) and lambdas (Python) are shorter syntax** for simple functions. You will see arrow functions constantly in modern JavaScript.

- **Callbacks pass functions as arguments.** This is foundational in JavaScript and will become essential in Chapters 10 and 13.

---

*Next up: Chapter 10 introduces data structures -- arrays, objects, and JSON. If functions are how you organize your code, data structures are how you organize your data. Together, they are the two pillars of programming.*

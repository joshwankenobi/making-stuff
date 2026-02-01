# Chapter 7: Your First Lines of Code

---

> "Programs must be written for people to read, and only incidentally for machines to execute." -- Harold Abelson, *Structure and Interpretation of Computer Programs*

---

## Key Topics

- **What a programming language is** -- and why we need them
- **Running code three ways** -- browser console, Node.js, and Python
- **Variables** -- storing and naming data
- **Data types** -- numbers, strings, booleans, and more
- **Operators** -- doing things with data
- **Printing output** -- seeing results
- **Comments** -- leaving notes for humans
- **Your first real program** -- a tip calculator that actually works

---

## Why This Chapter Matters

In Chapter 1, you learned that computers only understand binary -- ones and zeros. In Chapter 2, you learned that the operating system translates between human intentions and machine operations. Now you are about to learn the tool that bridges that gap: **a programming language**.

A programming language lets you write instructions in something close to English (or at least closer than binary), and a special program called an **interpreter** or **compiler** translates those instructions into the machine code your CPU can execute. You do not need to understand the translation process -- just that it happens.

By the end of this chapter, you will have written working programs in both JavaScript and Python. Not toy programs that just print text -- a real tip calculator you could actually use. You will understand variables, data types, operators, and output. And you will have the foundation for everything that follows.

The gap between "I have never programmed" and "I just wrote a working program" is smaller than you think. This is where you cross it.

---

## What Is a Programming Language?

A **programming language** is a formal set of rules for writing instructions that a computer can execute. There are hundreds of programming languages, each designed for different purposes:

```
PROGRAMMING LANGUAGES -- A SMALL SAMPLE

  JavaScript   The language of the web
  Python       Data science, AI, scripting
  Java         Enterprise software, Android
  C / C++      Operating systems, games
  Swift        iOS and macOS apps
  Rust         High-performance systems
  Go           Cloud infrastructure, servers
  SQL          Database queries
  TypeScript   JavaScript with type safety
```

You do not need to learn all of these. In this book, you will learn **JavaScript** and **Python** -- the two most versatile and widely used languages for building modern software and AI-powered applications.

### Why Two Languages?

Learning two languages from the start might sound harder, but it is actually easier in the long run. Here is why:

1. **You learn concepts, not just syntax.** When you see the same idea (like a variable or a loop) expressed in two different languages, you understand the *concept* more deeply than if you only saw one syntax.

2. **You need both.** JavaScript is required for web development (Part IV). Python is required for AI (Part VI). Rather than learning one now and starting over later, you will learn them together.

3. **They are surprisingly similar.** JavaScript and Python share the same core concepts. The syntax differs, but the ideas are nearly identical.

Throughout Part III, every concept will be shown in **both languages side by side** so you can see the similarities and differences.

---

## Running Code: Three Playgrounds

Before you write any code, you need somewhere to run it. You have three options, and you will use all of them.

### Playground 1: The Browser Console (JavaScript)

Every web browser has a built-in JavaScript console. It is the fastest way to try small pieces of JavaScript code.

**To open it:**
- **Chrome:** Right-click anywhere on a web page, click "Inspect," then click the "Console" tab
- **Firefox:** Right-click > Inspect > Console
- **Safari:** Enable Developer tools in Preferences > Advanced, then right-click > Inspect Element > Console

You will see a prompt where you can type JavaScript and press Enter to run it immediately:

```
> 2 + 2
4

> "hello".toUpperCase()
"HELLO"
```

The browser console is great for quick experiments. You will use it throughout Part IV when building for the web.

### Playground 2: Node.js REPL (JavaScript)

A **REPL** (Read-Eval-Print Loop) is an interactive environment where you type code one line at a time and see the result immediately. Node.js has one built in.

Open your terminal (Chapter 5) and type:

```
$ node
Welcome to Node.js v20.x.x.
Type ".help" for more information.
>
```

Now you are in the Node.js REPL. Try it:

```
> 10 * 5
50

> "Hello" + " " + "World"
'Hello World'
```

Type `.exit` or press Ctrl+C twice to leave.

### Playground 3: Python REPL

Python has the same concept. In your terminal:

```
$ python3
Python 3.12.x
>>>
```

The `>>>` is Python's prompt. Try:

```
>>> 10 * 5
50

>>> "Hello" + " " + "World"
'Hello World'
```

Type `exit()` or press Ctrl+D to leave.

### Running Files (The Real Way)

REPLs are great for experimenting, but real programs live in files. Here is how you run a file in each language:

**JavaScript:**
1. Create a file called `app.js`
2. Write your code in it
3. Run it: `node app.js`

**Python:**
1. Create a file called `app.py`
2. Write your code in it
3. Run it: `python3 app.py`

> **Try it now:** Open your terminal, create a file called `hello.js` with `touch hello.js`, open it in VS Code with `code hello.js`, and type `console.log("Hello from JavaScript!");` inside it. Save the file, go back to your terminal, and run `node hello.js`. You should see "Hello from JavaScript!" printed. Then do the same for Python: create `hello.py`, type `print("Hello from Python!")`, and run `python3 hello.py`.

From this point on, we will write code in files rather than REPLs unless we are doing quick experiments.

---

## Variables: Naming Your Data

A **variable** is a name you give to a piece of data so you can refer to it later. Think of it as a labeled box: the label is the variable name, and the contents are the value.

### JavaScript

```
// JavaScript -- declaring variables
let name = "Josh";
let age = 28;
let isStudent = false;

console.log(name);     // Josh
console.log(age);      // 28
console.log(isStudent); // false
```

JavaScript uses `let` to declare a variable. You can also use `const` for values that will never change:

```
// const means "constant" -- cannot be reassigned
const PI = 3.14159;
const APP_NAME = "My Cool App";

// This would cause an error:
// PI = 3.0;  // Error! Cannot reassign a const
```

### Python

```
# Python -- declaring variables
name = "Josh"
age = 28
is_student = False

print(name)       # Josh
print(age)        # 28
print(is_student)  # False
```

Python does not need a keyword like `let` -- you just assign a value directly. Python also uses `True` and `False` (capitalized), while JavaScript uses `true` and `false` (lowercase).

### Side by Side

```
VARIABLES -- JAVASCRIPT vs. PYTHON

  JavaScript            Python
  ──────────            ──────
  let x = 10;           x = 10
  const y = 20;         y = 20 (no const keyword)
  let name = "Jo";      name = "Jo"
  let done = true;      done = True
  console.log(x);       print(x)
```

Notice the patterns:
- JavaScript ends lines with semicolons (`;`). Python does not.
- JavaScript uses `let` or `const`. Python just assigns.
- JavaScript uses `console.log()`. Python uses `print()`.
- JavaScript booleans are lowercase. Python's are capitalized.

### Naming Conventions

Variable names should be descriptive and follow each language's conventions:

```
NAMING CONVENTIONS

  JavaScript (camelCase):
    let firstName = "Josh";
    let totalPrice = 49.99;
    let isLoggedIn = true;

  Python (snake_case):
    first_name = "Josh"
    total_price = 49.99
    is_logged_in = True
```

**camelCase** (JavaScript): first word lowercase, each subsequent word capitalized.
**snake_case** (Python): all lowercase, words separated by underscores.

Both languages have rules about what variable names are allowed:
- Must start with a letter or underscore (not a number)
- Can contain letters, numbers, and underscores
- Cannot be a reserved word (like `if`, `for`, `return`)
- Are case-sensitive (`name` and `Name` are different variables)

---

## Data Types: The Kinds of Data

Every value in a program has a **type** -- a category that determines what you can do with it. Here are the fundamental types you will use constantly:

### Numbers

```
NUMBERS

  JavaScript:
    let integer = 42;
    let decimal = 3.14;
    let negative = -10;

  Python:
    integer = 42
    decimal = 3.14
    negative = -10
```

Both languages handle integers (whole numbers) and floating-point numbers (decimals). You can do arithmetic with them:

```
ARITHMETIC OPERATORS

  +   Addition         10 + 3    = 13
  -   Subtraction      10 - 3    = 7
  *   Multiplication   10 * 3    = 30
  /   Division         10 / 3    = 3.333...
  %   Modulo           10 % 3    = 1
      (remainder)
  **  Exponent         10 ** 3   = 1000
      (power of)
```

> **What is modulo?** The `%` operator gives you the remainder after division. `10 % 3` is 1 because 10 divided by 3 is 3 with a remainder of 1. This is surprisingly useful -- you will use it to check if numbers are even or odd (`n % 2 === 0` means even), to wrap around arrays, and more.

### Strings

A **string** is text -- a sequence of characters wrapped in quotes.

```
STRINGS

  JavaScript:
    let greeting = "Hello, world!";
    let single = 'Also valid';
    let template = `Hello, ${name}!`;

  Python:
    greeting = "Hello, world!"
    single = 'Also valid'
    template = f"Hello, {name}!"
```

Notice that both languages support single or double quotes. The third option -- **template literals** (JavaScript) and **f-strings** (Python) -- let you embed variables directly in strings. This is called **string interpolation** and you will use it constantly:

```
// JavaScript template literal
let name = "Josh";
let age = 28;
console.log(`My name is ${name} and I am ${age}.`);
// My name is Josh and I am 28.

# Python f-string
name = "Josh"
age = 28
print(f"My name is {name} and I am {age}.")
# My name is Josh and I am 28.
```

Common string operations:

```
STRING OPERATIONS

  JavaScript:
    "hello".length          // 5
    "hello".toUpperCase()   // "HELLO"
    "hello".includes("ell") // true
    "hello"[0]              // "h"

  Python:
    len("hello")            # 5
    "hello".upper()         # "HELLO"
    "ell" in "hello"        # True
    "hello"[0]              # "h"
```

### Booleans

A **boolean** is either `true` or `false`. That is it -- two possible values. Booleans are how programs make decisions (Chapter 8).

```
BOOLEANS

  JavaScript:
    let isRaining = true;
    let hasAccount = false;

  Python:
    is_raining = True
    has_account = False
```

### Null and Undefined (The "Nothing" Values)

Sometimes a variable has no value. Each language handles this slightly differently:

```
"NOTHING" VALUES

  JavaScript:
    let x;            // undefined (declared but
                      //   no value assigned)
    let y = null;     // null (intentionally empty)

  Python:
    x = None          # None (intentionally empty)
```

JavaScript has both `undefined` (a variable exists but has no value) and `null` (a variable intentionally has no value). Python has only `None`. Do not worry too much about the distinction -- just know these exist so you recognize them in error messages.

### Checking Types

If you are ever unsure what type a value is:

```
// JavaScript
typeof 42          // "number"
typeof "hello"     // "string"
typeof true        // "boolean"
typeof undefined   // "undefined"

# Python
type(42)           # <class 'int'>
type("hello")      # <class 'str'>
type(True)         # <class 'bool'>
type(None)         # <class 'NoneType'>
```

---

## Operators: Doing Things with Data

You have already seen arithmetic operators. Here are the other operators you will use constantly:

### Comparison Operators

These compare two values and return a boolean:

```
COMPARISON OPERATORS

  ===   Equal to (JS)       10 === 10  true
  ==    Equal to (Python)   10 == 10   True
  !==   Not equal (JS)      10 !== 5   true
  !=    Not equal (Python)  10 != 5    True
  >     Greater than        10 > 5     true
  <     Less than           10 < 5     false
  >=    Greater or equal    10 >= 10   true
  <=    Less or equal       10 <= 5    false
```

> **Why `===` in JavaScript?** JavaScript has both `==` (loose equality) and `===` (strict equality). Loose equality does type conversion, which leads to surprising results: `"5" == 5` is `true`, but `"5" === 5` is `false`. Always use `===` in JavaScript. Python only has `==`, which behaves sensibly.

### Logical Operators

These combine boolean values:

```
LOGICAL OPERATORS

  JavaScript:
    &&    AND    true && false   = false
    ||    OR     true || false   = true
    !     NOT    !true           = false

  Python:
    and   AND    True and False  = False
    or    OR     True or False   = True
    not   NOT    not True        = False
```

You will use these extensively in Chapter 8 when you learn to write conditions.

### String Concatenation

The `+` operator joins strings together:

```
// JavaScript
let first = "Hello";
let second = "World";
console.log(first + " " + second);
// Hello World

# Python
first = "Hello"
second = "World"
print(first + " " + second)
# Hello World
```

But template literals and f-strings (shown earlier) are usually cleaner for combining strings with variables.

---

## Printing Output

Printing is how your program communicates with you. You have already seen the basics:

```
// JavaScript
console.log("Hello!");
console.log(42);
console.log("The answer is", 42);

# Python
print("Hello!")
print(42)
print("The answer is", 42)
```

Both can print multiple values separated by commas. This is one of your most important debugging tools -- when something is not working, printing values helps you see what is actually happening inside your program.

```
// JavaScript -- printing for debugging
let price = 29.99;
let tax = price * 0.08;
let total = price + tax;
console.log("Price:", price);
console.log("Tax:", tax);
console.log("Total:", total);

// Price: 29.99
// Tax: 2.3992
// Total: 32.3892
```

> **console.log is your best friend.** When your code does not work (and it will not work, regularly), your first instinct should be to add `console.log` (or `print` in Python) statements to see what values your variables actually hold. This is called **print debugging**, and even senior engineers use it daily. We will cover more sophisticated debugging in Chapter 11, but print debugging will be your go-to tool for now.

---

## Getting User Input

Programs that only produce output are limited. Most programs also need **input** -- data from the user.

### Python (Simple)

Python makes this easy with the `input()` function:

```
# Python
name = input("What is your name? ")
print(f"Hello, {name}!")
```

When you run this, the program pauses, displays the prompt, and waits for you to type something and press Enter.

> **Important:** `input()` always returns a **string**, even if the user types a number. To use the input as a number, you must convert it:

```
# Python
age_string = input("How old are you? ")
age = int(age_string)  # Convert string to integer
print(f"In 10 years you will be {age + 10}.")
```

### JavaScript (Node.js)

Getting input in Node.js is slightly more complex. For now, we will use command-line arguments:

```
// JavaScript (Node.js)
// Run with: node app.js Josh 28
let name = process.argv[2];
let age = process.argv[3];
console.log(`Hello, ${name}! You are ${age}.`);
```

`process.argv` is an array containing the command-line arguments. Index 0 is `node`, index 1 is the file name, and index 2+ are your arguments.

We will learn more interactive input methods in Part IV when we build web interfaces with forms and buttons.

---

## Comments: Notes for Humans

**Comments** are lines that the computer ignores. They exist for humans -- to explain what the code does, why it does it, or to temporarily disable code.

```
// JavaScript -- single-line comment
/* JavaScript -- multi-line comment
   that spans several lines */

# Python -- single-line comment
# Python uses # for comments
# There is no built-in multi-line
# comment syntax in Python
```

Write comments to explain **why**, not **what**. The code already shows what is happening -- the comment should explain the reasoning:

```
// Bad comment (says what the code does):
// Set x to 10
let x = 10;

// Good comment (says why):
// Start with 10 retries before giving up
let x = 10;
```

---

## Type Conversion

Sometimes you need to convert data from one type to another. This is called **type conversion** or **type casting**:

```
TYPE CONVERSION

  JavaScript:
    String(42)       // "42"   number to string
    Number("42")     // 42     string to number
    Number("hello")  // NaN    (Not a Number)
    Boolean(1)       // true
    Boolean(0)       // false
    Boolean("")      // false
    Boolean("hi")    // true

  Python:
    str(42)          # "42"    number to string
    int("42")        # 42      string to integer
    float("3.14")    # 3.14    string to float
    int("hello")     # ValueError! (crashes)
    bool(1)          # True
    bool(0)          # False
    bool("")         # False
    bool("hi")       # True
```

The most common conversion: **string to number**. When you read user input or data from a file, it usually arrives as a string. If you need to do math with it, convert it first.

```
// JavaScript
let input = "42";
console.log(input + 10);         // "4210" (string!)
console.log(Number(input) + 10); // 52 (number!)

# Python
input_str = "42"
# print(input_str + 10)  # Error! Can't add str + int
print(int(input_str) + 10)  # 52
```

> **A common trap:** In JavaScript, `"5" + 3` gives you `"53"` (string concatenation) because JavaScript silently converts the number to a string. In Python, `"5" + 3` crashes with an error. Python's approach is actually better -- it forces you to be explicit about what you want, which prevents subtle bugs.

---

## Your First Real Program: A Tip Calculator

Let us put everything together. Here is a program that calculates a tip -- something you might actually use.

### Python Version

Create a file called `tip.py`:

```
# tip.py -- A simple tip calculator

# Get input from the user
bill = input("Enter the bill amount: $")
tip_percent = input("Enter tip percentage: ")

# Convert strings to numbers
bill = float(bill)
tip_percent = float(tip_percent)

# Calculate the tip and total
tip_amount = bill * (tip_percent / 100)
total = bill + tip_amount

# Display the results
print(f"\nBill:       ${bill:.2f}")
print(f"Tip ({tip_percent:.0f}%):  ${tip_amount:.2f}")
print(f"Total:      ${total:.2f}")
```

Run it:

```
$ python3 tip.py
Enter the bill amount: $67.50
Enter tip percentage: 20

Bill:       $67.50
Tip (20%):  $13.50
Total:      $81.00
```

### JavaScript Version

Create a file called `tip.js`:

```
// tip.js -- A simple tip calculator

// Get input from command-line arguments
// Usage: node tip.js 67.50 20
let bill = Number(process.argv[2]);
let tipPercent = Number(process.argv[3]);

// Calculate the tip and total
let tipAmount = bill * (tipPercent / 100);
let total = bill + tipAmount;

// Display the results
console.log(`\nBill:       $${bill.toFixed(2)}`);
console.log(
  `Tip (${tipPercent}%):  $${tipAmount.toFixed(2)}`
);
console.log(`Total:      $${total.toFixed(2)}`);
```

Run it:

```
$ node tip.js 67.50 20

Bill:       $67.50
Tip (20%):  $13.50
Total:      $81.00
```

### What You Just Did

Take a moment to appreciate what happened:

1. You **received input** (from the user or command line)
2. You **stored data in variables** (bill, tip percentage)
3. You **converted types** (strings to numbers)
4. You **performed calculations** (arithmetic operators)
5. You **formatted and displayed output** (string interpolation, `.toFixed()`, `:.2f`)

That is a real program. It takes input, processes it, and produces useful output. Every program you will ever build -- from a simple script to a full web application (Chapter 16) to an AI-powered product (Part VI) -- follows this same pattern: **input, process, output**.

```
THE UNIVERSAL PROGRAM PATTERN

  INPUT          PROCESS          OUTPUT
  (data in)  ->  (do something)  ->  (result out)

  Tip calc:
  bill, %    ->  multiply         ->  total

  Web app:
  form data  ->  save to database ->  confirmation

  AI app:
  user msg   ->  call AI API      ->  AI response
```

---

## A Note About Errors

When you run your code and something goes wrong -- and it will -- you will see an **error message**. Do not panic. Errors are normal. They are not a sign that you are bad at programming; they are a sign that you are programming.

Here are the most common errors you will see in this chapter:

```
COMMON BEGINNER ERRORS

  "SyntaxError" -- You typed something the
    language does not understand.
    Fix: check for typos, missing quotes,
    missing parentheses.

  "ReferenceError" (JS) / "NameError" (Python)
    -- You used a variable that does not exist.
    Fix: check spelling, make sure you declared
    the variable before using it.

  "TypeError" -- You tried to do something
    with the wrong type of data.
    Fix: check your types, add conversion.

  "NaN" (JS) -- "Not a Number." You tried
    to do math with something that is not
    a number.
    Fix: check what you are passing to
    Number() -- it might be undefined.
```

We will cover errors in depth in Chapter 11. For now, read the error message carefully -- it usually tells you exactly what went wrong and which line it happened on.

---

## Key Takeaways

- **A programming language lets you write instructions a computer can execute.** JavaScript and Python are the two you will learn in this book -- JavaScript for the web, Python for AI and scripting.

- **Variables store data with a name.** JavaScript uses `let` and `const`; Python just assigns directly. Use descriptive names: `camelCase` in JavaScript, `snake_case` in Python.

- **Every value has a type.** Numbers, strings, booleans, and null/None are the fundamentals. Use `typeof` (JS) or `type()` (Python) to check.

- **Operators let you do things with data.** Arithmetic (`+`, `-`, `*`, `/`), comparison (`===`, `>`, `<`), and logical (`&&`/`and`, `||`/`or`) operators are your building blocks.

- **Type conversion is essential.** Input arrives as strings. Convert to numbers before doing math. JavaScript silently converts; Python forces you to be explicit.

- **Print debugging is your first tool.** When code does not work, `console.log()` or `print()` the values to see what is actually happening.

- **Every program follows the same pattern: input, process, output.** The tip calculator you just built uses the exact same structure as a web application or an AI product -- just at a smaller scale.

---

*Next up: Chapter 8 teaches your programs to think. With if/else and loops, your code will make decisions, repeat actions, and handle different situations -- the building blocks of every intelligent program.*

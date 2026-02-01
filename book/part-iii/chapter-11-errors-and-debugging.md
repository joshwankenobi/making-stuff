# Chapter 11: Error Handling and Debugging

---

> "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it." -- Brian Kernighan

---

## Key Topics

- **The three types of errors** -- syntax, runtime, and logical
- **Reading error messages** -- your most important debugging skill
- **Stack traces** -- following the trail of errors
- **Try/catch and try/except** -- handling errors gracefully
- **Print debugging** -- the simplest and most effective technique
- **Using a debugger** -- stepping through code line by line
- **Using AI to diagnose bugs** -- when and how to ask for help
- **The debugging mindset** -- how experienced developers think about errors

---

## Why This Chapter Matters

Here is a truth that every programmer eventually accepts: **your code will have bugs.** Not sometimes. Always. Studies suggest developers spend between 35% and 50% of their time debugging. Writing code without bugs is like cooking without making a mess -- theoretically possible, but not how it works in practice.

The difference between a beginner and an experienced developer is not that the experienced developer writes fewer bugs. It is that they **find and fix bugs faster**. They read error messages instead of panicking. They systematically narrow down the problem instead of randomly changing things. They understand that errors are information, not insults.

This chapter teaches you to think about errors the way professionals do. By the end, you will be able to read any error message, trace it back to its source, handle predictable failures gracefully, and use both print debugging and a proper debugger. You will also learn when to ask AI for help and how to ask effectively.

Errors are not the enemy. Confusion about errors is the enemy. This chapter eliminates the confusion.

---

## The Three Types of Errors

Every bug you will ever encounter falls into one of three categories:

```
THE THREE ERROR TYPES

  1. SYNTAX ERRORS
     You broke the language's grammar rules.
     The code cannot even run.
     Example: missing parenthesis, typo

  2. RUNTIME ERRORS
     The grammar is fine, but something goes
     wrong while the code is running.
     Example: dividing by zero, accessing
     a property that does not exist

  3. LOGICAL ERRORS
     The code runs without crashing, but
     produces the wrong result.
     Example: calculating tax incorrectly,
     sorting in the wrong order
```

### Syntax Errors

A **syntax error** means you broke the language's rules. The code will not run at all.

```
// JavaScript syntax errors
console.log("hello"   // Missing closing paren
let 2name = "Josh";   // Variable starts w/ number
if (x > 5 {           // Missing closing paren
  console.log(x);
}

# Python syntax errors
print("hello"          # Missing closing paren
def greet(name)        # Missing colon
    print(name)
if x > 5               # Missing colon
    print(x)
```

Syntax errors are the easiest to fix because the error message tells you exactly where the problem is. Your code editor (VS Code) will also underline syntax errors in red before you even run the code.

### Runtime Errors

A **runtime error** happens while the code is running. The syntax is valid, but the program encounters something it cannot handle.

```
// JavaScript runtime errors
let user = null;
console.log(user.name);
// TypeError: Cannot read properties of null

let numbers = [1, 2, 3];
numbers.unknownMethod();
// TypeError: numbers.unknownMethod is not
//   a function

# Python runtime errors
user = None
print(user.name)
# AttributeError: 'NoneType' has no attribute
#   'name'

numbers = [1, 2, 3]
print(numbers[10])
# IndexError: list index out of range

result = 10 / 0
# ZeroDivisionError: division by zero
```

Runtime errors crash your program at a specific line. The key skill is reading the **error message** and **stack trace** (covered below) to find that line.

### Logical Errors

**Logical errors** are the hardest to find because the code runs without crashing -- it just produces the wrong result.

```
// JavaScript -- logical error
function calculateAverage(numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total / numbers.length - 1;
  // Bug! Should be: total / (numbers.length)
  // The - 1 is operator precedence issue
}

console.log(calculateAverage([10, 20, 30]));
// Expected: 20
// Got: 19 (division happens before subtraction)
```

The program runs fine. No error message. But the answer is wrong. These bugs require careful reading, tracing (Chapter 8), and testing to find.

---

## Reading Error Messages

**Error messages are not punishment. They are clues.** Learning to read them is the single most valuable debugging skill you can develop.

Every error message has the same structure:

```
ANATOMY OF AN ERROR MESSAGE

  JavaScript:
  TypeError: Cannot read properties of null
    (reading 'name')
      at getUser (/app/utils.js:15:22)
      at main (/app/index.js:8:10)

  ┌─────────────────────────────────────┐
  │  1. ERROR TYPE: TypeError            │
  │  2. DESCRIPTION: Cannot read         │
  │     properties of null               │
  │  3. DETAIL: reading 'name'           │
  │  4. LOCATION: utils.js, line 15      │
  │  5. CALL CHAIN: main called getUser  │
  └─────────────────────────────────────┘
```

```
ANATOMY OF AN ERROR MESSAGE

  Python:
  Traceback (most recent call last):
    File "app.py", line 8, in main
      user = get_user(42)
    File "utils.py", line 15, in get_user
      return data.name
  AttributeError: 'NoneType' object has no
    attribute 'name'

  ┌─────────────────────────────────────┐
  │  1. "Traceback" = here is what       │
  │     happened, step by step           │
  │  2. CALL CHAIN: main -> get_user     │
  │  3. EXACT LINE: return data.name     │
  │  4. ERROR TYPE: AttributeError       │
  │  5. DESCRIPTION: NoneType has no     │
  │     attribute 'name'                 │
  └─────────────────────────────────────┘
```

### The Most Common Error Messages (and What They Mean)

```
JAVASCRIPT ERROR DICTIONARY

  "TypeError: Cannot read properties
    of undefined/null"
  -> You tried to use .something on a
     value that is undefined or null.
  -> Fix: check why the value is missing.

  "ReferenceError: X is not defined"
  -> You used a variable that doesn't exist.
  -> Fix: check spelling, check scope.

  "SyntaxError: Unexpected token"
  -> You have a typo or missing bracket.
  -> Fix: look at the line number.

  "TypeError: X is not a function"
  -> You tried to call something that
     is not a function.
  -> Fix: check the variable's type.

  "RangeError: Maximum call stack exceeded"
  -> A function is calling itself forever.
  -> Fix: check your recursion/loop logic.
```

```
PYTHON ERROR DICTIONARY

  "NameError: name 'X' is not defined"
  -> You used a variable that doesn't exist.
  -> Fix: check spelling and scope.

  "TypeError: unsupported operand type(s)"
  -> You tried an operation on wrong types.
  -> Fix: check your types, add conversion.

  "IndexError: list index out of range"
  -> You accessed an array position that
     does not exist.
  -> Fix: check the list length.

  "KeyError: 'X'"
  -> You accessed a dict key that doesn't
     exist.
  -> Fix: use .get() or check the key first.

  "AttributeError: 'X' has no attribute 'Y'"
  -> You tried to use .Y on something
     that doesn't have it.
  -> Fix: check the object's type.

  "IndentationError"
  -> Your indentation is wrong.
  -> Fix: use consistent 4-space indentation.
```

> **Read the last line first.** In Python, the actual error is at the bottom. In JavaScript, it is at the top. Start there, then trace backwards through the call chain if needed.

---

## Stack Traces: Following the Trail

A **stack trace** (also called a traceback in Python) shows you the chain of function calls that led to the error. It is like breadcrumbs -- follow them back to find where things went wrong.

```
// JavaScript -- reading a stack trace
function getPrice(product) {
  return product.price;  // Error: product is null
}

function calculateTotal(products) {
  let total = 0;
  for (let p of products) {
    total += getPrice(p);
  }
  return total;
}

let items = [
  { name: "Laptop", price: 999 },
  null,  // Oops!
  { name: "Mouse", price: 29 }
];

calculateTotal(items);
```

The stack trace:

```
TypeError: Cannot read properties of null
  (reading 'price')
    at getPrice (app.js:2:20)
    at calculateTotal (app.js:8:16)
    at Object.<anonymous> (app.js:18:1)
```

Reading bottom to top:
1. Line 18 called `calculateTotal`
2. Line 8 inside `calculateTotal` called `getPrice`
3. Line 2 inside `getPrice` tried to read `.price` on `null`

The bug is not on line 2 -- that is just where it crashed. The real bug is that `null` got into the products array (line 14). The stack trace helps you trace the data's journey to find the root cause.

---

## Try/Catch and Try/Except

Sometimes errors are **predictable** -- you know something might go wrong, and you want to handle it gracefully instead of crashing.

### JavaScript: try/catch

```
// JavaScript
function parseJSON(text) {
  try {
    let data = JSON.parse(text);
    return data;
  } catch (error) {
    console.log("Invalid JSON:", error.message);
    return null;
  }
}

parseJSON('{"name": "Josh"}');  // Works fine
parseJSON('not valid json');     // "Invalid JSON:
                                 //  Unexpected token"
```

### Python: try/except

```
# Python
def parse_number(text):
    try:
        return float(text)
    except ValueError:
        print(f"'{text}' is not a valid number")
        return None

parse_number("42")      # 42.0
parse_number("hello")   # 'hello' is not a valid...
```

```
TRY/CATCH FLOW

  try {
    // Code that might fail
    // (the "risky" code)
  } catch (error) {
    // Code that runs if it fails
    // (the "recovery" code)
  }

  If try succeeds:  catch is skipped
  If try fails:     catch runs
```

### When to Use Error Handling

Use try/catch (or try/except) for things that **might fail through no fault of your code:**

- Parsing user input (they might type "abc" instead of a number)
- Reading files (the file might not exist)
- Making network requests (the server might be down)
- Parsing JSON (the data might be malformed)

**Do not** use try/catch to hide bugs. If your code has a logic error, fix the logic -- do not wrap it in try/catch and ignore the problem.

### Finally

Both languages support a `finally` block that runs regardless of whether an error occurred:

```
// JavaScript
try {
  let data = riskyOperation();
} catch (error) {
  console.log("Something went wrong");
} finally {
  console.log("This always runs");
  // Good for cleanup: closing files,
  // stopping timers, etc.
}

# Python
try:
    data = risky_operation()
except Exception as error:
    print(f"Something went wrong: {error}")
finally:
    print("This always runs")
```

---

## Print Debugging

The simplest and most widely used debugging technique is **print debugging** -- adding print/log statements to see what your program is actually doing.

```
// JavaScript -- print debugging
function calculateTotal(items) {
  console.log("Items received:", items);
  let total = 0;

  for (let item of items) {
    console.log("Processing:", item);
    let subtotal = item.price * item.quantity;
    console.log("Subtotal:", subtotal);
    total += subtotal;
    console.log("Running total:", total);
  }

  console.log("Final total:", total);
  return total;
}
```

This might seem crude, but it is incredibly effective. When you can see every value at every step, bugs become obvious.

### Strategic Print Debugging

Do not print everything randomly. Be strategic:

```
PRINT DEBUGGING STRATEGY

  1. INPUTS: Print function arguments
     "What data am I receiving?"

  2. CRITICAL VALUES: Print values at
     key decision points
     "What does this variable hold right
      before the if statement?"

  3. BRANCHES: Print which path the
     code takes
     "Did we enter the if or the else?"

  4. OUTPUTS: Print return values
     "What is this function sending back?"

  5. BOUNDARIES: Print at the start and
     end of functions
     "Did this function even run?"
```

```
# Python -- strategic print debugging
def process_order(order):
    print(f"DEBUG: order = {order}")  # 1. Input

    if order["status"] == "paid":
        print("DEBUG: order is paid")  # 3. Branch
        total = calculate_total(order["items"])
        print(f"DEBUG: total = {total}")  # 2. Value
        return {"success": True, "total": total}

    print("DEBUG: order NOT paid")  # 3. Branch
    return {"success": False, "reason": "unpaid"}
```

> **Remove debug prints before sharing code.** Print debugging is for your eyes only. Remove the debug statements once you have found and fixed the bug. In Chapter 21, you will learn about logging -- a more professional version of print debugging that you can leave in your code.

---

## Using a Debugger

A **debugger** is a tool that lets you pause your program at any line, inspect all variable values, and step through the code one line at a time. It is like print debugging on steroids.

### VS Code Debugger (JavaScript)

1. Open your JavaScript file in VS Code
2. Click in the gutter (left of the line numbers) to set a **breakpoint** (a red dot appears)
3. Open the Run and Debug panel (Ctrl+Shift+D)
4. Click "Run and Debug" and select "Node.js"
5. The program pauses at your breakpoint

```
DEBUGGER CONTROLS

  ▶  Continue     Run to the next breakpoint
  ⏭  Step Over    Execute current line, go next
  ⏬  Step Into    Go inside a function call
  ⏫  Step Out     Finish current function
  ⏹  Stop         End debugging

  The Variables panel shows all values.
  The Watch panel lets you track expressions.
  The Call Stack panel shows the function chain.
```

### VS Code Debugger (Python)

1. Install the Python extension (you did this in Chapter 4)
2. Open your Python file
3. Set breakpoints by clicking in the gutter
4. Open Run and Debug (Ctrl+Shift+D)
5. Click "Run and Debug" and select "Python File"

The interface is identical to the JavaScript debugger.

### When to Use a Debugger vs. Print Debugging

```
USE PRINT DEBUGGING WHEN:
  - The bug is probably in one area
  - You want a quick check of a few values
  - You are working in a REPL or terminal
  - The code is short and simple

USE A DEBUGGER WHEN:
  - You cannot figure out where the bug is
  - You need to trace execution flow
  - The data is complex (nested objects)
  - You want to inspect many variables
  - The bug only happens under certain
    conditions
```

---

## Using AI to Diagnose Bugs

AI coding assistants (Chapter 6) are remarkably good at debugging. But how you ask matters.

### How to Ask AI About a Bug

```
EFFECTIVE BUG REPORT TO AI

  1. The code (paste the relevant section)
  2. The error message (exact text)
  3. What you expected to happen
  4. What actually happened
  5. What you have already tried
```

### Example: Good AI Debug Request

```
Here is my function:

def calculate_average(scores):
    total = 0
    for score in scores:
        total += score
    return total / len(scores)

When I call calculate_average([]), I get:

ZeroDivisionError: division by zero

I expected it to return 0 or handle an empty
list gracefully. How should I fix this, and
what other edge cases should I consider?
```

### Example: Bad AI Debug Request

```
My code doesn't work. Fix it.
```

The first version gives the AI everything it needs. The second gives it nothing.

### The 15-Minute Rule (Revisited)

Remember from Chapter 6: **try to solve bugs yourself for 15 minutes before asking AI.** Here is a specific debugging process to follow during those 15 minutes:

```
THE 15-MINUTE DEBUGGING PROCESS

  Minutes 1-3:   Read the error message carefully
  Minutes 3-5:   Go to the line mentioned in
                 the error
  Minutes 5-8:   Add print statements around
                 the error location
  Minutes 8-12:  Check your assumptions -- print
                 every variable involved
  Minutes 12-15: Re-read your code from scratch,
                 looking for the gap between
                 what you intended and what
                 you wrote

  Still stuck?   Ask AI with full context.
```

---

## The Debugging Mindset

Experienced developers do not just know more commands or tools. They think about bugs differently.

### 1. Errors Are Information, Not Insults

An error message is the computer telling you exactly what went wrong. It is not saying you are bad at programming. It is saying "here is a clue." Read it, use it, appreciate it.

### 2. Narrow the Search Space

The most effective debugging strategy is **binary search**: cut the problem in half. If a function has 20 lines, put a print statement at line 10. Is the data correct at that point? If yes, the bug is in lines 11-20. If no, it is in lines 1-10. Repeat.

### 3. Check Your Assumptions

Most bugs are caused by incorrect assumptions:
- "I assumed this array would not be empty"
- "I assumed this API would return a number"
- "I assumed this variable was defined"

When you are stuck, **print everything** and check whether reality matches your assumptions.

### 4. Reproduce Before You Fix

Never try to fix a bug you cannot reliably reproduce. If it "sometimes happens," figure out the exact conditions that trigger it first. A bug you can reproduce is a bug you can fix.

### 5. Change One Thing at a Time

When fixing a bug, change one thing, test, then repeat. If you change five things at once and the bug goes away, you do not know which change fixed it -- and the other four changes might introduce new bugs.

```
THE DEBUGGING MINDSET -- SUMMARY

  1. Read the error message (it is a clue)
  2. Go to the exact line mentioned
  3. Print values to check assumptions
  4. Narrow the search space (binary search)
  5. Change one thing at a time
  6. Reproduce before you fix
  7. After 15 minutes, ask AI with full context
```

---

## Putting It Together: Debugging a Real Bug

Here is a buggy program.

> **Try it now:** Create this file, run it, and try to find the bug using the debugging process above. Add print statements to check the values. Only read the solution below after you have spent a few minutes investigating.

```
# Python -- buggy program: price calculator
def calculate_total(items, tax_rate):
    subtotal = 0
    for item in items:
        subtotal += item["price"] * item["qty"]

    discount = 0
    if subtotal > 100:
        discount = subtotal * 0.1  # 10% off

    total = subtotal - discount * (1 + tax_rate)
    return round(total, 2)

items = [
    {"name": "Book", "price": 15, "qty": 3},
    {"name": "Pen", "price": 2, "qty": 10},
]

result = calculate_total(items, 0.08)
print(f"Total: ${result}")
# Expected: $70.20 (subtotal $65, no discount,
#   + 8% tax)
# Got: $65 -- tax is not being applied!
```

Debug process:

```
DEBUGGING STEP BY STEP

  1. Read the output: $65 instead of $70.20
  2. The subtotal is $65 (correct)
  3. No discount (correct -- $65 < $100)
  4. Tax should be $65 * 0.08 = $5.20
  5. Total should be $65 + $5.20 = $70.20

  Look at the formula:
  total = subtotal - discount * (1 + tax_rate)

  When discount = 0:
  total = 65 - 0 * (1.08) = 65 - 0 = 65

  The tax is inside the discount calc!
  It should be:
  total = (subtotal - discount) * (1 + tax_rate)

  Parentheses matter!
```

The fix: `total = (subtotal - discount) * (1 + tax_rate)`

This is a **logical error** -- the code ran without crashing but produced the wrong result because of operator precedence. These are the bugs that require careful reading and tracing to find.

---

## Key Takeaways

- **There are three types of errors.** Syntax errors (code cannot run), runtime errors (code crashes while running), and logical errors (code runs but gives wrong results). Each requires a different approach.

- **Read the error message first.** It tells you the error type, a description, and the exact line. Start at the error, then trace backwards. In Python, the error is at the bottom; in JavaScript, it is at the top.

- **Stack traces show the chain of function calls.** Read them to understand how your code arrived at the error. The crash location is not always the bug location.

- **Try/catch (JS) and try/except (Python) handle predictable errors.** Use them for user input, file operations, network requests, and JSON parsing. Do not use them to hide bugs.

- **Print debugging is simple and effective.** Print inputs, critical values, which branch was taken, and outputs. Be strategic, not random.

- **Debuggers let you pause and inspect.** Set breakpoints in VS Code, step through code line by line, and inspect all variable values. Use this for complex or hard-to-find bugs.

- **AI is excellent at debugging -- if you ask well.** Provide the code, error message, expected vs. actual behavior, and what you have tried. Follow the 15-minute rule: try yourself first, then ask with full context.

- **The debugging mindset is more important than any tool.** Read errors as information, narrow the search space, check assumptions, reproduce before fixing, and change one thing at a time.

---

*This concludes Part III: Learning to Code. You now know variables, data types, control flow, functions, data structures, and how to debug. You are a programmer. The Milestone Project that follows will put all of these skills to the test by building a real application -- a personal dashboard that fetches data from APIs and manages a todo list. After that, Part IV takes you to the web.*

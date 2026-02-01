# Chapter 8: Control Flow and Logic

---

> "Computers are good at following instructions, but not at reading your mind." -- Donald Knuth

---

## Key Topics

- **Booleans and comparisons** -- the foundation of decisions
- **If/else statements** -- making your programs choose
- **Else if / elif** -- handling multiple conditions
- **Logical operators** -- combining conditions
- **For loops** -- repeating a known number of times
- **While loops** -- repeating until a condition changes
- **Nested structures** -- decisions inside loops, loops inside loops
- **Common patterns** -- counters, accumulators, and search
- **Tracing code mentally** -- reading programs like a computer

---

## Why This Chapter Matters

The tip calculator from Chapter 7 did one thing: calculate a tip. It could not decide whether the tip was generous or stingy. It could not calculate tips for a whole table of diners. It could not handle invalid input. It was a straight line -- input in, output out.

Real programs are not straight lines. They make **decisions** ("if the user is logged in, show the dashboard; otherwise, show the login page"). They **repeat actions** ("for each item in the cart, calculate the price"). They **respond to conditions** ("keep asking for a password until the user gets it right").

This chapter teaches you the two constructs that make all of this possible: **conditionals** (if/else) and **loops** (for/while). Together, they are called **control flow** -- because they control the flow of your program through different paths.

By the end of this chapter, your programs will be able to think, decide, and repeat. That is a fundamental shift.

---

## Booleans: The Language of Decisions

Every decision in programming comes down to a question that has a **yes or no** answer. In code, "yes" is `true` and "no" is `false`. These are **boolean** values -- you met them briefly in Chapter 7.

Booleans are produced by **comparisons**:

```
COMPARISONS PRODUCE BOOLEANS

  JavaScript:
    10 > 5          // true
    10 < 5          // false
    10 === 10       // true
    10 !== 10       // false
    "hello" === "hello"  // true
    "hello" === "world"  // false

  Python:
    10 > 5          # True
    10 < 5          # False
    10 == 10        # True
    10 != 10        # False
    "hello" == "hello"   # True
    "hello" == "world"   # False
```

You can also combine booleans with **logical operators**:

```
LOGICAL OPERATORS

  JavaScript:            Python:
    &&   AND               and
    ||   OR                or
    !    NOT               not

  Examples (JavaScript):
    true && true    // true
    true && false   // false
    true || false   // true
    false || false  // false
    !true           // false
    !false          // true
```

Think of `&&`/`and` as "both must be true." Think of `||`/`or` as "at least one must be true." Think of `!`/`not` as "flip it."

```
REAL-WORLD EXAMPLES

  Can this person buy alcohol?
    age >= 21 && hasID === true

  Should we show the sale banner?
    isOnSale || isHolidayWeekend

  Is the username available?
    !usernameTaken
```

---

## If/Else: Making Decisions

The **if statement** is the most fundamental control flow structure. It says: "if this condition is true, do this; otherwise, do that."

### JavaScript

```
// JavaScript
let temperature = 35;

if (temperature > 30) {
  console.log("It is hot outside!");
} else {
  console.log("It is not too hot.");
}
// Output: It is hot outside!
```

### Python

```
# Python
temperature = 35

if temperature > 30:
    print("It is hot outside!")
else:
    print("It is not too hot.")
# Output: It is hot outside!
```

Notice the structural differences:

```
IF/ELSE -- JAVASCRIPT vs. PYTHON

  JavaScript:              Python:
  if (condition) {         if condition:
    // code                    # code
  } else {                 else:
    // code                    # code
  }

  Key differences:
  - JS uses parentheses around condition
  - JS uses curly braces for code blocks
  - Python uses colon and indentation
  - Python has no parentheses or braces
```

> **Indentation matters in Python.** In JavaScript, curly braces `{}` define code blocks, and indentation is optional (but recommended for readability). In Python, **indentation is the syntax** -- it defines which code belongs inside the `if` block. Use 4 spaces per level. If your indentation is wrong, Python will throw an `IndentationError`.

### Else If / Elif: Multiple Conditions

When you have more than two possibilities, use `else if` (JavaScript) or `elif` (Python):

```
// JavaScript
let score = 85;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}
// Output: Grade: B
```

```
# Python
score = 85

if score >= 90:
    print("Grade: A")
elif score >= 80:
    print("Grade: B")
elif score >= 70:
    print("Grade: C")
elif score >= 60:
    print("Grade: D")
else:
    print("Grade: F")
# Output: Grade: B
```

**Important:** The conditions are checked from top to bottom, and the first one that is true wins. Once a condition matches, the rest are skipped. That is why `score >= 80` works for a B -- the `score >= 90` check already failed, so we know the score is less than 90.

### If Without Else

You do not always need an `else`. Sometimes you only want to do something when a condition is true:

```
// JavaScript
let age = 15;
if (age < 18) {
  console.log("Parental consent required.");
}
// The program continues either way

# Python
age = 15
if age < 18:
    print("Parental consent required.")
# The program continues either way
```

---

## For Loops: Repeating a Known Number of Times

A **loop** repeats a block of code. The **for loop** is used when you know how many times you want to repeat.

### JavaScript

```
// JavaScript -- for loop
for (let i = 0; i < 5; i++) {
  console.log(`Count: ${i}`);
}
// Count: 0
// Count: 1
// Count: 2
// Count: 3
// Count: 4
```

The JavaScript for loop has three parts:

```
FOR LOOP ANATOMY (JAVASCRIPT)

  for (let i = 0; i < 5; i++) {
       ─────────  ─────  ───
       start      stop   step
       (init)     (test) (update)

  1. START: let i = 0     (set counter to 0)
  2. STOP:  i < 5         (keep going while true)
  3. STEP:  i++           (add 1 after each loop)
```

### Python

```
# Python -- for loop
for i in range(5):
    print(f"Count: {i}")
# Count: 0
# Count: 1
# Count: 2
# Count: 3
# Count: 4
```

Python's `range(5)` generates the numbers 0, 1, 2, 3, 4. You can also specify a start and step:

```
# range(start, stop, step)
for i in range(1, 10, 2):
    print(i)
# 1, 3, 5, 7, 9
```

### Looping Over Collections

The most common use of for loops is iterating over a list of items (we will cover lists in depth in Chapter 10):

```
// JavaScript
let fruits = ["apple", "banana", "cherry"];
for (let fruit of fruits) {
  console.log(fruit);
}
// apple
// banana
// cherry

# Python
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)
# apple
# banana
# cherry
```

This reads naturally: "for each fruit in fruits, print the fruit."

> **Try it now:** Create a file with a for loop that prints the numbers 1 to 10. Then modify it to print only the even numbers. Then modify it again to print the numbers in reverse (10 down to 1). Each modification reinforces a different aspect of loops.

---

## While Loops: Repeating Until a Condition Changes

A **while loop** repeats as long as a condition is true. Use it when you do not know in advance how many iterations you need.

```
// JavaScript
let count = 0;
while (count < 5) {
  console.log(`Count: ${count}`);
  count++;
}

# Python
count = 0
while count < 5:
    print(f"Count: {count}")
    count += 1
```

Both produce the same output as the for loop above. But while loops shine when the number of repetitions depends on something dynamic:

```
# Python -- guess the number game
import random
secret = random.randint(1, 10)
guess = 0

while guess != secret:
    guess = int(input("Guess (1-10): "))
    if guess < secret:
        print("Too low!")
    elif guess > secret:
        print("Too high!")

print(f"You got it! The number was {secret}.")
```

This loop runs an unknown number of times -- it depends on how quickly the user guesses correctly.

> **Infinite loop warning:** If the condition in a while loop never becomes false, the loop runs forever. This is called an **infinite loop**. If your program seems frozen, it is probably stuck in an infinite loop. Press **Ctrl+C** (remember from Chapter 5?) to stop it. Always make sure something inside your loop eventually makes the condition false.

### Break and Continue

Two keywords give you finer control inside loops:

**`break`** exits the loop immediately:

```
// JavaScript
for (let i = 0; i < 100; i++) {
  if (i === 5) {
    break;  // Stop the loop at 5
  }
  console.log(i);
}
// 0, 1, 2, 3, 4
```

**`continue`** skips to the next iteration:

```
// JavaScript
for (let i = 0; i < 5; i++) {
  if (i === 2) {
    continue;  // Skip 2
  }
  console.log(i);
}
// 0, 1, 3, 4
```

---

## Nested Structures

You can put if statements inside loops, loops inside if statements, and loops inside loops. This is called **nesting**.

### Decisions Inside Loops

```
// JavaScript -- print only even numbers
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(`${i} is even`);
  }
}
// 2 is even
// 4 is even
// 6 is even
// 8 is even
// 10 is even
```

### Loops Inside Loops

```
# Python -- multiplication table
for row in range(1, 4):
    for col in range(1, 4):
        result = row * col
        print(f"{row} x {col} = {result}")
    print()  # Blank line between rows

# 1 x 1 = 1
# 1 x 2 = 2
# 1 x 3 = 3
#
# 2 x 1 = 2
# 2 x 2 = 4
# 2 x 3 = 6
#
# 3 x 1 = 3
# 3 x 2 = 6
# 3 x 3 = 9
```

Nested loops can be confusing at first. The key insight: the **inner loop runs completely** for each iteration of the outer loop. In the example above, for each value of `row`, the inner loop runs through all values of `col`.

---

## Common Patterns

Certain control flow patterns appear so often that they have names. Recognizing these patterns will make you a faster programmer.

### The Counter

Count how many times something happens:

```
# Python -- count vowels in a string
word = "programming"
vowel_count = 0

for letter in word:
    if letter in "aeiou":
        vowel_count += 1

print(f"'{word}' has {vowel_count} vowels.")
# 'programming' has 3 vowels.
```

### The Accumulator

Build up a result through a loop:

```
// JavaScript -- sum all numbers in a list
let numbers = [10, 20, 30, 40, 50];
let total = 0;

for (let num of numbers) {
  total += num;  // total = total + num
}

console.log(`Sum: ${total}`);
// Sum: 150
```

### The Search

Look for something specific:

```
# Python -- find the first negative number
numbers = [5, 12, -3, 8, -7, 15]
first_negative = None

for num in numbers:
    if num < 0:
        first_negative = num
        break  # Stop once we find it

if first_negative is not None:
    print(f"First negative: {first_negative}")
else:
    print("No negative numbers found.")
# First negative: -3
```

### The Filter

Collect items that match a condition:

```
// JavaScript -- keep only passing scores
let scores = [45, 88, 72, 95, 33, 67, 80];
let passing = [];

for (let score of scores) {
  if (score >= 70) {
    passing.push(score);
  }
}

console.log("Passing scores:", passing);
// Passing scores: [88, 72, 95, 67, 80]
```

### The Transform

Change every item in a collection:

```
# Python -- convert temperatures from F to C
fahrenheit = [32, 72, 98.6, 212]
celsius = []

for temp in fahrenheit:
    converted = (temp - 32) * 5 / 9
    celsius.append(round(converted, 1))

print(celsius)
# [0.0, 22.2, 37.0, 100.0]
```

```
FIVE COMMON PATTERNS -- SUMMARY

  COUNTER:      Start at 0, add 1 each match
  ACCUMULATOR:  Start at 0, add value each step
  SEARCH:       Loop until found, then break
  FILTER:       Keep items that match condition
  TRANSFORM:    Change every item, save results
```

---

## Tracing Code Mentally

One of the most important skills a programmer develops is the ability to **read code and predict what it does** without running it. This is called **tracing**.

Here is a piece of code. Before you read the answer, try to figure out what it prints:

```
# Python
x = 1
total = 0

for i in range(4):
    total = total + x
    x = x * 2

print(total)
```

Trace it step by step:

```
TRACING THE LOOP

  Before loop: x = 1, total = 0

  i = 0:  total = 0 + 1 = 1,   x = 1 * 2 = 2
  i = 1:  total = 1 + 2 = 3,   x = 2 * 2 = 4
  i = 2:  total = 3 + 4 = 7,   x = 4 * 2 = 8
  i = 3:  total = 7 + 8 = 15,  x = 8 * 2 = 16

  Output: 15
```

Practice tracing code whenever you encounter it. This skill separates developers who understand their programs from developers who just hope their programs work.

> **When AI gives you code, trace it.** Remember the verification skill from Chapter 6? Tracing is one of the most effective ways to verify AI-generated code. If you can step through the code mentally and confirm it does what you expect, you can trust it. If you cannot trace it, you do not understand it yet.

---

## Putting It Together: FizzBuzz

**FizzBuzz** is a classic programming exercise. The rules: print numbers from 1 to 20, but print "Fizz" for multiples of 3, "Buzz" for multiples of 5, and "FizzBuzz" for multiples of both.

### JavaScript

```
// fizzbuzz.js
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
```

### Python

```
# fizzbuzz.py
for i in range(1, 21):
    if i % 3 == 0 and i % 5 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)
```

> **Try it now:** Create both files and run them. Verify that the output matches what you expect. Then modify the program: change it to go up to 100, or add a new rule (print "Jazz" for multiples of 7). The best way to learn control flow is to modify working programs and see what happens.

---

## Key Takeaways

- **Booleans are the language of decisions.** Every `if` statement evaluates a condition to `true`/`True` or `false`/`False`. Comparisons (`>`, `<`, `===`/`==`) and logical operators (`&&`/`and`, `||`/`or`) produce booleans.

- **If/else lets programs choose.** Use `if` for one condition, `else if`/`elif` for multiple, and `else` for the default. Conditions are checked top to bottom; the first match wins.

- **For loops repeat a known number of times.** JavaScript uses `for (let i = 0; i < n; i++)` or `for...of`. Python uses `for i in range(n)` or `for item in collection`.

- **While loops repeat until a condition changes.** Use them when you do not know how many iterations you need. Always ensure the condition eventually becomes false.

- **Nesting is powerful but can get complex.** Keep nesting to two or three levels. If it gets deeper, you probably need functions (Chapter 9).

- **Learn the common patterns.** Counter, accumulator, search, filter, and transform appear everywhere. Recognizing them makes coding faster.

- **Tracing code is a superpower.** Step through code mentally, tracking each variable. This builds understanding and is essential for verifying AI-generated code.

---

*Next up: Chapter 9 teaches you functions -- the most important tool for organizing code. Functions let you name a block of code and reuse it anywhere, breaking complex problems into simple, manageable pieces.*

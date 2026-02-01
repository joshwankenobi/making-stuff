# Chapter 10: Data Structures -- Organizing Information

---

> "Bad programmers worry about the code. Good programmers worry about data structures and their relationships." -- Linus Torvalds, creator of Linux and Git

---

## Key Topics

- **Arrays and lists** -- ordered collections of items
- **Array/list methods** -- the built-in operations you will use daily
- **Objects and dictionaries** -- key-value pairs for structured data
- **Nesting** -- data structures inside data structures
- **JSON** -- the universal data format of the web
- **Choosing the right structure** -- when to use what
- **Working with realistic data** -- products, users, and records
- **Intro to classes and OOP thinking** -- organizing data and behavior together

---

## Why This Chapter Matters

So far, every variable you have created holds a single value: one number, one string, one boolean. But real programs work with **collections of data**: a list of products, a user's profile with multiple fields, a shopping cart with items and quantities, an API response with nested information.

**Data structures** are containers that hold and organize multiple pieces of data. They are as fundamental to programming as functions -- if functions are how you organize your *code*, data structures are how you organize your *information*.

After this chapter, you will be able to store collections of items, look up values by name, work with nested data, and read and write JSON -- the data format that powers almost every API you will interact with in Parts IV and VI.

---

## Arrays (JavaScript) / Lists (Python)

An **array** (JavaScript) or **list** (Python) is an ordered collection of items. Each item has a position called an **index**, starting at 0.

```
// JavaScript -- arrays
let fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]);  // apple
console.log(fruits[1]);  // banana
console.log(fruits[2]);  // cherry
console.log(fruits.length);  // 3

# Python -- lists
fruits = ["apple", "banana", "cherry"]
print(fruits[0])  # apple
print(fruits[1])  # banana
print(fruits[2])  # cherry
print(len(fruits))  # 3
```

> **Why does indexing start at 0?** This confuses every beginner. The first item is at index 0, the second at index 1, and so on. It is a convention inherited from how memory works (Chapter 1) -- the index represents an offset from the starting position. You will get used to it quickly.

```
ARRAY/LIST INDEXING

  Index:    0        1        2
          +--------+--------+--------+
  Value:  | apple  | banana | cherry |
          +--------+--------+--------+

  fruits[0]  ->  "apple"
  fruits[2]  ->  "cherry"
  fruits[-1] ->  "cherry" (Python only --
                  counts from the end)
```

### Modifying Arrays/Lists

```
// JavaScript
let colors = ["red", "green", "blue"];

// Add to the end
colors.push("yellow");
// ["red", "green", "blue", "yellow"]

// Remove from the end
let last = colors.pop();
// last = "yellow", colors = ["red", "green", "blue"]

// Add to the beginning
colors.unshift("white");
// ["white", "red", "green", "blue"]

// Remove from the beginning
let first = colors.shift();
// first = "white", colors = ["red", "green", "blue"]

// Change an item by index
colors[1] = "lime";
// ["red", "lime", "blue"]
```

```
# Python
colors = ["red", "green", "blue"]

# Add to the end
colors.append("yellow")
# ["red", "green", "blue", "yellow"]

# Remove from the end
last = colors.pop()
# last = "yellow"

# Insert at a position
colors.insert(0, "white")
# ["white", "red", "green", "blue"]

# Remove by value
colors.remove("white")
# ["red", "green", "blue"]

# Change an item by index
colors[1] = "lime"
# ["red", "lime", "blue"]
```

---

## Essential Array/List Methods

Both languages come with powerful built-in methods for working with arrays and lists. These will become some of the most-used tools in your programming toolkit.

### Searching

```
// JavaScript
let numbers = [10, 20, 30, 40, 50];

numbers.includes(30);     // true
numbers.indexOf(30);      // 2  (its position)
numbers.indexOf(99);      // -1 (not found)

# Python
numbers = [10, 20, 30, 40, 50]

30 in numbers          # True
numbers.index(30)      # 2
# numbers.index(99)    # ValueError! (crashes)
```

### Sorting

```
// JavaScript
let names = ["Charlie", "Alice", "Bob"];
names.sort();
// ["Alice", "Bob", "Charlie"]

// Careful with numbers!
let nums = [10, 2, 30];
nums.sort();              // [10, 2, 30] -- wrong!
nums.sort((a, b) => a - b);  // [2, 10, 30] -- right

# Python
names = ["Charlie", "Alice", "Bob"]
names.sort()
# ["Alice", "Bob", "Charlie"]

nums = [10, 2, 30]
nums.sort()  # [2, 10, 30] -- works correctly
```

> **JavaScript sorting trap:** By default, `sort()` in JavaScript converts everything to strings and sorts alphabetically. So `[10, 2, 30]` becomes `["10", "2", "30"]`, which sorts to `["10", "2", "30"]` -- wrong! Always pass a comparison function for numbers: `sort((a, b) => a - b)`. Python sorts numbers correctly by default.

### Slicing

Both languages let you extract a portion of an array:

```
// JavaScript
let letters = ["a", "b", "c", "d", "e"];
letters.slice(1, 3);   // ["b", "c"]
letters.slice(2);      // ["c", "d", "e"]
letters.slice(-2);     // ["d", "e"]

# Python
letters = ["a", "b", "c", "d", "e"]
letters[1:3]     # ["b", "c"]
letters[2:]      # ["c", "d", "e"]
letters[-2:]     # ["d", "e"]
```

### JavaScript's Big Three: map, filter, reduce

These three methods are so important in JavaScript that they deserve special attention. They each take a **callback function** (remember Chapter 9?) and return a new array.

**map** -- transform every item:

```
// JavaScript
let prices = [10, 20, 30];
let withTax = prices.map(price => price * 1.08);
// [10.8, 21.6, 32.4]
```

**filter** -- keep items that match a condition:

```
// JavaScript
let scores = [45, 88, 72, 95, 33];
let passing = scores.filter(s => s >= 70);
// [88, 72, 95]
```

**reduce** -- combine all items into one value:

```
// JavaScript
let nums = [10, 20, 30, 40];
let sum = nums.reduce((total, n) => total + n, 0);
// 100
```

```
THE BIG THREE -- VISUAL SUMMARY

  map:    [1, 2, 3] -> (x => x * 2) -> [2, 4, 6]
          Transform every item

  filter: [1, 2, 3, 4] -> (x => x > 2) -> [3, 4]
          Keep matching items

  reduce: [1, 2, 3, 4] -> (sum, x) => sum + x -> 10
          Combine into one value
```

### Python Equivalents

Python uses **list comprehensions** for map and filter, which are more idiomatic:

```
# Python -- list comprehensions
prices = [10, 20, 30]
with_tax = [price * 1.08 for price in prices]
# [10.8, 21.6, 32.4]

scores = [45, 88, 72, 95, 33]
passing = [s for s in scores if s >= 70]
# [88, 72, 95]

nums = [10, 20, 30, 40]
total = sum(nums)  # 100 (built-in function)
```

List comprehensions are one of Python's most elegant features. The syntax reads almost like English: "give me `price * 1.08` for each `price` in `prices`."

---

## Objects (JavaScript) / Dictionaries (Python)

An array/list stores items by position (index). An **object** (JavaScript) or **dictionary** (Python) stores items by **name** (key).

```
// JavaScript -- objects
let user = {
  name: "Josh",
  age: 28,
  email: "josh@example.com",
  isActive: true
};

console.log(user.name);    // Josh
console.log(user["age"]);  // 28

# Python -- dictionaries
user = {
    "name": "Josh",
    "age": 28,
    "email": "josh@example.com",
    "is_active": True
}

print(user["name"])    # Josh
print(user.get("age"))  # 28
```

```
OBJECT/DICT STRUCTURE

  Key          Value
  ──────       ──────
  "name"   ->  "Josh"
  "age"    ->  28
  "email"  ->  "josh@example.com"
  "active" ->  True
```

### Key Differences

```
ARRAYS/LISTS vs. OBJECTS/DICTS

  Arrays/Lists:
  - Ordered (position matters)
  - Accessed by index (0, 1, 2...)
  - Best for: lists of similar items
  - Example: scores, names, products

  Objects/Dicts:
  - Key-value pairs
  - Accessed by name ("email", "age")
  - Best for: structured records
  - Example: a user, a product, a config
```

### Modifying Objects/Dicts

```
// JavaScript
let product = { name: "Laptop", price: 999 };

// Add or update a property
product.brand = "Apple";
product.price = 1099;

// Delete a property
delete product.brand;

// Check if a key exists
"name" in product;  // true

# Python
product = {"name": "Laptop", "price": 999}

# Add or update a key
product["brand"] = "Apple"
product["price"] = 1099

# Delete a key
del product["brand"]

# Check if a key exists
"name" in product  # True
```

### Iterating Over Objects/Dicts

```
// JavaScript
let scores = { math: 92, english: 88, science: 95 };

for (let subject in scores) {
  console.log(`${subject}: ${scores[subject]}`);
}
// math: 92
// english: 88
// science: 95

// Get all keys, values, or entries
Object.keys(scores);    // ["math", "english",...]
Object.values(scores);  // [92, 88, 95]
Object.entries(scores);
// [["math", 92], ["english", 88],...]

# Python
scores = {"math": 92, "english": 88, "science": 95}

for subject, score in scores.items():
    print(f"{subject}: {score}")
# math: 92
# english: 88
# science: 95

# Get all keys, values, or items
scores.keys()    # dict_keys(["math",..."science"])
scores.values()  # dict_values([92, 88, 95])
scores.items()   # dict_items([("math", 92),...])
```

---

## Nesting: Data Structures Inside Data Structures

Real-world data is rarely flat. A shopping cart is a **list of objects**. A user profile has an **object with a list** of addresses. API responses contain **nested objects within objects**.

### Array of Objects (Most Common)

```
// JavaScript -- array of product objects
let cart = [
  { name: "T-Shirt", price: 25, quantity: 2 },
  { name: "Jeans", price: 60, quantity: 1 },
  { name: "Socks", price: 8, quantity: 3 }
];

// Calculate total
let total = 0;
for (let item of cart) {
  total += item.price * item.quantity;
}
console.log(`Total: $${total}`);
// Total: $134

// Using reduce
let total2 = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);
```

```
# Python -- list of product dicts
cart = [
    {"name": "T-Shirt", "price": 25, "qty": 2},
    {"name": "Jeans", "price": 60, "qty": 1},
    {"name": "Socks", "price": 8, "qty": 3}
]

total = sum(
    item["price"] * item["qty"] for item in cart
)
print(f"Total: ${total}")
# Total: $134
```

### Objects with Nested Arrays

```
// JavaScript
let student = {
  name: "Sara",
  grades: [92, 88, 95, 78, 90],
  courses: ["Math", "English", "Science"]
};

// Access nested data
let firstGrade = student.grades[0];  // 92
let secondCourse = student.courses[1]; // "English"

// Calculate average grade
let avg = student.grades.reduce(
  (sum, g) => sum + g, 0
) / student.grades.length;
console.log(`${student.name}: ${avg}`);
// Sara: 88.6
```

### Deeply Nested Data

```
// JavaScript -- API response structure
let response = {
  status: "success",
  data: {
    user: {
      id: 42,
      name: "Josh",
      address: {
        city: "San Francisco",
        state: "CA"
      }
    }
  }
};

// Accessing deeply nested values
let city = response.data.user.address.city;
console.log(city);  // San Francisco
```

> **Navigating nested data is a core skill.** When you call APIs (Chapter 16) and work with AI responses (Part VI), the data you receive will almost always be nested objects. Practice reading nested structures from the outside in: start at the top level, then drill down one level at a time.

---

## JSON: The Universal Data Format

**JSON** (JavaScript Object Notation) is a text format for representing structured data. Despite its name, JSON is used by virtually every programming language, not just JavaScript. Every time you check the weather on your phone, scroll social media, or ask an AI a question, JSON is flowing between the app and the server behind the scenes. It is the standard format for:

- API requests and responses (Chapter 3, Chapter 16)
- Configuration files (package.json, tsconfig.json)
- Data storage and exchange
- AI API communication (Part VI)

JSON looks almost identical to JavaScript objects:

```
JSON SYNTAX

{
  "name": "Josh",
  "age": 28,
  "isActive": true,
  "hobbies": ["coding", "reading"],
  "address": {
    "city": "San Francisco",
    "state": "CA"
  }
}
```

The key rules:
- Keys must be strings in double quotes
- Values can be strings, numbers, booleans, arrays, objects, or `null`
- No trailing commas
- No comments (unlike JavaScript objects)

### Working with JSON in Code

```
// JavaScript -- JSON to object and back
let jsonString = '{"name": "Josh", "age": 28}';

// Parse: JSON string -> JavaScript object
let obj = JSON.parse(jsonString);
console.log(obj.name);  // Josh

// Stringify: JavaScript object -> JSON string
let backToJson = JSON.stringify(obj);
console.log(backToJson);
// {"name":"Josh","age":28}

// Pretty-print with indentation
let pretty = JSON.stringify(obj, null, 2);
console.log(pretty);
// {
//   "name": "Josh",
//   "age": 28
// }
```

```
# Python -- JSON to dict and back
import json

json_string = '{"name": "Josh", "age": 28}'

# Parse: JSON string -> Python dict
data = json.loads(json_string)
print(data["name"])  # Josh

# Stringify: Python dict -> JSON string
back_to_json = json.dumps(data)
print(back_to_json)
# {"name": "Josh", "age": 28}

# Pretty-print
pretty = json.dumps(data, indent=2)
print(pretty)
# {
#   "name": "Josh",
#   "age": 28
# }
```

```
JSON -- WHY IT MATTERS

  Your frontend (Ch 12-14)
       |
       |  sends/receives JSON
       v
  Your backend (Ch 16)
       |
       |  sends/receives JSON
       v
  Your database (Ch 17)
       |
       |  sends/receives JSON
       v
  AI APIs (Part VI)

  JSON is the language that different parts
  of your application use to communicate.
```

### Reading and Writing JSON Files

```
// JavaScript (Node.js)
const fs = require("fs");

// Read
let data = JSON.parse(
  fs.readFileSync("data.json", "utf-8")
);

// Write
fs.writeFileSync(
  "output.json",
  JSON.stringify(data, null, 2)
);
```

```
# Python
import json

# Read
with open("data.json", "r") as f:
    data = json.load(f)

# Write
with open("output.json", "w") as f:
    json.dump(data, f, indent=2)
```

You will use JSON files in the Milestone Project at the end of this part.

---

## Choosing the Right Structure

```
WHEN TO USE WHAT

  Use an ARRAY/LIST when:
  - You have a collection of similar items
  - Order matters
  - You need to loop through items
  - Examples: list of scores, shopping cart,
    search results, log entries

  Use an OBJECT/DICT when:
  - You have a single entity with properties
  - You look up values by name
  - Each key is unique and meaningful
  - Examples: user profile, config settings,
    API response, product details

  Use an ARRAY OF OBJECTS when:
  - You have multiple entities
  - Each entity has the same structure
  - Examples: list of users, product catalog,
    database rows, API results
```

---

## Intro to Classes and OOP Thinking

As your programs grow, you will find yourself creating many objects with the same structure -- dozens of users, hundreds of products, thousands of records. **Classes** give you a blueprint for creating objects consistently.

### JavaScript

```
// JavaScript -- class definition
class Product {
  constructor(name, price, category) {
    this.name = name;
    this.price = price;
    this.category = category;
  }

  displayInfo() {
    return `${this.name}: $${this.price}`;
  }

  applyDiscount(percent) {
    this.price -= this.price * (percent / 100);
  }
}

// Creating objects from the class
let laptop = new Product("Laptop", 999, "Electronics");
let shirt = new Product("T-Shirt", 25, "Clothing");

console.log(laptop.displayInfo());
// Laptop: $999

laptop.applyDiscount(10);
console.log(laptop.displayInfo());
// Laptop: $899.1
```

### Python

```
# Python -- class definition
class Product:
    def __init__(self, name, price, category):
        self.name = name
        self.price = price
        self.category = category

    def display_info(self):
        return f"{self.name}: ${self.price}"

    def apply_discount(self, percent):
        self.price -= self.price * (percent / 100)

# Creating objects from the class
laptop = Product("Laptop", 999, "Electronics")
shirt = Product("T-Shirt", 25, "Clothing")

print(laptop.display_info())
# Laptop: $999

laptop.apply_discount(10)
print(laptop.display_info())
# Laptop: $899.1
```

```
CLASSES -- THE MENTAL MODEL

  CLASS = Blueprint
  +----------------------------+
  |  Product                   |
  |  - name                    |
  |  - price                   |
  |  - category                |
  |  + display_info()          |
  |  + apply_discount()        |
  +----------------------------+

  OBJECTS = Things built from the blueprint
  +----------------+  +----------------+
  | laptop         |  | shirt          |
  | name: "Laptop" |  | name: "T-Shirt"|
  | price: 999     |  | price: 25      |
  +----------------+  +----------------+
```

This approach -- combining data (properties) and behavior (methods) into a single unit -- is called **Object-Oriented Programming (OOP)**. You do not need to master OOP right now. The key idea is that classes let you create consistent, reusable data structures with built-in behavior.

You will encounter classes frequently in Part IV (React components are class-like) and Part VI (AI API libraries use them).

---

## Putting It Together: A Product Inventory

```
# Python -- product inventory system
import json

class Product:
    def __init__(self, name, price, stock):
        self.name = name
        self.price = price
        self.stock = stock

    def to_dict(self):
        return {
            "name": self.name,
            "price": self.price,
            "stock": self.stock
        }

def show_inventory(products):
    """Display all products."""
    print("\n--- INVENTORY ---")
    for p in products:
        status = "In Stock" if p.stock > 0 \
            else "Out of Stock"
        print(f"  {p.name}: ${p.price} "
              f"({p.stock} units) - {status}")

def total_value(products):
    """Calculate total inventory value."""
    return sum(p.price * p.stock for p in products)

def save_to_file(products, filename):
    """Save inventory to JSON file."""
    data = [p.to_dict() for p in products]
    with open(filename, "w") as f:
        json.dump(data, f, indent=2)
    print(f"Saved to {filename}")

# Create inventory
inventory = [
    Product("Laptop", 999, 15),
    Product("Mouse", 29, 120),
    Product("Keyboard", 79, 45),
    Product("Monitor", 349, 0),
]

show_inventory(inventory)
print(f"\nTotal value: ${total_value(inventory)}")
save_to_file(inventory, "inventory.json")
```

> **Try it now:** Create and run this program. Then look at the `inventory.json` file it creates. You will see clean, formatted JSON -- the same format that APIs use. Try adding a new product, or write a function that finds all out-of-stock items.

---

## Key Takeaways

- **Arrays/lists store ordered collections.** Access items by index (starting at 0). Use `push`/`append` to add, `pop` to remove, and loops or methods like `map`/`filter` to process.

- **Objects/dicts store key-value pairs.** Access values by name. Use them for structured records with named fields -- user profiles, product details, configuration.

- **Nesting is how real data is structured.** Arrays of objects, objects with arrays, and deeply nested responses are the norm. Practice navigating nested data from the outside in.

- **JSON is the universal data format.** It looks like JavaScript objects, is used by every language, and is how your frontend, backend, database, and AI APIs communicate. Learn `JSON.parse`/`JSON.stringify` (JS) and `json.loads`/`json.dumps` (Python).

- **map, filter, and reduce (JS) and list comprehensions (Python)** are the most powerful array/list tools. They replace loops for common transformations and will become second nature.

- **Classes create blueprints for objects.** They combine data and behavior into reusable units. You will encounter them throughout the rest of the book.

- **Choose the right structure.** Arrays for ordered collections of similar items. Objects for structured records. Arrays of objects for collections of records. This choice is one of the most important decisions in programming.

---

*Next up: Chapter 11 tackles the inevitable reality of programming -- things go wrong. You will learn to read error messages, understand stack traces, use debugging tools, and develop the mindset that turns errors from frustrating roadblocks into helpful guides.*

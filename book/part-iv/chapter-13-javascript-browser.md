# Chapter 13: JavaScript in the Browser -- Making Pages Interactive

---

> "Any application that can be written in JavaScript will eventually be written in JavaScript." -- Jeff Atwood (Atwood's Law)

---

## Key Topics

- **The DOM** -- how JavaScript sees and manipulates HTML
- **Selecting elements** -- finding things on the page
- **Event listeners** -- responding to clicks, typing, and more
- **Manipulating the DOM** -- changing content, styles, and structure
- **Asynchronous JavaScript** -- promises and async/await
- **Fetching data from APIs** -- the Fetch API
- **Dynamic page updates** -- building interactive UIs without React
- **LocalStorage** -- persisting data in the browser

---

## Why This Chapter Matters

In Chapter 12, you built static pages -- they look good but do not respond to user actions. In Chapter 7, you wrote JavaScript that runs in the terminal. This chapter connects the two: **JavaScript running in the browser**, making your web pages interactive.

Every modern web page uses JavaScript to respond to clicks, validate forms, fetch data from servers, update content without reloading, and create the dynamic experiences users expect. This chapter teaches you the fundamentals of browser JavaScript before Chapter 14 introduces React, which builds on everything here.

---

## The DOM: How JavaScript Sees Your Page

The **DOM** (Document Object Model) is the browser's representation of your HTML as a tree of objects that JavaScript can read and modify.

```
THE DOM TREE

  HTML:                    DOM:
  <html>                   document
    <body>                   body
      <h1>Hello</h1>          h1 -> "Hello"
      <p>World</p>            p  -> "World"
    </body>
  </html>
```

When you change the DOM with JavaScript, the browser instantly updates what the user sees. This is how interactive web pages work.

---

## Selecting Elements

Before you can change an element, you need to select it:

```
// By ID
const title = document.getElementById("title");

// By class (returns a collection)
const cards = document
  .getElementsByClassName("card");

// By CSS selector (most flexible)
const btn = document.querySelector(".submit-btn");
const allCards = document
  .querySelectorAll(".card");
```

> **Use `querySelector` and `querySelectorAll`.** They accept any CSS selector and are the most flexible. `querySelector` returns the first match; `querySelectorAll` returns all matches.

---

## Event Listeners: Responding to Actions

**Events** are things that happen: clicks, key presses, form submissions, page loads. **Event listeners** are functions that run when an event occurs.

```
const button = document.querySelector("#myBtn");

button.addEventListener("click", function() {
  alert("Button clicked!");
});

// Arrow function version
button.addEventListener("click", () => {
  alert("Clicked!");
});
```

```
COMMON EVENTS

  "click"       Element is clicked
  "submit"      Form is submitted
  "input"       Input value changes
  "keydown"     Key is pressed
  "mouseover"   Mouse hovers over element
  "load"        Page finishes loading
  "scroll"      Page is scrolled
```

### The Event Object

Every event listener receives an **event object** with details:

```
const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
  event.preventDefault();  // Stop page reload
  const data = new FormData(form);
  console.log(data.get("email"));
});
```

`event.preventDefault()` is essential for forms -- without it, the browser reloads the page on submission.

---

## Manipulating the DOM

### Changing Content and Styles

```
const heading = document.querySelector("h1");

// Change text
heading.textContent = "New Title";

// Change HTML inside
heading.innerHTML = "New <em>Title</em>";

// Change styles
heading.style.color = "navy";
heading.style.fontSize = "2rem";

// Add/remove CSS classes (preferred)
heading.classList.add("highlighted");
heading.classList.remove("hidden");
heading.classList.toggle("active");
```

### Creating and Removing Elements

```
// Create a new element
const card = document.createElement("div");
card.className = "card";
card.textContent = "New card!";

// Add it to the page
document.querySelector(".container")
  .appendChild(card);

// Remove an element
card.remove();
```

---

## Async JavaScript: Promises and Async/Await

Many browser operations take time: fetching data from a server, reading a file, waiting for user input. JavaScript handles this with **asynchronous** code.

### The Problem

```
// This does NOT work as expected
const data = fetch("/api/users");
console.log(data);  // Promise, not the data!
```

`fetch()` returns immediately with a **Promise** -- a placeholder for a future value. The actual data arrives later.

### Async/Await (The Modern Way)

```
async function getUsers() {
  const response = await fetch("/api/users");
  const users = await response.json();
  console.log(users);
}

getUsers();
```

`async` marks a function as asynchronous. `await` pauses execution until the Promise resolves. This reads like synchronous code but handles the timing correctly.

### Error Handling with Async

```
async function getUsers() {
  try {
    const response = await fetch("/api/users");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const users = await response.json();
    return users;
  } catch (error) {
    console.error("Failed:", error.message);
    return [];
  }
}
```

---

## Fetching Data from APIs

The **Fetch API** is how you make HTTP requests from the browser. Remember the HTTP methods from Chapter 3 -- now you will use them in code.

### GET Request (Fetch Data)

```
async function loadPosts() {
  const resp = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  );
  const posts = await resp.json();

  const container = document
    .querySelector("#posts");
  posts.slice(0, 5).forEach(post => {
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.body}</p>
    `;
    container.appendChild(div);
  });
}

loadPosts();
```

### POST Request (Send Data)

```
async function createPost(title, body) {
  const resp = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, body }),
    }
  );
  const newPost = await resp.json();
  console.log("Created:", newPost);
}
```

```
FETCH + HTTP METHODS

  GET:     fetch(url)
  POST:    fetch(url, { method: "POST", ... })
  PUT:     fetch(url, { method: "PUT", ... })
  DELETE:  fetch(url, { method: "DELETE" })

  These are the same HTTP methods from
  Chapter 3, now used in your code.
```

---

## LocalStorage: Persisting Data

**LocalStorage** saves key-value pairs in the browser that persist across page reloads:

```
// Save data
localStorage.setItem("theme", "dark");
localStorage.setItem(
  "user",
  JSON.stringify({ name: "Josh", id: 42 })
);

// Retrieve data
const theme = localStorage.getItem("theme");
const user = JSON.parse(
  localStorage.getItem("user")
);

// Remove data
localStorage.removeItem("theme");
localStorage.clear();  // Remove everything
```

LocalStorage is useful for user preferences, form drafts, and small amounts of data. For larger data, you will use databases (Chapter 17).

---

## Putting It Together: Dynamic Search

```
<!-- search.html -->
<!DOCTYPE html>
<html>
<head>
  <title>User Search</title>
  <style>
    .card { padding: 1rem; margin: 0.5rem 0;
            border: 1px solid #ddd;
            border-radius: 8px; }
    input { padding: 0.5rem; width: 100%;
            font-size: 1rem;
            margin-bottom: 1rem; }
  </style>
</head>
<body>
  <h1>User Search</h1>
  <input type="text" id="search"
         placeholder="Search users...">
  <div id="results"></div>

  <script>
    let users = [];

    async function loadUsers() {
      const resp = await fetch(
        "https://jsonplaceholder"
        + ".typicode.com/users"
      );
      users = await resp.json();
      displayUsers(users);
    }

    function displayUsers(list) {
      const el = document
        .querySelector("#results");
      el.innerHTML = list.map(u => `
        <div class="card">
          <strong>${u.name}</strong>
          <br>${u.email}
          <br>${u.company.name}
        </div>
      `).join("");
    }

    document.querySelector("#search")
      .addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = users.filter(u =>
          u.name.toLowerCase().includes(query) ||
          u.email.toLowerCase().includes(query)
        );
        displayUsers(filtered);
      });

    loadUsers();
  </script>
</body>
</html>
```

> **Try it now:** Create this file and open it in your browser. Type in the search box and watch the results filter in real time. This is vanilla JavaScript doing what many people assume requires a framework.

---

## Key Takeaways

- **The DOM is how JavaScript interacts with HTML.** The browser converts your HTML into a tree of objects you can read and modify. Changes to the DOM instantly update the visible page.

- **querySelector is your go-to selector.** It accepts any CSS selector and is the most flexible way to find elements.

- **Event listeners make pages interactive.** Use `addEventListener` to respond to clicks, form submissions, input changes, and more. Always use `preventDefault()` on form submissions.

- **Async/await handles operations that take time.** Mark functions as `async`, use `await` on Promises, and wrap in try/catch for error handling. This is how you fetch data without freezing the page.

- **The Fetch API makes HTTP requests.** Use it for GET, POST, PUT, and DELETE -- the same HTTP methods from Chapter 3, now used in your code to communicate with servers and APIs.

- **LocalStorage persists small amounts of data.** Use it for user preferences and small state. For real data storage, use databases (Chapter 17).

---

*Next up: Chapter 14 introduces React -- the framework that makes building complex interactive UIs manageable. Everything you learned in this chapter is the foundation React builds upon.*

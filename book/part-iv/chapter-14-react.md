# Chapter 14: Modern Frontend Frameworks -- React

---

> "React makes it painless to create interactive UIs. Design simple views for each state in your application, and React will efficiently update and render just the right components when your data changes." -- React documentation

---

## Key Topics

- **Why frameworks exist** -- the problems they solve
- **Components** -- the building blocks of React
- **JSX** -- HTML-like syntax inside JavaScript
- **Props** -- passing data to components
- **State** -- data that changes over time
- **useState and useEffect** -- the two essential hooks
- **Forms and user input** -- handling interactions
- **Vite** -- scaffolding a modern React project
- **Thinking in components** -- the React mental model

---

## Why This Chapter Matters

In Chapter 13, you built interactive pages with vanilla JavaScript. It worked, but you may have noticed a problem: as your page gets more complex -- more elements to update, more events to handle, more data to track -- the code becomes a tangled mess of `querySelector` calls and manual DOM updates.

**React** solves this problem. Instead of manually finding and updating DOM elements, you describe what the UI should look like based on your data, and React handles the updates automatically. When data changes, React re-renders only the parts of the page that need to change.

React is the most widely used frontend framework, powering Facebook, Instagram, Netflix, Airbnb, and millions of other applications. Learning React is not just learning a library -- it is learning the way most professional web applications are built today.

---

## Setting Up with Vite

**Vite** is a modern build tool that creates React projects with zero configuration:

```
$ npm create vite@latest my-app -- --template react
$ cd my-app
$ npm install
$ npm run dev
```

Open `http://localhost:5173` in your browser. You have a running React app.

```
PROJECT STRUCTURE

  my-app/
    src/
      App.jsx        Main component
      main.jsx       Entry point
      App.css        Styles
    public/           Static files
    index.html        HTML shell
    package.json      Dependencies
    vite.config.js    Build config
```

---

## Components: The Building Blocks

A **component** is a reusable piece of UI. Every React app is a tree of components:

```
COMPONENT TREE

  <App>
    <Header />
    <Main>
      <SearchBar />
      <ProductList>
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </ProductList>
    </Main>
    <Footer />
  </App>
```

A component is just a function that returns JSX:

```
// A simple component
function Welcome() {
  return <h1>Hello, World!</h1>;
}

// Using it
function App() {
  return (
    <div>
      <Welcome />
      <p>Welcome to my app.</p>
    </div>
  );
}
```

---

## JSX: HTML Inside JavaScript

**JSX** looks like HTML but lives inside JavaScript:

```
// This is JSX
const element = (
  <div className="card">
    <h2>{product.name}</h2>
    <p>${product.price}</p>
  </div>
);
```

Key differences from HTML:
- `className` instead of `class`
- `{}` for JavaScript expressions
- Self-closing tags required: `<img />`
- `camelCase` for attributes: `onClick`, `htmlFor`

---

## Props: Passing Data Down

**Props** (properties) are how you pass data from a parent component to a child:

```
function ProductCard({ name, price, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>${price}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <ProductCard
        name="Laptop"
        price={999}
        image="/laptop.jpg"
      />
      <ProductCard
        name="Mouse"
        price={29}
        image="/mouse.jpg"
      />
    </div>
  );
}
```

Props are **read-only** -- a child component cannot modify the props it receives. Data flows one direction: parent to child.

---

## State: Data That Changes

**State** is data that can change over time. When state changes, React re-renders the component automatically.

```
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}
```

```
useState EXPLAINED

  const [count, setCount] = useState(0);
         ─────  ────────           ─
         value   setter        initial
                function        value

  - count: the current value
  - setCount: function to update it
  - useState(0): start at 0

  When you call setCount(newValue),
  React re-renders the component with
  the new value.
```

### State vs. Props

```
STATE vs. PROPS

  Props:                   State:
  - Passed from parent     - Owned by component
  - Read-only              - Can be updated
  - Configures component   - Changes over time
  - Like function args     - Like local variables
```

---

## useEffect: Side Effects

**useEffect** runs code after the component renders. Use it for: fetching data, setting up timers, updating the document title.

```
import { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      const resp = await fetch(
        "https://jsonplaceholder"
        + ".typicode.com/users"
      );
      const data = await resp.json();
      setUsers(data);
      setLoading(false);
    }
    fetchUsers();
  }, []);  // Empty array = run once on mount

  if (loading) return <p>Loading...</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

The second argument (`[]`) is the **dependency array**:
- `[]` -- run once when component mounts
- `[count]` -- run when `count` changes
- No array -- run after every render (rarely wanted)

---

## Forms and User Input

```
import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([...todos, input.trim()]);
    setInput("");
  }

  function removeTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>Todo List</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(
            e.target.value
          )}
          placeholder="Add a todo..."
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((todo, i) => (
          <li key={i}> {/* Index as key works here; use unique IDs for dynamic lists */}
            {todo}
            <button onClick={() => removeTodo(i)}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

This pattern -- **controlled components** -- is how React handles forms. The input value is stored in state, and every keystroke updates the state, which updates the input.

---

## Thinking in Components

The React mental model:

```
THINKING IN REACT

  1. Break the UI into a component tree
  2. Build a static version first (no state)
  3. Identify what data changes (= state)
  4. Decide where state lives
  5. Add interactivity (events + state)
```

> **When building a new feature:** Start by sketching the component tree on paper. Which pieces are reusable? Where does data come from? Where does state live? This planning step saves hours of refactoring later.

---

## Beyond React: The Framework Landscape

React is the most popular but not the only option:

```
FRAMEWORK COMPARISON

  React (Meta):      Component model, huge
                     ecosystem, most jobs
  Vue (community):   Gentler learning curve,
                     excellent docs
  Svelte:            Compiles away framework,
                     smallest bundle size
  Next.js:           React + server rendering,
                     full-stack framework
  Angular (Google):  Enterprise-focused,
                     opinionated, TypeScript
```

The concepts you learn with React -- components, state, props, lifecycle -- transfer directly to every other framework.

---

## Key Takeaways

- **React is built on components.** Each component is a function that returns JSX. Components compose into trees that form your entire UI.

- **Props pass data down, state manages data that changes.** Props are read-only configuration; state is mutable data owned by the component.

- **useState manages state, useEffect handles side effects.** These two hooks cover 90% of what you need. When state changes, React re-renders automatically.

- **Controlled components handle forms.** Store input values in state, update state on every keystroke, and read state on submission.

- **Think in components first.** Break your UI into a tree, identify state, decide where it lives, then build. This planning approach prevents messy code.

- **React concepts transfer everywhere.** Vue, Svelte, Angular, and Next.js all share the same mental model. Learning React teaches you modern frontend development.

---

*Next up: Chapter 15 covers the design principles that make your applications usable and professional -- visual hierarchy, accessibility, and the tools that help developers create great interfaces.*

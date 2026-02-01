# Chapter 21: Testing -- Building Confidence in Your Code

---

> "Tests are stories we tell the next developer about how the code should behave." -- Gerard Meszaros

---

## Key Topics

- **Why testing matters** -- confidence, speed, documentation
- **The testing pyramid** -- unit, integration, end-to-end
- **Vitest (JavaScript) and pytest (Python)** -- testing frameworks
- **Writing your first tests** -- the AAA pattern
- **Testing React components** -- React Testing Library
- **Mocking** -- isolating what you are testing
- **TDD as a thinking tool** -- test-driven development
- **Using AI to generate test cases** -- a perfect AI use case

---

## Why This Chapter Matters

Without tests, every change to your code is a gamble. Did that refactor break something? Does the new feature work with edge cases? Will the API handle empty inputs? You find out when users report bugs -- the worst time to discover problems.

**Tests are automated checks** that run your code with specific inputs and verify the outputs. They catch bugs before users do, give you confidence to refactor, and serve as living documentation of how your code should behave.

---

## The Testing Pyramid

```
THE TESTING PYRAMID

          /\
         /  \
        / E2E \        Few, slow, expensive
       / tests \       (full browser tests)
      /──────────\
     / Integration \   Some, medium speed
    /    tests      \  (API, database)
   /──────────────────\
  /    Unit tests      \  Many, fast, cheap
 /______________________\ (individual functions)
```

- **Unit tests:** Test individual functions. Fast, many of them.
- **Integration tests:** Test components working together. API routes with databases.
- **E2E tests:** Test the full application from a user's perspective. Slow, fewer of them.

---

## Writing Unit Tests

### JavaScript with Vitest

```
$ npm install -D vitest
```

```
// math.js
export function add(a, b) {
  return a + b;
}

export function calculateTip(bill, percent) {
  if (bill < 0) throw new Error("Invalid bill");
  return bill * (percent / 100);
}
```

```
// math.test.js
import { describe, it, expect } from "vitest";
import { add, calculateTip } from "./math.js";

describe("add", () => {
  it("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("handles negative numbers", () => {
    expect(add(-1, 1)).toBe(0);
  });

  it("handles zero", () => {
    expect(add(0, 0)).toBe(0);
  });
});

describe("calculateTip", () => {
  it("calculates 20% tip", () => {
    expect(calculateTip(100, 20)).toBe(20);
  });

  it("throws on negative bill", () => {
    expect(() => calculateTip(-10, 20))
      .toThrow("Invalid bill");
  });
});
```

Run: `npx vitest`

### Python with pytest

```
$ pip install pytest
```

```
# math_utils.py
def add(a, b):
    return a + b

def calculate_tip(bill, percent):
    if bill < 0:
        raise ValueError("Invalid bill")
    return bill * (percent / 100)
```

```
# test_math_utils.py
import pytest
from math_utils import add, calculate_tip

def test_add_positive():
    assert add(2, 3) == 5

def test_add_negative():
    assert add(-1, 1) == 0

def test_calculate_tip():
    assert calculate_tip(100, 20) == 20

def test_calculate_tip_negative_bill():
    with pytest.raises(ValueError):
        calculate_tip(-10, 20)
```

Run: `pytest`

### The AAA Pattern

```
THE AAA PATTERN

  ARRANGE: Set up the test data
  ACT:     Call the function being tested
  ASSERT:  Check the result

  it("calculates total with tax", () => {
    // Arrange
    const items = [
      { price: 10, qty: 2 },
      { price: 5, qty: 3 },
    ];
    const taxRate = 0.08;

    // Act
    const result = calculateTotal(items, taxRate);

    // Assert
    expect(result).toBe(37.80);
  });
```

---

## Testing React Components

**React Testing Library** tests components from the user's perspective:

```
// Counter.test.jsx
import { render, screen, fireEvent }
  from "@testing-library/react";
import Counter from "./Counter";

it("increments counter on click", () => {
  render(<Counter />);

  const button = screen.getByText("Increment");
  const count = screen.getByText("Count: 0");

  fireEvent.click(button);

  expect(
    screen.getByText("Count: 1")
  ).toBeInTheDocument();
});
```

Test what the user sees and does, not implementation details.

---

## Mocking

**Mocking** replaces real dependencies with controlled substitutes:

```
// Testing an API call without hitting the server
import { vi } from "vitest";

vi.mock("./api", () => ({
  fetchUsers: vi.fn(() =>
    Promise.resolve([
      { id: 1, name: "Josh" }
    ])
  ),
}));

it("displays users from API", async () => {
  render(<UserList />);
  const user = await screen.findByText("Josh");
  expect(user).toBeInTheDocument();
});
```

---

## Using AI to Generate Tests

Testing is one of the best use cases for AI assistance:

```
AI PROMPT FOR TESTS

  "Here is my function:
  [paste function]

  Write comprehensive unit tests including:
  - Happy path (normal inputs)
  - Edge cases (empty, null, zero)
  - Error cases (invalid input)
  - Boundary values (limits)
  Use Vitest with describe/it blocks."
```

AI is excellent at generating test cases because it can systematically identify edge cases you might miss.

---

## Key Takeaways

- **Tests catch bugs before users do.** They give you confidence to change code without fear of breaking things.

- **Follow the testing pyramid.** Many unit tests, some integration tests, few E2E tests. Start with unit tests.

- **Use the AAA pattern.** Arrange (setup), Act (call), Assert (verify). This structure keeps tests readable.

- **Test behavior, not implementation.** Test what functions return, not how they work internally.

- **AI is excellent at generating tests.** Paste your function, ask for comprehensive tests. This is one of the highest-value AI workflows.

---

*Next up: Chapter 22 covers code quality -- the practices that make your code readable, maintainable, and professional.*

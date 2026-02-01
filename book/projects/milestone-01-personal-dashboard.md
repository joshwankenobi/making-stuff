# Milestone Project 1: Personal Dashboard (CLI App)

---

> "The best way to learn is to build something you actually want to use." -- Every experienced developer, eventually

---

## What You Will Build

A **terminal-based personal dashboard** that displays:
1. Current weather for your city (from a real API)
2. A motivational quote (from a real API)
3. A local todo list that you can add to and remove from

When you run it, you will see something like:

```
========================================
  PERSONAL DASHBOARD
  Monday, January 20, 2025
========================================

  WEATHER (San Francisco):
  72F / Partly Cloudy
  High: 75F  Low: 58F

  QUOTE OF THE DAY:
  "The only way to do great work is to
   love what you do." -- Steve Jobs

  TODO LIST (3 items):
  [1] Finish Chapter 11 exercises
  [2] Buy groceries
  [3] Call dentist

========================================
  [a] Add todo  [r] Remove todo
  [q] Quit
========================================
```

This project uses **every skill from Part III**: variables, control flow, functions, data structures, JSON, error handling, and file I/O. It also makes HTTP requests to real APIs -- your first taste of the client-server model from Chapter 3 in action.

---

## Skills Practiced

```
SKILLS MAP

  Chapter 7:  Variables, data types, strings
  Chapter 8:  If/else (menu), loops (display)
  Chapter 9:  Functions (modular design)
  Chapter 10: Arrays, objects, JSON files
  Chapter 11: Try/except, error handling
  New:        HTTP requests, API keys, dates
```

---

## Setup

Create the project structure:

```
$ mkdir -p personal-dashboard
$ cd personal-dashboard
$ touch dashboard.py
$ touch todos.json
```

We will build this in Python because its `input()` function makes interactive terminal programs straightforward. Initialize `todos.json` with an empty list:

```
[]
```

### API Keys

You will need a free API key from **OpenWeatherMap**:

1. Go to https://openweathermap.org/api
2. Sign up for a free account
3. Copy your API key from the dashboard

Store it as an environment variable (Chapter 4):

```
$ export WEATHER_API_KEY="your_key_here"
```

> **Note:** This sets the variable for your current terminal session only. To make it permanent, add the `export` line to your `~/.zshrc` (macOS) or `~/.bashrc` (Linux) file and restart your terminal.

For the quote API, we will use a free one that requires no key.

---

## Building Step by Step

### Step 1: The Todo List (JSON File I/O)

Start with the simplest feature -- loading and saving todos:

```
# dashboard.py -- Step 1: Todo management
import json

TODO_FILE = "todos.json"

def load_todos():
    """Load todos from JSON file."""
    try:
        with open(TODO_FILE, "r") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return []

def save_todos(todos):
    """Save todos to JSON file."""
    with open(TODO_FILE, "w") as f:
        json.dump(todos, f, indent=2)

def add_todo(todos):
    """Add a new todo item."""
    task = input("Enter new todo: ")
    if task.strip():
        todos.append(task.strip())
        save_todos(todos)
        print(f"Added: {task.strip()}")
    else:
        print("Empty todo -- not added.")

def remove_todo(todos):
    """Remove a todo by number."""
    if not todos:
        print("No todos to remove.")
        return
    num = input("Enter todo number to remove: ")
    try:
        index = int(num) - 1
        if 0 <= index < len(todos):
            removed = todos.pop(index)
            save_todos(todos)
            print(f"Removed: {removed}")
        else:
            print("Invalid number.")
    except ValueError:
        print("Please enter a number.")

def display_todos(todos):
    """Display the todo list."""
    if not todos:
        print("  No todos yet. Add one!")
        return
    for i, todo in enumerate(todos, 1):
        print(f"  [{i}] {todo}")
```

### Step 2: Weather from API

```
# Add to dashboard.py -- Step 2: Weather
import os
import urllib.request
import urllib.error

def get_weather(city="San Francisco"):
    """Fetch weather from OpenWeatherMap API."""
    api_key = os.environ.get("WEATHER_API_KEY")
    if not api_key:
        return {
            "error": "No API key. Set "
            "WEATHER_API_KEY environment variable."
        }

    base = "https://api.openweathermap.org"
    path = "/data/2.5/weather"
    query = (f"?q={city}&appid={api_key}"
             f"&units=imperial")
    url = f"{base}{path}{query}"

    try:
        with urllib.request.urlopen(url) as resp:
            data = json.loads(resp.read())
        return {
            "temp": round(data["main"]["temp"]),
            "desc": data["weather"][0]["description"]
                .title(),
            "high": round(data["main"]["temp_max"]),
            "low": round(data["main"]["temp_min"]),
            "city": data["name"],
        }
    except urllib.error.URLError:
        return {"error": "Could not connect."}
    except (KeyError, json.JSONDecodeError):
        return {"error": "Unexpected API response."}

def display_weather(weather):
    """Display weather information."""
    if "error" in weather:
        print(f"  Weather: {weather['error']}")
        return
    print(f"  WEATHER ({weather['city']}):")
    print(f"  {weather['temp']}F / "
          f"{weather['desc']}")
    print(f"  High: {weather['high']}F  "
          f"Low: {weather['low']}F")
```

### Step 3: Quote from API

```
# Add to dashboard.py -- Step 3: Quote
def get_quote():
    """Fetch a random quote."""
    url = "https://api.quotable.io/random"
    try:
        with urllib.request.urlopen(url) as resp:
            data = json.loads(resp.read())
        return {
            "text": data["content"],
            "author": data["author"],
        }
    except Exception:
        return {
            "text": "The best time to start "
            "was yesterday. The second best "
            "time is now.",
            "author": "Unknown",
        }

def display_quote(quote):
    """Display the quote."""
    print(f'  "{quote["text"]}"')
    print(f'  -- {quote["author"]}')
```

### Step 4: Main Dashboard

```
# Add to dashboard.py -- Step 4: Main loop
from datetime import datetime

def display_header():
    """Display the dashboard header."""
    now = datetime.now()
    date_str = now.strftime("%A, %B %d, %Y")
    print("\n" + "=" * 42)
    print("  PERSONAL DASHBOARD")
    print(f"  {date_str}")
    print("=" * 42)

def display_menu():
    """Display the menu options."""
    print("\n" + "=" * 42)
    print("  [a] Add todo  [r] Remove todo")
    print("  [w] Refresh weather  [q] Quit")
    print("=" * 42)

def main():
    """Main dashboard loop."""
    todos = load_todos()
    weather = get_weather()
    quote = get_quote()

    while True:
        display_header()
        print()
        display_weather(weather)
        print()
        print("  QUOTE OF THE DAY:")
        display_quote(quote)
        print()
        print(f"  TODO LIST ({len(todos)} items):")
        display_todos(todos)
        display_menu()

        choice = input("\n  Choice: ").lower()

        if choice == "a":
            add_todo(todos)
        elif choice == "r":
            remove_todo(todos)
        elif choice == "w":
            weather = get_weather()
            print("  Weather refreshed.")
        elif choice == "q":
            print("  Goodbye!")
            break
        else:
            print("  Invalid choice.")

if __name__ == "__main__":
    main()
```

---

## Running Your Dashboard

```
$ python3 dashboard.py
```

---

## What You Just Accomplished

Look at what this program does:

- **Makes HTTP requests** to external APIs (the same pattern you will use in Part IV and Part VI)
- **Parses JSON** from API responses and local files
- **Handles errors** gracefully (missing API keys, network failures, invalid input)
- **Reads and writes files** (persistent todo storage)
- **Uses functions** for modularity (each feature is isolated)
- **Implements a main loop** with user interaction

This is not a toy. This is a real application with real API calls, real data persistence, and real error handling. You built it with the skills from five chapters.

---

## Stretch Goals

If you want to push further (use your AI assistant to help):

1. **Add a city setting** that saves to a config JSON file
2. **Color the output** using ANSI escape codes
3. **Add a Pomodoro timer** that counts down 25 minutes
4. **Fetch news headlines** from a news API
5. **Add due dates** to todos and highlight overdue items

---

*You are now a programmer who has built a real application. Part IV takes you from the terminal to the web -- HTML, CSS, JavaScript in the browser, React, backend APIs, databases, and authentication. The scale changes, but the fundamentals you just practiced are exactly the same.*

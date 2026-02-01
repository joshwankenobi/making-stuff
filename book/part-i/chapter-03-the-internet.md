# Chapter 3: The Internet, Networks, and How the Web Works

---

> "The internet is not something that you just dump something on. It's not a big truck. It's a series of tubes." -- Senator Ted Stevens, 2006 (widely mocked for oversimplifying, but the core idea -- that the internet is physical infrastructure, not abstract magic -- is actually correct)

---

## Key Topics

- **What a network is** -- computers talking to each other
- **The internet vs. the web** -- they are not the same thing
- **IP addresses and DNS** -- the address system of the internet
- **Packets and TCP** -- how data actually travels across the network
- **What happens when you type a URL** -- the full journey of a web request
- **HTTP: the language of the web** -- requests, responses, and status codes
- **The client-server model** -- the architecture behind almost everything you will build
- **APIs** -- how programs talk to each other
- **Cloud computing** -- "other people's computers" and why it matters

---

## Why This Chapter Matters

In Chapter 1, you learned how a single computer works. In Chapter 2, you learned how the operating system manages that computer's resources. But the software you are going to build will almost certainly not live on a single machine. It will talk to other machines -- fetching data from servers, sending messages across the world, loading content from cloud services.

The internet is the infrastructure that makes all of that possible. And understanding how it works -- even at a high level -- is essential for every modern developer.

This chapter will give you a clear mental model of how data gets from point A to point B across the internet. By the end, when someone says "the client sends an HTTP GET request to the server's REST API," you will know exactly what that means.

---

## What Is a Network?

A network is simply two or more computers connected so they can share data. That is it. When you connect your laptop to your home Wi-Fi, your laptop is on a network with your router (and any other devices connected to it -- phones, smart TVs, tablets).

```
A SIMPLE HOME NETWORK

  +----------+     +----------+     +----------+
  |  Laptop  |     |  Phone   |     | Smart TV |
  +----+-----+     +----+-----+     +----+-----+
       |                |                |
       |     Wi-Fi      |     Wi-Fi      |
       +-------+--------+--------+-------+
               |                 |
          +----+----+            |
          | Router  +------------+
          +----+----+
               |
               | (to the internet)
               v
```

Your home network is a **local area network (LAN)** -- a small network in one location. The **internet** is what happens when you connect millions of these local networks together into one enormous global network.

The internet is not one thing owned by one company. It is a network of networks -- millions of them, operated by internet service providers, universities, corporations, and governments, all agreeing to pass data between each other using a shared set of rules.

---

## The Internet vs. the Web

People use "the internet" and "the web" interchangeably. They are not the same thing.

**The internet** is the physical and logical infrastructure: the cables, routers, satellites, and protocols that allow computers worldwide to send data to each other. The internet has existed since the late 1960s (as ARPANET).

**The World Wide Web** is one *application* that runs on the internet. It is the system of websites, web pages, hyperlinks, and browsers that Tim Berners-Lee invented in 1989. The web uses the internet to deliver content, but the internet carries many other things too: email, file transfers, video calls, online gaming, streaming music.

```
THE INTERNET vs. THE WEB

  +-------------------------------------------------------+
  |                    THE INTERNET                         |
  |             (the infrastructure)                        |
  |                                                         |
  |  +-------------+  +-------+  +---------+  +----------+ |
  |  | World Wide  |  | Email |  | Video   |  | File     | |
  |  | Web (HTTP)  |  | (SMTP)|  | Calls   |  | Transfer | |
  |  |             |  |       |  | (WebRTC)|  | (FTP)    | |
  |  +-------------+  +-------+  +---------+  +----------+ |
  |                                                         |
  |  All of these RIDE ON the internet.                     |
  |  The web is just one of many services.                  |
  +-------------------------------------------------------+
```

For this book, we will focus primarily on the web because that is where most modern software lives. But know that the internet is the bigger picture.

---

## IP Addresses: Every Device Gets a Number

For computers to send data to each other, they need addresses -- just like houses need street addresses for mail delivery.

Every device connected to the internet gets an **IP address** (Internet Protocol address). It is a unique number that identifies that device on the network.

An IP address looks like this:

```
  IPv4:  192.168.1.42
         (four numbers, each 0-255)

  IPv6:  2001:0db8:85a3:0000:
         0000:8a2e:0370:7334
         (longer, newer format)
```

**IPv4** (version 4) has been the standard for decades. It uses four numbers separated by dots, allowing roughly 4.3 billion unique addresses. That seemed like plenty in the 1980s, but with billions of devices online today, we have run out. **IPv6** was created to solve this -- it uses a much longer format that allows for a practically unlimited number of addresses.

You do not need to memorize the format. The key concept is: **every device on the internet has a numerical address, and data is routed between addresses.**

There are two types of IP addresses you will encounter:

- **Public IP:** Your address on the internet. Assigned by your internet service provider. This is how servers on the internet can send data back to you.
- **Private IP:** Your address on your local network. Addresses like `192.168.x.x` or `10.0.x.x` are private -- they only work within your home or office network.

```
HOW YOUR DEVICES CONNECT TO THE INTERNET

  Your Local Network                    The Internet
  (private IPs)                         (public IPs)

  Laptop: 192.168.1.10  ---+
                            |
  Phone:  192.168.1.11  ---+--> Router ----> ISP ----> Internet
                            |   (NAT)    (assigns
  Tablet: 192.168.1.12  ---+   translates  your public IP:
                                private to  98.45.123.7)
                                public
```

Your router performs **Network Address Translation (NAT)** -- it translates your devices' private addresses into your single public address when data goes out, and reverses the process when data comes back. This is why all the devices in your house can share one internet connection.

---

## Packets: How Data Actually Travels

When you send a file or load a web page, the data does not travel as one big chunk. It gets broken into small pieces called **packets** -- typically around 1,500 bytes each.

```
SENDING A PHOTO ACROSS THE INTERNET

  Original photo: 2 MB (2,000,000 bytes)
                |
                v
  Broken into ~1,300 packets
  Each packet contains:
    +---------------------------------------------+
    | Source IP | Destination IP | Sequence # | Data |
    +---------------------------------------------+
                |
                v
  Packets travel independently across the network
  (may take different routes!)
                |
                v
  Reassembled in correct order at the destination
```

Why packets? Because the internet is a shared network. If one person's large file transfer could monopolize a connection, everyone else would have to wait. By breaking data into small packets, many conversations can share the same wires simultaneously -- your video call, your neighbor's file download, and a server's response to a web request all interleave their packets on the same network.

**TCP (Transmission Control Protocol)** is the set of rules that ensures all packets arrive, in the right order, and without errors. If a packet gets lost, TCP automatically requests it again. This is why the web feels reliable even though the underlying network is inherently messy.

You will not work with packets directly, but understanding that data travels in small pieces explains several things you will encounter:
- Why large downloads show a progress bar (packets arriving over time)
- Why a slow connection makes video calls choppy (packets arriving late or out of order)
- Why "latency" and "bandwidth" are different things (latency is how fast a single packet arrives; bandwidth is how many packets can travel at once)

---

## DNS: The Internet's Phone Book

IP addresses are fine for computers, but humans are terrible at remembering long numbers. You do not type `142.250.80.46` into your browser -- you type `google.com`.

The **Domain Name System (DNS)** is the service that translates human-readable names (like `google.com`) into IP addresses (like `142.250.80.46`). It works like a phone book: you look up a name, and it gives you the number.

```
DNS LOOKUP (simplified)

  You type: google.com
       |
       v
  +-----------+                    +-----------+
  |   Your    | --- "What IP is -> |   DNS     |
  | Computer  |    google.com?"    |  Server   |
  |           | <- "142.250.80.46" |           |
  +-----------+                    +-----------+
       |
       v
  Now your computer connects to
  142.250.80.46
```

In reality, DNS is a hierarchical system with multiple layers of servers, caching at each level to speed things up. But the mental model above is what matters: **DNS turns names into numbers.**

> **You can see DNS in action:** If a website ever takes a beat to load the first time but loads instantly on your second visit, that is often because your computer cached the DNS lookup. It remembered the IP address from the first visit, so it did not need to ask the DNS server again.

When you register a domain name for a website (like `myapp.com`), you are essentially adding an entry to this global phone book that says "when someone asks for myapp.com, send them to this IP address." We will cover this in detail when we deploy applications in Chapter 20.

---

## What Happens When You Type a URL

This is the moment where everything connects. Let us trace the full journey of what happens when you type `https://www.example.com/about` into your browser and press Enter.

In short: your browser looks up the server's address, opens a connection, asks for a page, and the server sends it back. That is the whole pattern. Here is the detailed version:

```
THE LIFE OF A WEB REQUEST

  Step 1: URL PARSING
  +--------------------------------------------------+
  | Browser breaks down the URL:                      |
  |                                                   |
  |   https://www.example.com/about                   |
  |   |____| |_______________||_____|                 |
  |   protocol    domain       path                   |
  |                                                   |
  |   protocol: HTTPS (secure web communication)      |
  |   domain:   www.example.com (who to talk to)      |
  |   path:     /about (what to ask for)              |
  +--------------------+-----------------------------+
                       |
  Step 2: DNS LOOKUP
  +--------------------v-----------------------------+
  | Browser asks DNS: "What IP is www.example.com?"   |
  | DNS responds: "93.184.216.34"                     |
  +--------------------+-----------------------------+
                       |
  Step 3: TCP CONNECTION
  +--------------------v-----------------------------+
  | Browser opens a connection to 93.184.216.34       |
  | Uses TCP (Transmission Control Protocol) to       |
  | ensure reliable delivery                          |
  | For HTTPS, also does a TLS handshake (encryption) |
  +--------------------+-----------------------------+
                       |
  Step 4: HTTP REQUEST
  +--------------------v-----------------------------+
  | Browser sends an HTTP request:                    |
  |                                                   |
  |   GET /about HTTP/1.1                             |
  |   Host: www.example.com                           |
  |   Accept: text/html                               |
  |                                                   |
  | "I want the /about page, please."                 |
  +--------------------+-----------------------------+
                       |
  Step 5: SERVER PROCESSING
  +--------------------v-----------------------------+
  | The server at 93.184.216.34 receives the request  |
  | It finds the /about page                          |
  | It builds the HTML response                       |
  +--------------------+-----------------------------+
                       |
  Step 6: HTTP RESPONSE
  +--------------------v-----------------------------+
  | Server sends back:                                |
  |                                                   |
  |   HTTP/1.1 200 OK                                 |
  |   Content-Type: text/html                         |
  |                                                   |
  |   <html>                                          |
  |     <head><title>About Us</title></head>          |
  |     <body><h1>About Us</h1>...</body>             |
  |   </html>                                         |
  +--------------------+-----------------------------+
                       |
  Step 7: BROWSER RENDERING
  +--------------------v-----------------------------+
  | Browser receives the HTML                         |
  | Parses it, loads any CSS and images               |
  | Renders the visual page you see                   |
  +--------------------------------------------------+
```

Seven steps, happening in milliseconds. This cycle -- request and response -- is the fundamental pattern of the web. Every website, every web app, every API call follows this basic flow.

---

## HTTP: The Language of the Web

**HTTP** (HyperText Transfer Protocol) is the language that browsers and servers use to communicate. It is a simple, text-based protocol built on a request-response model: the client sends a request, and the server sends a response.

### HTTP Requests

Every HTTP request has a **method** that describes what the client wants to do:

```
THE MAIN HTTP METHODS

  +--------+------------------------------------------+
  | Method | What it means                            |
  +--------+------------------------------------------+
  | GET    | "Give me this resource"                  |
  |        | (loading a page, fetching data)          |
  +--------+------------------------------------------+
  | POST   | "Here's some new data, process it"       |
  |        | (submitting a form, creating a record)   |
  +--------+------------------------------------------+
  | PUT    | "Replace this resource with new data"     |
  |        | (updating a user profile)                |
  +--------+------------------------------------------+
  | DELETE | "Remove this resource"                    |
  |        | (deleting a comment, removing a file)    |
  +--------+------------------------------------------+
```

When you load a web page, your browser sends a **GET** request. When you submit a form (like a login or signup), your browser sends a **POST** request with the form data included.

### HTTP Responses and Status Codes

Every HTTP response includes a **status code** -- a three-digit number that tells the client what happened:

```
HTTP STATUS CODES -- THE ONES YOU'LL SEE MOST

  +------+--------------------------------------------------+
  | Code | Meaning                                          |
  +------+--------------------------------------------------+
  | 200  | OK -- everything worked, here's your data        |
  | 201  | Created -- your new resource was created          |
  | 301  | Moved Permanently -- go to this new URL instead  |
  | 400  | Bad Request -- you sent something I can't parse  |
  | 401  | Unauthorized -- you need to log in               |
  | 403  | Forbidden -- you're logged in but can't do this  |
  | 404  | Not Found -- there's nothing at this URL         |
  | 500  | Internal Server Error -- something broke on my   |
  |      |   end (the server's fault)                       |
  +------+--------------------------------------------------+

  General pattern:
    2xx = Success
    3xx = Redirect (go somewhere else)
    4xx = Client error (you messed up)
    5xx = Server error (I messed up)
```

You have definitely seen `404 Not Found` -- it means the URL you requested does not exist on the server. The `500 Internal Server Error` is the one you will learn to dread as a developer: it means something went wrong in your code on the server side.

### HTTPS: The Secure Version

You may have noticed that modern URLs start with `https://` rather than `http://`. The "S" stands for "Secure." HTTPS encrypts the data traveling between the browser and the server so that no one in between (like someone on the same Wi-Fi network) can read it.

```
HTTP vs HTTPS

  HTTP (not secure):
  Browser ----[ readable data ]----> Server
         <----[ readable data ]-----
  Anyone who intercepts this can read it.

  HTTPS (secure):
  Browser ----[ encrypted gibberish ]----> Server
         <----[ encrypted gibberish ]-----
  Only the browser and server can decrypt it.
```

HTTPS is now the standard. Most browsers show a warning if you visit a non-HTTPS site. When you deploy your own applications, you will set up HTTPS -- and we will cover how in Chapter 20.

---

## The Client-Server Model

The web is built on a simple architectural pattern: **clients** make requests, and **servers** respond to them.

```
THE CLIENT-SERVER MODEL

  +----------+         REQUEST          +----------+
  |          | -----------------------> |          |
  |  CLIENT  |  "Give me the homepage" |  SERVER  |
  |          |                          |          |
  | (browser,| <----------------------- | (a       |
  |  app,    |         RESPONSE         |  computer|
  |  or your |  "Here's the HTML"      |  running |
  |  code)   |                          |  your    |
  +----------+                          |  code)   |
                                        +----------+
```

**A client** is any program that initiates a request. Your web browser is a client. A mobile app is a client. A Python script that fetches data from an API is a client. When you build a React frontend in Chapter 14, you are building a client.

**A server** is any program that waits for requests and responds to them. It "serves" data to clients. When you build a backend with Node.js in Chapter 16, you are building a server.

The same physical computer can be both a client and a server. Your laptop is a client when it requests a web page and could be a server if you ran server software on it. "Client" and "server" are roles, not types of hardware.

### Frontend vs. Backend

This client-server split maps directly to two major areas of software development:

```
FRONTEND vs BACKEND

  +---------------------------+     +---------------------------+
  |        FRONTEND           |     |         BACKEND           |
  |       (Client-side)       |     |       (Server-side)       |
  +---------------------------+     +---------------------------+
  |                           |     |                           |
  | What the user sees and    |     | What happens behind the   |
  | interacts with.           |     | scenes.                   |
  |                           |     |                           |
  | - HTML (structure)        |     | - Server logic            |
  | - CSS (appearance)        |     | - Database operations     |
  | - JavaScript (behavior)   |     | - Authentication          |
  | - React, Vue, etc.        |     | - API endpoints           |
  |                           |     | - File processing         |
  | Runs IN the browser       |     | Runs ON the server        |
  | on the user's device.     |     | (a remote computer).      |
  +---------------------------+     +---------------------------+
            |                                  |
            +------- communicate via ----------+
                     HTTP / HTTPS
```

**Frontend** code runs in the user's browser -- it is the interface they see and interact with. **Backend** code runs on a server somewhere -- it handles data storage, business logic, authentication, and anything you do not want the user to see or tamper with.

When you visit a social media site:
- The **frontend** displays the feed, handles you scrolling, shows animations, and manages the compose box
- The **backend** fetches posts from a database, checks whether you are logged in, processes your new post, and decides what to show in your feed

Most modern applications have both a frontend and a backend. In this book, you will learn to build both.

---

## APIs: How Programs Talk to Each Other

**API** stands for **Application Programming Interface**. It is one of the most important concepts in modern software, and despite the jargon, it is a simple idea.

An API is a **contract** that describes how one piece of software can communicate with another. It says: "If you send me a request in this specific format, I will send you a response in this specific format."

### The Restaurant Analogy

Think of a restaurant. You (the client) do not walk into the kitchen and cook your own food. Instead, you use the **menu** -- it tells you what is available and how to order it. You tell the waiter what you want, and the kitchen prepares it and sends it back.

```
THE API IS THE MENU

  +--------+     order     +--------+     prepare     +---------+
  |  You   | ----------->  | Waiter | ------------->  | Kitchen |
  | (client)|              |  (API) |                 | (server)|
  |        | <-----------  |        | <-------------  |         |
  +--------+   your food   +--------+    the dish     +---------+

  You don't need to know HOW the kitchen works.
  You just need to know what's on the menu (the API).
```

In the web world, APIs usually follow a pattern called **REST** (Representational State Transfer). A REST API uses standard HTTP methods (GET, POST, PUT, DELETE) with URLs that represent resources:

```
EXAMPLE REST API FOR A BOOKSTORE

  GET    /api/books          -> Get a list of all books
  GET    /api/books/42       -> Get the details of book #42
  POST   /api/books          -> Add a new book
  PUT    /api/books/42       -> Update book #42
  DELETE /api/books/42       -> Delete book #42

  Each URL represents a "resource" (a book, or the collection of books).
  The HTTP method says what you want to do with that resource.
```

APIs are everywhere:
- When your weather app shows the forecast, it is calling a weather API
- When you sign in with Google on a third-party site, that site is using Google's authentication API
- When an AI chatbot generates a response, the application is calling an AI model's API

In the Milestone Project after Chapter 11, you will call your first APIs. In Chapter 16, you will build your own. And in Part VI, you will call AI APIs -- like Claude and OpenAI -- to add intelligence to your applications. The pattern is exactly the same: send a request, get a response. APIs are the glue that connects modern software components, and understanding them is non-negotiable.

### What Comes Back: JSON

When you request a web page, the server sends back HTML. But when a program talks to an API, the server typically sends back **JSON** (JavaScript Object Notation) -- a structured data format that is easy for both humans and programs to read.

```
JSON EXAMPLE -- A BOOK FROM OUR BOOKSTORE API

  {
    "id": 42,
    "title": "Code the Future",
    "author": "Josh Perera",
    "published": 2025,
    "genres": ["technology", "programming", "AI"],
    "available": true,
    "price": {
      "amount": 29.99,
      "currency": "USD"
    }
  }
```

JSON is made up of key-value pairs (like `"title": "Code the Future"`), arrays (lists in square brackets), and nested objects (objects within objects). You will work with JSON constantly -- it is the lingua franca of web data. We will cover it in depth in Chapter 10.

---

## Cloud Computing: Other People's Computers

You have probably heard the term "the cloud." It sounds ethereal and abstract, but the reality is refreshingly concrete.

**Cloud computing means using someone else's computers over the internet.** That is it.

```
"THE CLOUD" -- DEMYSTIFIED

  Traditional:                    Cloud:
  +------------------+            +------------------------+
  | Your server      |            | Amazon / Google /      |
  | in your office   |            | Microsoft's servers    |
  | that you own,    |            | in a data center       |
  | maintain, and    |            | somewhere, that you    |
  | pay for even     |            | rent by the hour,      |
  | when idle        |            | and they maintain      |
  +------------------+            +------------------------+
```

Instead of buying and maintaining your own servers, you rent computing power from companies like:
- **Amazon Web Services (AWS)** -- the largest cloud provider
- **Google Cloud Platform (GCP)** -- Google's cloud services
- **Microsoft Azure** -- Microsoft's cloud services

These companies operate massive data centers -- warehouses full of thousands of servers -- and let you use a portion of their resources on demand. You pay for what you use, scale up when you need more, and scale down when you need less.

### Why Cloud Computing Matters for You

As a new developer, cloud computing matters for one big practical reason: **it is where your applications will run.**

When you build a web application and want people to be able to use it, you need to put your code on a server that is connected to the internet and running 24/7. You have two basic options:

```
YOUR OWN SERVER vs. THE CLOUD

  Own server:                       Cloud:
  +-----------------------------+   +-----------------------------+
  | Buy hardware                |   | Sign up for a service       |
  | Set up at home or rent      |   | Deploy your code            |
  |   rack space                |   | Someone else handles the    |
  | Install OS, configure       |   |   hardware, networking,     |
  |   networking                |   |   security patches,         |
  | Handle security patches     |   |   backups, and failures     |
  | Manage backups              |   |                             |
  | Deal with hardware failures |   | Pay for what you use        |
  |                             |   |                             |
  | Expensive, complex, and     |   | How the vast majority of    |
  | rarely done anymore.        |   | modern software is deployed.|
  +-----------------------------+   +-----------------------------+
```

For beginners, there are even simpler options built on top of cloud infrastructure:
- **Vercel** and **Netlify** for frontend applications
- **Railway** and **Fly.io** for full-stack applications
- **Supabase** for databases

These "Platform as a Service" (PaaS) providers handle even more of the complexity for you. Many of them have free tiers that let you deploy small projects at no cost. We will use them in Chapter 20.

```
LEVELS OF CLOUD ABSTRACTION

  +----------------------------------------------------+
  |  PLATFORM AS A SERVICE (PaaS)                       |
  |  Vercel, Netlify, Railway, Heroku                   |
  |  "Just give me your code, I'll handle everything"   |
  +----------------------------------------------------+
                        |
  +----------------------------------------------------+
  |  INFRASTRUCTURE AS A SERVICE (IaaS)                 |
  |  AWS EC2, Google Compute, Azure VMs                 |
  |  "Here's a virtual computer, you manage the rest"   |
  +----------------------------------------------------+
                        |
  +----------------------------------------------------+
  |  PHYSICAL SERVERS                                   |
  |  "Here's actual hardware in our data center"        |
  +----------------------------------------------------+

  Most beginners start at the top (PaaS) and move
  down only when they need more control.
```

---

## Putting It All Together

Let us zoom out and see how everything from the last three chapters connects. When a user interacts with a modern web application, here is what is happening:

```
THE FULL PICTURE

  +------------------+                    +------------------+
  | USER'S DEVICE    |                    | THE CLOUD        |
  |                  |                    |                  |
  | +------------+   |    Internet        | +------------+   |
  | | Browser    |   |                    | | Web Server |   |
  | | (frontend  | ------HTTP request----> | | (backend   |   |
  | |  code runs | <-----HTTP response---- | |  code runs |   |
  | |  here)     |   |                    | |  here)     |   |
  | +------------+   |                    | +-----+------+   |
  |                  |                    |       |          |
  | +------------+   |                    | +-----v------+   |
  | | OS manages |   |                    | | Database   |   |
  | | processes, |   |                    | | (stores    |   |
  | | memory,    |   |                    | |  data)     |   |
  | | files      |   |                    | +-----+------+   |
  | +------------+   |                    |       |          |
  |                  |                    | +-----v------+   |
  | +------------+   |                    | | AI API     |   |
  | | Hardware   |   |                    | | (Claude,   |   |
  | | (CPU, RAM, |   |                    | |  OpenAI)   |   |
  | |  storage)  |   |                    | +------------+   |
  | +------------+   |                    |                  |
  +------------------+                    +------------------+
```

1. The **user's device** runs a browser (or app) that shows the frontend
2. The frontend sends **HTTP requests** over the **internet** to a server
3. **DNS** translates the domain name to an IP address so the request reaches the right server
4. The **server** (running backend code in the cloud) processes the request
5. The backend might query a **database** for data or call an **AI API** for intelligent processing (that AI API call is itself another HTTP request to yet another server -- it is the same pattern all the way down)
6. The server sends an **HTTP response** back to the frontend
7. The **browser** renders the response for the user

Every layer we have discussed -- hardware, the operating system, networks, protocols, the client-server model -- is working together to make this happen. Every web application you use works this way. Every web application you build will work this way.

In Part II, we will start setting up your development environment so you can begin building.

---

## Key Takeaways

- **A network is computers connected to share data.** The internet is a global network of networks, and the web is one application that runs on it.

- **IP addresses are the internet's addressing system.** Every device gets a number. DNS translates human-readable domain names (like `google.com`) into IP addresses.

- **Data travels in packets.** Files and web pages are broken into small pieces, sent independently across the network, and reassembled at the destination. TCP ensures nothing gets lost.

- **HTTP is the language of the web.** Clients send requests (GET, POST, PUT, DELETE), servers send responses with status codes (200 OK, 404 Not Found, 500 Server Error).

- **The client-server model is the foundation of web architecture.** Clients (browsers, apps) make requests. Servers process them and respond. Frontend code runs on the client, backend code runs on the server.

- **APIs are contracts between programs.** They define how software components communicate. REST APIs use HTTP methods with resource URLs. JSON is the standard data format.

- **Cloud computing is using other people's computers over the internet.** Modern applications are deployed to cloud platforms rather than physical servers you own. PaaS providers like Vercel and Railway handle the infrastructure for you.

- **Everything connects.** Hardware runs an operating system, which runs your code, which talks over the internet using HTTP, to other computers running other code -- all coordinated through IP addresses, DNS, and the protocols that tie the internet together.

---

*This concludes Part I: Foundations. You now have a mental model of the full stack -- from transistors to cloud servers, from binary to HTTP. In Part II, we roll up our sleeves and set up the tools you will use to start building software.*

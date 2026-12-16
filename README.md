# Hello, Server! 💌

**A simple, playful explanation of client-server architecture.**

**Author: Maleeha**

Every website and app works by two sides talking: a **client** that asks and a **server** that answers. This one-page site explains that idea in plain words. It then lets you watch it happen: **Client Cleo** 💻 sends a request in a flying envelope to **Server Stella** 🏰. Stella checks her database jewel box 💎 and sends back a response with a real HTTP status code.

**Live demo:** https://maleehakk.github.io/client-server-explained/

![Try it yourself: Cleo sends a request and Stella answers](screenshots/try-it.png)

| Home | Quiz |
|---|---|
| ![Home page](screenshots/home.png) | ![Quiz](screenshots/quiz.png) |

## What's inside

- 🌷 **What is client-server?** The idea explained with a café example (you order, the kitchen cooks, the fridge is the database).
- 💖 **Try it yourself.** Four requests to send, each showing the request line and the response:
  - 👤 `GET /profile/cleo` → `200 OK`
  - 💬 `POST /messages` → `201 Created` (saved in the database)
  - 🔍 `GET /unicorns` → `404 Not Found`
  - 😵 server overloaded → `503 Service Unavailable`
- 🎀 **The steps of one request**: request → travel → process → database → response → show.
- 📒 **Mini glossary**: client, server, request, response, HTTP, status code, database, API.
- 🧁 **Quick quiz**: three questions, with confetti when you get them all right.

## How to run

Open `index.html` in any browser, or visit the live demo. No installs, no build step.

## Modules

| File | What it does |
|---|---|
| `index.html` | The page: hero, explanation, demo stage with the two characters (drawn in SVG), steps, glossary, quiz. |
| `css/style.css` | Pastel pink, lilac and mint theme, cards, animations (floating, blinking, hopping), phone layout, reduced-motion support. |
| `js/app.js` | Background sparkles; the **pretend server** with its tiny database and the request handlers; the envelope animation; the quiz and confetti. |

## Architecture

### Real client-server architecture (what the site teaches)

```mermaid
flowchart LR
    C["💻 Client<br/>browser or app"] -- "1 · HTTP request<br/>GET /profile" --> S["🏰 Server<br/>always on, many clients"]
    S -- "2 · read / save" --> D[("💎 Database")]
    D -- "3 · data" --> S
    S -- "4 · HTTP response<br/>200 OK + data" --> C
```

### One request in the demo

```mermaid
sequenceDiagram
    actor U as You
    participant Cleo as 💻 Client Cleo
    participant Stella as 🏰 Server Stella
    participant DB as 💎 Database

    U->>Cleo: click "Get my profile"
    Cleo->>Stella: GET /profile/cleo
    Stella->>Stella: check the request
    Stella->>DB: find user cleo
    DB-->>Stella: name, favourite drink
    Stella-->>Cleo: 200 OK + profile data
    Cleo-->>U: shows the profile ✨
```

### How this project is built

The whole project runs in the browser, so it can be hosted free on GitHub Pages. The "server" is simulated inside `js/app.js`:

- `database`: a small object standing in for Stella's database.
- `REQUESTS`: each request Cleo can send, with its HTTP line and a `handle()` function that acts as the server and returns a status code and body.
- `sendRequest()`: plays the conversation step by step: client bubble → envelope flies → server thinks → database glows → response flies back → client shows the result.

In a real app, `handle()` would run on a separate computer and the envelope would be a real network call such as `fetch('/profile/cleo')`.

---

Made with 💖 by **Maleeha**.

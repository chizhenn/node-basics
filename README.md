# Node.js Basics

A beginner project that walks through core Node.js concepts and ends with a simple web server built with Express.

## What's Covered
| # | Topic | What it shows |
|---|---|---|
| 1 | Basics | Global object (`globalThis`) and process info |
| 2 | Events | Creating and emitting custom events with `EventEmitter` |
| 3 | File system | Blocking vs non-blocking reads, and `async/await` with `fs.promises` |
| 4 | Modules | Importing code from a local file (`my-module.js`) |
| 5 | Web server | Serving an HTML page with Express |

## Getting Started
Requires Node.js 18 or later.

```bash
npm install
npm start
```

Then open http://localhost:3000.

## Project Structure
```
├── index.js                          # Main walkthrough and Express server
├── my-module.js                      # Example module
├── home.html                         # Page served at "/"
├── hello.txt                         # Sample file for the file-system demo
└── fullstack-structure-notes.md      # Notes: reference layout for a full-stack app
```

## Tech Stack
- **Node.js:** JavaScript runtime
- **Express.js:** web application framework

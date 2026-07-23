# Notes API

A beginner-friendly REST API built using Node.js and Express.js while learning backend development.

## Features

- Get all notes
- Get a note by ID
- Create a new note
- Update an existing note
- Delete a note

## Concepts Learned

### Node.js
- Creating a server
- Event-driven architecture
- npm and package management

### HTTP
- HTTP request and response cycle
- HTTP methods:
  - GET
  - POST
  - PATCH
  - DELETE
- HTTP status codes:
  - 200 OK
  - 201 Created
  - 400 Bad Request
  - 404 Not Found

### Express.js
- Express server setup
- Routing
- Route parameters (`req.params`)
- Request body (`req.body`)
- JSON middleware (`express.json()`)
- Sending responses (`res.json()`, `res.status()`)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/notes` | Get all notes |
| GET | `/notes/:id` | Get a single note |
| POST | `/notes` | Create a note |
| PATCH | `/notes/:id` | Update a note |
| DELETE | `/notes/:id` | Delete a note |

## Installation

```bash
git clone https://github.com/Parth-Sohal/effective-couscous/tree/main
cd notes-api
npm install
npm start
```

## Tech Stack

- Node.js
- Express.js
- JavaScript
- Postman

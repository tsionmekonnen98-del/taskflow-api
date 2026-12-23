
# TaskFlow API

A simple task management API built with Node.js.

## Project Description

TaskFlow is a beginner-friendly backend project
designed to practise Node.js, HTTP communication,
API development and server-side programming.

## Technologies Used

- Node.js
- JavaScript
- ES Modules
- HTTP
- JSON

## Project Structure

```text
taskflow-api/
├── src/
│   └── server.js
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/tsionmekonnen98-del/taskflow-api.git
```

Enter the project directory:

```bash
cd taskflow-api
```

Install dependencies:

```bash
npm install
```

## Running the Server

Run:

```bash
npm run start
```

Use the actual script name defined in package.json.

The server runs at:

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Welcome message |
| GET | /health | Health check |
| GET | Unknown route | JSON 404 response |

## Testing

The API can be tested using Postman.

Expected results:

- GET / → 200 OK
- GET /health → 200 OK
- GET /unknown → 404 Not Found

## Learning Objectives

- Understand HTTP communication.
- Build a raw HTTP server.
- Understand API endpoints.
- Work with JSON responses.
- Practise JavaScript ES Modules.
- Use Git and GitHub.

## Author

Tsion

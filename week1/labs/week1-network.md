# Week 1 Network Investigation

## 1. Project Overview

TaskFlow API is a backend application built using Node.js.

It receives HTTP requests from clients and sends JSON responses.

## 2. Server Information

- Runtime: Node.js
- Protocol: HTTP
- Port: 3000
- Data format: JSON
- Server address: http://localhost:3000

## 3. API Endpoints

| Method | Endpoint | Status Code | Purpose |
|---|---|---|---|
| GET | `/` | 200 | Returns a welcome message |
| GET | `/health` | 200 | Checks server health |
| GET | Unknown route | 404 | Returns an error message |

## 4. HTTP Request and Response

A client sends an HTTP request to the server.

The server receives the request, checks the requested route and sends an HTTP response.

The response contains a status code and JSON data.

## 5. Example Request

Request:

`GET http://localhost:3000/health`

Response status:

`200 OK`

Response body:

```json
{
  "status": "ok"
}
```

## 6. HTTP Status Codes

- 200 OK: The request was successful.
- 404 Not Found: The requested route was not found.

## 7. Conclusion

This investigation helped me understand how HTTP requests and responses work, how Node.js creates a server, and how API endpoints return JSON data.
## Day 6: API Testing with Postman

### Endpoints Tested

| Method | Endpoint | Expected Status |
|---|---|---|
| GET | / | 200 OK |
| GET | /health | 200 OK |
| GET | /unknown | 404 Not Found |

### Evidence

- get-home.png – Tests the home endpoint.
- get-health.png – Tests the health endpoint.
- get-404.png – Tests an unknown endpoint.

### What I Learned

- Postman is used to test APIs.
- GET requests retrieve information from a server.
- HTTP status codes show the result of a request.
- A 404 status means the requested route was not found.
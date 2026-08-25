# Project 2 – Backend API Development

## Industrial Training Kit – Full Stack Development

**Batch:** 2026  
**Organization:** DecodeLabs  
**Project:** Project 2 – Backend API Development

## 1. Project Overview

Project 2 is the backend/API integration phase of the Full Stack Development training. The main objective is to build the application's server-side logic and understand how data moves between a client and a backend server.

The project focuses on backend development rather than visual design. It demonstrates how a backend receives requests, processes user input, validates data, and sends appropriate responses.

The official project brief describes the goal as developing a simple backend API to handle application logic. Its mandatory requirements are to create GET and POST API endpoints, handle user input and responses, and validate basic data. The expected skills are backend development, server-side logic, and API concepts. [Source: Project 2 brief] 

## 2. Project Goal

The goal of this project is to develop a simple REST-style backend API that can:

- Receive HTTP requests.
- Process application data on the server.
- Provide GET endpoints.
- Provide POST endpoints.
- Accept user input.
- Validate basic input.
- Return JSON responses.
- Use suitable HTTP status codes.
- Demonstrate basic server-side application logic.

## 3. Technology Stack

This implementation uses:

- **Node.js** – JavaScript runtime for server-side development.
- **Express.js** – Lightweight framework for creating HTTP APIs.
- **JavaScript** – Programming language.
- **JSON** – Format used for request and response data.
- **npm** – Package manager.
- **Postman** – Recommended tool for API testing.

## 4. Proposed Project Structure

```text
backend-api-project/
│
├── server.js
├── package.json
├── README.md
├── API.md
├── TESTING.md
├── PROJECT_REPORT.md
└── .gitignore
```

## 5. Application Concept

For demonstration, the API manages a small collection of users.

Each user contains:

```json
{
  "id": 1,
  "name": "Rahul",
  "email": "rahul@example.com",
  "age": 21
}
```

The data can initially be stored in an in-memory JavaScript array. A database is not required for demonstrating the core requirements.

## 6. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/users` | Retrieve all users |
| GET | `/api/users/:id` | Retrieve one user |
| POST | `/api/users` | Create a new user |

## 7. Input Validation

The POST endpoint should validate:

### Name
- Required.
- Must be a string.
- Must not be empty.

### Email
- Required.
- Must be a string.
- Must follow a basic email pattern.
- Must not already belong to another user.

### Age
- Required.
- Must be numeric.
- Should be at least 18.
- Should be no more than 100.

Invalid data should produce a `400 Bad Request` response.

## 8. Response Format

Responses should use JSON and maintain a consistent structure.

Successful response:

```json
{
  "success": true,
  "message": "User created successfully",
  "user": {
    "id": 1,
    "name": "Rahul",
    "email": "rahul@example.com",
    "age": 21
  }
}
```

Error response:

```json
{
  "success": false,
  "message": "Email already exists"
}
```

## 9. HTTP Status Codes

| Status | Meaning | Example |
|---|---|---|
| 200 | OK | Successful GET |
| 201 | Created | Successful POST |
| 400 | Bad Request | Invalid user input |
| 404 | Not Found | User or route does not exist |
| 500 | Internal Server Error | Unexpected server problem |

## 10. Installation

Install project dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

The API should be available at:

```text
http://localhost:3000
```

## 11. Learning Outcomes

After completing the project, the learner should understand:

1. What a backend server does.
2. How REST-style API endpoints work.
3. Difference between GET and POST requests.
4. How clients send data to servers.
5. How servers process user input.
6. How JSON is used for API communication.
7. Why input validation is important.
8. How HTTP status codes communicate results.
9. How API errors are handled.
10. How to test backend endpoints.

## 12. Project Quality

The project should be:

- Simple and beginner-friendly.
- Properly structured.
- Easy to run locally.
- Consistent in its JSON responses.
- Properly validated.
- Documented.
- Tested using Postman.

The project brief also encourages experimentation with HTTP status codes and data validation and treats errors such as `404` and `500` as opportunities to understand backend behavior. [Source: Project 2 conclusion] 

## 13. Project Submission Checklist

- [ ] Backend server created.
- [ ] GET endpoint implemented.
- [ ] POST endpoint implemented.
- [ ] User input handled.
- [ ] Basic validation implemented.
- [ ] JSON responses implemented.
- [ ] Error handling implemented.
- [ ] API documentation completed.
- [ ] Testing documentation completed.
- [ ] README completed.
- [ ] Project tested successfully.

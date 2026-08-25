# API Documentation

## 1. API Introduction

This document describes the endpoints of the Project 2 Backend API.

The API demonstrates the core requirements from the DecodeLabs Project 2 brief: GET and POST endpoints, user input/response handling, and basic data validation. [Source: Project 2 brief]

## 2. Base URL

When running locally:

```text
http://localhost:3000
```

## 3. GET All Users

### Endpoint

```http
GET /api/users
```

### Purpose

Returns all users currently stored by the application.

### Request

No request body is required.

### Successful Response

**Status:** `200 OK`

```json
{
  "success": true,
  "users": [
    {
      "id": 1,
      "name": "Rahul",
      "email": "rahul@example.com",
      "age": 21
    }
  ]
}
```

## 4. GET User by ID

### Endpoint

```http
GET /api/users/:id
```

### Purpose

Returns one user based on the ID supplied in the URL.

### Example Request

```http
GET /api/users/1
```

### Successful Response

**Status:** `200 OK`

```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "Rahul",
    "email": "rahul@example.com",
    "age": 21
  }
}
```

### User Not Found

**Status:** `404 Not Found`

```json
{
  "success": false,
  "message": "User not found"
}
```

## 5. POST Create User

### Endpoint

```http
POST /api/users
```

### Purpose

Creates a new user after validating the submitted data.

### Request Headers

```text
Content-Type: application/json
```

### Request Body

```json
{
  "name": "Rahul",
  "email": "rahul@example.com",
  "age": 21
}
```

### Validation Rules

| Field | Required | Rule |
|---|---|---|
| name | Yes | Non-empty string |
| email | Yes | Valid basic email format |
| age | Yes | Number from 18 to 100 |

### Successful Response

**Status:** `201 Created`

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

## 6. Validation Error

### Example Request

```json
{
  "name": "",
  "email": "wrong-email",
  "age": 15
}
```

### Response

**Status:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Name, email and valid age are required"
}
```

## 7. Duplicate Email

If a user is created with an email that already exists:

**Status:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Email already exists"
}
```

## 8. Route Not Found

For an endpoint that does not exist:

**Status:** `404 Not Found`

```json
{
  "success": false,
  "message": "Route not found"
}
```

## 9. API Flow

```text
Client
  |
  | HTTP Request
  v
Express Server
  |
  v
Route Handler
  |
  v
Input Validation
  |
  +---- Invalid ----> 400 JSON Response
  |
  +---- Valid ------> Application Logic
                         |
                         v
                    JSON Response
                         |
                         v
                       Client
```

## 10. GET vs POST

| Feature | GET | POST |
|---|---|---|
| Main purpose | Retrieve data | Create/send data |
| Input location | URL/query | Request body |
| Typical status | 200 | 201 |
| Request body | Usually not required | Required for this project |
| Example | `/api/users` | `/api/users` |

## 11. API Design Principles Used

- Clear endpoint names.
- HTTP methods match their purpose.
- JSON request and response format.
- Validation before processing.
- Meaningful status codes.
- Consistent success/error response structure.

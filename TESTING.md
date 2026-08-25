# API Testing Guide

## 1. Testing Objective

Testing verifies that the backend API correctly handles requests, user input, validation, successful responses, and errors.

The Project 2 brief specifically emphasizes building reliable endpoints, managing data flow between frontend/client and server, and learning from HTTP errors such as `404` and `500`. [Source: Project 2 conclusion]

## 2. Start the Server

Install dependencies:

```bash
npm install
```

Start:

```bash
npm start
```

Expected terminal output:

```text
Server running on http://localhost:3000
```

## 3. Test Using Postman

Open Postman and create requests against:

```text
http://localhost:3000
```

## 4. Test Case 1 – GET All Users

### Request

```http
GET http://localhost:3000/api/users
```

### Expected Result

```text
Status: 200 OK
```

Expected JSON:

```json
{
  "success": true,
  "users": []
}
```

If users have already been created, the array should contain them.

## 5. Test Case 2 – POST Valid User

### Request

```http
POST http://localhost:3000/api/users
```

### Header

```text
Content-Type: application/json
```

### Body

Select **raw → JSON** in Postman:

```json
{
  "name": "Rahul",
  "email": "rahul@example.com",
  "age": 21
}
```

### Expected Result

```text
Status: 201 Created
```

## 6. Test Case 3 – Missing Name

### Body

```json
{
  "email": "rahul@example.com",
  "age": 21
}
```

### Expected Result

```text
Status: 400 Bad Request
```

The API should explain that the required name is missing.

## 7. Test Case 4 – Invalid Email

### Body

```json
{
  "name": "Rahul",
  "email": "invalid-email",
  "age": 21
}
```

### Expected Result

```text
Status: 400 Bad Request
```

## 8. Test Case 5 – Invalid Age

### Body

```json
{
  "name": "Rahul",
  "email": "rahul2@example.com",
  "age": 15
}
```

### Expected Result

```text
Status: 400 Bad Request
```

The API should reject an age below the defined minimum.

## 9. Test Case 6 – Duplicate Email

First create:

```json
{
  "name": "Rahul",
  "email": "rahul@example.com",
  "age": 21
}
```

Then submit another user with the same email:

```json
{
  "name": "Amit",
  "email": "rahul@example.com",
  "age": 22
}
```

### Expected Result

```text
Status: 400 Bad Request
```

Response:

```json
{
  "success": false,
  "message": "Email already exists"
}
```

## 10. Test Case 7 – GET Existing User

If user ID `1` exists:

```http
GET http://localhost:3000/api/users/1
```

Expected:

```text
Status: 200 OK
```

## 11. Test Case 8 – GET Non-existing User

```http
GET http://localhost:3000/api/users/999
```

Expected:

```text
Status: 404 Not Found
```

Response:

```json
{
  "success": false,
  "message": "User not found"
}
```

## 12. Test Case 9 – Invalid Route

```http
GET http://localhost:3000/api/unknown
```

Expected:

```text
Status: 404 Not Found
```

Response:

```json
{
  "success": false,
  "message": "Route not found"
}
```

## 13. Test Case Summary

| # | Test | Expected Status |
|---|---|---|
| 1 | GET all users | 200 |
| 2 | POST valid user | 201 |
| 3 | Missing name | 400 |
| 4 | Invalid email | 400 |
| 5 | Invalid age | 400 |
| 6 | Duplicate email | 400 |
| 7 | Existing user | 200 |
| 8 | Missing user | 404 |
| 9 | Invalid route | 404 |

## 14. Testing Checklist

- [ ] Server starts successfully.
- [ ] GET all users works.
- [ ] GET one user works.
- [ ] POST valid user works.
- [ ] Missing fields are rejected.
- [ ] Invalid email is rejected.
- [ ] Invalid age is rejected.
- [ ] Duplicate email is rejected.
- [ ] Missing user returns 404.
- [ ] Unknown route returns 404.
- [ ] Responses are valid JSON.
- [ ] HTTP status codes are appropriate.

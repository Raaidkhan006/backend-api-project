# Project 2 – Backend API Development Report

## 1. Introduction

Project 2 of the DecodeLabs Industrial Training Kit focuses on Backend API Development as part of Full Stack Development.

The project brief presents this stage as the integration phase where the learner develops the application's backend logic and learns how data flows between user interaction and server-side processing. [Source: Project 2 introduction]

## 2. Problem Statement

Modern web applications need a backend system to receive requests, process information, apply application rules, validate input, and return responses.

The purpose of this project is to create a simple backend API that demonstrates these fundamental operations without the complexity of a large database-driven system.

## 3. Project Objective

The main objective is to develop a simple backend API capable of handling application logic.

The project specifically requires:

1. GET and POST API endpoints.
2. User input and response handling.
3. Basic data validation.

These requirements are directly stated in the Project 2 task brief. [Source: Project 2 brief]

## 4. Scope

The project covers:

- Backend server creation.
- REST-style API endpoints.
- HTTP request handling.
- JSON data processing.
- User creation.
- User retrieval.
- Basic input validation.
- Error responses.
- HTTP status codes.
- API testing.

The project intentionally remains small so that the fundamental backend concepts can be understood clearly.

## 5. Proposed Architecture

```text
+-------------------+
|       Client      |
| Browser / Postman |
+---------+---------+
          |
          | HTTP Request
          v
+-------------------+
|   Express Server  |
+---------+---------+
          |
          v
+-------------------+
|   API Endpoints   |
| GET / POST        |
+---------+---------+
          |
          v
+-------------------+
| Input Validation  |
+---------+---------+
          |
     +----+----+
     |         |
 Invalid     Valid
     |         |
     v         v
  400       Application
 Response      Logic
                 |
                 v
            JSON Response
```

## 6. Backend Components

### 6.1 Server

The Express server receives incoming HTTP requests and sends responses.

### 6.2 Routes

Routes determine which application logic should execute for each URL and HTTP method.

### 6.3 Input Handling

The POST endpoint receives user information in JSON format.

### 6.4 Validation

The application checks whether required fields are present and whether the values meet basic rules.

### 6.5 Application Logic

Valid user data is processed and stored in an in-memory collection.

### 6.6 Response Handling

The server returns JSON with an appropriate HTTP status code.

## 7. User Data

The demonstration user object contains:

```text
id
name
email
age
```

Example:

```json
{
  "id": 1,
  "name": "Rahul",
  "email": "rahul@example.com",
  "age": 21
}
```

## 8. Application Flow

### POST Flow

```text
1. Client sends POST request.
2. Server receives JSON data.
3. Server checks required fields.
4. Server validates name.
5. Server validates email.
6. Server validates age.
7. Server checks duplicate email.
8. Valid data is added.
9. Server returns 201 Created.
```

### GET Flow

```text
1. Client sends GET request.
2. Server identifies the requested endpoint.
3. Server retrieves user data.
4. Server creates a JSON response.
5. Server returns the response to the client.
```

## 9. Importance of Validation

Validation prevents incorrect or incomplete data from entering the application.

For example:

- An empty name should not be accepted.
- An invalid email should not be accepted.
- An age outside the defined range should not be accepted.
- A duplicate email should not be accepted.

Validation improves reliability and makes the API easier for clients to use correctly.

## 10. Error Handling

The API should communicate errors clearly.

Examples:

### 400 Bad Request

Used when the client sends invalid data.

### 404 Not Found

Used when the requested user or route does not exist.

### 500 Internal Server Error

Used when an unexpected server-side problem occurs.

The project brief encourages learners to treat errors such as `404` and `500` as learning opportunities while building backend milestones. [Source: Project 2 conclusion]

## 11. Skills Demonstrated

This project demonstrates:

- Backend development.
- Server-side programming.
- API concepts.
- HTTP methods.
- Request/response handling.
- JSON processing.
- Data validation.
- Error handling.
- API testing.

These align with the key skills listed in the official Project 2 task. [Source: Project 2 brief]

## 12. Expected Result

At the end of the project, a working backend server should be available locally.

The API should allow a client to:

- Retrieve all users.
- Retrieve an individual user.
- Create a user.
- Receive validation errors for invalid input.
- Receive appropriate responses for missing resources.

## 13. Future Enhancements

The basic project can later be expanded with:

1. Database integration.
2. User authentication.
3. Password hashing.
4. PUT/PATCH update endpoints.
5. DELETE endpoints.
6. More advanced validation.
7. Environment variables.
8. Logging.
9. Automated API tests.
10. Deployment to a cloud platform.

These are optional future improvements and are not required for the basic Project 2 requirements.

## 14. Conclusion

Project 2 provides practical experience in backend API development. It focuses on the application's logic rather than visual design and demonstrates how a backend receives requests, processes data, validates user input, and returns responses.

Successfully completing the project establishes the basic foundation required for more advanced full-stack development. The official project material emphasizes hands-on practice and encourages experimentation with validation and HTTP status codes. [Source: Project 2 conclusion]

## 15. Final Submission Checklist

- [ ] Backend server implemented.
- [ ] GET endpoint implemented.
- [ ] POST endpoint implemented.
- [ ] User input handled.
- [ ] Basic validation implemented.
- [ ] JSON responses implemented.
- [ ] Error handling implemented.
- [ ] API tested.
- [ ] README included.
- [ ] API documentation included.
- [ ] Testing documentation included.
- [ ] Project runs successfully.

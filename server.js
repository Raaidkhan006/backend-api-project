const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory user data
const users = [];
let nextId = 1;

// Basic email validation
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// GET /api/users - Get all users
app.get("/api/users", (req, res) => {
  res.status(200).json({
    success: true,
    users
  });
});

// GET /api/users/:id - Get one user
app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID"
    });
  }

  const user = users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  res.status(200).json({
    success: true,
    user
  });
});

// POST /api/users - Create a new user
app.post("/api/users", (req, res) => {
  const { name, email, age } = req.body;

  // Basic input validation
  if (
    typeof name !== "string" ||
    name.trim() === "" ||
    typeof email !== "string" ||
    email.trim() === "" ||
    !isValidEmail(email.trim()) ||
    typeof age !== "number" ||
    !Number.isFinite(age) ||
    age < 18 ||
    age > 100
  ) {
    return res.status(400).json({
      success: false,
      message: "Name, email and valid age are required"
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  // Duplicate email validation
  const emailExists = users.some((user) => user.email === normalizedEmail);

  if (emailExists) {
    return res.status(400).json({
      success: false,
      message: "Email already exists"
    });
  }

  const newUser = {
    id: nextId++,
    name: name.trim(),
    email: normalizedEmail,
    age
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    user: newUser
  });
});

// Handle unknown API routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Basic server error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;
const SECRET_KEY = "mysecretkey";

app.use(express.json());
app.use(cors());

// Home Route
app.get("/", (req, res) => {
  res.send("User Authentication System is running successfully!");
});

// Read users from file
const getUsers = () => {
  const data = fs.readFileSync("users.json");
  return JSON.parse(data);
};

// Save users
const saveUsers = (users) => {
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
};


// SIGN UP
app.post("/signup", async (req, res) => {
  const { username, password, role } = req.body;

  let users = getUsers();

  const userExists = users.find((u) => u.username === username);
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: uuidv4(),
    username,
    password: hashedPassword,
    role: role || "user"
  };

  users.push(newUser);
  saveUsers(users);

  res.json({ message: "User registered successfully" });
});


// LOGIN
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  let users = getUsers();

  const user = users.find((u) => u.username === username);
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(400).json({ message: "Invalid password" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    SECRET_KEY,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    token
  });
});


// AUTH MIDDLEWARE
const authenticate = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "Access denied" });
  }

  try {
    const verified = jwt.verify(token, SECRET_KEY);
    req.user = verified;
    next();
  } catch {
    res.status(400).json({ message: "Invalid token" });
  }
};


// PROTECTED ROUTE
app.get("/dashboard", authenticate, (req, res) => {
  res.json({
    message: "Welcome to the dashboard",
    user: req.user
  });
});


// ROLE BASED ACCESS
app.get("/admin", authenticate, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied: Admin only" });
  }

  res.json({ message: "Welcome Admin!" });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
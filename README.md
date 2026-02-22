# User Authentication System

A secure User Authentication System built using Node.js and Express.  
This project implements sign up, login, JWT authentication, and role-based access control for learning secure authentication practices.

## Features
- User Registration (Signup)
- Secure Password Hashing using bcrypt
- User Login with JWT Authentication
- Protected Routes
- Role-Based Access (Admin/User)
- Session Security
- API Testing Support

## Technologies Used
- Node.js
- Express.js
- JWT (JSON Web Tokens)
- bcrypt
- UUID
- CORS

## Project Structure
user-authentication-system
│
├── server.js
├── users.json
├── package.json
├── package-lock.json
└── node_modules

## Installation

1. Clone the repository
git clone https://github.com/Pranoti-Dangore/user-authentication-system.git

2. Go to the project folder
cd user-authentication-system

3. Install dependencies
npm install

4. Run the server
node server.js

Server will run on:
http://localhost:3000

## API Endpoints

### Signup
POST /signup

Example:
{
  "username": "user1",
  "password": "123456",
  "role": "admin"
}

### Login
POST /login

### Dashboard (Protected Route)
GET /dashboard

### Admin Access
GET /admin

## Learning Outcomes
- Understanding authentication systems
- Password hashing and security
- JWT-based authorization
- Role-based access control
- Secure API design

## Author
Pranoti Dangore

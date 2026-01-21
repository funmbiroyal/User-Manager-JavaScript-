USER MANAGER

A lightweight JavaScript user management library that provides full CRUD functionality, password hashing, and role-based users using in-memory storage.

PURPOSE

This project was created to demonstrate:
Core backend concepts
CRUD operations
Authentication logic
Clean JavaScript module design

FEATURES

User signup (Create)
User login with password verification (Read)
Get all users (Read)
Update user profile (Update)
Delete user account (Delete)
Password hashing with bcryptjs
Role support (admin, user)
Zero database dependencies (in-memory storage)

TECH STACK

Node.js
JavaScript (CommonJS)
bcryptjs

PROJECT STRUCTURE

user-manager/
│
├── UserManager.js   # Core user management library
├── Demo.js          # Demonstration of all CRUD operations
├── package.json
└── node_modules/


INSTALLATION & SET UP

Clone or download the project

Install dependencies:
npm install
Run the demo:
node Demo.js

DEMO OUTPUT

Running node Demo.js demonstrates the complete user lifecycle:
Create a user
Attempt Login with wrong password
Login
Update profile
Fetch all users
Delete user
Verify deletion

EXAMPLE OUTPUT

New User: { id, username, email, role }
Password incorrect : Wrong password test passed, you can now enter the correct password to log in
Login: Login successful
Updated user
All Users: [...]
User deleted
Users after deletion: []

DESIGN DECISION

In-Memory Storage
This library uses an in-memory array to store users.
This was a deliberate choice to keep the project Simple, Dependency-free, Easy to understand and run


POSSIBLE IMPROVEMENTS

Persistent database storage instead of in-memory array

JWT-based authentication

Input validation

Unit tests

REST API wrapper (Express)

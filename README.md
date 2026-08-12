Recruiter Candidate Management System — Backend

Backend API for a Recruiter Candidate Management System, built with Node.js, Express, and MongoDB (Mongoose). Handles candidate CRUD operations, dashboard statistics, and JWT-based authentication (register/login/logout).

Tech Stack
Node.js + Express
MongoDB with Mongoose
JWT authentication (HTTP-only cookies)
bcryptjs for password hashing
Features
Candidate CRUD (create, read, update, delete)
Search, filter (by status/location), and pagination
Dashboard statistics endpoint
User registration and login with protected routes
Getting Started
bash
npm install
cp .env.example .env
# fill in your MONGO_URI and JWT_SECRET in .env
npm run dev

Server runs on http://localhost:5000 by default.

API Endpoints
Auth
Method	Endpoint	Description
POST	/api/auth/register	Create a new user
POST	/api/auth/login	Log in and receive auth cookie
POST	/api/auth/logout	Clear auth cookie
GET	/api/auth/me	Get current logged-in user
Candidates (all require login)
Method	Endpoint	Description
GET	/api/candidates	Get all candidates (supports search, status, location, page, limit)
GET	/api/candidates/:id	Get one candidate
POST	/api/candidates	Create a candidate
PUT	/api/candidates/:id	Update a candidate
DELETE	/api/candidates/:id	Delete a candidate
GET	/api/candidates/stats/summary	Dashboard statistics
Environment Variables

See .env.example for required variables (MONGO_URI, PORT, JWT_SECRET, CLIENT_URL).

# Secure Task Manager – Backend API

A scalable and secure REST API built using Node.js, Express.js, MongoDB, and JWT authentication.  
The project demonstrates backend fundamentals including authentication, authorization, CRUD operations, API documentation, and scalable project structure.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs (password hashing)
- Swagger (OpenAPI documentation)
- dotenv
- cors

---

## 📦 Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Role-based access control (User / Admin)
- CRUD operations for Tasks
- Ownership-based authorization
- API versioning
- Swagger API documentation
- Scalable and modular folder structure

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone <your-github-repository-url>
cd backend
2️⃣ Install Dependencies
bash
Copy code
npm install
3️⃣ Create Environment Variables
Create a .env file in the backend directory:

env
Copy code
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskdb
JWT_SECRET=your_secret_key
JWT_EXPIRES=1d
⚠️ Do NOT commit the .env file to GitHub.

4️⃣ Run the Server
bash
Copy code
npm run dev
Server will start at:

arduino
Copy code
http://localhost:5000
🔐 Authentication Flow
Register a user using /api/v1/auth/register

Login using /api/v1/auth/login

Receive a JWT token

Send token in request headers:

makefile
Copy code
Authorization: Bearer <your_jwt_token>
All protected routes require a valid JWT.

📘 API Documentation (Swagger)
Swagger UI is available at:

bash
Copy code
http://localhost:5000/docs
You can:

View all endpoints

Test APIs directly

Authorize using JWT inside Swagger

📌 API Endpoints
🔑 Authentication
POST /api/v1/auth/register – Register a new user

POST /api/v1/auth/login – Login and receive JWT

📝 Tasks (Protected Routes)
POST /api/v1/tasks – Create a new task

GET /api/v1/tasks – Get tasks of logged-in user

PUT /api/v1/tasks/:id – Update a task (Owner only)

DELETE /api/v1/tasks/:id – Delete a task (Owner or Admin)

🛡️ Admin Route
GET /api/v1/tasks/all – Get all tasks (Admin only)

🧠 Project Structure
lua
Copy code
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── app.js
│   └── server.js
├── swagger.yaml
├── .env
├── package.json
└── README.md
📈 Scalability & Deployment Notes
Can be split into microservices (Auth Service, Task Service)

Redis can be introduced for caching

Docker can be used for containerization

Load balancers enable horizontal scaling

Database indexing improves performance for large datasets

👨‍💻 Author
Swapnil
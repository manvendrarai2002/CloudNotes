# CloudNotes

CloudNotes is a MERN stack application that allows users to securely register, log in, and manage their personal notes in the cloud.

## 🚀 Features

*   **User Authentication**: Secure registration and login using JWT (JSON Web Tokens) and Bcrypt.
*   **Create, Read, Update, Delete (CRUD)**: Full management of notes.
*   **Responsive Design**: Works on desktop and mobile devices.
*   **RESTful API**: specific endpoints for auth and note management.

## 🛠️ Tech Stack

*   **Frontend**: React.js, React Router
*   **Backend**: Node.js, Express.js
*   **Database**: MongoDB (Mongoose)
*   **Authentication**: JWT, Bcrypt

## ⚙️ Usage Application Locally

### Prerequisites

*   Node.js (v14+)
*   MongoDB (Local or Atlas URI)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd CloudNotes
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

Start the server:
```bash
npm start
```

### 3. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
npm start
```

Access the app at `http://localhost:3000`.

## 🔒 Security

*   Passwords are hashed before saving to the database.
*   API endpoints are protected via JWT middleware.

## 📡 API Reference

### Authentication

| Method | Endpoint | Description | Body Parameters |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user | `{ "email": "user@example.com", "password": "password123" }` |
| `POST` | `/api/auth/login` | Login user & get token | `{ "email": "user@example.com", "password": "password123" }` |

### Notes (Requires `x-auth-token` header)

| Method | Endpoint | Description | Body Parameters |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/notes` | Get all user's notes | N/A |
| `POST` | `/api/notes` | Create a note | `{ "title": "My Note", "content": "Note content..." }` |
| `PUT` | `/api/notes/:id` | Update a note | `{ "title": "Updated Title", "content": "Updated content..." }` |
| `DELETE` | `/api/notes/:id` | Delete a note | N/A |

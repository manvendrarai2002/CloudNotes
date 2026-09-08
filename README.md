# CloudNotes

> **Portfolio status: Archived learning project.** This repository is kept as an early MERN CRUD project and is not one of the primary projects on my engineering portfolio.

CloudNotes is a MERN application for authenticated users to create, read, update, and delete personal notes.

## What it demonstrates

- JWT-based authentication
- Password hashing with bcrypt
- REST API design
- MongoDB persistence with Mongoose
- React frontend and routing
- Basic CRUD application structure

## Tech stack

- **Frontend:** React.js, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcrypt

## Run locally

### Prerequisites

- Node.js 18+
- MongoDB local instance or MongoDB Atlas

### Clone

```bash
git clone https://github.com/manvendrarai2002/CloudNotes.git
cd CloudNotes
```

### Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
```

Start the server using the backend package's configured start command.

### Frontend

In another terminal:

```bash
cd frontend
npm install
```

Use the frontend package's configured development/start command.

## API overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/notes` | List the user's notes |
| POST | `/api/notes` | Create a note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## Why it is archived

This project is intentionally not positioned as a flagship portfolio project. My current portfolio prioritizes projects demonstrating real-time systems, backend engineering, AWS/event-driven architecture, and AI/payment integrations.

# Secure Full-Stack To-Do Application

A reliable, secure, and responsive To-Do application built as a competency task.

## Features
- **Secure Authentication**: JWT-based login and registration with hashed passwords (bcrypt).
- **Protected Routes**: Dashboard access restricted to authenticated users.
- **Task Management**: Full CRUD (Create, Read, Update, Delete) functionality for personal tasks.
- **Responsive UI**: Modern interface built with React, TypeScript, and Tailwind CSS.
- **Logging**: Comprehensive backend logging to `app.log` for all requests and errors.
- **Persistence**: Data stored in a local SQLite database.

## Tech Stack
- **Backend**: FastAPI (Python), SQLAlchemy, SQLite, JWT, Passlib.
- **Frontend**: React 18 (TypeScript), Vite, Tailwind CSS, Axios, React Router.

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js & npm

### Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. The virtual environment is already set up in `venv/`. Activate it:
   - Windows: `.\venv\Scripts\activate`
   - Linux/macOS: `source venv/bin/activate`
3. Install dependencies (if not already done):
   ```bash
   pip install -r requirements.txt
   ```
4. Start the server:
   ```bash
   python -m uvicorn main:app --reload --port 8000
   ```

### Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Access the application at `http://localhost:5173` (or the port shown in your terminal).

## Project Structure
- `backend/`: FastAPI application code, database models, and authentication logic.
- `frontend/`: React source code, components, and styles.
- `app.log`: Backend logs (created upon first request).
- `todos.db`: SQLite database file.

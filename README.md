# 📝 Secure Full-Stack To-Do Application

![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007acc.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![SQLite](https://img.shields.io/badge/sqlite-%2307405e.svg?style=for-the-badge&logo=sqlite&logoColor=white)

A production-ready, secure, and responsive Task Management application. This project was built to demonstrate proficiency in full-stack development, focusing on secure authentication patterns, clean architecture, and modern UI/UX design.

---

## ✨ Features

-   **🔐 Secure Authentication**: 
    -   JWT-based authentication with protected routes.
    -   Secure password hashing using `bcrypt`.
    -   Persistent login sessions via `localStorage`.
-   **✅ Full CRUD Functionality**: Create, Read, Update (toggle status), and Delete tasks.
-   **🎨 Modern UI/UX**:
    -   Built with **Tailwind CSS v4** for a sleek, contemporary look.
    -   Responsive design for mobile, tablet, and desktop.
    -   Smooth fade-in animations for task interactions.
    -   Interactive loading states and error handling.
-   **📊 Robust Backend**:
    -   High-performance API built with **FastAPI**.
    -   Strict data validation using **Pydantic v2**.
    -   Automated request logging to `app.log`.
    -   Lightweight persistence with **SQLite**.

---

## 🛠 Tech Stack

### **Frontend**
-   **React 18** (Functional Components, Hooks)
-   **TypeScript** (Strict typing)
-   **Vite** (Fast build tool)
-   **Tailwind CSS v4** (Modern styling)
-   **Axios** (API communication)
-   **Lucide React** (Beautiful iconography)

### **Backend**
-   **FastAPI** (Python 3.12+)
-   **SQLAlchemy** (ORM)
-   **Pydantic v2** (Data schemas)
-   **Python-Jose** (JWT management)
-   **Passlib** (Password security)

---

## 🚀 Getting Started

### **Prerequisites**
-   [Python 3.10+](https://www.python.org/downloads/)
-   [Node.js 18+](https://nodejs.org/)
-   npm or yarn

### **1. Clone the Repository**
```bash
git clone https://github.com/your-username/secure-todo-app.git
cd secure-todo-app
```

### **2. Backend Setup**
```bash
cd backend
# Create a virtual environment
python -m venv venv
# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the API server
uvicorn main:app --reload --port 8000
```
*The API will be available at `http://localhost:8000`*

### **3. Frontend Setup**
```bash
cd ../frontend
# Install dependencies
npm install

# Start the development server
npm run dev
```
*The app will be available at `http://localhost:5173`*

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Register a new user | No |
| `POST` | `/login` | Login and receive JWT | No |
| `GET` | `/protected` | Verify token & get user info | Yes |
| `GET` | `/todos` | Fetch all user tasks | Yes |
| `POST` | `/todos` | Create a new task | Yes |
| `PUT` | `/todos/{id}` | Toggle task completion | Yes |
| `DELETE` | `/todos/{id}`| Remove a task | Yes |

---

## 📁 Project Structure

```text
├── backend/
│   ├── auth.py          # JWT & Hashing logic
│   ├── crud.py          # Database operations
│   ├── main.py          # FastAPI routes & config
│   ├── models.py        # SQLAlchemy tables
│   ├── schemas.py       # Pydantic validation
│   └── database.py      # SQLite connection
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI elements
│   │   ├── context/     # Auth state management
│   │   ├── pages/       # View components (Login, Dashboard)
│   │   ├── services/    # API client (Axios)
│   │   └── App.tsx      # Main routing
│   └── tailwind.config.js
└── README.md
```

---

## 📝 Recent Improvements
-   **Migrated to Tailwind v4**: Leveraged the latest styling engine for better performance and smaller CSS bundles.
-   **Absolute Imports**: Refactored backend structure to support cleaner execution and testing.
-   **Timezone Correction**: Standardized all timestamps to UTC for global compatibility.
-   **UX Polish**: Added micro-interactions and improved accessibility across all forms.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).

---
*Created with ❤️ as a Competency Task.*

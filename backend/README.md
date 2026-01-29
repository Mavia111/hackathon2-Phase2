# Todo Web Application - Backend

This is a simplified Flask-based backend for the Todo Web Application, designed to be easy to run on various systems including Windows.

## Features

- User authentication (registration and login)
- JWT-based authentication
- Task management (create, read, update, delete)
- User isolation (users can only access their own tasks)
- RESTful API endpoints

## Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. Install dependencies:
   ```bash
   pip install -r requirements-simple.txt
   ```

5. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

   Update the values in `.env` as needed, especially `JWT_SECRET_KEY` for production use.

## Running the Application

1. Make sure your virtual environment is activated.

2. Run the application:
   ```bash
   python run.py
   ```

3. The application will start on `http://localhost:8000`

## API Endpoints

### Authentication

- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get JWT token
- `GET /auth/me` - Get current user information

### Tasks

- `GET /api/<user_id>/tasks` - Get all tasks for a user
- `POST /api/<user_id>/tasks` - Create a new task for a user
- `GET /api/<user_id>/tasks/<task_id>` - Get a specific task
- `PUT /api/<user_id>/tasks/<task_id>` - Update a specific task
- `DELETE /api/<user_id>/tasks/<task_id>` - Delete a specific task
- `PATCH /api/<user_id>/tasks/<task_id>/complete` - Toggle task completion status

### Health Check

- `GET /health` - Health check endpoint

## Environment Variables

- `DATABASE_URL`: Database connection string (defaults to SQLite)
- `JWT_SECRET_KEY`: Secret key for JWT token signing
- `SECRET_KEY`: Secret key for Flask session management
- `FRONTEND_URL`: Allowed origin for CORS (defaults to http://localhost:3000)

## Example Usage

Register a new user:
```bash
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","username":"testuser"}'
```

Login:
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

Create a task (with JWT token):
```bash
curl -X POST http://localhost:8000/api/<user_id>/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -d '{"title":"My Task","description":"Task description"}'
```

## Database

By default, the application uses SQLite for simplicity. You can switch to PostgreSQL by updating the `DATABASE_URL` environment variable.

## Security

- JWT tokens are required for accessing protected endpoints
- Users can only access their own tasks
- Passwords are hashed using pbkdf2:sha256
- CORS is configured to allow requests from the frontend origin
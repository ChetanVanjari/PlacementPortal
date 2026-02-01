# Placement Portal Backend

Backend server for the Placement Portal Management System.

## Tech Stack
- Node.js + Express.js
- PostgreSQL + Sequelize ORM
- JWT Authentication
- Local file storage with Multer

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and update the values:
```bash
cp .env.example .env
```

Update database credentials and other settings in `.env`

### 3. Setup PostgreSQL Database
Create a database named `placement_portal`:
```sql
CREATE DATABASE placement_portal;
```

### 4. Run the Server
Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## Available Endpoints

### Test Endpoints
- `GET /` - Root endpoint
- `GET /api/test` - Test endpoint
- `GET /api/test/health` - Health check

## Project Structure
```
backend/
├── config/          # Configuration files
├── controllers/     # Request handlers
├── routes/          # API routes
├── middleware/      # Custom middleware
├── models/          # Database models
├── utils/           # Helper functions
├── uploads/         # Local file storage
├── server.js        # Entry point
└── .env             # Environment variables
```

## Development Notes
- Server runs on port 5000 by default
- Database connection is tested on startup
- All API endpoints are prefixed with `/api`
- Uploaded files are served from `/uploads`

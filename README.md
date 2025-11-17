# Preflight Checklist Application

A full-stack web application for managing preflight checklists with complete CRUD operations. Built with React (frontend) and Express.js (backend).

## Features

- Create, Read, Update, Delete (CRUD) operations for preflight checklists
- 8 standard preflight check items
- Status tracking (Pending, Completed, Failed)
- Comments for each check item


## Getting Started

### Prerequisites

- Node.js 
- npm 
- Docker 

### Installation

1. **Clone the repository**
   ```
   git clone <repository-url>
   cd preflight-checklist-app
   ```

2. **Install dependencies**
   ```
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Run the application**

   **Option A: Run separately**
   ```
   # Terminal 1: Start backend
   cd backend
   npm run dev
   
   # Terminal 2: Start frontend
   cd frontend
   npm start
   ```

   **Option B: Run with concurrently**
   ```
   # From root directory
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

## API Endpoints

### Checklists
- `GET /api/checklists` - Get all checklists
- `GET /api/checklists/:id` - Get single checklist
- `POST /api/checklists` - Create new checklist
- `PUT /api/checklists/:id` - Update checklist
- `DELETE /api/checklists/:id` - Delete checklist
- `PATCH /api/checklists/:id/checks/:checkId` - Update check item


## Docker Deployment

### Build and Run with Docker Compose

```
# Build and start containers
docker-compose up --build

# Run in detached mode
docker-compose up -d

# Stop containers
docker-compose down
```

### Build Individual Containers

```
# Backend
cd backend
docker build -t preflight-backend .
docker run -p 5000:5000 preflight-backend

# Frontend
cd frontend
docker build -t preflight-frontend .
docker run -p 80:80 preflight-frontend
```

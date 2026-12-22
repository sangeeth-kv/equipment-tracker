# Equipment Tracker

## Project Overview

Equipment Tracker is a full-stack web application designed to manage and
monitor equipment and its operational status in real time.

The application allows users to add, view, update and delete equipment
through RESTful APIs backed by MongoDB. Socket.IO is integrated to support
real-time equipment status synchronization across connected clients.

## Features

### Core Features

- [x] Add equipment (API)
- [x] View equipment (API)
- [x] Retrieve equipment by ID
- [x] Update equipment (API)
- [x] Delete equipment (API)
- [x] Server-side request validation
- [x] Centralized error handling
- [x] Socket.IO backend integration
- [ ] Real-time equipment status synchronization across browser tabs
- [ ] Frontend user interface

### Bonus Features

- [ ] User authentication
- [ ] Docker containerization

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js (Planned) |
| Backend | Node.js, Express.js |
| Programming Language | TypeScript |
| Database | MongoDB |
| ODM | Mongoose |
| Validation | Zod |
| Real-time Communication | Socket.IO |
| Security Middleware | Helmet, CORS |
| Environment Configuration | dotenv |
| API Testing | Postman |
| Containerization | Docker (Planned) |

## Project Structure

```text
equipment-tracker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── constants/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── sockets/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
├── docs/
│   ├── API_DESIGN.md
│   └── DATABASE_DESIGN.md
├── .gitignore
└── README.md
```

## Architecture

The backend follows a layered architecture with dependency injection to
maintain separation of concerns, readability and maintainability.

```mermaid
flowchart TD
    A[Client] --> B[Routes]
    B --> C[Validation Middleware]
    C --> D[Controller]
    D --> E[Service]
    E --> F[Repository]
    F --> G[(MongoDB)]
    E -.-> H[Socket.IO]
    H -.-> I[Connected Clients]
```

### Responsibilities

| Layer | Responsibility |
|-------|----------------|
| Routes | Define API endpoints and register middleware |
| Middleware | Handle request validation and errors |
| Controller | Handle HTTP requests and responses |
| Service | Handle business logic |
| Repository | Handle database operations |
| Model | Define database schemas and constraints |
| Socket.IO | Support real-time communication |
| Config | Manage environment variables and database connections |
| Utils | Provide reusable utility functions |

## Getting Started

### Prerequisites

Ensure the following software is installed on your system.

- Node.js (LTS)
- npm
- MongoDB (Local or MongoDB Atlas)
- Git
- Postman (Optional)

### Installation

#### 1. Clone the repository

```bash
git clone <repository-url>
```

#### 2. Navigate to the project directory

```bash
cd <project-folder>
```

#### 3. Switch to the backend development branch

```bash
git switch feature/backendAPIs
```

#### 4. Navigate to the backend directory

```bash
cd backend
```

#### 5. Install dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
NODE_ENV=dev
MONGO_URI=mongodb://127.0.0.1:27017/equipment_tracker
CLIENT_URL=http://localhost:5173
```

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Backend server port | 5000 |
| NODE_ENV | Application environment | dev |
| MONGO_URI | MongoDB connection string | mongodb://127.0.0.1:27017/equipment_tracker |
| CLIENT_URL | Allowed frontend origin | http://localhost:5173 |

> Ensure MongoDB is running before starting the backend server.
> If using MongoDB Atlas, replace MONGO_URI with your connection string.

### Running the Application

#### Backend

Start the development server.

```bash
npm run dev
```

The backend server will be available at:

```text
http://localhost:5000
```

#### Build the Application

```bash
npm run build
```

#### Run the Compiled Application

```bash
npm start
```

### Available Scripts

| Command | Description |
|---------|-------------|
| npm install | Install project dependencies |
| npm run dev | Start the development server with auto-reload |
| npm run build | Compile TypeScript into JavaScript |
| npm start | Start the compiled application |

#### Frontend

Frontend development is pending. Setup instructions will be added
after implementation.

### Running with Docker

Docker configuration is planned as part of the bonus features.

## API Endpoints

Base URL:

```text
http://localhost:5000/api
```

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /equipment | Create equipment |
| GET | /equipment | Retrieve all equipment |
| GET | /equipment/:id | Retrieve equipment by ID |
| PATCH | /equipment/:id | Update equipment |
| DELETE | /equipment/:id | Delete equipment |

## Equipment Status

| Status | Description |
|--------|-------------|
| AVAILABLE | Equipment is available for use |
| IN_USE | Equipment is currently in use |
| PENDING | Equipment is awaiting action |
| DAMAGED | Equipment is damaged |
| MAINTENANCE | Equipment is under maintenance |

## Documentation

- [API Design](./docs/API_DESIGN.md)
- [Database Design](./docs/DATABASE_DESIGN.md)

## Development Progress

### Backend

- [x] Project initialization
- [x] TypeScript configuration
- [x] Express server configuration
- [x] Environment variable validation
- [x] MongoDB connection
- [x] Equipment database schema
- [x] Request validation using Zod
- [x] Repository layer
- [x] Service layer
- [x] Controller layer
- [x] Dependency injection
- [x] Equipment CRUD APIs
- [x] Centralized error handling
- [x] Reusable API response utility
- [x] CORS configuration
- [x] Helmet integration
- [x] Socket.IO server integration
- [x] Graceful server shutdown
- [x] Manual CRUD API testing using Postman

### Frontend

- [ ] Frontend initialization
- [ ] Equipment listing
- [ ] Add equipment form
- [ ] Edit equipment
- [ ] Delete equipment
- [ ] Socket.IO client integration
- [ ] Real-time UI synchronization

### Bonus Features

- [ ] User authentication
- [ ] Docker configuration

### Documentation and Testing

- [x] API documentation
- [x] Database documentation
- [x] Backend setup instructions
- [ ] End-to-end testing
- [ ] Cross-tab real-time synchronization testing
- [ ] Demo video

## Testing

The backend CRUD APIs have been manually tested using Postman.

### Create Equipment

**Method:** POST

**Endpoint:** `/api/equipment`

**Request Body:**

```json
{
  "name": "Underwater Camera",
  "type": "Camera",
  "status": "AVAILABLE"
}
```

### Retrieve All Equipment

**Method:** GET

**Endpoint:** `/api/equipment`

```bash
curl http://localhost:5000/api/equipment
```

For detailed request bodies, response examples and validation errors,
refer to the [API Documentation](./docs/API_DESIGN.md).

## Demo

A demonstration video will be added after completing the frontend
and real-time integration.

## Author

**Sangeeth KV**

Full Stack Developer
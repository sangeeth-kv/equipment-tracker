# Equipment Tracker

Operators share one equipment inventory. When someone changes a camera from Available to In Use, connected dashboards update the row and status counts without a page refresh.

## Run with Docker Compose

Start Docker Desktop or Docker Engine with Compose v2. Open a terminal at the repository root, alongside `docker-compose.yml`. Docker runs MongoDB, the Express API and the React frontend served by Nginx.

1. Create `backend/.env` using the settings below. For a fresh installation, replace the JWT placeholder with a private random value. If you already have an environment file, keep your existing values.

   ```dotenv
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://127.0.0.1:27017/equipment_tracker
   CLIENT_URL=http://localhost:5173
   JWT_SECRET=REPLACE_WITH_A_RANDOM_SECRET
   JWT_EXPIRES_IN=3600
   SEED_USER_NAME=Admin
   SEED_USER_EMAIL=admin@example.com
   SEED_USER_PASSWORD=admin@123
   SEED_USER_2_NAME=User
   SEED_USER_2_EMAIL=user@example.com
   SEED_USER_2_PASSWORD=user@123
   ```

   Generate a secret with a password manager or run this command with Node.js and copy the output into `JWT_SECRET`. Keep `.env` out of Git. The token lifetime is in seconds.

   ```sh
   node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
   ```

2. Start the services from the repository root.

   ```sh
   docker compose up --build -d
   docker compose ps
   ```

3. Once MongoDB and the backend report healthy and the frontend is running, open [http://localhost:8080](http://localhost:8080). Compose overrides the database host with `mongo` and the browser origin with `http://localhost:8080`. Nginx forwards `/api/` and `/socket.io/` to the backend.

### Local demo accounts

The startup script seeds missing users. These example credentials are for a fresh local demo only. Both accounts can manage the same records. Admin and User are display names with equal permissions.

| Name | Email | Password |
| --- | --- | --- |
| Admin | admin@example.com | `admin@123` |
| User | user@example.com | `user@123` |

Existing accounts keep their original passwords. Changing a seed password in the environment does not reset an existing user's password.

### Verify live updates

1. Sign in and open the dashboard in two tabs. For a second operator, use a private window and sign in with the other account.
2. Add **Underwater Camera** with type **Camera** and status **Available**. Confirm it appears in both views.
3. Change the status to **In Use** in the second view. Check the badge and counts in the first view without refreshing.
4. Search by name or type, filter by status, then clear the filters. Edit the name and confirm deletion to test the remaining actions.

### Stop and restart

Run `docker compose down` to stop the application. The named MongoDB volume retains records. Run `docker compose up -d` to restart. Adding `-v` to the shutdown command deletes the volume and its data.

## Run locally without Docker

Use Node.js 24, npm and a running MongoDB instance. The backend reads the same `backend/.env` shown above. A local database and the Compose database have separate records. Seed each database before its first login.

**Terminal 1 — backend** (from the repository root)

```sh
cd backend
npm ci
npx tsx src/scripts/seed.ts
npm run dev
```

Check [the API health endpoint](http://localhost:5000/health).

**Terminal 2 — frontend** (from the repository root)

Create `frontend/.env` with these values.

```dotenv
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Use the same hostname for both services so the browser sends the login cookie consistently.

## Architecture

| Component | Responsibility |
| --- | --- |
| React, TypeScript and Tailwind CSS | Dashboard, forms, search and status filters |
| Axios and TanStack Query | HTTP requests, session state and inventory cache |
| Express, Zod and Mongoose | Authentication, validation and persistent CRUD operations |
| Socket.IO | Broadcasts successful changes to connected clients |
| MongoDB | Stores equipment and user accounts |

The router injects the repository and event publisher into the service. Controllers pass validated requests to the service. After a successful write, the service broadcasts the change and returns the saved result.

```mermaid
flowchart TD
    A[Dashboard] -->|HTTP request| B[Express middleware]
    B --> C[Controller]
    C --> D[Equipment service]
    D --> E[Repository]
    E --> F[(MongoDB)]
    F -->|Write result| E
    E --> D
    D -->|Successful change| G[Socket.IO]
    G --> H[Connected dashboards]
```

## Build and troubleshoot

| Task | Directory | Command |
| --- | --- | --- |
| Check TypeScript | backend | `npm run typecheck` |
| Compile the API | backend | `npm run build` |
| Run compiled API | backend | `npm start` |
| Build the frontend | frontend | `npm run build` |
| Inspect startup and seeding | repository root | `docker compose logs backend` |

If login fails, check the login request in the browser's Network panel. A 401 indicates rejected credentials. A 502 points to the upstream backend. To check which Docker accounts exist without printing password hashes, run the following from the repository root.

```sh
docker compose exec mongo mongosh equipment_tracker --quiet --eval "db.users.find({}, {name:1,email:1,_id:0}).toArray()"
```

If live updates stop, check the connection indicator, sign in again and verify that the Socket.IO connection uses the same host as the dashboard.

## Reference

- [API endpoints, authentication and Socket.IO events](docs/API_DESIGN.md)
- [Database fields, indexes and seed behavior](docs/DATABASE_DESIGN.md)

**Author** Sangeeth KV

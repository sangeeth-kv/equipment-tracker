# Equipment Tracker API

Use `http://localhost:8080` through Docker or `http://localhost:5000` with the local Express server. Paths below include the `/api` prefix. Send JSON bodies with `Content-Type: application/json`.

## Authentication

| Method | Path | Input | Success |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | Email and password | 200, user profile and `accessToken` cookie |
| GET | `/api/auth/me` | Login cookie | 200, current user |
| POST | `/api/auth/logout` | No body | 200, clears the cookie |
| GET | `/health` | No body | 200, API health on the direct Express port |

In Postman, send this example to `POST /api/auth/login` using the [local demo configuration](../README.md). Keep cookies enabled and use the same host for subsequent requests.

```json
{
  "email": "admin@example.com",
  "password": "admin@123"
}
```

The server checks the password against its bcrypt hash and sets an HTTP-only JWT cookie. Browser clients using the separate development ports must send credentials with requests. The server derives the current user ID from the verified JWT. Logout clears the browser cookie. An already connected socket requires separate disconnection.

## Equipment endpoints

Every route below requires the login cookie. Replace `:id` with a 24-character hexadecimal record ID.

| Method | Path | Success | Response data |
| --- | --- | --- | --- |
| POST | `/api/equipment` | 201 | Created item |
| GET | `/api/equipment` | 200 | All items, or an empty array |
| GET | `/api/equipment/:id` | 200 | Matching item |
| PATCH | `/api/equipment/:id` | 200 | Updated item |
| DELETE | `/api/equipment/:id` | 200 | Removed item |

### Request fields

| Field | POST | PATCH | Validation |
| --- | --- | --- | --- |
| `name` | Required | Optional | Trimmed string, 2–100 characters |
| `type` | Required | Optional | Trimmed string, 2–50 characters |
| `status` | Required | Optional | `AVAILABLE`, `IN_USE`, `PENDING`, `MAINTENANCE` or `DAMAGED` |

Send only the fields you want to change in a PATCH request. Omitted values are preserved. The server manages IDs, timestamps and version keys. Unknown request fields fail validation.

### Create an item

Send this body to `POST /api/equipment`.

```json
{
  "name": "Underwater Camera",
  "type": "Camera",
  "status": "AVAILABLE"
}
```

Example 201 response

```json
{
  "success": true,
  "message": "Equipment created successfully",
  "data": {
    "_id": "6b2a16a586564a6e1c066954",
    "name": "Underwater Camera",
    "type": "Camera",
    "status": "AVAILABLE",
    "createdAt": "2026-12-22T06:20:21.258Z",
    "updatedAt": "2026-12-22T06:20:21.258Z",
    "__v": 0
  }
}
```

### Change the status

Use the ID returned by the create request. For the example above, send this body to `PATCH /api/equipment/6b2a16a586564a6e1c066954`.

```json
{ "status": "DAMAGED" }
```

The response includes the complete updated item. Fetch it again with GET on the same path to confirm persistence. DELETE on that path returns the removed item. A subsequent GET returns 404.

## Socket.IO events

Connect a Socket.IO client to the same origin as the API using the default `/socket.io/` path. The server verifies the cookie during the handshake. Clients without valid credentials receive a connection error.

| Event | Payload | Dashboard action |
| --- | --- | --- |
| `equipment:created` | Created record | Add it once by `_id` |
| `equipment:updated` | Updated record | Replace the matching record |
| `equipment:deleted` | ID string | Remove the matching record |

The service broadcasts after a successful write, including to the originating client if connected. Refresh the inventory on reconnect to recover changes missed while offline.

## Errors

| Status | Cause |
| --- | --- |
| 400 | Invalid request fields, unsupported status or malformed equipment ID |
| 401 | Incorrect credentials, missing cookie or invalid or expired JWT |
| 404 | Valid equipment ID with no matching item |
| 500 | Unexpected server failure |

Example 404 response

```json
{ "success": false, "message": "Equipment not found" }
```

See [database design](DATABASE_DESIGN.md) for stored fields and constraints.

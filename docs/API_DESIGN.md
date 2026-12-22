# Equipment Tracker API

Use the equipment endpoints to register items, view inventory, update equipment details and remove records.

| Method | Path | Operation | Success data |
| --- | --- | --- | --- |
| POST | `/api/equipment` | Create an item | Created record |
| GET | `/api/equipment` | List all items | Array of records |
| GET | `/api/equipment/:id` | Retrieve one item | Matching record |
| PATCH | `/api/equipment/:id` | Update selected fields | Updated record |
| DELETE | `/api/equipment/:id` | Delete an item | Deleted record |

## Request format

Send `Content-Type: application/json` with POST and PATCH. GET and DELETE take no request body.

Replace `:id` with the 24-character hexadecimal `_id` returned by POST or GET. For example, use `GET /api/equipment/6b2a16a586564a6e1c066954`.

| Field | Type | POST | PATCH | Allowed values |
| --- | --- | --- | --- | --- |
| `name` | String | Required | Optional | 2–100 characters |
| `type` | String | Required | Optional | 2–50 characters |
| `status` | String | Required | Optional | `PENDING`, `IN_USE`, `DAMAGED`, `MAINTENANCE`, `AVAILABLE` |

Use the exact uppercase status values. The server supplies `_id`, the UTC timestamps `createdAt` and `updatedAt`, and the Mongoose version key `__v`. Omit these fields from request bodies.

## Create equipment

`POST /api/equipment`

**Request body**

```json
{
  "name": "Underwater Camera",
  "type": "Camera",
  "status": "AVAILABLE"
}
```

**Success response**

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

## List all equipment

`GET /api/equipment`

**Success response**

```json
{
  "success": true,
  "message": "Equipment list retrieved successfully",
  "data": [
    {
      "_id": "6b2a16a586564a6e1c066954",
      "name": "Underwater Camera",
      "type": "Camera",
      "status": "AVAILABLE",
      "createdAt": "2026-12-22T06:20:21.258Z",
      "updatedAt": "2026-12-22T06:20:21.258Z",
      "__v": 0
    }
  ]
}
```

## Get equipment by ID

`GET /api/equipment/:id`

**Success response**

This example shows the camera after its status changed to `DAMAGED`.

```json
{
  "success": true,
  "message": "Equipment retrieved successfully",
  "data": {
    "_id": "6b2a16a586564a6e1c066954",
    "name": "Underwater Camera",
    "type": "Camera",
    "status": "DAMAGED",
    "createdAt": "2026-12-22T06:20:21.258Z",
    "updatedAt": "2026-12-22T07:09:29.993Z",
    "__v": 0
  }
}
```

## Update equipment

`PATCH /api/equipment/:id`

Send only the fields that changed. Omitted fields retain their existing values.

**Change the status only**

```json
{
  "status": "DAMAGED"
}
```

**Success response for the status change**

```json
{
  "success": true,
  "message": "Equipment updated successfully",
  "data": {
    "_id": "6b2a16a586564a6e1c066954",
    "name": "Underwater Camera",
    "type": "Camera",
    "status": "DAMAGED",
    "createdAt": "2026-12-22T06:20:21.258Z",
    "updatedAt": "2026-12-22T07:09:29.993Z",
    "__v": 0
  }
}
```

**Change multiple fields in one request**

```json
{
  "name": "Underwater HD Camera",
  "type": "Optical Sensor",
  "status": "IN_USE"
}
```

## Delete equipment

`DELETE /api/equipment/:id`

The response includes the record as it appeared immediately before deletion.

**Success response**

```json
{
  "success": true,
  "message": "Equipment deleted successfully",
  "data": {
    "_id": "6b2a16a586564a6e1c066954",
    "name": "Underwater Camera",
    "type": "Camera",
    "status": "DAMAGED",
    "createdAt": "2026-12-22T06:20:21.258Z",
    "updatedAt": "2026-12-22T07:09:29.993Z",
    "__v": 0
  }
}
```

## Error responses

### Invalid status

POST and PATCH reject unsupported status values such as `ACTIVE`. Each entry in `err` identifies the affected field and explains the validation failure.

```json
{
  "success": false,
  "message": "VALIDATION FAILED",
  "err": [
    {
      "field": "status",
      "msg": "Invalid option: expected one of \"PENDING\"|\"IN_USE\"|\"DAMAGED\"|\"MAINTENANCE\"|\"AVAILABLE\""
    }
  ]
}
```

### Equipment not found

GET by ID, PATCH and DELETE return this error when no record matches the supplied ID.

```json
{
  "success": false,
  "message": "Equipment not found"
}
```


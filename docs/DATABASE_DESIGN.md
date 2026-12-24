# Equipment Tracker database design

The application uses Mongoose to access the MongoDB database `equipment_tracker`. All authenticated operators share one inventory. The user and equipment models have no ownership relationship.

## Equipment

Each document represents one physical item. Two cameras can share the same name and type. The API identifies each by its unique `_id`.

| Field | Stored type | Meaning and constraints |
| --- | --- | --- |
| `_id` | ObjectId | Generated identifier with a unique index |
| `name` | String | Required, trimmed, 2–100 characters |
| `type` | String | Required by the model. The API trims and enforces 2–50 characters. |
| `status` | String | Required enum. The model defaults to `AVAILABLE` when omitted. The create API requires an explicit status. |
| `createdAt` | Date | Creation time |
| `updatedAt` | Date | Most recent timestamped write |
| `__v` | Number | Mongoose version key, initially zero |

Mongoose manages the dates through `timestamps: true`. The repository uses `$set` and `runValidators: true` for updates and returns the updated document. Direct database writes bypass application validation.

| Status | Meaning |
| --- | --- |
| `AVAILABLE` | Ready for use |
| `IN_USE` | Currently in use |
| `PENDING` | Awaiting action |
| `MAINTENANCE` | Under maintenance |
| `DAMAGED` | Reported as damaged |

The model stores the current status. It allows transitions between any two listed values and keeps no history of previous statuses or operators.

### Example equipment document

This MongoDB Extended JSON example shows the camera after the [API walkthrough](API_DESIGN.md) updates its status. HTTP responses serialize the ObjectId and dates as strings.

```json
{
  "_id": { "$oid": "6b2a16a586564a6e1c066954" },
  "name": "Underwater Camera",
  "type": "Camera",
  "status": "DAMAGED",
  "createdAt": { "$date": "2026-12-22T06:20:21.258Z" },
  "updatedAt": { "$date": "2026-12-22T07:09:29.993Z" },
  "__v": 0
}
```

## Users

| Field | Stored type | Meaning and constraints |
| --- | --- | --- |
| `_id` | ObjectId | Unique identifier used in the JWT |
| `name` | String | Required, trimmed display name |
| `email` | String | Required, trimmed, lowercased and indexed for uniqueness |
| `password` | String | Required bcrypt hash, excluded from ordinary queries with `select: false` |
| `createdAt`, `updatedAt` | Date | Mongoose timestamps |

The login repository explicitly selects the password hash to verify credentials. The profile response excludes the hash. Admin and User are account names. No role field controls inventory access.

## Seeding and storage

The [setup guide](../README.md) defines two sets of seed variables. The seeder checks each email independently, skips existing accounts and hashes passwords before inserting missing users. Rerunning it preserves existing passwords and inventory.

| Run mode | Database address | Storage |
| --- | --- | --- |
| Docker Compose | `mongo:27017` within the Compose network | Named volume `mongo_data` mounted at `/data/db` |
| Local development | `127.0.0.1:27017` by default | Local MongoDB data directory |

To verify persistence, create a uniquely named test item, run `docker compose down`, then `docker compose up -d`. Sign in again and search for that item. Avoid the `-v` flag when preserving the database.

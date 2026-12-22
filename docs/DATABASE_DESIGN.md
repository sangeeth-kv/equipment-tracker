# Equipment Tracker — Database Design

## Data model

The application uses MongoDB with Mongoose. Each document represents one physical item and stores its current status. Two cameras can share a name and type. The application uses `_id` to identify the exact camera to retrieve, update or delete.

| Property | Value |
| --- | --- |
| Mongoose model | `Equipment` |
| Exported model | `EquipmentModel` |
| Collection | `equipment` under default Mongoose naming |
| TypeScript type | `Equipment`, inferred with `InferSchemaType<typeof equipmentSchema>` |
| Relationships | No references to other collections |

## Document fields

| Field | BSON type | Source | Rules |
| --- | --- | --- | --- |
| `_id` | ObjectId | Mongoose | Generated for each new document. MongoDB enforces uniqueness. |
| `name` | String | Application | Required. Mongoose trims leading and trailing whitespace before checking the 2–100 character limit. |
| `type` | String | Application | Required. The schema specifies no trimming or length limits. |
| `status` | String | Application or default | Required. Must match a value in `EquipmentStatus`. Defaults to `AVAILABLE` when undefined. |
| `createdAt` | Date | Mongoose | Records when the document was created. |
| `updatedAt` | Date | Mongoose | Records the most recent timestamped write. |
| `__v` | Number | Mongoose | Version key, initially `0`. It does not count every update. |

The schema enables both date fields with `timestamps: true`. A status change replaces the previous value. The document retains no history of earlier statuses or who changed them.

## Equipment status

The schema uses `Object.values(EquipmentStatus)` to validate the status. The API documents five case-sensitive values.

| Value | Meaning |
| --- | --- |
| `PENDING` | Awaiting action |
| `AVAILABLE` | Ready for use |
| `IN_USE` | Currently in use |
| `DAMAGED` | Reported as damaged |
| `MAINTENANCE` | Under maintenance |

The enum limits which values can be stored. The schema defines no restrictions on transitions between them.

## Example document

This MongoDB Extended JSON example shows the camera after its status changed from `AVAILABLE` to `DAMAGED`. The API serializes the ObjectId and dates as strings.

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

## Validation by layer

The [API documentation](./API_DESIGN.md) describes the request rules. Two differences matter when writing directly through the model.

| Field | POST request | Mongoose model |
| --- | --- | --- |
| `type` | Requires 2–50 characters | Requires a nonempty string. A one-character value passes model validation. |
| `status` | Requires an explicit value | Supplies `AVAILABLE` if omitted. Explicit `null` fails required validation. |

Mongoose applies these rules in the application. Direct MongoDB writes bypass Mongoose. For query updates such as `findByIdAndUpdate`, use `runValidators: true` to validate the updated fields.

## Indexes and uniqueness

MongoDB creates a unique index on `_id`. It supports the API's single-item reads, updates and deletes. The schema declares no additional indexes or uniqueness constraints.

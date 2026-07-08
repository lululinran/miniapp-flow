# Case 01: Simple CRUD API

## Response Shape

```json
{
  "code": 0,
  "message": "success",
  "data": {}
}
```

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/items` | List items |
| POST | `/api/items` | Create item |
| GET | `/api/items/:id` | Get item detail |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item |

## Auth

No auth required for this evaluation case.

## DB Mapping

- `items.id` maps to `data.id`
- `items.title` maps to `data.title`
- `items.description` maps to `data.description`
- `items.status` maps to `data.status`
- `items.created_at` maps to `data.createdAt`
- `items.updated_at` maps to `data.updatedAt`

## Error Codes

| Code | Meaning |
| ---: | --- |
| 40001 | Invalid parameter |
| 40401 | Item not found |

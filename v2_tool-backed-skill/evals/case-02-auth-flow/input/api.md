# Case 02: Auth Flow API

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
| POST | `/api/auth/login` | Login with phone and code |
| GET | `/api/users/me` | Get current user profile |
| POST | `/api/auth/logout` | Logout current session |

## Auth

- `/api/auth/login` does not require token auth.
- `/api/users/me` and `/api/auth/logout` require `Authorization: Bearer <token>`.

## DB Mapping

- `users.id` maps to `data.user.id`
- `users.phone` maps to `data.user.phone`
- `users.nickname` maps to `data.user.nickname`
- `login_sessions.token_hash` stores hashed session token
- `login_sessions.expires_at` drives token expiration

## Error Codes

| Code | Meaning |
| ---: | --- |
| 40001 | Invalid parameter |
| 40101 | Missing token |
| 40102 | Invalid or expired token |

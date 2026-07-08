# Case 03: Order or Payment Flow API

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
| POST | `/api/orders` | Create order |
| POST | `/api/orders/:id/payments` | Submit payment |
| GET | `/api/orders/:id/payment-status` | Query payment status |

## Contract Notes

- Payment submission must accept an idempotency key.
- Payment status values: `pending`, `success`, `failed`.
- Duplicate payment submissions with the same idempotency key must not create duplicate payment records.

## Auth

All endpoints require user authentication.

## DB Mapping

- `orders.id` maps to `data.orderId`
- `orders.amount_cents` maps to `data.amountCents`
- `orders.status` maps to `data.orderStatus`
- `payments.idempotency_key` maps to payment request idempotency key
- `payments.status` maps to `data.paymentStatus`

## Error Codes

| Code | Meaning |
| ---: | --- |
| 40001 | Invalid parameter |
| 40101 | Missing or invalid token |
| 40901 | Duplicate payment conflict |

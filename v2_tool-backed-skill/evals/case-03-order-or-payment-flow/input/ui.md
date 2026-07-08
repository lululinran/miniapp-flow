# Case 03: Order or Payment Flow UI

## Pages

- Order confirmation page
- Payment result page

## States

| Page | Normal | Loading | Success | Failure | Pending |
| --- | --- | --- | --- | --- | --- |
| Order confirmation | Shows amount and submit button | Submit loading | Navigate to result | Payment error | Waiting for result |
| Payment result | Shows result | Query loading | Success receipt | Failure reason | Polling state |

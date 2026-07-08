# Case 02: Auth Flow UI

## Pages

- Login page
- Profile page

## States

| Page | Normal | Loading | Error | Permission denied |
| --- | --- | --- | --- | --- |
| Login | Phone/code form | Submit loading | Validation or auth failure | Not applicable |
| Profile | User profile | Loading profile | Retry state | Redirect to login |

# Case 01: Simple CRUD UI

## Pages

- Item list page
- Item detail/edit page
- Item create page

## States

| Page | Normal | Loading | Empty | Error |
| --- | --- | --- | --- | --- |
| Item list | Shows item cards | Skeleton or spinner | Empty prompt | Retry state |
| Item detail/edit | Shows form | Loading form data | Not applicable | Error message |
| Item create | Shows blank form | Submit loading | Not applicable | Validation feedback |

# N5: Students API

A REST-style API built with the built-in `http` module. The data (3 sample students) is kept in an array inside `server.js`, so there is no database and the data resets when the server restarts.

**Run it:** `node server.js` (from this folder). The server listens on `http://localhost:8000`.

## Endpoints

| Method | Endpoint | What it does | Success status |
|---|---|---|---|
| GET | `/api/students` | Returns all students | 200 |
| GET | `/api/students/:id` | Returns one student, or a 404 JSON message if the id does not exist | 200 / 404 |
| POST | `/api/students` | Adds a new student from the JSON body and returns it | 201 |
| PUT | `/api/students/:id` | Updates an existing student from the JSON body | 200 / 404 |
| DELETE | `/api/students/:id` | Removes a student | 200 / 404 |

## Example body for POST and PUT

```json
{ "name": "King Charles Volante", "course": "BSIT" }
```

POST needs both `name` and `course`. PUT changes only the fields that are sent. Every response is JSON. An invalid JSON body returns 400, an unknown route returns 404, and an unsupported method returns 405.

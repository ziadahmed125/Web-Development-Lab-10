# Web-Development-Lab-10

The Lab 9 books API, packaged with Docker, tested by GitHub Actions and deployed on Railway.

## Running the server

```bash
docker compose up --build
```

This starts the server on `http://localhost:5000` and a MongoDB container. Without Compose, set `MONGO_URI` (and optionally `PORT`), then run `npm install` and `npm start`. Run the tests with `npm test`.

## Frontend

A React page in `client/` that lists, adds and deletes books.

```bash
cd client
npm install
npm run dev
```

It calls `http://localhost:5000` unless `VITE_API_URL` is set when it is built. The backend must have `CLIENT_URL=http://localhost:5173` to accept it; Compose already sets this. On Railway it is a second service with Root Directory `/client` and `VITE_API_URL` set to the backend's URL. Set `CLIENT_URL` on the backend to the frontend's URL (no trailing slash) so CORS allows only that site.

## Data model

| Field       | Type    | Notes                                    |
|-------------|---------|------------------------------------------|
| `title`     | String  | Required. Used to find a book in the URL |
| `author`    | String  | Required                                 |
| `year`      | Number  | Optional                                 |
| `available` | Boolean | Defaults to `true`                       |

MongoDB also adds an `_id` and a `__v` field to every book.

## API Documentation

| Method | Path            | Description            |
|--------|-----------------|------------------------|
| GET    | `/api/health`   | Check the server is up |
| GET    | `/books`        | Get all books          |
| GET    | `/books/:title` | Get one book by title  |
| POST   | `/books`        | Add a new book         |
| DELETE | `/books/:title` | Delete a book by title |

Titles with spaces must be URL-encoded in the path, for example `Clean%20Code`.

### GET /books

Returns every book in the database.

- **Response `200 OK`**: an array of book objects.

### GET /books/:title

Returns the book with the given title.

- **Response `200 OK`**: the book object.
- **Response `404 Not Found`**: `{ "message": "Book not found" }`

### POST /books

Adds a new book. `available` is set to `true`.

- **Request body (JSON)**:

```json
{ "title": "Refactoring", "author": "Martin Fowler", "year": 1999 }
```

- **Response `201 Created`**: the new book object.
- **Response `400 Bad Request`**: if `title` or `author` is missing.

### DELETE /books/:title

Deletes the book with the given title.

- **Response `200 OK`**: `{ "message": "Book deleted successfully" }`
- **Response `404 Not Found`**: `{ "message": "Book not found" }`

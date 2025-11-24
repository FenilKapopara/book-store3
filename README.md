# Developing Back-End Apps with Node.js and Express — Books Shop API

Implements all endpoints and Axios client scripts required by the peer-graded assignment.

## Start
```bash
npm install
npm run dev   # http://localhost:5000
```

## Endpoints
- GET `/books` – Task 1
- GET `/books/isbn/:isbn` – Task 2
- GET `/books/author/:author` – Task 3
- GET `/books/title/:title` – Task 4
- GET `/books/review/:isbn` – Task 5
- POST `/register` – Task 6
- POST `/login` – Task 7
- PUT `/auth/review/:isbn` – Task 8 (token required)
- DELETE `/auth/review/:isbn` – Task 9 (token required)

## Client scripts
- `npm run client:callbacks` – Task 10 (async callback)
- `npm run client:promises` – Tasks 11–13 (promises)

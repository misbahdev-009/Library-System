# Library Management System API

Node.js, Express and MongoDB REST API.

## Setup
1. Install Node.js and start MongoDB (local MongoDB or Atlas).
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `MONGO_URI` and a strong `JWT_SECRET`.
4. Run `npm run seed` to create the first administrator.
5. Run `npm run dev`.

Base URL: `http://localhost:5000/api`

Seed admin: `admin@library.com` / `Admin12345` (change this password immediately).

## Authentication
Send `Authorization: Bearer YOUR_JWT` for protected endpoints. Public registration always creates a Member. Admin/Librarian accounts should be created by a trusted administrator directly in the database or through a secured admin provisioning process; never accept role from public registration.

## Endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| GET | `/auth/me` | Authenticated |
| GET | `/books` | Public |
| GET | `/books/:id` | Public |
| POST | `/books` | Admin, Librarian |
| PATCH | `/books/:id` | Admin, Librarian |
| DELETE | `/books/:id` | Admin |
| GET | `/members` | Admin, Librarian |
| POST | `/members` | Admin, Librarian |
| PATCH | `/members/:id` | Admin, Librarian |
| PATCH | `/members/:id/deactivate` | Admin, Librarian |
| POST | `/borrows` | Authenticated |
| PATCH | `/borrows/:id/return` | Owner or staff |
| GET | `/borrows/history` | Authenticated |
| GET | `/borrows/overdue` | Admin, Librarian |

## Examples
Register: `{ "name":"Ali", "email":"ali@example.com", "password":"Password123" }`

Login: `{ "email":"admin@library.com", "password":"Admin12345" }`

Create book: `{ "title":"Clean Code", "author":"Robert C. Martin", "category":"Programming", "isbn":"9780132350884", "totalCopies":4 }`

Borrow: `{ "bookId":"BOOK_MONGODB_ID" }` (Admin/Librarian may also pass `memberId`).

Book filters: `/books?title=clean&author=martin&category=programming&page=1&limit=10&available=true`

Borrow rules are configured with `BORROW_LIMIT`, `BORROW_DAYS`, and `FINE_PER_DAY` in `.env`. Fine is calculated in currency units configured by your project policy.

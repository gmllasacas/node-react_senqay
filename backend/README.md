# Senqay Backend

Express + Sequelize REST API for storing and querying contact form submissions, supporting both SQLite (local/lightweight) and MySQL.

## Prerequisites

- Node.js
- MySQL (only required when `DB_DIALECT=mysql`)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file from `.env.example` and configure your environment variables:
   - `PORT` - Server port (default: `4000`)
   - `REACT_APP_FRONTEND_HOST` - Allowed CORS origin (default: `http://localhost:3000`)
   - `DB_DIALECT` - `sqlite` or `mysql` (default: `mysql`)
   - `DB_STORAGE` - Path to the SQLite database file when `DB_DIALECT=sqlite` (default: `./database.sqlite`)
   - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_SCHEMA` - MySQL connection settings when `DB_DIALECT=mysql`
   - `LIST_PER_PAGE` - Page size when using `?page=` pagination (default: `10`)

## Running

```bash
node server.js
```

## Testing

Runs the test suite using Node's built-in test runner with an in-memory SQLite database:

```bash
npm test
```

## API Endpoints

- `GET /` - Health check returning the configured `frontend_host`
- `POST /api/contact` - Create a contact submission. Required JSON fields: `first_name`, `last_name`, `email`, `phone`, `message`
- `GET /api/contact` - List contact submissions. Supports optional `?email=` filtering and `?page=` pagination

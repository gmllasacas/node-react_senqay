# Senqay

![Next.js](https://img.shields.io/badge/Next.js-13.2.1-000000?style=flat&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat&logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-4.18.2-000000?style=flat&logo=express&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-6.32.0-52B0E7?style=flat&logo=sequelize&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Supported-003B57?style=flat&logo=sqlite&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Supported-4479A1?style=flat&logo=mysql&logoColor=white)

English | [Español](README.es.md)

Full-stack web application for Senqay, composed of a Next.js frontend and an Express + Sequelize backend API.

## Project Structure

- `frontend/` - Next.js 13 web application and contact form ([Frontend README](frontend/README.md))
- `backend/` - Express REST API with Sequelize supporting SQLite and MySQL ([Backend README](backend/README.md))

## Quick Start

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
node server.js
```

Run backend tests:

```bash
cd backend
npm test
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Set `REACT_APP_BACKEND_HOST` in `frontend/.env` to point to the running backend (for example, `http://localhost:4000`).

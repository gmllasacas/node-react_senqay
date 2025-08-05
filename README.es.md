# Senqay

![Next.js](https://img.shields.io/badge/Next.js-13.2.1-000000?style=flat&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat&logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-4.18.2-000000?style=flat&logo=express&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-6.32.0-52B0E7?style=flat&logo=sequelize&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Soportado-003B57?style=flat&logo=sqlite&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Soportado-4479A1?style=flat&logo=mysql&logoColor=white)

[English](README.md) | Español

Aplicación web full-stack para Senqay, compuesta por un frontend en Next.js y una API backend en Express + Sequelize.

## Estructura del Proyecto

- `frontend/` - Aplicación web en Next.js 13 y formulario de contacto ([README del Frontend](frontend/README.md))
- `backend/` - API REST en Express con Sequelize compatible con SQLite y MySQL ([README del Backend](backend/README.md))

## Inicio Rápido

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
node server.js
```

Ejecutar pruebas del backend:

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

Configura `REACT_APP_BACKEND_HOST` en `frontend/.env` apuntando al servidor backend activo (por ejemplo, `http://localhost:4000`).

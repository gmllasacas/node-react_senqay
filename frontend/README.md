# Senqay Frontend

Next.js 13 web application for Senqay, including the landing pages and contact form integrated with the Senqay backend API.

## Prerequisites

- Node.js

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure `.env` with the backend API URL:
   - `REACT_APP_BACKEND_HOST` - Base URL of the backend server (e.g. `http://localhost:4000`)

## Scripts

- `npm run dev` - Start the Next.js development server (default: `http://localhost:3000`)
- `npm run build` - Build the production bundle
- `npm run export` - Export a static build to `out/`
- `npm start` - Run the custom production server (`server.js`)
- `npm run lint` - Run Next.js ESLint checks
- `npm run sass` - Watch and compile `public/assets/scss/style.scss` to `public/assets/css/style.css`

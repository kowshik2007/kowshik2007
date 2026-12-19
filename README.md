# ALL IN

ALL IN is a full-stack technology ecosystem MVP built with React, Vite, Tailwind CSS, Node.js, Express, and MongoDB.

## Features

- Futuristic responsive landing page
- Secure registration and login with bcrypt password hashing
- HTTP-only JWT session cookies
- Protected user dashboard
- Local smart calculator and unit converter
- Local password generator and strength score
- MongoDB-backed personal notes
- Dark/light mode
- Modular AI API endpoint
- Live AI when `OPENAI_API_KEY` is configured

AI, messaging, learning, and business modules are structured as MVP workspaces. The AI endpoint clearly reports configuration or provider errors; it does not simulate responses.

## Setup in VS Code

1. Install Node.js 20+ and MongoDB Community or use MongoDB Atlas.
2. Open this repository in VS Code.
3. Run:

   ```bash
   npm install
   cp server/.env.example server/.env
   ```

4. Edit `server/.env`:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/all-in
   JWT_SECRET=replace-with-a-long-random-secret
   CLIENT_ORIGIN=http://localhost:5173
   OPENAI_API_KEY=
   ```

5. Start MongoDB.
6. Run:

   ```bash
   npm run dev
   ```

7. Open `http://localhost:5173`.

## Scripts

- `npm run dev` — start frontend and backend
- `npm run build` — build the React app
- `npm start` — start the Express server

The API health route is `GET /api/health`.

## Environment and secrets

Never commit `server/.env`, JWT secrets, database credentials, or API keys. A production deployment should set `NODE_ENV=production`, `JWT_SECRET`, `MONGODB_URI`, and `CLIENT_ORIGIN`.

## Public deployment (Render + MongoDB Atlas)

The included `render.yaml` configures one public Render web service to build the React frontend and serve it alongside the Express API. The service needs a MongoDB Atlas connection string; it is deliberately not stored in this repository.

1. Create a free MongoDB Atlas cluster and database user.
2. In Atlas Network Access, add Render's outbound IP ranges or, for a quick development deployment, `0.0.0.0/0` (restrict access again when possible). Use a strong database password.
3. Copy the Atlas connection string and replace the password placeholder. Use the database name `all-in`.
4. Push this repository to GitHub.
5. In Render, choose **New → Blueprint**, select this GitHub repository, and apply `render.yaml`.
6. In the new service's environment settings, set `MONGODB_URI` to the Atlas connection string. Render generates `JWT_SECRET` automatically.
7. Wait for the deploy and open the `.onrender.com` URL shown by Render. Verify `/api/health` reports `"database":"connected"`.

The free Render service may sleep when idle and take a short time to wake up. Keep `server/.env` and all database credentials private; never commit them.

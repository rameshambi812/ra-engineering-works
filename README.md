# R. A. Engineering Works

Full-stack company website for R. A. Engineering Works, focused on designing and manufacturing sugar and distillery turnkey projects.

## Run locally

```powershell
cd "E:\NewFolder\Learn\ra-engineering-works"
npm install
npm run build
npm start
```

Open `http://localhost:5000`.

For development:

```powershell
npm run dev
```

## Environment variables

Copy `.env.example` to `.env` on your server or set these variables in your hosting dashboard.

```text
PORT=5000
ADMIN_TOKEN=change-this-strong-admin-password
CORS_ORIGIN=*
DATA_DIR=./data
```

`ADMIN_TOKEN` protects the inquiry list API. Use a long private value on hosting.

## Online deployment

Recommended simple option: Render.

1. Create a GitHub repository and push this project.
2. In Render, create a new Web Service from the repository.
3. Use:
   - Build command: `npm install`
   - Start command: `npm start`
4. Add environment variables:
   - `ADMIN_TOKEN`: your private admin password/token
   - `CORS_ORIGIN`: `*` or your website domain
   - `DATA_DIR`: `/opt/render/project/src/data`
5. Deploy.

The app serves the built React frontend and Express API from the same Node service.

## API

Public:

- `GET /api/company`
- `GET /api/services`
- `GET /api/projects`
- `GET /api/process`
- `POST /api/inquiries`
- `GET /api/health`

Protected:

- `GET /api/inquiries`

Use the admin token:

```powershell
Invoke-RestMethod -Uri "https://your-domain.com/api/inquiries" -Headers @{ Authorization = "Bearer YOUR_ADMIN_TOKEN" }
```

## Production notes

The project now stores inquiries in `data/inquiries.json`, so form submissions survive server restarts. For larger traffic or multiple server instances, replace this file store with MongoDB, PostgreSQL, or another managed database.

# Nithin Joshva — Portfolio (MERN)

React (Vite) + Express + MongoDB Atlas, animated UI (Framer Motion), deployable on Vercel.

- `/` — portfolio built from the resume + "Leave your details" form
- `/contacts` — Contact List page (passcode-protected; reads from Atlas)
- `api/index.js` — Express app as a Vercel serverless function (`server/app.js`)

## Run locally
```bash
npm install && npm --prefix client install
cp .env.example .env        # fill in MONGODB_URI and ADMIN_KEY
npm run dev                 # API :5000 + Vite :5173
```

## Environment variables (set in Vercel → Project → Settings → Environment Variables)
| Name | Purpose |
|---|---|
| `MONGODB_URI` | Atlas connection string (database `portfolio` is used) |
| `ADMIN_KEY` | Passcode to open the Contact List page |
| `ALLOW_PUBLIC_LIST` | optional, `true` makes the list public (not recommended) |

Atlas → Network Access must allow `0.0.0.0/0` (Vercel has no fixed IPs).

## Deploy
Push to GitHub, import the repo in Vercel (settings are read from `vercel.json`), add the env vars, deploy.
Every later `git push` redeploys automatically.

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import app from './app.js';

const port = process.env.PORT || 5000;
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../client/dist');
// Serve the built React app when running `npm start` (not used on Vercel)
app.use(express.static(dist));
app.get(/^\/(?!api\/).*/, (_req, res, next) => res.sendFile(path.join(dist, 'index.html'), (e) => e && next()));
app.listen(port, () => console.log(`API running on http://localhost:${port}`));

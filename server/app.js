import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import crypto from 'node:crypto';

const app = express();
app.set('trust proxy', 1);
app.use(cors());
app.use(express.json({ limit: '20kb' }));

/* ---------- DB (cached for serverless) ---------- */
let cached = globalThis.__mongoose;
if (!cached) cached = globalThis.__mongoose = { conn: null, promise: null };

async function connectDB() {
  if (cached.conn) return cached.conn;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set');
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, { dbName: 'portfolio', serverSelectionTimeoutMS: 8000, bufferCommands: false })
      .then((m) => m);
  }
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }
  return cached.conn;
}

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    college: { type: String, required: true, trim: true, maxlength: 120 },
    age: { type: Number, required: true, min: 5, max: 100 },
    city: { type: String, required: true, trim: true, maxlength: 60 },
    district: { type: String, required: true, trim: true, maxlength: 60 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
  },
  { timestamps: true }
);
const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);

/* ---------- helpers ---------- */
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[+]?[0-9\s-]{7,15}$/;

function safeEqual(a = '', b = '') {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function requireAdmin(req, res, next) {
  // Set ALLOW_PUBLIC_LIST=true to make the contact list open to everyone.
  if (process.env.ALLOW_PUBLIC_LIST === 'true') return next();
  const key = process.env.ADMIN_KEY;
  if (!key) return res.status(500).json({ error: 'ADMIN_KEY is not configured on the server' });
  if (!safeEqual(req.get('x-admin-key') || '', key)) {
    return res.status(401).json({ error: 'Invalid passcode' });
  }
  next();
}

const submitLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many submissions, please try again later.' },
});

const withDB = (fn) => async (req, res) => {
  try {
    await connectDB();
    await fn(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
};

/* ---------- routes ---------- */
app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post(
  '/api/contacts',
  submitLimiter,
  withDB(async (req, res) => {
    const b = req.body || {};
    const data = {
      name: String(b.name ?? '').trim(),
      college: String(b.college ?? '').trim(),
      age: Number(b.age),
      city: String(b.city ?? '').trim(),
      district: String(b.district ?? '').trim(),
      email: String(b.email ?? '').trim().toLowerCase(),
      phone: String(b.phone ?? '').trim(),
    };
    if (b.website) return res.status(201).json({ ok: true }); // honeypot for bots
    for (const k of ['name', 'college', 'city', 'district']) {
      if (!data[k]) return res.status(400).json({ error: `${k} is required` });
    }
    if (!Number.isFinite(data.age) || data.age < 5 || data.age > 100)
      return res.status(400).json({ error: 'Enter a valid age' });
    if (!emailRe.test(data.email)) return res.status(400).json({ error: 'Enter a valid email' });
    if (!phoneRe.test(data.phone)) return res.status(400).json({ error: 'Enter a valid phone number' });

    const doc = await Contact.create(data);
    res.status(201).json({ ok: true, id: doc._id });
  })
);

app.get(
  '/api/contacts',
  requireAdmin,
  withDB(async (_req, res) => {
    const list = await Contact.find().sort({ createdAt: -1 }).limit(500).lean();
    res.json(list);
  })
);

app.delete(
  '/api/contacts/:id',
  requireAdmin,
  withDB(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Bad id' });
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  })
);

export default app;

import path from 'node:path';
import { fileURLToPath } from 'node:url';

import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import { config } from './config.js';
import { sendTelegram } from './notify.js';
import { contactSchema } from './validators.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '../../public');

const app = express();

app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '20kb' }));

app.use(
  '/api/',
  rateLimit({
    windowMs: 60_000,
    limit: Number.isFinite(config.rateLimitPerMinute) ? config.rateLimitPerMinute : 10,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    telegram: config.enableTelegram
  });
});

app.post('/api/contact', async (req, res) => {
  const parsed = contactSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: 'INVALID_FORM' });
  }

  const payload = parsed.data;

  // Honeypot spam trap: silently accept, but do nothing.
  if (payload.company) {
    return res.status(204).end();
  }

  try {
    await sendTelegram(payload);
    return res.json({ ok: true });
  } catch (e) {
    console.error('Contact notify failed:', e);
    return res.status(502).json({ ok: false, error: 'DELIVERY_FAILED' });
  }
});

app.use(express.static(publicDir, { extensions: ['html'] }));

// SPA-ish fallback for direct hits
app.get('*', (req, res) => res.sendFile(path.join(publicDir, 'index.html')));

app.listen(config.port, () => {
  console.log(`Server listening on :${config.port}`);
});
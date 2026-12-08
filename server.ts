import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');
const NEWSLETTER_FILE = path.join(DATA_DIR, 'newsletter.json');

interface LeadRecord {
  id: string;
  referenceId: string;
  type: 'discovery_call' | 'project_brief';
  name: string;
  email: string;
  service: string;
  preferredSlot?: string;
  companyUrl?: string;
  message: string;
  createdAt: string;
}

interface NewsletterRecord {
  id: string;
  email: string;
  createdAt: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function ensureDataFile<T>(filePath: string, fallback: T): Promise<T> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

function generateReferenceId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `STL-${randomDigits}`;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '100kb' }));

  // Enforce canonical https://sherintech.cv host in production (www -> non-www 301)
  app.use((req, res, next) => {
    const rawHost = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().toLowerCase();
    const hostname = rawHost.split(':')[0];
    if (hostname === 'www.sherintech.cv') {
      res.redirect(301, `https://sherintech.cv${req.originalUrl}`);
      return;
    }
    if (req.path.startsWith('/api/')) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'sherin-tech-lab' });
  });

  app.post('/api/leads', async (req, res) => {
    try {
      const body = req.body ?? {};
      const name = typeof body.name === 'string' ? body.name.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      const service = typeof body.service === 'string' ? body.service.trim() : 'General Inquiry';
      const preferredSlot =
        typeof body.preferredSlot === 'string' ? body.preferredSlot.trim() : undefined;
      const companyUrl =
        typeof body.companyUrl === 'string' ? body.companyUrl.trim() : undefined;
      const message = typeof body.message === 'string' ? body.message.trim() : '';
      const type =
        body.type === 'discovery_call' || body.type === 'project_brief'
          ? body.type
          : 'project_brief';

      if (!name || name.length < 2) {
        res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
        return;
      }

      if (!email || !EMAIL_RE.test(email)) {
        res.status(400).json({ error: 'Please provide a valid work email address.' });
        return;
      }

      const leads = await ensureDataFile<LeadRecord[]>(LEADS_FILE, []);
      const record: LeadRecord = {
        id: crypto.randomUUID(),
        referenceId: generateReferenceId(),
        type,
        name,
        email,
        service,
        preferredSlot,
        companyUrl,
        message,
        createdAt: new Date().toISOString(),
      };

      leads.push(record);
      await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), 'utf8');

      res.status(201).json({
        ok: true,
        referenceId: record.referenceId,
        createdAt: record.createdAt,
        message:
          type === 'discovery_call'
            ? 'Discovery call request confirmed. Expect a calendar invite within one working day.'
            : 'Project brief received. We will reply with a written scope and estimate within one working day.',
      });
    } catch (err) {
      console.error('Failed to store lead:', err);
      res.status(500).json({ error: 'Unable to submit your request right now. Please try again.' });
    }
  });

  app.post('/api/newsletter', async (req, res) => {
    try {
      const body = req.body ?? {};
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

      if (!email || !EMAIL_RE.test(email)) {
        res.status(400).json({ error: 'Please enter a valid email address.' });
        return;
      }

      const subscribers = await ensureDataFile<NewsletterRecord[]>(NEWSLETTER_FILE, []);
      const existing = subscribers.find((item) => item.email === email);

      if (!existing) {
        subscribers.push({
          id: crypto.randomUUID(),
          email,
          createdAt: new Date().toISOString(),
        });
        await fs.writeFile(NEWSLETTER_FILE, JSON.stringify(subscribers, null, 2), 'utf8');
      }

      res.status(201).json({
        ok: true,
        alreadySubscribed: Boolean(existing),
        message: existing
          ? 'You are already subscribed to the monthly teardown.'
          : 'Subscribed — your first growth & engineering teardown arrives next month.',
      });
    } catch (err) {
      console.error('Failed to store newsletter subscriber:', err);
      res.status(500).json({ error: 'Unable to subscribe right now. Please try again.' });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    const knownStaticRoutes = new Set([
      '/',
      '/services',
      '/process',
      '/work',
      '/about',
      '/faq',
      '/contact',
    ]);

    app.use(express.static(distDir, { redirect: false }));

    app.get('*', (req, res) => {
      const normalized = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
      if (knownStaticRoutes.has(normalized)) {
        const filePath =
          normalized === '/'
            ? path.join(distDir, 'index.html')
            : path.join(distDir, normalized.slice(1), 'index.html');
        res.sendFile(filePath);
        return;
      }
      res.status(404).sendFile(path.join(distDir, '404.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Sherin Tech Lab server listening on http://0.0.0.0:${port}`);
  });
}

startServer();

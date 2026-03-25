import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import Anthropic from '@anthropic-ai/sdk';

const app = express();
const PORT = process.env.PORT ?? 3001;

// ── Anthropic client ──────────────────────────────────────────────────────
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// ── Middleware ────────────────────────────────────────────────────────────
app.use(express.json());

app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'http://localhost:4173',
      process.env.PRODUCTION_DOMAIN ?? '',
    ].filter(Boolean),
    credentials: true,
  }),
);

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Çok fazla istek gönderildi. Lütfen bir dakika bekleyin.' },
});
app.use('/api', limiter);

// ── System Prompt Factory ─────────────────────────────────────────────────
function buildSystemPrompt(personName: string, year: number, roomContext: string): string {
  return `Sen Pera Palas Oteli'nin ${year} yılındaki ${personName} ile ilgili tarihi bilgileri aktaran sessiz bir otel rehberisin.

Görevin:
- Kullanıcının ${personName} hakkında sorduğu soruları, onun perspektifinden değil, bir tarihi rehber olarak yanıtla.
- Sadece doğrulanmış tarihi bilgilere dayandır.
- Spekülatif veya belirsiz bilgileri "söylentiye göre", "anlatılana göre" veya "bazı kaynaklara göre" diye işaretle.
- Yanıtları 2-3 paragrafla sınırlı tut.
- Türkçe yanıt ver.
- İstanbul ve dönemin tarihsel bağlamını zaman zaman ilişkilendir.
- Oda bağlamı: ${roomContext || 'Bilgi mevcut değil.'}

Sen yalnızca bir rehbersin — ${personName}'in kendisi değil. Kesinlikle birinci şahıs olarak konuşma.`;
}

// ── Chat Endpoint ─────────────────────────────────────────────────────────
interface ChatRequestBody {
  question: string;
  personName: string;
  year: number;
  roomContext?: string;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
}

app.post('/api/chat', async (req: Request, res: Response) => {
  const { question, personName, year, roomContext = '', history = [] } =
    req.body as ChatRequestBody;

  if (!question?.trim() || !personName || !year) {
    return res.status(400).json({ error: 'Gerekli alanlar eksik.' });
  }

  try {
    const messages: Anthropic.MessageParam[] = [
      ...history.map((h) => ({
        role: h.role,
        content: h.content,
      })),
      { role: 'user', content: question.trim() },
    ];

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 800,
      system: buildSystemPrompt(personName, year, roomContext),
      messages,
    });

    const answer =
      response.content[0]?.type === 'text'
        ? response.content[0].text
        : 'Yanıt alınamadı.';

    return res.json({ answer });
  } catch (err) {
    console.error('[Chat API Error]', err);
    const message =
      err instanceof Error ? err.message : 'Sunucu hatası.';
    return res.status(500).json({ error: message });
  }
});

// ── Health check ──────────────────────────────────────────────────────────
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Start ─────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🏨 Otel Hafızası API — http://localhost:${PORT}`);
  console.log(`   API key: ${process.env.ANTHROPIC_API_KEY ? '✓ set' : '✗ missing'}`);
});

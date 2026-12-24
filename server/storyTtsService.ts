import crypto from 'node:crypto';
import type { Express, Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

// TTS requires v1beta (SDK 3.0+ defaults to v1).
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const TTS_MODEL = 'gemini-3.8-flash-lite-tts';
const MAX_TEXT_LENGTH = 600;
const MAX_CACHE_ENTRIES = 120;

const wavCache = new Map<string, Buffer>();
const inFlight = new Map<string, Promise<Buffer>>();

type GeminiVoice = 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr';

interface VoiceSpec {
  voice: GeminiVoice;
  baseStyle: string;
}

const FEMALE_BOSS_PATTERNS = [
  'thalassa',
  'pyra',
  'zephyria',
  'seraph',
  'matron',
  'siren',
  'valkyrie',
  'priestess',
  'empress',
  'queen',
];

const EXPRESSION_STYLE_MAP: Record<string, string> = {
  neutral: '',
  angry: 'intense, fierce, forceful',
  fierce: 'intense, fierce, battle-ready',
  shout: 'urgent, loud, dramatic',
  shocked: 'startled, breathless, urgent',
  surprised: 'startled, breathless',
  sad: 'sorrowful, quiet, heavy',
  somber: 'grave, quiet, somber',
  worried: 'tense, anxious, hurried',
  happy: 'warm, relieved, uplifting',
  smile: 'warm, assured, friendly',
  smirk: 'confident, sly, mocking',
  determined: 'firm, resolute, heroic',
  resolve: 'firm, resolute, heroic',
  grim: 'dark, ominous, low',
};

function resolveVoiceSpec(params: {
  speaker: string;
  name: string;
  portrait?: string;
  heroGender?: string;
  expression?: string;
}): VoiceSpec {
  const speaker = params.speaker.toLowerCase();
  const name = params.name.toLowerCase();
  const portrait = (params.portrait ?? '').toLowerCase();
  const combined = `${name} ${portrait}`;

  let voice: GeminiVoice = 'Charon';
  let baseStyle = 'Clear, theatrical fantasy RPG voice acting';

  if (speaker === 'narrator') {
    voice = 'Charon';
    baseStyle = 'Deep, resonant fantasy chronicler narrating an epic cutscene, measured pacing';
  } else if (speaker === 'bramble') {
    voice = 'Zephyr';
    baseStyle = 'Polite, endearing, slightly whimsical tiny folded-paper guardian with warm earnest charm';
  } else if (speaker === 'hero') {
    if (params.heroGender === 'girl') {
      voice = 'Kore';
      baseStyle = 'Courageous, determined young heroine in a fantasy RPG';
    } else {
      voice = 'Puck';
      baseStyle = 'Courageous, determined young hero in a fantasy RPG';
    }
  } else if (speaker === 'lyra') {
    voice = 'Kore';
    baseStyle = 'Poised, intelligent arcane scholar, calm yet passionate';
  } else if (speaker === 'vance') {
    voice = 'Fenrir';
    baseStyle = 'Commanding, weathered veteran guard captain, steady authority';
  } else if (speaker === 'rowan') {
    voice = 'Puck';
    baseStyle = 'Alert, nimble scout speaking briskly with warm confidence';
  } else if (speaker === 'garrik') {
    voice = 'Fenrir';
    baseStyle = 'Gruff, booming master blacksmith with hearty grit';
  } else if (speaker === 'malakor' || portrait === 'malakor' || portrait === 'nyxor') {
    voice = 'Charon';
    baseStyle = 'Cold, menacing, calculating dark sorcerer villain, slow deliberate menace';
  } else if (speaker === 'enemy') {
    const isFemaleBoss = FEMALE_BOSS_PATTERNS.some((kw) => combined.includes(kw));
    if (isFemaleBoss) {
      voice = 'Kore';
      baseStyle = 'Regal, commanding, ominous fantasy boss sovereign';
    } else if (
      combined.includes('raider') ||
      combined.includes('captain') ||
      combined.includes('corsair') ||
      combined.includes('admiral') ||
      combined.includes('reaver')
    ) {
      voice = 'Fenrir';
      baseStyle = 'Rough, aggressive pirate warlord boss with booming swagger';
    } else {
      voice = 'Charon';
      baseStyle = 'Imposing, booming ancient boss guardian speaking with dread power';
    }
  } else if (speaker === 'npc') {
    voice = name.includes('lady') || name.includes('sister') || name.includes('queen')
      ? 'Kore'
      : 'Fenrir';
    baseStyle = 'Seasoned fantasy townsperson speaking earnestly';
  }

  const exprMod = params.expression
    ? EXPRESSION_STYLE_MAP[params.expression.toLowerCase()] ?? ''
    : '';
  return {
    voice,
    baseStyle: exprMod ? `${baseStyle}; tone: ${exprMod}` : baseStyle,
  };
}

function getCache(key: string): Buffer | undefined {
  const existing = wavCache.get(key);
  if (!existing) return undefined;
  // Refresh LRU recency
  wavCache.delete(key);
  wavCache.set(key, existing);
  return existing;
}

function setCache(key: string, buf: Buffer): void {
  if (wavCache.has(key)) wavCache.delete(key);
  wavCache.set(key, buf);
  while (wavCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = wavCache.keys().next().value;
    if (!oldestKey) break;
    wavCache.delete(oldestKey);
  }
}

async function synthesizeLine(
  text: string,
  voice: GeminiVoice,
  style: string
): Promise<Buffer> {
  const interaction = await audioAi.interactions.create({
    model: TTS_MODEL,
    input: [
      {
        type: 'text',
        text,
        annotations: [
          {
            type: 'speech_metadata',
            style,
          },
        ],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [
        {
          language: 'en-US',
          voice,
        },
      ],
    },
    store: false,
  });

  const audio = interaction.output_audio;
  if (!audio?.data) {
    throw new Error('TTS model returned no audio data.');
  }
  return Buffer.from(audio.data, 'base64');
}

let rateLimitedUntil = 0;
let rateLimitLogged = false;

function isRateLimitError(err: unknown): boolean {
  const status = (err as { status?: number })?.status;
  if (status === 429) return true;
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return /429|rate limit|too_many_requests|quota/i.test(msg);
}

function parseRetryDelayMs(err: unknown): number {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  const isDaily = /per day|daily/i.test(msg);
  const hMatch = msg.match(/(\d+)h/);
  const mMatch = msg.match(/(\d+)m/);
  const sMatch = msg.match(/(\d+)s/);
  if (hMatch || mMatch || sMatch) {
    const hrs = hMatch ? parseInt(hMatch[1], 10) : 0;
    const mins = mMatch ? parseInt(mMatch[1], 10) : 0;
    const secs = sMatch ? parseInt(sMatch[1], 10) : 0;
    const ms = (hrs * 3600 + mins * 60 + secs) * 1000;
    if (ms > 0) return Math.min(ms, 24 * 60 * 60 * 1000);
  }
  return isDaily ? 60 * 60 * 1000 : 2 * 60 * 1000;
}

export function registerStoryTtsRoutes(app: Express): void {
  app.post('/api/story-tts', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error: 'Voiceover requires GEMINI_API_KEY to be configured in Settings > Secrets.',
        });
        return;
      }

      const body = (req.body ?? {}) as Record<string, unknown>;
      const rawText = typeof body.text === 'string' ? body.text.trim() : '';
      if (!rawText) {
        res.status(400).json({ error: 'Missing dialogue text.' });
        return;
      }
      const text = rawText.replace(/\s+/g, ' ').slice(0, MAX_TEXT_LENGTH);
      const speaker = typeof body.speaker === 'string' ? body.speaker.slice(0, 40) : 'narrator';
      const name = typeof body.name === 'string' ? body.name.slice(0, 80) : '';
      const portrait = typeof body.portrait === 'string' ? body.portrait.slice(0, 60) : '';
      const expression = typeof body.expression === 'string' ? body.expression.slice(0, 40) : '';
      const heroGender = body.heroGender === 'girl' ? 'girl' : 'boy';

      const spec = resolveVoiceSpec({ speaker, name, portrait, heroGender, expression });
      const cacheKey = crypto
        .createHash('sha256')
        .update(`${spec.voice}|${spec.baseStyle}|${text}`)
        .digest('hex');

      const cached = getCache(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'private, max-age=86400');
        res.setHeader('X-TTS-Cache', 'HIT');
        res.send(cached);
        return;
      }

      const now = Date.now();
      if (now < rateLimitedUntil) {
        const retryAfterSec = Math.max(1, Math.ceil((rateLimitedUntil - now) / 1000));
        res.setHeader('Retry-After', String(retryAfterSec));
        res.status(429).json({
          error: 'Voiceover paused: daily free-tier limit reached.',
          rateLimited: true,
          retryAfterSec,
        });
        return;
      }

      let pending = inFlight.get(cacheKey);
      if (!pending) {
        pending = synthesizeLine(text, spec.voice, spec.baseStyle)
          .then((buf) => {
            rateLimitLogged = false;
            setCache(cacheKey, buf);
            return buf;
          })
          .finally(() => {
            inFlight.delete(cacheKey);
          });
        inFlight.set(cacheKey, pending);
      }

      const wav = await pending;
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'private, max-age=86400');
      res.setHeader('X-TTS-Cache', 'MISS');
      res.send(wav);
    } catch (err: unknown) {
      if (isRateLimitError(err)) {
        const cooldownMs = parseRetryDelayMs(err);
        rateLimitedUntil = Date.now() + cooldownMs;
        const retryAfterSec = Math.max(1, Math.ceil(cooldownMs / 1000));
        if (!rateLimitLogged) {
          rateLimitLogged = true;
          console.warn(
            `Story TTS rate limit reached (pausing synthesis for ${retryAfterSec}s).`
          );
        }
        res.setHeader('Retry-After', String(retryAfterSec));
        res.status(429).json({
          error: 'Voiceover paused: daily free-tier limit reached.',
          rateLimited: true,
          retryAfterSec,
        });
        return;
      }

      const msg =
        err instanceof Error ? err.message : 'Failed to generate cutscene voiceover.';
      console.error('Story TTS error:', msg);
      const status =
        typeof (err as { status?: number })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      res.status(status >= 400 && status < 600 ? status : 500).json({ error: msg });
    }
  });
}

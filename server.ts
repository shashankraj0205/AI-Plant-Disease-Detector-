import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { CLASS_NAMES } from './src/data/diseases';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: '15mb' }));

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function resolveImagePayload(input: {
  imageBase64?: string;
  mimeType?: string;
  samplePath?: string;
}): { data: string; mimeType: string } | null {
  if (input.samplePath && typeof input.samplePath === 'string') {
    const cleanRelative = input.samplePath.replace(/^\/+/, '');
    const allowedDir = path.resolve(__dirname, 'src/assets/images');
    const resolved = path.resolve(__dirname, cleanRelative);

    if (!resolved.startsWith(allowedDir + path.sep) || !fs.existsSync(resolved)) {
      return null;
    }

    const ext = path.extname(resolved).toLowerCase();
    const mimeMap: Record<string, string> = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.webp': 'image/webp',
    };
    const mimeType = mimeMap[ext] || 'image/jpeg';
    const data = fs.readFileSync(resolved).toString('base64');
    return { data, mimeType };
  }

  if (input.imageBase64 && typeof input.imageBase64 === 'string') {
    const dataUrlMatch = input.imageBase64.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (dataUrlMatch) {
      return { mimeType: dataUrlMatch[1], data: dataUrlMatch[2] };
    }
    const allowedMime = new Set(['image/jpeg', 'image/png', 'image/webp']);
    const mimeType =
      input.mimeType && allowedMime.has(input.mimeType) ? input.mimeType : 'image/jpeg';
    return { data: input.imageBase64, mimeType };
  }

  return null;
}

const DIAGNOSIS_SCHEMA = {
  type: 'object',
  properties: {
    valid: {
      type: 'boolean',
      description: 'True only if the image clearly shows a real plant leaf or crop foliage specimen.',
    },
    className: {
      type: 'string',
      description: 'Exact class string from the provided 38-class list, or INVALID if not a plant leaf.',
    },
    confidence: {
      type: 'number',
      description: 'Calibrated confidence value between 0.50 and 0.99 when valid, or 0 when invalid.',
    },
    observations: {
      type: 'string',
      description: 'Concise 1-2 sentence botanical observation of visible leaf morphology, spots, lesions, chlorosis, or healthy structure.',
    },
  },
  required: ['valid', 'className', 'confidence', 'observations'],
};

async function analyzeLeafWithGemini(imagePayload: { data: string; mimeType: string }) {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }

  const classListText = CLASS_NAMES.map((name) => `- ${name}`).join('\n');
  const prompt = [
    'Analyze this botanical image for plant disease detection.',
    '1. First determine whether this image actually contains a plant leaf or crop foliage specimen. If it does NOT contain a plant leaf (for example, a person, vehicle, household object, screenshot, or blank scene), return valid: false, className: "INVALID", confidence: 0, and a brief explanation in observations.',
    '2. If it IS a plant leaf, classify it into the SINGLE closest matching class strictly from the exact list below (preserve all underscores, commas, and parentheses exactly):',
    classListText,
    '3. Provide a realistic confidence score between 0.65 and 0.99 and a concise visual observation describing what you see on the leaf surface.',
  ].join('\n');

  const interaction = await ai.interactions.create({
    model: 'gemini-4-hydrogen',
    system_instruction:
      'You are a precise plant pathology vision analyzer. Always output valid JSON adhering strictly to the schema and class names provided.',
    input: [
      {
        type: 'image',
        mime_type: imagePayload.mimeType,
        data: imagePayload.data,
      },
      {
        type: 'text',
        text: prompt,
      },
    ],
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: DIAGNOSIS_SCHEMA,
    },
    generation_config: {
      thinking_level: 'low',
    },
    store: false,
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('No response text returned from diagnostic model.');
  }

  const parsed = JSON.parse(rawText) as {
    valid: boolean;
    className: string;
    confidence: number;
    observations: string;
  };

  return {
    valid: Boolean(parsed.valid) && parsed.className !== 'INVALID',
    className: parsed.className?.trim() || 'INVALID',
    confidence: Math.max(0, Math.min(1, Number(parsed.confidence) || 0)),
    observations: parsed.observations?.trim() || '',
  };
}

app.post('/api/predict', async (req: Request, res: Response) => {
  try {
    const payload = resolveImagePayload(req.body ?? {});
    if (!payload) {
      res.status(400).json({ error: 'Please provide a valid leaf image (JPEG, PNG, or WebP).' });
      return;
    }

    const result = await analyzeLeafWithGemini(payload);
    if (!result.valid || result.className === 'INVALID') {
      res.status(422).json({
        error: result.observations || 'Please upload a plant leaf image only.',
        invalidLeaf: true,
      });
      return;
    }

    res.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to analyze leaf image.';
    console.error('Predict error:', message);
    res.status(502).json({ error: message });
  }
});

app.post('/api/compare', async (req: Request, res: Response) => {
  try {
    const { previousClassName } = req.body ?? {};
    if (!previousClassName || typeof previousClassName !== 'string') {
      res.status(400).json({ error: 'Please select a previous scan to compare against.' });
      return;
    }

    const payload = resolveImagePayload(req.body ?? {});
    if (!payload) {
      res.status(400).json({ error: 'Please upload a valid follow-up leaf image.' });
      return;
    }

    const result = await analyzeLeafWithGemini(payload);
    if (!result.valid || result.className === 'INVALID') {
      res.status(422).json({
        error: result.observations || 'Please upload a valid plant leaf image for comparison.',
        invalidLeaf: true,
      });
      return;
    }

    const oldPlant = previousClassName.split('___')[0]?.trim().toLowerCase();
    const newPlant = result.className.split('___')[0]?.trim().toLowerCase();

    if (oldPlant && newPlant && oldPlant !== newPlant) {
      const oldLabel = oldPlant.replace(/_/g, ' ');
      const newLabel = newPlant.replace(/_/g, ' ');
      res.status(422).json({
        error: `Comparison mismatch: cannot compare a ${oldLabel} specimen with a ${newLabel} specimen. Please upload the same plant type.`,
        mismatch: true,
        detectedClass: result.className,
      });
      return;
    }

    res.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to compare leaf images.';
    console.error('Compare error:', message);
    res.status(502).json({ error: message });
  }
});

app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    const { message, history, latestScanContext } = req.body ?? {};
    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Message cannot be empty.' });
      return;
    }

    const contextLine =
      latestScanContext && typeof latestScanContext === 'string'
        ? `\nUser's most recent leaf scan context: ${latestScanContext}`
        : '';

    const systemInstruction =
      'You are Leafliy, the botanical pathology assistant for LeafLens AI. ' +
      'Provide concise, accurate, practical agricultural guidance grounded in integrated pest management. ' +
      'Include clear organic and standard treatment options, irrigation/airflow advice, and safety reminders to follow product labels. ' +
      'Keep answers readable with short paragraphs or crisp bullet points. Never use markdown code blocks.' +
      contextLine;

    const priorTurns = Array.isArray(history)
      ? history
          .slice(-8)
          .filter(
            (m: { role?: string; content?: string }) =>
              (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string'
          )
          .map((m: { role: string; content: string }) => ({
            type: (m.role === 'assistant' ? 'model_output' : 'user_input') as
              | 'model_output'
              | 'user_input',
            content: [{ type: 'text' as const, text: m.content.slice(0, 1500) }],
          }))
      : [];

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction: systemInstruction,
      input: [
        ...priorTurns,
        {
          type: 'user_input',
          content: [{ type: 'text', text: message.trim().slice(0, 2000) }],
        },
      ],
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'Empty response received from assistant.' });
      return;
    }

    res.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to reach Leafliy assistant.';
    console.error('Chat error:', message);
    res.status(502).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LeafLens AI server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

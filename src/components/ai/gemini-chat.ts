import { GUIDE_ENDPOINT } from '../../core/academic-guide';

const REQUEST_DEADLINE_MS = 15_000;
const MODEL = 'gemini-3.8-flash';
export const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

/** Sends one handbook question to the server that owns the model policy and credentials. */
export function requestGuideSelection(question: string, signal: AbortSignal): Promise<Response> {
  return fetch(GUIDE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.any([signal, AbortSignal.timeout(REQUEST_DEADLINE_MS)]),
    body: JSON.stringify({ question }),
  });
}

/** Extracts a text answer from a successful provider response. */
export function readGeminiReply(data: unknown): string {
  const result = data as { candidates?: { content?: { parts?: { text?: unknown; thought?: boolean }[] } }[] } | null;
  const parts = result?.candidates?.[0]?.content?.parts;
  const reply = Array.isArray(parts) ? parts.filter(part => part && !part.thought && typeof part.text === 'string')
    .map(part => part.text).join('\n').trim() : '';
  if (!reply) throw new Error('Online advisor returned no answer.');
  return reply;
}

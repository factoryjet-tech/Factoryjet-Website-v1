/**
 * enrichLead — sends the step-2 modal details (project type, systems, timeline,
 * company size, budget, role, how they found us, brief file, message, company, phone) to
 * /api/notify-lead in `enrich` mode so they attach to the lead step 1 created.
 * Bounded like submitLead: 8s, then one 6s retry. Never throws.
 */

export interface EnrichInput {
  docId: string;
  enrichToken: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  projectType: string;
  systems: string[];
  timeline: string;
  budget: string;
  role: string;
  /** "How did you find us?", one of FOUND_VIA_OPTIONS in src/utils/foundVia.ts, or ''. */
  foundVia?: string;
  /** base64 file from the modal, or null */
  brief: { name: string; data: string } | null;
  source: string;
  honeypot?: string;
}

/** Server keeps 10,000 characters; send no more so the request stays small. */
export const ENRICH_MESSAGE_MAX = 10000;

async function post(payload: Record<string, unknown>, timeoutMs: number): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch('/api/notify-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function enrichLead(input: EnrichInput): Promise<boolean> {
  const payload = { mode: 'enrich', ...input, message: input.message.slice(0, ENRICH_MESSAGE_MAX) };
  // A 5 MB brief can take longer than 8s on a slow phone connection.
  const first = input.brief ? 30000 : 8000;
  if (await post(payload, first)) return true;
  return post(payload, input.brief ? 30000 : 6000);
}

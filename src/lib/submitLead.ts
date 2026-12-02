import { getLeadSource } from '@/lib/leadSource';

export interface LeadPayload {
  fullname: string;
  phonenumber: string;
  preferreddate: string;
  serviceordoctor: string;
  source_page: string;
  additionalnotes?: string;
  consent: boolean;
}

export async function submitLead(payload: LeadPayload): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, source: getLeadSource() }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) return { ok: false, error: data.error || 'Could not submit. Please try again.' };
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error. Please check your connection and try again.' };
  }
}

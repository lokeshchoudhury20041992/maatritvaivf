export type LeadSource = 'Google' | 'Website';

const KEY = 'lead_source';

// "Google" if the URL has Google Ads / utm_source=google params, otherwise null.
const detectFromUrl = (): LeadSource | null => {
  const p = new URLSearchParams(window.location.search);
  const utm = (p.get('utm_source') || '').toLowerCase();
  if (p.has('gclid') || p.has('gbraid') || p.has('wbraid') || p.has('gad_source') || utm.includes('google')) {
    return 'Google';
  }
  return null;
};

// Called on every page load: remembers "Google" for the rest of the visit.
export const captureLeadSource = () => {
  if (typeof window === 'undefined') return;
  if (detectFromUrl() === 'Google') {
    try { sessionStorage.setItem(KEY, 'Google'); } catch {}
  }
};

export const getLeadSource = (): LeadSource => {
  if (typeof window === 'undefined') return 'Website';
  if (detectFromUrl() === 'Google') return 'Google';
  try { if (sessionStorage.getItem(KEY) === 'Google') return 'Google'; } catch {}
  return 'Website';
};

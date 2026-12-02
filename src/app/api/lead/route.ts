import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { supabase } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// yyyy-mm-dd -> dd/mm/yyyy
const toDDMMYYYY = (iso: string) => {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
};

// Today's date in India (IST) as dd/mm/yyyy
const todayIST = () =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date());

const nowTimeIST = () =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date());

const clean = (v: unknown, max = 500) =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }

  const lead = {
    id: randomUUID(),
    fullname: clean(body.fullname, 120),
    phonenumber: clean(body.phonenumber, 20),
    preferreddate: clean(body.preferreddate, 20),
    additionalnotes: clean(body.additionalnotes, 2000) || null,
    serviceordoctor: clean(body.serviceordoctor, 120),
    source_page: clean(body.source_page, 300) || '/',
    created_at: new Date().toISOString(),
  };

  if (body.consent !== true) {
    return NextResponse.json({ ok: false, error: 'Please accept the Privacy Policy to continue.' }, { status: 400 });
  }

  if (!lead.fullname || lead.phonenumber.replace(/\D/g, '').length < 10) {
    return NextResponse.json({ ok: false, error: 'Please enter your name and a valid phone number.' }, { status: 400 });
  }

  const source = body.source === 'Google' ? 'Google' : 'Website';

  // 1) Send to Pabbly webhook
  let pabblySent = false;
  const webhookUrl = process.env.PABBLY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: lead.id,
          name: lead.fullname,
          phone: lead.phonenumber,
          preferred_date: toDDMMYYYY(lead.preferreddate),
          how_can_we_help_you: lead.additionalnotes || '',
          service_or_doctor: lead.serviceordoctor,
          source_page: lead.source_page,
          lead_date: todayIST(),
          lead_time: nowTimeIST(),
          source,
        }),
        signal: AbortSignal.timeout(8000),
      });
      pabblySent = res.ok;
      if (!res.ok) console.error('Pabbly webhook failed:', res.status);
    } catch (err) {
      console.error('Pabbly webhook error:', err);
    }
  } else {
    console.error('PABBLY_WEBHOOK_URL is not set');
  }

  // 2) Save to Supabase form_submissions
  const { error } = await supabase.from('form_submissions').insert([
    { ...lead, supabase_saved: true, make_sent: pabblySent },
  ]);
  const supabaseSaved = !error;
  if (error) console.error('Supabase insert error:', error);

  if (!supabaseSaved && !pabblySent) {
    return NextResponse.json({ ok: false, error: 'Could not submit. Please call us or try again.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true, supabaseSaved, pabblySent });
}

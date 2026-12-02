import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, PhoneCall, ClipboardList, CalendarCheck, MessageCircle, Phone, ArrowLeft } from 'lucide-react';
import ConversionFire from './ConversionFire';

export const metadata: Metadata = {
    title: 'Thank You | Maatritva IVF',
    description: 'Your consultation request has been received.',
    robots: { index: false, follow: false },
};

const steps = [
    { icon: PhoneCall, title: 'We call you', text: 'Our care coordinator will call you, usually within 24 hours (Mon–Sat).' },
    { icon: ClipboardList, title: 'Keep your reports ready', text: 'Previous test reports, scans or prescriptions help the doctor understand your history.' },
    { icon: CalendarCheck, title: 'Consultation', text: 'We confirm a convenient date and time for your visit with the doctor.' },
];

export default function ThankYouPage() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-rose-pale/60 via-cream to-white pt-12 pb-16 lg:pt-16 lg:pb-24">
            <ConversionFire />
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-light/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-light/20 blur-3xl" />

            <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg ring-8 ring-green-50">
                    <CheckCircle2 className="h-11 w-11 text-green-600" />
                </div>
                <h1 className="font-heading text-3xl font-bold text-navy sm:text-4xl lg:text-5xl">
                    Thank you, your request is received
                </h1>
                <p className="mx-auto mt-4 max-w-xl text-base text-gray-600 lg:text-lg">
                    Our team at Maatritva IVF will get in touch with you shortly to confirm your consultation.
                    Your details are kept confidential.
                </p>

                <div className="mt-12 grid gap-4 text-left sm:grid-cols-3">
                    {steps.map((s, i) => (
                        <div key={s.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                            <div className="mb-4 flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-pale text-rose-deep">
                                    <s.icon className="h-5 w-5" />
                                </span>
                                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Step {i + 1}</span>
                            </div>
                            <h2 className="font-heading text-lg font-bold text-navy">{s.title}</h2>
                            <p className="mt-1 text-sm leading-relaxed text-gray-600">{s.text}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-10 rounded-2xl bg-navy p-6 text-white sm:p-8">
                    <p className="font-heading text-lg font-semibold">Need to speak to us sooner?</p>
                    <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <a href="tel:+918100343839" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-rose-pale">
                            <Phone className="h-4 w-4" /> +91 81003 43839
                        </a>
                        <a href="https://wa.me/918100343839" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700">
                            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                        </a>
                    </div>
                </div>

                <Link href="/" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-rose-deep hover:underline">
                    <ArrowLeft className="h-4 w-4" /> Back to home
                </Link>

                <p className="mx-auto mt-8 max-w-xl text-xs text-gray-400">
                    This form is for appointment requests only and is not a substitute for medical advice.
                    In a medical emergency, please visit the nearest hospital.
                </p>
            </div>
        </section>
    );
}

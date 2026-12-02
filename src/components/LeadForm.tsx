'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { Calendar, X, Send, User, Phone, CalendarDays, MessageCircle, MessageSquareText } from 'lucide-react';
import { submitLead } from '@/lib/submitLead';
import { markLeadSubmitted } from '@/lib/leadSubmitted';
import ConsentCheckbox from '@/components/ConsentCheckbox';

// Global booking popup. Opens when:
//  - any link with href="#book" is clicked (navbar, hero, CTAs, mobile bar)
//  - window.dispatchEvent(new Event('open-booking')) is called
//  - automatically once per session after AUTO_OPEN_MS (not on excluded pages)
const AUTO_OPEN_MS = 25000;
const AUTO_KEY = 'booking_popup_auto_shown';
const NO_AUTO_PATHS = ['/contact', '/thank-you', '/privacy-policy'];

const emptyForm = { name: '', phone: '', date: '', message: '' };

export default function LeadForm() {
    const router = useRouter();
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState(emptyForm);
    const [consent, setConsent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const openModal = useCallback(() => {
        setError('');
        setOpen(true);
    }, []);

    // Intercept "#book" links anywhere on the site
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const a = (e.target as HTMLElement)?.closest?.('a');
            if (!a) return;
            const href = a.getAttribute('href') || '';
            if (href === '#book' || href.endsWith('/#book')) {
                e.preventDefault();
                openModal();
            }
        };
        const onEvent = () => openModal();
        document.addEventListener('click', onClick, true);
        window.addEventListener('open-booking', onEvent);
        return () => {
            document.removeEventListener('click', onClick, true);
            window.removeEventListener('open-booking', onEvent);
        };
    }, [openModal]);

    // Auto open once per session
    useEffect(() => {
        if (NO_AUTO_PATHS.some((p) => pathname?.startsWith(p))) return;
        try {
            if (sessionStorage.getItem(AUTO_KEY)) return;
        } catch {
            return;
        }
        const t = setTimeout(() => {
            try { sessionStorage.setItem(AUTO_KEY, '1'); } catch {}
            setOpen((o) => o || true);
        }, AUTO_OPEN_MS);
        return () => clearTimeout(t);
    }, [pathname]);

    // Close on Escape + lock page scroll while open
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        try { sessionStorage.setItem(AUTO_KEY, '1'); } catch {}
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const result = await submitLead({
            fullname: formData.name,
            phonenumber: formData.phone,
            preferreddate: formData.date,
            additionalnotes: formData.message,
            serviceordoctor: 'Dr. Ankita Mandal',
            source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
            consent,
        });

        setLoading(false);
        if (!result.ok) {
            setError(result.error || 'Could not submit. Please try again.');
            return;
        }

        markLeadSubmitted('popup_form');
        setFormData(emptyForm);
        setConsent(false);
        setOpen(false);
        router.push('/thank-you');
    };

    const today = new Date().toISOString().split('T')[0];
    const inputCls =
        'w-full h-11 pl-10 pr-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-deep/20 focus:border-rose-deep/40 focus:bg-white transition';

    return (
        <>
            {/* Desktop floating button */}
            <button
                type="button"
                onClick={openModal}
                aria-label="Book a consultation"
                className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-2 h-12 pl-4 pr-5 rounded-full bg-rose-deep text-white text-sm font-semibold shadow-xl shadow-rose-deep/30 hover:bg-[#9e3a5e] hover:-translate-y-0.5 transition-all"
            >
                <Calendar className="w-4 h-4" />
                Book Consultation
            </button>

            {/* Mobile bottom bar */}
            {pathname !== '/thank-you' && (
                <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-gray-200 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
                    <div className="grid grid-cols-3 gap-2">
                        <a href="tel:+918100343839" className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-navy/15 text-navy text-sm font-semibold">
                            <Phone className="w-4 h-4" /> Call
                        </a>
                        <a href="https://wa.me/918100343839" target="_blank" rel="noopener noreferrer" className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-green-600 text-white text-sm font-semibold">
                            <MessageCircle className="w-4 h-4" /> WhatsApp
                        </a>
                        <button type="button" onClick={openModal} className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-rose-deep text-white text-sm font-semibold">
                            <Calendar className="w-4 h-4" /> Book
                        </button>
                    </div>
                </div>
            )}

            {/* Popup */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="booking-title"
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 40, opacity: 0 }}
                            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
                            className="relative w-full sm:max-w-md max-h-[92vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl"
                        >
                            <div className="relative bg-gradient-to-br from-rose-deep to-rose-light px-6 pt-6 pb-5 text-white">
                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    aria-label="Close"
                                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/80">Maatritva IVF, New Town</p>
                                <h2 id="booking-title" className="font-heading text-xl font-bold mt-1">Book a Consultation</h2>
                                <p className="text-sm text-white/85 mt-1">Share your details and our team will call you to confirm a time.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="p-6 space-y-3.5">
                                <div className="relative">
                                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="Full name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className={inputCls}
                                    />
                                </div>
                                <div className="relative">
                                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="tel"
                                        required
                                        inputMode="numeric"
                                        pattern="[0-9]{10}"
                                        maxLength={10}
                                        placeholder="10-digit mobile number"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                                        className={inputCls}
                                    />
                                </div>
                                <div className="relative">
                                    <CalendarDays className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                    <input
                                        type="date"
                                        required
                                        min={today}
                                        aria-label="Preferred date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className={inputCls}
                                    />
                                </div>
                                <div className="relative">
                                    <MessageSquareText className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                                    <textarea
                                        rows={2}
                                        placeholder="How can we help you? (optional)"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-deep/20 focus:border-rose-deep/40 focus:bg-white transition resize-none"
                                    />
                                </div>

                                <ConsentCheckbox id="consent-popup" checked={consent} onChange={setConsent} />

                                {error && <p className="text-sm text-red-600">{error}</p>}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full h-12 rounded-full bg-rose-deep text-white text-[15px] font-semibold flex items-center justify-center gap-2 shadow-lg shadow-rose-deep/25 hover:bg-[#9e3a5e] transition disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4" /> Request Appointment
                                        </>
                                    )}
                                </button>
                                <p className="text-[11px] text-center text-gray-400">Your details are kept confidential.</p>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

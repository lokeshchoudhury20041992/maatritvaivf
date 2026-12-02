'use client';

import { useEffect } from 'react';
import { consumeLeadSubmitted } from '@/lib/leadSubmitted';
import { trackConsultationFormConversion } from '@/lib/tracking';

// Fires the Google Ads conversion only when the visitor arrived here by submitting a form.
export default function ConversionFire() {
    useEffect(() => {
        const formName = consumeLeadSubmitted();
        if (formName) {
            trackConsultationFormConversion({ action: 'book_appointment', form_name: formName });
        }
    }, []);
    return null;
}

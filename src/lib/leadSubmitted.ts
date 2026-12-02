const KEY = 'lead_submitted_form';

export const markLeadSubmitted = (formName: string) => {
    try { sessionStorage.setItem(KEY, formName); } catch {}
};

// Returns the form name once, then clears it (so refreshes don't double-count).
export const consumeLeadSubmitted = (): string | null => {
    try {
        const v = sessionStorage.getItem(KEY);
        if (v) sessionStorage.removeItem(KEY);
        return v;
    } catch {
        return null;
    }
};

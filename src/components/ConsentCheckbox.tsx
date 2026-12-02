import Link from 'next/link';

export default function ConsentCheckbox({
    checked,
    onChange,
    id,
    dark = false,
}: {
    checked: boolean;
    onChange: (v: boolean) => void;
    id: string;
    dark?: boolean;
}) {
    return (
        <label htmlFor={id} className={`flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer ${dark ? 'text-white/80' : 'text-gray-500'}`}>
            <input
                id={id}
                type="checkbox"
                required
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 accent-[var(--color-rose-deep)] cursor-pointer"
            />
            <span>
                I agree to the{' '}
                <Link href="/privacy-policy" target="_blank" className="font-semibold text-rose-deep underline underline-offset-2">
                    Privacy Policy
                </Link>{' '}
                and consent to Maatritva IVF contacting me by call, SMS or WhatsApp about my enquiry.
            </span>
        </label>
    );
}

import { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/schema-helpers';
import { Shield } from 'lucide-react';

export const metadata: Metadata = generatePageMetadata({
    title: 'Privacy Policy',
    description: 'Privacy Policy for Maatritva IVF: how we collect, use, store and protect your personal and health information, and your rights under Indian law.',
    path: '/privacy-policy',
});

const H2 = ({ children }: { children: React.ReactNode }) => (
    <h2 className="font-heading text-xl font-bold text-navy mt-10 mb-3">{children}</h2>
);
const P = ({ children }: { children: React.ReactNode }) => (
    <p className="text-gray-600 leading-relaxed mb-3">{children}</p>
);
const UL = ({ children }: { children: React.ReactNode }) => (
    <ul className="list-disc pl-6 space-y-2 text-gray-600 leading-relaxed mb-3">{children}</ul>
);

export default function PrivacyPolicyPage() {
    return (
        <section className="py-12 lg:py-16 bg-cream">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 mb-8">
                    <Shield className="w-8 h-8 text-navy" />
                    <h1 className="font-heading text-3xl lg:text-4xl font-bold text-navy">Privacy Policy</h1>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-10 shadow-sm">
                    <p className="italic text-gray-500 text-sm mb-6">Last updated: 2 December 2026</p>

                    <P>
                        This policy explains how <strong>Maatritva Fertility IVF and Health Care</strong> (&quot;Maatritva IVF&quot;,
                        &quot;we&quot;, &quot;us&quot;), operating the website bestivfcentreinkolkata.com, collects, uses, stores and
                        protects your personal data. We follow the Digital Personal Data Protection Act, 2023, the Information
                        Technology Act, 2000 and its rules, the Assisted Reproductive Technology (Regulation) Act, 2021, and the
                        confidentiality duties of registered medical practitioners under National Medical Commission (NMC) regulations.
                    </P>

                    <H2>1. Information we collect</H2>
                    <UL>
                        <li><strong>Details you submit in our forms:</strong> name, phone number, preferred appointment date, and any message you choose to write.</li>
                        <li><strong>How you reached us:</strong> the page you submitted the form from, and whether you arrived through a Google advertisement.</li>
                        <li><strong>Technical data:</strong> cookies and similar technologies used by Google Tag Manager and Google Ads to measure visits and advertising performance (for example, browser type, device, and pages visited).</li>
                    </UL>
                    <P>
                        Please do not share detailed medical history, test reports or other sensitive health information through the
                        website form. Medical details are collected only during consultation, in person or through our clinic.
                    </P>

                    <H2>2. Why we use it (purpose)</H2>
                    <UL>
                        <li>To call, SMS or WhatsApp you about your enquiry and to schedule your consultation.</li>
                        <li>To keep a record of enquiries and follow up on them.</li>
                        <li>To understand which pages and advertisements help patients find us, and to improve our website.</li>
                    </UL>
                    <P>
                        We use your data only for these purposes. We <strong>do not sell</strong> your personal data and do not share it
                        with anyone for their own marketing.
                    </P>

                    <H2>3. Your consent</H2>
                    <P>
                        We process the details you submit only after you tick the consent box on our form. You may withdraw consent at any
                        time by writing to us (see section 9). Withdrawing consent stops further contact but does not affect processing
                        already done.
                    </P>

                    <H2>4. Who we share it with</H2>
                    <P>Your data is accessed only by authorised clinic staff. We use trusted service providers who process data on our behalf:</P>
                    <UL>
                        <li><strong>Supabase</strong>: secure database where enquiry details are stored.</li>
                        <li><strong>Pabbly Connect</strong>: automation that passes new enquiries to our team.</li>
                        <li><strong>Google (Tag Manager, Google Ads)</strong>: website measurement and advertising.</li>
                    </UL>
                    <P>
                        These providers may store data on servers located outside India. We share only what is needed for the purpose above.
                        We may also disclose information where required by law or by a court or government authority.
                    </P>

                    <H2>5. Patient confidentiality</H2>
                    <P>
                        All information about you and your treatment is kept confidential as required under NMC regulations and the ART
                        (Regulation) Act, 2021. Medical records are maintained and retained as required by these laws and are not disclosed
                        without your consent, except where the law requires it.
                    </P>

                    <H2>6. How long we keep it</H2>
                    <P>
                        Enquiry details are kept only as long as needed to respond to and follow up on your enquiry, after which they are
                        deleted, unless you become our patient, in which case medical records are retained for the period required by law.
                    </P>

                    <H2>7. Security</H2>
                    <P>
                        Data is sent over encrypted connections (HTTPS) and stored in access-controlled systems. While we take reasonable
                        care, no method of transmission or storage over the internet is completely secure.
                    </P>

                    <H2>8. Your rights</H2>
                    <UL>
                        <li>Ask what personal data we hold about you and how it is used.</li>
                        <li>Ask us to correct, complete or update your data.</li>
                        <li>Ask us to delete your data (subject to legal record-keeping requirements).</li>
                        <li>Withdraw your consent at any time.</li>
                        <li>Nominate another person to exercise these rights in case of death or incapacity.</li>
                        <li>Raise a grievance with us, and if not resolved, with the Data Protection Board of India.</li>
                    </UL>

                    <H2>9. Contact and grievance officer</H2>
                    <P>
                        For any privacy request or complaint, please contact our Grievance Officer. We will respond within a reasonable time
                        and in any case as required by law.
                    </P>
                    <P>
                        <strong>Grievance Officer, Maatritva IVF</strong><br />
                        Email: care@maatritvaivffertility.com<br />
                        Phone: +91 81003 43839<br />
                        Address: New Town, Rajarhat, Kolkata, West Bengal 700156
                    </P>

                    <H2>10. Children</H2>
                    <P>
                        Our website is intended for adults. If you are under 18, please ask a parent or guardian to contact us on your behalf.
                    </P>

                    <H2>11. Medical disclaimer</H2>
                    <P>
                        Information on this website is for general awareness only and is not medical advice. Treatment decisions are made
                        only after consultation with a registered medical practitioner. Outcomes vary from person to person.
                    </P>

                    <H2>12. Changes to this policy</H2>
                    <P>
                        We may update this policy from time to time. The latest version will always be available on this page with the
                        &quot;last updated&quot; date.
                    </P>
                </div>
            </div>
        </section>
    );
}

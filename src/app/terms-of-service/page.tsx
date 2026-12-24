import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_ORIGIN } from '@/lib/jobSeo';

export const metadata: Metadata = {
    title: 'Terms of Service - MyJobGuide',
    description: 'Terms for browsing job information and following official application links on MyJobGuide.',
    alternates: { canonical: `${SITE_ORIGIN}/terms-of-service` },
};

export default function PolicyPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Terms of Service</h1>
                <p className="text-gray-500 text-sm mb-8">Last updated: 24 December 2026</p>
                <div className="space-y-8 text-gray-600 leading-relaxed">
                <section><h2 className="text-xl font-bold text-gray-900 mb-3">About MyJobGuide</h2><div className="space-y-3"><p>MyJobGuide is an independent informational platform for job seekers. It is not a government website, recruitment agency, or representative of the employers listed. Job updates and application links are free to access. MyJobGuide does not charge applicants for job updates.</p></div></section>
                <section><h2 className="text-xl font-bold text-gray-900 mb-3">Job information and applications</h2><div className="space-y-3"><p>Listings summarize publicly available recruitment information. Employers control their own eligibility requirements, deadlines, selection processes, official application fees and hiring decisions. Always read the official notice and use the verified employer portal before applying. MyJobGuide does not guarantee that any listing will remain open or that an application will result in an interview or job offer.</p></div></section>
                <section><h2 className="text-xl font-bold text-gray-900 mb-3">Responsible use</h2><div className="space-y-3"><p>Use the website lawfully. Do not submit misleading information, attempt unauthorized access, interfere with website availability or send spam through the contact form. Be cautious of impersonation, unsolicited payment demands and fraudulent recruitment messages.</p></div></section>
                <section><h2 className="text-xl font-bold text-gray-900 mb-3">Third-party links and accuracy</h2><div className="space-y-3"><p>External websites have their own terms and privacy practices. Information can change without notice; we aim to correct inaccuracies when identified. See our <Link className="text-indigo-600 underline" href="/disclaimer">Disclaimer</Link> for more information and our <Link className="text-indigo-600 underline" href="/privacy-policy">Privacy Policy</Link> for information about data handling.</p></div></section>
                <section><h2 className="text-xl font-bold text-gray-900 mb-3">Contact</h2><div className="space-y-3"><p>Report outdated listings, broken links or concerns at <a className="text-indigo-600 underline" href="mailto:chatmyjobguide@gmail.com">chatmyjobguide@gmail.com</a> or via our <Link className="text-indigo-600 underline" href="/contact">contact page</Link>.</p></div></section>
                </div>
            </article>
        </div>
    );
}

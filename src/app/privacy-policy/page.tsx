import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_ORIGIN } from '@/lib/jobSeo';

export const metadata: Metadata = {
    title: 'Privacy Policy - MyJobGuide',
    description: 'How MyJobGuide handles contact information, analytics and external links.',
    alternates: { canonical: `${SITE_ORIGIN}/privacy-policy` },
};

export default function PolicyPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
                <p className="text-gray-500 text-sm mb-8">Last updated: 24 December 2026</p>
                <div className="space-y-8 text-gray-600 leading-relaxed">
                <section><h2 className="text-xl font-bold text-gray-900 mb-3">Information you provide</h2><div className="space-y-3"><p>Browsing job listings does not require an applicant account. If you use the contact form, you provide your name, email address and message. These details are sent to the MyJobGuide support inbox through Gmail so we can respond to your request. Please do not include passwords, ID documents, financial details or resumes in a general contact message.</p></div></section>
                <section><h2 className="text-xl font-bold text-gray-900 mb-3">Analytics and browser storage</h2><div className="space-y-3"><p>MyJobGuide uses Google Analytics to understand site traffic and engagement. Google Analytics may collect cookie identifiers, device and browser information, approximate location and interactions with the site. Our site also uses session storage to remember whether you dismissed the social follow popup. This helps avoid showing the same popup repeatedly during a browsing session.</p><p>Read <a className="text-indigo-600 underline" href="https://policies.google.com/technologies/partner-sites">how Google uses information from partner sites</a> and <a className="text-indigo-600 underline" href="https://policies.google.com/privacy">Google’s Privacy Policy</a>. You can manage cookies in your browser or use <a className="text-indigo-600 underline" href="https://tools.google.com/dlpage/gaoptout">Google’s Analytics opt-out add-on</a>.</p></div></section>
                <section><h2 className="text-xl font-bold text-gray-900 mb-3">Service providers and outside websites</h2><div className="space-y-3"><p>Our website is hosted on Vercel, and messages are sent using Gmail. These providers may process information needed to deliver their services. Job applications are completed on external employer portals, not through our contact form. When you follow an external job, notification or social-media link, that website’s own privacy policy and terms apply.</p></div></section>
                <section><h2 className="text-xl font-bold text-gray-900 mb-3">Questions and requests</h2><div className="space-y-3"><p>If you have a question about your personal information or would like to request access, correction or deletion, contact <a className="text-indigo-600 underline" href="mailto:chatmyjobguide@gmail.com">chatmyjobguide@gmail.com</a>. You can also use our <Link className="text-indigo-600 underline" href="/contact">contact page</Link>. We may need to verify your request before acting on it.</p></div></section>
                </div>
            </article>
        </div>
    );
}

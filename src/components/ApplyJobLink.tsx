'use client';

import { ExternalLink } from 'lucide-react';
import { trackApplyClick } from '@/lib/applyAnalytics';

type Props = { href: string; slug: string; category: string };

export default function ApplyJobLink({ href, slug, category }: Props) {
    const record = () => {
        const gtag = (window as Window & { gtag?: unknown }).gtag;
        trackApplyClick(gtag, slug, category);
    };

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={record}
            onAuxClick={(event) => {
                if (event.button === 1) record();
            }}
            className="block w-full bg-indigo-600 text-white text-center font-bold py-3 rounded-xl hover:bg-indigo-700 transition shadow-md hover:shadow-lg flex justify-center items-center gap-2"
        >
            Apply Now <ExternalLink size={18} />
        </a>
    );
}

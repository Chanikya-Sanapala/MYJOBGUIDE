export const SITE_ORIGIN = 'https://www.myjobguide.co.in';
export const CATEGORIES = ['Government Jobs', 'IT Jobs', 'Graduates', 'Postgraduate'] as const;

type JobDate = { slug: string; deadline: string };
type Job = JobDate & {
    title: string;
    description: string;
    applyLink: string;
    createdAt: Date | string;
    jobLocationType?: string | null;
    streetAddress?: string | null;
    addressLocality?: string | null;
    addressRegion?: string | null;
    postalCode?: string | null;
    addressCountry?: string | null;
};

export function jobUrl(slug: string) {
    return `${SITE_ORIGIN}/job/${encodeURIComponent(slug)}`;
}

// Exact cutoffs and job types transcribed from the official sources for these existing posts.
const verified: Record<string, { employmentType?: string; deadline?: string; walkIn?: boolean }> = {
    'abnormal-ai-software-engineer-1': { employmentType: 'FULL_TIME', deadline: '2026-12-30T00:00:00+05:30' },
    'icts-tifr-library-trainee-walk-in-bengaluru-21-december-2026': { walkIn: true, deadline: '2026-12-21T10:00:00+05:30' },
    'iit-hyderabad-principal-project-associate-walk-in-16-december-2026': { walkIn: true, deadline: '2026-12-16T11:00:00+05:30' },
    'garden-reach-shipbuilders-engineers-ltd-graduate-apprentice': { employmentType: 'INTERN' },
};

export function verifiedDeadline(job: JobDate): string | undefined {
    const deadline = job.deadline?.trim();
    const known = Object.prototype.hasOwnProperty.call(verified, job.slug) ? verified[job.slug].deadline : undefined;
    // An edited date must not inherit a time from the old posting.
    if (known && known.slice(0, 10) === deadline?.slice(0, 10)) return known;
    if (!deadline || !Number.isFinite(Date.parse(deadline))) return undefined;
    if (/^\d{4}-\d{2}-\d{2}(?:T23:59:59(?:\.000)?Z)?$/.test(deadline)) return deadline.slice(0, 10);
    if (/T\d{2}:\d{2}.*(?:Z|[+-]\d{2}:\d{2})$/.test(deadline)) return deadline;
    return undefined;
}

// Public deadlines are calendar dates in India, independent of server/browser timezone.
export function formatJobDeadline(job: JobDate): string {
    const deadline = verifiedDeadline(job);
    if (!deadline) return 'See official notice';
    if (deadline.length === 10) {
        const [year, month, day] = deadline.split('-');
        return `${day}/${month}/${year.slice(-2)}`;
    }
    const cutoff = new Date(deadline);
    const timeZone = 'Asia/Kolkata';
    // A midnight cutoff means the preceding calendar day is the last day to apply.
    const time = new Intl.DateTimeFormat('en-GB', {
        timeZone, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
    }).format(cutoff);
    const lastDay = time === '00:00:00' && cutoff.getUTCMilliseconds() === 0
        ? new Date(cutoff.getTime() - 1)
        : cutoff;
    return new Intl.DateTimeFormat('en-GB', {
        timeZone, day: '2-digit', month: '2-digit', year: '2-digit',
    }).format(lastDay);
}

export function isClosedJob(job: JobDate, now = new Date()) {
    const deadline = verifiedDeadline(job);
    if (!deadline) return false;
    const cutoff = deadline.length === 10 ? `${deadline}T23:59:59.999+05:30` : deadline;
    return now.getTime() >= Date.parse(cutoff);
}

function externalHttps(value: string) {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && !url.username && !url.password &&
            !['myjobguide.co.in', 'www.myjobguide.co.in'].includes(url.hostname);
    } catch {
        return false;
    }
}

export function buildJobPosting(job: Job, detail: string, now = new Date()) {
    const info = Object.prototype.hasOwnProperty.call(verified, job.slug) ? verified[job.slug] : undefined;
    if (info?.walkIn || /\bwalk[ -]?in\b/i.test(job.title) || isClosedJob(job, now) || !externalHttps(job.applyLink)) {
        return null;
    }

    // New posts use the verified "Employer – Exact role" convention.
    // Do not guess the employer for older, unstructured headlines.
    const match = /^(.+?)\s+[–—]\s+(.+)$/.exec(job.title.trim());
    if (!match || /my\s*job\s*guide|\brecruitment\b|\bhiring\b|\bapply\b|\bwalk[ -]?in\b/i.test(match[1])) return null;

    const description = detail.trim() || job.description?.trim();
    const date = new Date(job.createdAt);
    if (!description || !Number.isFinite(date.getTime())) return null;

    const remote = /^(remote|telecommute)$/i.test(job.jobLocationType || '');
    // Older remote entries do not store an explicit applicant eligibility region.
    if (remote || !job.addressLocality?.trim()) return null;

    const validThrough = verifiedDeadline(job);
    const normalize = (s?: string | null) => s?.trim() || undefined;
    return {
        '@context': 'https://schema.org',
        '@type': 'JobPosting',
        title: match[2],
        description,
        datePosted: date.toISOString(),
        validThrough,
        employmentType: info?.employmentType,
        hiringOrganization: { '@type': 'Organization', name: match[1] },
        jobLocation: {
            '@type': 'Place',
            address: {
                '@type': 'PostalAddress',
                streetAddress: normalize(job.streetAddress),
                addressLocality: normalize(job.addressLocality),
                addressRegion: normalize(job.addressRegion),
                postalCode: normalize(job.postalCode),
                addressCountry: normalize(job.addressCountry) || 'IN',
            },
        },
        url: jobUrl(job.slug),
    };
}

export function jsonLdText(value: unknown) {
    return JSON.stringify(value).replace(/</g, '\\u003c');
}

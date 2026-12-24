import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/jobService';
import { CATEGORIES, isClosedJob, jobUrl, SITE_ORIGIN } from '@/lib/jobSeo';

// Job rows change independently of deploys; do not freeze the sitemap at build time.
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const jobs = await prisma.jobPost.findMany({
        select: { slug: true, createdAt: true, deadline: true },
    });
    const now = new Date();
    return [
        { url: SITE_ORIGIN },
        { url: `${SITE_ORIGIN}/contact` },
        { url: `${SITE_ORIGIN}/jobs` },
        { url: `${SITE_ORIGIN}/privacy-policy` },
        { url: `${SITE_ORIGIN}/terms-of-service` },
        { url: `${SITE_ORIGIN}/disclaimer` },
        ...CATEGORIES.map(category => ({
            url: `${SITE_ORIGIN}/category/${encodeURIComponent(category)}`,
        })),
        ...jobs.filter(job => !isClosedJob(job, now)).map(job => ({
            url: jobUrl(job.slug),
            lastModified: job.createdAt,
        })),
    ];
}

import { jobService } from '@/lib/jobService';
import JobCard from '@/components/JobCard';
import Link from 'next/link';
import type { Metadata } from 'next';
import { CATEGORIES, isClosedJob, SITE_ORIGIN } from '@/lib/jobSeo';

export const revalidate = 0;
export const metadata: Metadata = {
    title: 'All Jobs - MyJobGuide',
    description: 'Browse current government, IT, graduate and postgraduate opportunities across India.',
    alternates: { canonical: `${SITE_ORIGIN}/jobs` },
};

export default async function AllJobsPage() {
    const now = new Date();
    const jobs = (await jobService.getAll())
        .filter(job => job.deadline && !isClosedJob(job, now))
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-12 border-b border-gray-200 pb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">All Jobs</h1>
                <p className="text-gray-500">Browse {jobs.length} active opportunities across all categories.</p>
                <nav aria-label="Job categories" className="flex flex-wrap gap-3 mt-6">
                    <Link href="/jobs" aria-current="page" className="px-4 py-2 rounded-full bg-indigo-600 text-white font-semibold">All Jobs</Link>
                    {CATEGORIES.map(category => (
                        <Link key={category} href={`/category/${encodeURIComponent(category)}`} className="px-4 py-2 rounded-full bg-white border border-gray-200 text-gray-700 hover:border-indigo-500 hover:text-indigo-600 font-semibold">
                            {category}
                        </Link>
                    ))}
                </nav>
            </div>
            {jobs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {jobs.map(job => <JobCard key={job.id} job={job} />)}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
                    <p className="text-gray-500 text-lg">No active jobs at the moment. Check back soon.</p>
                </div>
            )}
        </div>
    );
}

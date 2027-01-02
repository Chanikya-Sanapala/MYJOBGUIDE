/** Record an Apply Now activation without interfering with the external link. */
export function trackApplyClick(gtag: unknown, slug: string, category: string) {
    if (typeof gtag !== 'function') return;

    try {
        gtag('event', 'apply_click', {
            job_slug: slug,
            job_category: category,
        });
    } catch {
        // Analytics can be blocked or unavailable; applying must still work.
    }
}

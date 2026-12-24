import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatJobDeadline, isClosedJob, verifiedDeadline } from '../src/lib/jobSeo.ts';

test('verified Abnormal AI cutoff displays last application day without changing expiry', () => {
    const job = { slug: 'abnormal-ai-software-engineer-1', deadline: '2026-12-30' };
    assert.equal(formatJobDeadline(job), '29/12/26');
    assert.equal(verifiedDeadline(job), '2026-12-30T00:00:00+05:30');
    assert.equal(isClosedJob(job, new Date('2026-12-29T23:59:59+05:30')), false);
    assert.equal(isClosedJob(job, new Date('2026-12-30T00:00:00+05:30')), true);
});
test('ordinary date-only deadlines and normalized UTC end-of-day keep their calendar date', () => {
    for (const deadline of ['2027-01-06', '2027-01-06T23:59:59.000Z']) {
        const job = { slug: 'nlc', deadline };
        assert.equal(formatJobDeadline(job), '06/01/27');
        assert.equal(isClosedJob(job, new Date('2027-01-06T20:00:00+05:30')), false);
    }
});
test('exact cutoffs use Indian dates, and invalid values do not fabricate a deadline', () => {
    assert.equal(formatJobDeadline({ slug: 'a', deadline: '2027-01-05T17:00:00+05:30' }), '05/01/27');
    assert.equal(formatJobDeadline({ slug: 'a', deadline: '2027-01-05T20:00:00Z' }), '06/01/27');
    assert.equal(formatJobDeadline({ slug: 'a', deadline: '2027-01-05T18:30:00Z' }), '05/01/27');
    assert.equal(formatJobDeadline({ slug: 'a', deadline: '' }), 'See official notice');
});
test('edited deadline is not pinned to old exact cutoff', () => {
    assert.equal(formatJobDeadline({slug:'abnormal-ai-software-engineer-1', deadline:'2027-01-08'}), '08/01/27');
});

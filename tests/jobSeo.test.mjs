import test from 'node:test';
import assert from 'node:assert/strict';
import { buildJobPosting, isClosedJob, jobUrl, jsonLdText, verifiedDeadline } from '../src/lib/jobSeo.ts';

const now = new Date('2026-12-15T10:00:00Z');
const job = {
  title: 'Abnormal AI – Software Engineer 1',
  slug: 'abnormal-ai-software-engineer-1',
  applyLink: 'https://jobs.ashbyhq.com/example/application',
  description: 'Backend-focused opening.',
  createdAt: new Date('2026-12-15T06:37:44Z'),
  deadline: '2026-12-30T23:59:59Z',
  addressLocality: 'Bengaluru',
  addressRegion: 'Karnataka',
  jobLocationType: 'Hybrid',
};

test('uses canonical job URL, real employer, plain role title and exact verified deadline', () => {
  const data = buildJobPosting(job, '<p>Build backend services.</p>', now);
  assert.equal(data?.url, 'https://www.myjobguide.co.in/job/abnormal-ai-software-engineer-1');
  assert.equal(data?.title, 'Software Engineer 1');
  assert.equal(data?.hiringOrganization.name, 'Abnormal AI');
  assert.equal(data?.description, '<p>Build backend services.</p>');
  assert.equal(data?.validThrough, '2026-12-30T00:00:00+05:30');
  assert.equal(data?.employmentType, 'FULL_TIME');
  assert.equal(data?.jobLocation.address.addressLocality, 'Bengaluru');
  assert.equal(jobUrl('role with spaces'), 'https://www.myjobguide.co.in/job/role%20with%20spaces');
});

test('replaces the old stored 23:59:59Z sentinel with a date, without making up a time or full-time type', () => {
  const newJob = { ...job, slug: 'company-developer', title: 'Company – Developer', deadline: '2026-12-21T23:59:59Z' };
  assert.equal(verifiedDeadline(newJob), '2026-12-21');
  const data = buildJobPosting(newJob, '', now);
  assert.equal(data?.employmentType, undefined);
  assert.equal(data?.validThrough, '2026-12-21');
  assert.equal(verifiedDeadline({ ...job, deadline: '2027-01-01T23:59:59Z' }), '2027-01-01');
});

test('removes job markup for expired listings, walk-ins, missing locations and unknown employers', () => {
  assert.equal(buildJobPosting(job, '', new Date('2026-12-29T18:30:00Z')), null);
  assert.equal(buildJobPosting({ ...job, title: 'Company – Walk-in (Dec 18)' }, '', now), null);
  assert.equal(buildJobPosting({ ...job, addressLocality: '' }, '', now), null);
  assert.equal(buildJobPosting({ ...job, title: 'Unstructured headline' }, '', now), null);
  assert.equal(buildJobPosting({ ...job, applyLink: 'https://www.myjobguide.co.in' }, '', now), null);
  assert.equal(isClosedJob({ slug: 'other', deadline: '2026-12-21' }, new Date('2026-12-21T19:00:00Z')), true);
});

test('serializes JSON-LD without a literal closing script tag', () => {
  const raw = jsonLdText({ description: '</script><p>hello</p>' });
  assert.equal(raw.includes('</script>'), false);
  assert.equal(JSON.parse(raw).description, '</script><p>hello</p>');
});

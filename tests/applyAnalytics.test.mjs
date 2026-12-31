import test from 'node:test';
import assert from 'node:assert/strict';
import { trackApplyClick } from '../src/lib/applyAnalytics.ts';

test('sends exactly one dedicated event with public job fields only', () => {
    const calls = [];
    trackApplyClick((...args) => calls.push(args), 'test-java-intern', 'IT Jobs');
    assert.deepEqual(calls, [['event', 'apply_click', {
        job_slug: 'test-java-intern', job_category: 'IT Jobs',
    }]]);
});

test('does not throw when Analytics is unavailable or blocked', () => {
    for (const gtag of [undefined, null, {}, () => { throw new Error('blocked'); }]) {
        assert.doesNotThrow(() => trackApplyClick(gtag, 'test-java-intern', 'IT Jobs'));
    }
});

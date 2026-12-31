import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import { trackApplyClick } from '../src/lib/applyAnalytics.ts';

const require = createRequire(import.meta.url);
const source = readFileSync(new URL('../src/components/ApplyJobLink.tsx', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
});

function renderLink(gtag) {
    const exports = {};
    // Load the real component with a controlled browser global and the real tracking helper.
    new Function('require', 'exports', 'window', outputText)(
        (module) => module === '@/lib/applyAnalytics' ? { trackApplyClick } : require(module),
        exports,
        { gtag },
    );
    return exports.default({ href: 'https://example.test/apply?ref=qa', slug: 'test-java-intern', category: 'IT Jobs' });
}

test('renders the existing new-tab Apply anchor and emits nothing on render', () => {
    const calls = [];
    const link = renderLink((...args) => calls.push(args));
    const html = renderToStaticMarkup(link);
    assert.match(html, /href="https:\/\/example\.test\/apply\?ref=qa"/);
    assert.match(html, /target="_blank"/);
    assert.match(html, /rel="noopener noreferrer"/);
    assert.match(html, /Apply Now/);
    assert.deepEqual(calls, []);
});

test('primary and middle activations record once; right click does not', () => {
    const calls = [];
    const link = renderLink((...args) => calls.push(args));
    const expected = ['event', 'apply_click', { job_slug: 'test-java-intern', job_category: 'IT Jobs' }];
    link.props.onClick({ preventDefault() { assert.fail('Must not block navigation'); } });
    assert.deepEqual(calls, [expected]);
    link.props.onAuxClick({ button: 1, preventDefault() { assert.fail('Must not block navigation'); } });
    assert.deepEqual(calls, [expected, expected]);
    link.props.onAuxClick({ button: 2 });
    assert.deepEqual(calls, [expected, expected]);
});

test('the link remains usable if the Analytics script is missing or throws', () => {
    for (const gtag of [undefined, () => { throw new Error('blocked'); }]) {
        const link = renderLink(gtag);
        assert.doesNotThrow(() => link.props.onClick({ preventDefault() { assert.fail('Must not block navigation'); } }));
        assert.equal(link.props.href, 'https://example.test/apply?ref=qa');
    }
});

import {describe, expect, it} from 'vitest';

import {compose, extract} from 'src/api';
import {CodeProcessing} from 'src/consumer';

const options = {
    source: {language: 'en', locale: 'US'},
    target: {language: 'ru', locale: 'RU'},
    originalFile: 'comments.md',
    skeletonFile: 'comments.skl',
} as const;

const comments = [
    '[//]: # (Hidden comment)',
    '[//]: # (**Hidden heading**)\n[//]: # (Hidden sentence. Another hidden sentence.)',
    '[//]: # (Hidden **bold**, `code` and {{variable}})',
    '   [//]:\t#\t(Hidden comment with indentation)\t',
    '[//]: # (Hidden \\(escaped parentheses\\) and emoji 😀)',
    '[//]: # (Hidden first line\nHidden second line)',
];

function extracted(source: string, experimental: boolean, compact: boolean) {
    const common = {...options, compact, code: CodeProcessing.ALL};
    const result = experimental
        ? extract(source, {...common, useExperimentalParser: true})
        : extract(source, common);
    const xml = result.xliff.toString();
    const restore = (xliff: string, useSource: boolean) =>
        experimental
            ? compose(result.skeleton, xliff, {useExperimentalParser: true, useSource}).document
            : compose(result.skeleton, xliff, {useSource});

    return {xml, skeleton: result.skeleton, restore};
}

it.each(['[text][//]', '[//]'])('keeps %s literal after a comment', (label) => {
    const paragraph = `Visible ${label} link.`;
    const source = `[//]: # (Hidden comment)\n\n${paragraph}\n`;
    const {xml, restore} = extracted(source, false, false);

    expect(xml).toContain(paragraph);
    expect(restore(xml, true)).toBe(source);
});

describe.each([false, true])('Markdown comments (experimental=%s)', (experimental) => {
    describe.each([false, true])('compact=%s', (compact) => {
        it.each(comments)('keeps comments out of translated text: %s', (comment) => {
            const source = `Visible before.\n\n${comment}\n\nVisible after.\n`;
            const {xml, skeleton, restore} = extracted(source, experimental, compact);

            expect(skeleton).toContain(comment);
            expect(xml).not.toContain('Hidden');
            expect(xml).not.toContain('hidden');
            expect(xml).toContain('Visible before.');
            expect(xml).toContain('Visible after.');

            const translated = xml.replace(
                /<source([^>]*)>([\s\S]*?)<\/source>/g,
                (_, attrs: string, text: string) =>
                    `<target${attrs}>${text.replaceAll('Visible', 'Translated')}</target>`,
            );

            expect(restore(xml, true)).toBe(source);
            expect(restore(translated, false)).toBe(source.replaceAll('Visible', 'Translated'));
        });

        it.each(['[//]: # (Hidden comment)', '[//]: # (Hidden comment)\n'])(
            'preserves a document containing only a comment: %j',
            (source) => {
                const {xml, skeleton} = extracted(source, experimental, compact);

                expect(skeleton).toBe(source);
                expect(xml).not.toContain('<trans-unit');
            },
        );

        it.each([
            '> [//]: # (Hidden comment)\n>\n> Visible paragraph.\n',
            '- [//]: # (Hidden comment)\n\n  Visible paragraph.\n',
            '[//]: # (Hidden comment)\nVisible paragraph.\n',
        ])('preserves comments in block context: %j', (source) => {
            const {xml, skeleton, restore} = extracted(source, experimental, compact);

            expect(skeleton).toContain('[//]: # (Hidden comment)');
            expect(xml).not.toContain('Hidden');
            expect(xml).toContain('Visible paragraph.');
            expect(restore(xml, true)).toBe(source);
        });

        it.each([
            'Visible inline [//]: # (ordinary text)',
            '\\[//]: # (Visible escaped marker)',
            '[//]: # (Visible unclosed comment',
            '[//]: # (Visible (nested) parentheses)',
            '[//]: # （Visible full-width parentheses）',
            'Visible paragraph.\n[//]: # (ordinary paragraph continuation)',
        ])('keeps visible lookalikes translatable: %j', (source) => {
            const {xml, restore} = extracted(source, experimental, compact);

            expect(xml).toContain('Visible');
            expect(restore(xml, true)).toBe(source);
        });
    });
});

describe.each([false, true])('skeleton parser controls (compact=%s)', (compact) => {
    it.each(['[link]: # (Visible title)', '[//]: https://example.com (Visible title)'])(
        'retains existing extraction for %s',
        (source) => {
            const {xml, restore} = extracted(source, false, compact);

            expect(xml).toContain('Visible title');
            expect(restore(xml, true)).toBe(source);
        },
    );

    it.each([
        '`[//]: # (Visible inline code)`',
        '```text\n[//]: # (Visible fenced code)\n```',
        '    [//]: # (Visible indented code)',
    ])('retains code extraction with code=all: %j', (source) => {
        const {xml, restore} = extracted(source, false, compact);

        expect(xml).toContain('Visible');
        expect(restore(xml, true)).toBe(source);
    });
});

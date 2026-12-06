import { afterAll, describe, expect, it } from 'vitest';
import i18n from '@/i18n';
import { useMarkdownInsert } from './useMarkdownInsert';

const originalLocale = i18n.global.locale.value as 'zh-CN' | 'en-US';

afterAll(() => {
  i18n.global.locale.value = originalLocale;
});

describe('markdown 插入的占位词', () => {
  it('跟随当前界面语言，不写死中文', () => {
    const { getInsertText, buildTableMarkdown } = useMarkdownInsert(() => null);

    i18n.global.locale.value = 'en-US';
    expect(getInsertText('bold')).toBe('**bold text**');
    expect(getInsertText('heading')).toBe('\n## Heading\n');
    expect(getInsertText('table')).toContain('| Column 1 | Column 2 | Column 3 |');
    expect(buildTableMarkdown(2, 2)).toContain('| Column 1 | Column 2 |');
    expect(buildTableMarkdown(2, 2)).toContain('| Cell | Cell |');

    i18n.global.locale.value = 'zh-CN';
    expect(getInsertText('bold')).toBe('**粗体文本**');
    expect(getInsertText('table')).toContain('| 列1 | 列2 | 列3 |');
    expect(buildTableMarkdown(2, 2)).toContain('| 内容 | 内容 |');
  });
});

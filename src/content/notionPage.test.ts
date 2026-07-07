import { describe, expect, it } from 'vitest';
import { isSupportedNotionUrl } from './notionPage';

describe('isSupportedNotionUrl', () => {
  it('allows configured Notion host scopes', () => {
    expect(isSupportedNotionUrl('https://www.notion.so/workspace/page-id')).toBe(true);
    expect(isSupportedNotionUrl('https://notion.so/workspace/page-id')).toBe(true);
    expect(isSupportedNotionUrl('https://team.notion.site/public-page')).toBe(true);
  });

  it('rejects non-Notion and non-HTTPS URLs', () => {
    expect(isSupportedNotionUrl('https://example.com/notion.so/page')).toBe(false);
    expect(isSupportedNotionUrl('http://www.notion.so/workspace/page-id')).toBe(false);
    expect(isSupportedNotionUrl('not a url')).toBe(false);
  });
});

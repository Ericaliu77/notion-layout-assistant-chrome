const SUPPORTED_NOTION_HOSTS = new Set(['www.notion.so', 'notion.so']);

export function isSupportedNotionUrl(value: string): boolean {
  try {
    const url = new URL(value);

    if (url.protocol !== 'https:') {
      return false;
    }

    return SUPPORTED_NOTION_HOSTS.has(url.hostname) || url.hostname.endsWith('.notion.site');
  } catch {
    return false;
  }
}

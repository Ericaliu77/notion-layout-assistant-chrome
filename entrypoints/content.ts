import { isSupportedNotionUrl } from '@/src/content/notionPage';

export default defineContentScript({
  matches: [
    'https://www.notion.so/*',
    'https://notion.so/*',
    'https://*.notion.site/*',
  ],
  runAt: 'document_idle',
  main() {
    const supported = isSupportedNotionUrl(window.location.href);

    if (!supported) {
      return;
    }

    chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
      if (message?.type !== 'notion-formatting:get-page-status') {
        return false;
      }

      sendResponse({
        status: 'supported_shell',
        hasSelection: window.getSelection()?.isCollapsed === false,
      });

      return false;
    });
  },
});

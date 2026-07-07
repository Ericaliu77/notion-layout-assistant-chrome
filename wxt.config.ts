import { defineConfig } from 'wxt';

const notionHostPermissions = [
  'https://www.notion.so/*',
  'https://notion.so/*',
  'https://*.notion.site/*',
];

export default defineConfig({
  manifestVersion: 3,
  modules: ['@wxt-dev/module-react'],
  manifest: {
    name: 'Notion Formatting Assistant',
    description: 'Preview and copy formatted text from selected Notion content.',
    version: '0.1.0',
    permissions: ['storage', 'sidePanel'],
    host_permissions: notionHostPermissions,
    action: {
      default_title: 'Notion Formatting Assistant',
    },
  },
});

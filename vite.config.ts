import path from 'path';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';

// Derive GitHub Pages base if running in CI (Actions) and repository info present.
// For user/organization pages (repo named <user>.github.io) base should be '/'.
// For project pages use '/<repoName>/' to ensure assets resolve correctly.
const repoSlug = process.env.GITHUB_REPOSITORY; // e.g. user/repo
let base = '/';
if (repoSlug) {
  const [, repo] = repoSlug.split('/');
  if (repo && !repo.endsWith('.github.io')) {
    base = `/${repo}/`;
  }
}

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});

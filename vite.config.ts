import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function listPublicAssets(publicDir: string): string[] {
  if (!fs.existsSync(publicDir)) return [];
  const results: string[] = [];

  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (!entry.name.endsWith('.md')) {
        const rel = '/' + path.relative(publicDir, fullPath).replace(/\\/g, '/');
        results.push(rel);
      }
    }
  };

  walk(publicDir);
  return results;
}

export default defineConfig({
  plugins: [react()],
  define: {
    __PUBLIC_ASSETS__: JSON.stringify(
      listPublicAssets(path.resolve(__dirname, 'public'))
    ),
  },
});

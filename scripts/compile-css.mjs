import fs from 'node:fs';
import path from 'node:path';
import loader from '@tailwindcss/turbopack';
const source = path.resolve('app/globals.css');
const target = path.resolve('app/generated-tailwind.css');
loader.call({
  resourcePath: source,
  resource: source,
  getOptions: () => ({ base: process.cwd(), optimize: false }),
  addDependency() {},
  addContextDependency() {},
  async: () => (error, css) => {
    if (error) { console.error(error); process.exitCode = 1; return; }
    fs.writeFileSync(target, css);
  },
}, fs.readFileSync(source, 'utf8'));

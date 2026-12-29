// Renders regulation/reglement-2027.html to regulation/reglement-course-2027.pdf, outside of the
// published site. To publish it, see `links.regulation` in src/config/site.ts.
// with headless Chrome. Set CHROME_PATH if Chrome is not in its default macOS location.
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'regulation', 'reglement-2027.html');
const output = path.join(root, 'regulation', 'reglement-course-2027.pdf');

const chrome =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(chrome)) {
  console.error(`Chrome not found at "${chrome}". Set CHROME_PATH to your Chrome or Chromium binary.`);
  process.exit(1);
}

execFileSync(
  chrome,
  [
    '--headless',
    '--disable-gpu',
    '--allow-file-access-from-files',
    '--no-pdf-header-footer',
    '--virtual-time-budget=5000', // let web fonts load before printing
    `--print-to-pdf=${output}`,
    pathToFileURL(source).href,
  ],
  { stdio: 'ignore' },
);

console.log(`PDF written: ${path.relative(root, output)} (${Math.round(statSync(output).size / 1024)} KB)`);

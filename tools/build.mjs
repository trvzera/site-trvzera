import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { transform } from 'esbuild';

// Keep the authoring files readable; the static site serves these smaller copies.
const css = await Promise.all(['css/design.css', 'css/index.css'].map(file => readFile(file, 'utf8')));
const styles = await transform(css.join('\n'), { loader: 'css', minify: true, target: ['safari15', 'chrome100', 'firefox100'] });
await writeFile('css/site.min.css', styles.code);

for (const file of ['js/main.js', 'js/components/lottie-controller.js', 'js/components/photo-viewer.js']) {
  let source = await readFile(file, 'utf8');
  if (file === 'js/main.js') source = source.replaceAll("./components/lottie-controller.js", "./components/lottie-controller.min.js").replaceAll("./components/photo-viewer.js", "./components/photo-viewer.min.js");
  const result = await transform(source, { loader: 'js', minify: true, target: 'es2020', legalComments: 'inline' });
  await writeFile(file.replace(/\.js$/, '.min.js'), result.code);
}

const init = await transform(await readFile('js/transition-init.js', 'utf8'), { minify: true, target: 'es2020' });
const html = await readFile('index.html', 'utf8');
if (!html.includes('<script id="theme-init">')) throw new Error('Missing inline theme initializer in index.html');
await writeFile('index.html', html.replace(/<script id="theme-init">[\s\S]*?<\/script>/, () => `<script id="theme-init">${init.code.trim()}</script>`));

// Publish only browser assets. Recreate the generated directory to drop stale files.
const images = await readdir('assets/images', { withFileTypes: true });
const publicFiles = [
  'index.html', 'about.html', 'produtos/index.html',
  'css/site.min.css',
  'js/main.min.js', 'js/components/lottie-controller.min.js', 'js/components/photo-viewer.min.js',
  'js/vendor/lottie-light-5.12.2.min.js', 'js/vendor/lottie-web.LICENSE.md',
  'lotties/arrow.json', 'lotties/hamburger.json', 'lotties/toggle.json',
  'fonts/sf-pro-display-regular.woff2', 'fonts/sf-pro-display-bold.woff2',
  ...images.filter(entry => entry.isFile() && /\.(webp|png)$/i.test(entry.name))
    .map(entry => join('assets/images', entry.name)),
];
await rm('public', { recursive: true, force: true });
for (const file of publicFiles) {
  const target = join('public', file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(file, target);
}
console.log(`Built public/ with ${publicFiles.length} files.`);

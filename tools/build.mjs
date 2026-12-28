import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { build, transform } from 'esbuild';

const version = content => createHash('sha256').update(content).digest('hex').slice(0, 12);

// Keep the authoring files readable; the static site serves these smaller copies.
const css = await Promise.all(['css/design.css', 'css/index.css'].map(file => readFile(file, 'utf8')));
const styles = await transform(css.join('\n'), { loader: 'css', minify: true, target: ['safari15', 'chrome100', 'firefox100'] });
await writeFile('css/site.min.css', styles.code);

const jsOptions = { minify: true, target: 'es2020', legalComments: 'inline' };
const lottie = await transform(await readFile('js/components/lottie-controller.js', 'utf8'), jsOptions);
await writeFile('js/components/lottie-controller.min.js', lottie.code);

// Register the photo modal from the main script; Lottie still loads on interaction.
const bundle = await build({
  ...jsOptions,
  entryPoints: ['js/main.js'],
  bundle: true,
  format: 'iife',
  external: ['./components/lottie-controller.js'],
  write: false,
});
const main = bundle.outputFiles[0].text.replace(
  './components/lottie-controller.js',
  `./components/lottie-controller.min.js?v=${version(lottie.code)}`,
);
await writeFile('js/main.min.js', main);

const init = await transform(await readFile('js/transition-init.js', 'utf8'), { minify: true, target: 'es2020' });
const html = await readFile('index.html', 'utf8');
if (!html.includes('<script id="theme-init">')) throw new Error('Missing inline theme initializer in index.html');
await writeFile('index.html', html
  .replace(/<script id="theme-init">[\s\S]*?<\/script>/, () => `<script id="theme-init">${init.code.trim()}</script>`)
  .replace(/href="css\/site\.min\.css(?:\?[^"]*)?"/, `href="css/site.min.css?v=${version(styles.code)}"`)
  .replace(/src="js\/main\.min\.js(?:\?[^"]*)?"/, `src="js/main.min.js?v=${version(main)}"`));

// Publish only browser assets. Recreate the generated directory to drop stale files.
const images = await readdir('assets/images', { withFileTypes: true });
const publicFiles = [
  'index.html', 'about.html', 'produtos/index.html',
  'css/site.min.css',
  'js/main.min.js', 'js/components/lottie-controller.min.js',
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

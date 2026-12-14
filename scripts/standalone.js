import { readFile, writeFile } from 'node:fs/promises';

const style = await readFile('styles.css', 'utf8');
const moduleOrder = [
  'core.js',
  'diagrams.js',
  'data/lessons-ch1-2.js',
  'data/lessons-ch3-4.js',
  'data/lessons-ch5-6.js',
  'data/lessons-ch7-8.js',
  'data/curriculum.js',
  'app.js'
];

const parts = await Promise.all(
  moduleOrder.map(async (name) => {
    const text = await readFile(name, 'utf8');
    return text
      .replace(/^import\s+[\s\S]*?from\s+['"][^'"]+['"];\r?\n?/gm, '')
      .replace(/^export\s+/gm, '')
      .replace(/^if\s*\(\s*['"]serviceWorker['"][\s\S]*?\r?\n\}\s*$/gm, '');
  })
);

const bundledJs = parts.join('\n\n').replaceAll('</script', '<\\/script');
let html = await readFile('index.html', 'utf8');
html = html
  .replace(/<link rel="manifest"[^>]*>\r?\n?/g, '')
  .replace(/<link rel="(?:apple-touch-icon|icon)"[^>]*>\r?\n?/g, '')
  .replace('<link rel="stylesheet" href="./styles.css">', `<style>\n${style}\n</style>`)
  .replace(
    '<script type="module" src="./app.js"></script>',
    `<script>\n(() => {\n${bundledJs}\n})();\n</script>`
  );

await writeFile('Year10数学精讲.html', html, 'utf8');
console.log('Created self-contained Year10数学精讲.html (no server required)');

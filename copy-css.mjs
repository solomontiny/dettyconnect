import { copyFileSync, existsSync } from 'fs';
import { globSync } from 'glob';

// Find the client CSS file
const clientCssFiles = globSync('.output.build/public/assets/index-*.css');
if (clientCssFiles.length === 0) {
  console.error('No client CSS file found');
  process.exit(1);
}
const clientCss = clientCssFiles[0];
console.log(`Found client CSS: ${clientCss}`);

// Copy to SSR expected location
const ssrCssPath = '.output.build/public/assets/router-BZg3F3t2.css';
copyFileSync(clientCss, ssrCssPath);
console.log(`Copied to: ${ssrCssPath}`);

// Also copy to the SSR build's assets folder if it exists
const ssrBuildCssPath = 'node_modules/.nitro/vite/services/ssr/assets/router-BZg3F3t2.css';
if (existsSync(ssrBuildCssPath)) {
  copyFileSync(clientCss, ssrBuildCssPath);
  console.log(`Also copied to SSR build: ${ssrBuildCssPath}`);
}

console.log('CSS copy complete');

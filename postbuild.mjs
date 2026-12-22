// Post-build script to copy client CSS to SSR expected location
// This fixes the CSS 404 issue where SSR references a different hash than client

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function copyCssToSsrLocation() {
  const assetsDir = path.join(__dirname, ".output.build/public/assets");

  if (!fs.existsSync(assetsDir)) {
    console.error("Assets directory not found:", assetsDir);
    process.exit(1);
  }

  const files = fs.readdirSync(assetsDir);
  const clientCss = files.find((f) => f.startsWith("index-") && f.endsWith(".css"));

  if (!clientCss) {
    console.error("No client CSS file found (expected index-*.css)");
    process.exit(1);
  }

  console.log("Found client CSS:", clientCss);

  // Find the SSR CSS reference from the SSR manifest
  const ssrManifestPath = path.join(
    __dirname,
    "node_modules/.nitro/vite/services/ssr/.vite/manifest.json",
  );
  let ssrCssName = "router.css"; // fallback

  if (fs.existsSync(ssrManifestPath)) {
    try {
      const manifest = JSON.parse(fs.readFileSync(ssrManifestPath, "utf-8"));
      const routerEntry = manifest["src/router.tsx"];
      if (routerEntry && routerEntry.css && routerEntry.css.length > 0) {
        ssrCssName = path.basename(routerEntry.css[0]);
      }
    } catch (e) {
      console.warn("Could not parse SSR manifest:", e.message);
    }
  }

  const ssrCssPath = path.join(assetsDir, ssrCssName);
  fs.copyFileSync(path.join(assetsDir, clientCss), ssrCssPath);
  console.log("Copied to:", ssrCssName);

  // Also copy to SSR build folder if it exists
  const ssrBuildCssPath = path.join(
    __dirname,
    "node_modules/.nitro/vite/services/ssr/assets",
    ssrCssName,
  );
  if (fs.existsSync(ssrBuildCssPath)) {
    fs.copyFileSync(path.join(assetsDir, clientCss), ssrBuildCssPath);
    console.log("Also copied to SSR build folder");
  }

  console.log("CSS copy complete!");
}

copyCssToSsrLocation();

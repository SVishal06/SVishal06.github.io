import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Next 16 removed `next lint`; this is the flat-config replacement.
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Static export with images.unoptimized: next/image would only wrap the
    // same <img>, and plain tags keep fetchpriority and sizes explicit.
    rules: { "@next/next/no-img-element": "off" }
  },
  globalIgnores([".next/**", "out/**", "next-env.d.ts"])
]);

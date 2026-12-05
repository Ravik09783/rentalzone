import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // Images come from URLs the admin pastes or uploads (any host), so plain
      // <img> is used instead of next/image, which needs every host allow-listed.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([".next/**", ".next-*/**", "out/**", "build/**", "next-env.d.ts", "docs/**", "supabase/**"]),
]);

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "node_modules/**", "scripts/**", "next-env.d.ts"]),
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      // Hydration-safe localStorage reads and route-change UI resets legitimately
      // call setState from effects in this app; the React Compiler hint is too strict here.
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);

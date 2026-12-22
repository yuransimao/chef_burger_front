import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Arquitectura por funcionalidades: app -> features -> shared.
  {
    files: ["src/shared/**"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{
          group: ["@/features/**", "@/app/**", "@/store/**", "@/providers/**"],
          message: "O código partilhado não pode depender das funcionalidades.",
        }],
      }],
    },
  },
  {
    files: ["src/features/**", "src/app/**"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{
          group: ["@/features/*/**"],
          message: "Importe a partir do index.ts da funcionalidade.",
        }],
      }],
    },
  },
  {
    files: ["src/features/**"],
    rules: {
      "import/no-cycle": "error",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

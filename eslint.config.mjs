import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/lib/i18n/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "ConditionalExpression > BinaryExpression.test[right.value=/^(es|en)$/]",
          message:
            "Read user-facing copy from the i18n dictionaries and locale tags from the @/lib/i18n helpers instead of branching on the locale.",
        },
      ],
    },
  },
  {
    files: ["src/app/**/*.tsx", "src/components/**/*.tsx"],
    ignores: ["src/components/ui/**", "src/lib/i18n/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "ConditionalExpression > BinaryExpression.test[right.value=/^(es|en)$/]",
          message:
            "Read user-facing copy from the i18n dictionaries and locale tags from the @/lib/i18n helpers instead of branching on the locale.",
        },
        {
          selector:
            "JSXOpeningElement[name.name=/^(button|input|select|textarea|dialog)$/]",
          message:
            "Use the primitives in src/components/ui instead of raw interactive elements.",
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    ".next-e2e/**",
    "out/**",
    "build/**",
    "coverage/**",
    "test-results/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

import * as tsEslintPlugin from "@typescript-eslint/eslint-plugin";
import * as parser from "@typescript-eslint/parser";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import unusedImports from "eslint-plugin-unused-imports";
import globals from "globals";

const shared = {
  ignores: ["dist/**", "node_modules/**"],
  languageOptions: {
    parser,
  },
  plugins: {
    "simple-import-sort": simpleImportSort,
    "unused-imports": unusedImports,
    "@typescript-eslint": tsEslintPlugin,
  },
  files: ["**/*.ts", "**/*.js"],
  rules: {
    "@typescript-eslint/no-floating-promises": ["off"],
    "prefer-const": [
      "error",
      {
        destructuring: "any",
        ignoreReadBeforeAssign: false,
      },
    ],
    "simple-import-sort/imports": "error",
    "simple-import-sort/exports": "error",
    quotes: ["error", "double", { avoidEscape: true }],
    "unused-imports/no-unused-imports": "warn",
    "no-unused-vars": ["warn", { varsIgnorePattern: "^_", argsIgnorePattern: "^_" }],
  },
};

// Catch names that are never defined, like a constant whose import was removed.
// JavaScript only: in TypeScript the compiler already checks this, and the rule
// would wrongly flag type-only globals such as `NodeJS`. Browser, Node.js and
// service worker globals are all allowed, so the config works for any of them.
const javascript = {
  files: ["**/*.js"],
  languageOptions: {
    globals: {
      ...globals.browser,
      ...globals.serviceworker,
      ...globals.node,
    },
  },
  rules: {
    "no-undef": "error",
  },
};

export default [shared, javascript];

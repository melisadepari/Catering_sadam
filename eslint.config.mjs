export default [
  {
    files: ["script.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: {
        window: "readonly",
        document: "readonly",
        localStorage: "readonly",
        Intl: "readonly",
        Date: "readonly",
        Number: "readonly",
        String: "readonly",
        Array: "readonly",
        Object: "readonly",
        Boolean: "readonly",
        Math: "readonly",
        JSON: "readonly",
        encodeURIComponent: "readonly",
        setTimeout: "readonly",
        Promise: "readonly",
        isNaN: "readonly",
        console: "readonly"
      }
    },
    rules: {
      "no-tabs": "error",
      quotes: ["error", "double", { avoidEscape: true }],
      semi: ["error", "always"],
      camelcase: ["error", { properties: "never" }],
      "max-lines-per-function": ["error", { max: 40, skipBlankLines: true, skipComments: true }],
      complexity: ["error", 5],
      "no-alert": "error",
      "no-console": ["error", { allow: ["warn", "error"] }],
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: ["error", "always"],
      curly: ["error", "all"],
      "no-unused-vars": ["error", { args: "none" }],
      "no-undef": "error"
    }
  }
];

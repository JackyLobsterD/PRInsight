const { FlatCompat } = require("@eslint/eslintrc");

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

module.exports = [
  {
    ignores: [
      ".next/**",
      "node_modules/**", 
      "out/**",
      "jest.config.js",
      "eslint.config.js",
      "next-env.d.ts",
      "*.config.js",
      "*.config.mjs"
    ]
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];
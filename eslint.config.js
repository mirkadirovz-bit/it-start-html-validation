export default [
  {
    files: ["**/*.js"],
    languageOptions: { globals: { console: "readonly" } },
    rules: { "no-undef": "error" },
  },
];

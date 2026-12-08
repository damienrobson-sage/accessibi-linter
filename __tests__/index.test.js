import assert from "node:assert/strict";
import { it } from "node:test";
import a11y from "../src/index.js";
import jsxConfig from "../src/configs/index.js";

it("exports the JSX config", () => {
  assert.equal(a11y.configs.jsx, jsxConfig);
});

it("exports a flat recommended config with the plugin registered", () => {
  const config = a11y.configs["flat/recommended"];

  assert.equal(config.plugins.a11y, a11y);
  assert.deepEqual(config.rules, {
    "a11y/missing-role": "warn",
    "a11y/no-focusable-in-aria-hidden": "warn",
    "a11y/no-nested-interactive": "warn",
    "a11y/require-dialog-name": "warn",
    "a11y/require-visible-field-label": "warn",
    "a11y/skipped-headings": "warn",
  });
  assert.equal(config.languageOptions, jsxConfig.languageOptions);
});

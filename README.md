# accessibi-linter

Custom ESLint rules for JSX accessibility from the Sage Accessibility team.

## Installation

The plugin supports ESLint 9 and 10. From your project, install it from a local
checkout of this repository. If your project already uses a supported ESLint
version, omit `eslint` from the command.

```sh
npm install --save-dev eslint ../accessibi-linter
```

The example assumes the checkout is next to your project. Adjust the path to
match your checkout.

Read the
[official ESLint guidance on creating custom rules](https://eslint.org/docs/latest/extend/custom-rules).

## Usage

Add this entry to your ESLint flat config, or use it as a starting point for
`eslint.config.mjs`. Each rule is enabled individually.

```js
import a11y from "accessibi-linter";

export default [
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: { a11y },
    rules: {
      "a11y/missing-role": "warn",
      "a11y/no-focusable-in-aria-hidden": "warn",
      "a11y/no-nested-interactive": "warn",
      "a11y/require-dialog-name": "warn",
      "a11y/require-visible-field-label": "warn",
      "a11y/skipped-headings": "warn",
      "a11y/use-of-hr": "warn",
    },
  },
];
```

Run ESLint from your project directory.

```sh
npx eslint .
```

## Rules

| Rule                               | What it checks                                                                                                                                                          |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `a11y/missing-role`                | Flags `<div>` and `<Box>` elements that have `aria-label` without a `role` attribute.                                                                                   |
| `a11y/no-focusable-in-aria-hidden` | Flags elements that can receive Tab focus when they or an enclosing JSX element have a literal `aria-hidden="true"` or `aria-hidden={true}`.                            |
| `a11y/no-nested-interactive`       | Flags an `<a>` or `<button>` directly inside another `<a>` or `<button>`.                                                                                               |
| `a11y/require-dialog-name`         | Checks `<dialog>`, `<Dialog>`, and elements with `role="dialog"` or `role="alertdialog"` for `aria-label` or `aria-labelledby`. `<Dialog>` also accepts a `title` prop. |
| `a11y/require-visible-field-label` | Flags `<TextField>` with `hiddenLabel` enabled and a placeholder supplied.                                                                                              |
| `a11y/skipped-headings`            | Flags jumps of more than one heading level in source order. Recognizes `<h1>` through `<h6>` and `<Typography>` with a literal `variant` such as `"h2"`.                |
| `a11y/use-of-hr`                   | Flags every `<hr>` and `<Hr>` for review. Use a horizontal rule for a thematic break.                                                                                   |

## Testing

From the plugin checkout, install the development dependencies and run the
tests.

```sh
npm install
npm test
```

Each rule has a `*.test.js` file in `tests/`. The suite uses ESLint's
`RuleTester` with JSX enabled and runs through Node's built-in test runner. When
adding or changing a rule, include JSX examples that should pass and examples
that should report a diagnostic. For editor suggestions, assert the exact JSX
produced by applying the suggestion.

# accessibi-linter

Custom ESLint rules for JSX accessibility from the Sage Accessibility team.

## Installation

The plugin supports ESLint 9 and 10. Once the package is published to npm,
install it from your project directory. If your project already uses a supported
ESLint version, omit `eslint` from the command.

```sh
npm install --save-dev eslint accessibi-linter
```

To install from a local checkout, run `npm run build` in the checkout first.
Then run the following from your project, adjusting the path as needed.

```sh
npm install --save-dev eslint ../accessibi-linter
```

Read the
[official ESLint guidance on creating custom rules](https://eslint.org/docs/latest/extend/custom-rules).

## Usage

The plugin supports ESLint flat config. For a minimal setup, add its recommended
config to `eslint.config.js` (or `eslint.config.mjs`):

```js
import a11y from "accessibi-linter";

export default [
  {
    files: ["**/*.{js,jsx}"],
    ...a11y.configs["flat/recommended"],
  },
];
```

If you already have a `plugins` entry, you can also import the config
explicitly:

```js
  plugins: {
    ...a11y.configs["flat/recommended"].plugins,
  }
```

The recommended config registers the plugin under the `a11y` namespace, enables
JSX parsing, and turns on rules marked as recommended. You can also configure
individual rules yourself.

Currently, all rules are enabled with the exception of `a11y/use-of-hr`.

```js
import a11y from "accessibi-linter";

export default [
  {
    files: ["**/*.{js,jsx}"],
    ...a11y.configs.jsx,
    plugins: { a11y },
    rules: {
      "a11y/missing-role": "warn",
      "a11y/no-focusable-in-aria-hidden": "warn",
      "a11y/no-nested-interactive": "warn",
      "a11y/require-dialog-name": "warn",
      "a11y/require-visible-field-label": "warn",
      "a11y/skipped-headings": "warn",
      "a11y/use-of-hr": "off",
    },
  },
];
```

The JSX config supplies only the JSX parser option; register the plugin and
choose rule severities in your own config when using this approach.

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

## Building and testing

From the plugin checkout, install the development dependencies and run the
tests.

```sh
npm install
npm test
npm run build
```

The build copies the native ES modules from `src/` into `dist/`. Both `npm pack`
and `npm publish` run the build automatically through `prepack`. To try the
packaged release locally, run `npm pack` in the checkout and install the
resulting `.tgz` file in your project.

Each rule has a `*.test.js` file in `__tests__/`. The suite uses ESLint's
`RuleTester` with JSX enabled and runs through Node's built-in test runner. When
adding or changing a rule, include JSX examples that should pass and examples
that should report a diagnostic. For editor suggestions, assert the exact JSX
produced by applying the suggestion.

License

`accessibi-linter` is licensed under the [MIT License](./LICENSE.md).

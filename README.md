# eslint-plugin-a11y

Custom ESLint rules for JSX accessibility from the Sage Accessibility team.

## Installation

The plugin supports ESLint 9 and 10. From your project, install it from a local
checkout of this repository. If your project already uses a supported ESLint
version, omit `eslint` from the command.

```sh
npm install --save-dev eslint ../eslint-a11y
```

The example assumes the checkout is next to your project. Adjust the path to
match your checkout.

## Usage

Add this entry to your ESLint flat config, or use it as a starting point for
`eslint.config.mjs`. Each rule is enabled individually.

```js
import a11y from "eslint-plugin-a11y";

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

| Rule                    | What it checks                                                                                                                                           |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `a11y/missing-role`     | Flags `<div>` and `<Box>` elements that have `aria-label` without a `role` attribute.                                                                    |
| `a11y/skipped-headings` | Flags jumps of more than one heading level in source order. Recognizes `<h1>` through `<h6>` and `<Typography>` with a literal `variant` such as `"h2"`. |
| `a11y/use-of-hr`        | Flags every `<hr>` and `<Hr>` for review. Use a horizontal rule for a thematic break.                                                                    |

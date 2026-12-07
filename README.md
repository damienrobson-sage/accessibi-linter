# eslint-a11y

## ESLint plugin for custom accessibility rules.

### Usage:

```js
import a11y from "path/to/file";

export default [
    {
        ...,
        plugins: { a11y },
        rules: {
            "a11y/missing-role": "warn",
            // Add more rules here
        },
    },
];

```

import missingRole from "./rules/missing-role.js";
import noFocusableInAriaHidden from "./rules/no-focusable-in-aria-hidden.js";
import noNestedInteractive from "./rules/no-nested-interactive.js";
import requireDialogName from "./rules/require-dialog-name.js";
import requireVisibleFieldLabel from "./rules/require-visible-field-label.js";
import skippedHeadings from "./rules/skipped-headings.js";
import useOfHr from "./rules/use-of-hr.js";
import jsxConfig from "./configs/index.js";

const rules = {
  "missing-role": missingRole,
  "no-focusable-in-aria-hidden": noFocusableInAriaHidden,
  "no-nested-interactive": noNestedInteractive,
  "require-dialog-name": requireDialogName,
  "require-visible-field-label": requireVisibleFieldLabel,
  "skipped-headings": skippedHeadings,
  "use-of-hr": useOfHr,
};

const recommendedRules = Object.fromEntries(
  Object.entries(rules)
    .filter(([, rule]) => rule.meta.docs.recommended)
    .map(([name]) => [`a11y/${name}`, "warn"]),
);

const plugin = {
  configs: {
    jsx: jsxConfig,
  },
  rules,
};

plugin.configs["flat/recommended"] = {
  ...jsxConfig,
  plugins: { a11y: plugin },
  rules: recommendedRules,
};

export default plugin;

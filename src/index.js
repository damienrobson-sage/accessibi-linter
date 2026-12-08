import missingRole from "./rules/missing-role.js";
import noFocusableInAriaHidden from "./rules/no-focusable-in-aria-hidden.js";
import noNestedInteractive from "./rules/no-nested-interactive.js";
import requireDialogName from "./rules/require-dialog-name.js";
import requireVisibleFieldLabel from "./rules/require-visible-field-label.js";
import skippedHeadings from "./rules/skipped-headings.js";
import useOfHr from "./rules/use-of-hr.js";

export default {
  rules: {
    "missing-role": missingRole,
    "no-focusable-in-aria-hidden": noFocusableInAriaHidden,
    "no-nested-interactive": noNestedInteractive,
    "require-dialog-name": requireDialogName,
    "require-visible-field-label": requireVisibleFieldLabel,
    "skipped-headings": skippedHeadings,
    "use-of-hr": useOfHr,
  },
};

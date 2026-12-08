import rule from "../src/rules/require-dialog-name.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("require-dialog-name", rule, {
  valid: [
    '<dialog aria-label="Settings" />',
    '<dialog aria-labelledby="dialog-heading"><h2 id="dialog-heading">Settings</h2></dialog>',
    '<div role={"alertdialog"} aria-label={message} />',
    '<Dialog title="Settings" />',
    '<Dialog {...dialogProps} />',
    '<div role="status" />',
  ],
  invalid: [
    {
      code: '<dialog><h2>Settings</h2></dialog>',
      errors: [{ messageId: "missingDialogName" }],
    },
    {
      code: '<div role="dialog" aria-label="  " />',
      errors: [{ messageId: "missingDialogName" }],
    },
    {
      code: '<div role="alertdialog" aria-labelledby={null} />',
      errors: [{ messageId: "missingDialogName" }],
    },
    {
      code: '<Dialog title={""} />',
      errors: [{ messageId: "missingDialogName" }],
    },
    {
      code: '<dialog aria-label />',
      errors: [{ messageId: "missingDialogName" }],
    },
  ],
});

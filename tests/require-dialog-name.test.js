import plugin from "../index.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("require-dialog-name", plugin.rules["require-dialog-name"], {
  valid: [
    '<dialog aria-label="Settings" />',
    '<dialog aria-labelledby="dialog-heading"><h2 id="dialog-heading">Settings</h2></dialog>',
    '<div role={"alertdialog"} aria-label={message} />',
    '<Dialog title="Settings" />',
    '<Dialog {...dialogProps} />',
    '<div role="status" />',
  ],
  invalid: [
    '<dialog><h2>Settings</h2></dialog>',
    '<div role="dialog" aria-label="  " />',
    '<div role="alertdialog" aria-labelledby={null} />',
    '<Dialog title={""} />',
    '<dialog aria-label />',
  ].map((code) => ({ code, errors: [{ messageId: "missingDialogName" }] })),
});

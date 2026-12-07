import plugin from "../index.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("require-visible-field-label", plugin.rules["require-visible-field-label"], {
  valid: [
    '<TextField label="Email" placeholder="you@example.com" />',
    '<TextField hiddenLabel={false} label="Email" placeholder="you@example.com" />',
    '<TextField hiddenLabel={compact} placeholder="you@example.com" />',
    '<TextField hiddenLabel label="Email" />',
    '<TextField hiddenLabel placeholder="  " />',
    '<OtherField hiddenLabel placeholder="Email" />',
  ],
  invalid: [
    '<TextField hiddenLabel label="Email" placeholder="you@example.com" />',
    '<TextField hiddenLabel={true} placeholder={hint} />',
    '<TextField hiddenLabel aria-label="Email" placeholder={"you@example.com"} />',
  ].map((code) => ({ code, errors: [{ messageId: "placeholderOnlyLabel" }] })),
});

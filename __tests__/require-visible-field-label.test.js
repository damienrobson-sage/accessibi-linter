import rule from "../src/rules/require-visible-field-label.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("require-visible-field-label", rule, {
  valid: [
    '<TextField label="Email" placeholder="you@example.com" />',
    '<TextField hiddenLabel={false} label="Email" placeholder="you@example.com" />',
    '<TextField hiddenLabel={compact} placeholder="you@example.com" />',
    '<TextField hiddenLabel label="Email" />',
    '<TextField hiddenLabel placeholder="  " />',
    '<OtherField hiddenLabel placeholder="Email" />',
  ],
  invalid: [
    {
      code: '<TextField hiddenLabel label="Email" placeholder="you@example.com" />',
      errors: [{ messageId: "placeholderOnlyLabel" }],
    },
    {
      code: '<TextField hiddenLabel={true} placeholder={hint} />',
      errors: [{ messageId: "placeholderOnlyLabel" }],
    },
    {
      code: '<TextField hiddenLabel aria-label="Email" placeholder={"you@example.com"} />',
      errors: [{ messageId: "placeholderOnlyLabel" }],
    },
  ],
});

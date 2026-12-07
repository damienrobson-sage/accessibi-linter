import rule from "../rules/missing-role.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("missing-role", rule, {
  valid: [
    "<div />",
    '<div role="region" aria-label="Summary" />',
    '<Box role="region" aria-label="Summary" />',
    '<button aria-label="Close" />',
  ],
  invalid: ["div", "Box"].map((element) => ({
    code: `<${element} aria-label="Summary" />`,
    errors: [
      {
        messageId: "missingRole",
        data: { element },
        suggestions: [
          {
            messageId: "addRole",
            output: `<${element} role="region" aria-label="Summary" />`,
          },
          {
            messageId: "removeAriaLabel",
            output: `<${element} />`,
          },
        ],
      },
    ],
  })),
});

import rule from "../src/rules/missing-role.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("missing-role", rule, {
  valid: [
    "<div />",
    '<div role="region" aria-label="Summary" />',
    '<Box role="region" aria-label="Summary" />',
    '<button aria-label="Close" />',
  ],
  invalid: [
    {
      code: '<div aria-label="Summary" />',
      errors: [
        {
          messageId: "missingRole",
          data: { element: "div" },
          suggestions: [
            {
              messageId: "addRole",
              output: '<div role="region" aria-label="Summary" />',
            },
            {
              messageId: "removeAriaLabel",
              output: "<div />",
            },
          ],
        },
      ],
    },
    {
      code: '<Box aria-label="Summary" />',
      errors: [
        {
          messageId: "missingRole",
          data: { element: "Box" },
          suggestions: [
            {
              messageId: "addRole",
              output: '<Box role="region" aria-label="Summary" />',
            },
            {
              messageId: "removeAriaLabel",
              output: "<Box />",
            },
          ],
        },
      ],
    },
  ],
});

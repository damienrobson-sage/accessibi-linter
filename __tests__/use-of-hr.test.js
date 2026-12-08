import rule from "../src/rules/use-of-hr.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("use-of-hr", rule, {
  valid: ["<div />", "<Divider />"],
  invalid: [
    {
      code: "<hr />",
      errors: [
        {
          messageId: "useOfHr",
          suggestions: [
            {
              messageId: "swapToDiv",
              output: '<div style={{borderBottom: "1px solid #ccc"}} />',
            },
          ],
        },
      ],
    },
    {
      code: "<Hr />",
      errors: [
        {
          messageId: "useOfHr",
          suggestions: [
            {
              messageId: "swapToDiv",
              output: '<div style={{borderBottom: "1px solid #ccc"}} />',
            },
          ],
        },
      ],
    },
  ],
});

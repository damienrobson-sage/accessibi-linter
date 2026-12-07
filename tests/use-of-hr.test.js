import rule from "../rules/use-of-hr.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("use-of-hr", rule, {
  valid: ["<div />", "<Divider />"],
  invalid: ["<hr />", "<Hr />"].map((code) => ({
    code,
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
  })),
});

import rule from "../src/rules/skipped-headings.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("skipped-headings", rule, {
  valid: [
    "<><h1 /><h2 /></>",
    '<><h1 /><Typography variant="h2" /><h3 /></>',
    '<><h1 /><Typography variant="body1" /><h2 /></>',
    "<><h2 /><h2 /><h1 /></>",
  ],
  invalid: [
    {
      code: "<><h1 /><h3 /></>",
      errors: [{ messageId: "headingLevelSkipped", data: { level: 2 } }],
    },
    {
      code: '<><h1 /><Typography variant="h3" /></>',
      errors: [{ messageId: "headingLevelSkipped", data: { level: 2 } }],
    },
  ],
});

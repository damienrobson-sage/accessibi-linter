import rule from "../rules/skipped-headings.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("skipped-headings", rule, {
  valid: [
    "<><h1 /><h2 /></>",
    '<><h1 /><Typography variant="h2" /><h3 /></>',
    '<><h1 /><Typography variant="body1" /><h2 /></>',
    "<><h2 /><h2 /><h1 /></>",
  ],
  invalid: [
    "<><h1 /><h3 /></>",
    '<><h1 /><Typography variant="h3" /></>',
  ].map((code) => ({
    code,
    errors: [{ messageId: "headingLevelSkipped", data: { level: 2 } }],
  })),
});

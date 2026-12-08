import rule from "../src/rules/no-focusable-in-aria-hidden.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("no-focusable-in-aria-hidden", rule, {
  valid: [
    '<div aria-hidden="false"><button /></div>',
    '<div aria-hidden={collapsed}><button /></div>',
    '<div aria-hidden="true"><button disabled /><input type="hidden" /></div>',
    '<div aria-hidden="true"><a>Text</a><button tabIndex={-1} /></div>',
    '<div aria-hidden="true"><div hidden><button /></div></div>',
    '<div aria-hidden="true"><div inert><button /></div></div>',
    '<div aria-hidden="true" slot={<button />} />',
  ],
  invalid: [
    {
      code: '<div aria-hidden="true"><button /></div>',
      errors: [{ messageId: "focusableInAriaHidden" }],
    },
    {
      code: '<div aria-hidden={true}><span><><a href="#details" /></></span></div>',
      errors: [{ messageId: "focusableInAriaHidden" }],
    },
    {
      code: '<div aria-hidden={true}>{ready && <input disabled={false} />}</div>',
      errors: [{ messageId: "focusableInAriaHidden" }],
    },
    {
      code: '<div aria-hidden="true"><span aria-hidden="false"><input /></span></div>',
      errors: [{ messageId: "focusableInAriaHidden" }],
    },
    {
      code: '<button aria-hidden={true} />',
      errors: [{ messageId: "focusableInAriaHidden" }],
    },
    {
      code: '<div aria-hidden="true"><span tabIndex="0" /></div>',
      errors: [{ messageId: "focusableInAriaHidden" }],
    },
  ],
});

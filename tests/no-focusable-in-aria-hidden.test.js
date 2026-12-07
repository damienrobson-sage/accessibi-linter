import plugin from "../index.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("no-focusable-in-aria-hidden", plugin.rules["no-focusable-in-aria-hidden"], {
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
    '<div aria-hidden="true"><button /></div>',
    '<div aria-hidden={true}><span><><a href="#details" /></></span></div>',
    '<div aria-hidden={true}>{ready && <input disabled={false} />}</div>',
    '<div aria-hidden="true"><span aria-hidden="false"><input /></span></div>',
    '<button aria-hidden={true} />',
    '<div aria-hidden="true"><span tabIndex="0" /></div>',
  ].map((code) => ({ code, errors: [{ messageId: "focusableInAriaHidden" }] })),
});

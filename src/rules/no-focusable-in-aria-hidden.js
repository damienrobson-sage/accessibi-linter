import { findAttribute, getLiteralAttributeValue } from "../util/helpers.js";

const formControls = new Set(["button", "input", "select", "textarea"]);

function isTabbable(node) {
  const tag = node.name.name;
  const value = (name) => getLiteralAttributeValue(findAttribute(node, name));

  if (formControls.has(tag) && value("disabled") === true) return false;
  if (tag === "input" && String(value("type")).toLowerCase() === "hidden") {
    return false;
  }

  const tabIndex = value("tabIndex");
  if (
    typeof tabIndex === "number" ||
    (typeof tabIndex === "string" && /^\s*[+-]?\d+\s*$/.test(tabIndex))
  ) {
    return Number(tabIndex) >= 0;
  }

  return (
    formControls.has(tag) ||
    ((tag === "a" || tag === "area") && typeof value("href") === "string") ||
    tag === "iframe"
  );
}

export default {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow tabbable elements inside `aria-hidden` content",
      recommended: true,
    },
    schema: [],
    messages: {
      focusableInAriaHidden:
        "This element can receive keyboard focus inside `aria-hidden` content.",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (!isTabbable(node)) return;

        let ariaHidden = false;
        for (let ancestor = node.parent; ancestor; ancestor = ancestor.parent) {
          if (
            ancestor.type === "JSXAttribute" ||
            /Function/.test(ancestor.type)
          )
            break;
          if (ancestor.type !== "JSXElement") continue;

          const tag = ancestor.openingElement;
          const value = (name) =>
            getLiteralAttributeValue(findAttribute(tag, name));
          if (value("hidden") === true || value("inert") === true) return;
          const hidden = value("aria-hidden");
          ariaHidden ||= hidden === true || hidden === "true";
        }

        if (ariaHidden)
          context.report({ node, messageId: "focusableInAriaHidden" });
      },
    };
  },
};

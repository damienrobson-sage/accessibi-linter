import { findAttribute, getLiteralAttributeValue } from "../util/helpers.js";

function hasName(node, name) {
  const attribute = findAttribute(node, name);
  if (!attribute?.value) return false;

  const value = getLiteralAttributeValue(attribute);
  return (
    value === undefined || (typeof value === "string" && value.trim() !== "")
  );
}

export default {
  meta: {
    type: "problem",
    docs: { description: "Require a name on dialogs", recommended: true },
    schema: [],
    messages: {
      missingDialogName:
        "Give this dialog an accessible name using `aria-label` or `aria-labelledby`.",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const tag = node.name.name;
        const role = getLiteralAttributeValue(findAttribute(node, "role"));
        if (
          tag !== "dialog" &&
          tag !== "Dialog" &&
          role !== "dialog" &&
          role !== "alertdialog"
        )
          return;

        if (
          hasName(node, "aria-label") ||
          hasName(node, "aria-labelledby") ||
          (tag === "Dialog" && hasName(node, "title")) ||
          node.attributes.some(
            (attribute) => attribute.type === "JSXSpreadAttribute",
          )
        )
          return;

        context.report({ node, messageId: "missingDialogName" });
      },
    };
  },
};

import { findAttribute, getLiteralAttributeValue } from "../util/helpers.js";

export default {
  meta: {
    type: "problem",
    docs: {
      description: "Require a visible label when a TextField has a placeholder",
      recommended: true,
    },
    schema: [],
    messages: {
      placeholderOnlyLabel:
        "Keep the field label visible when using a placeholder.",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (node.name.name !== "TextField") return;
        const hiddenLabel = getLiteralAttributeValue(
          findAttribute(node, "hiddenLabel"),
        );
        const placeholder = findAttribute(node, "placeholder");
        const value = getLiteralAttributeValue(placeholder);
        const hasPlaceholder =
          placeholder?.value &&
          (value === undefined ||
            (typeof value === "string" && value.trim() !== ""));

        if (hiddenLabel === true && hasPlaceholder) {
          context.report({ node, messageId: "placeholderOnlyLabel" });
        }
      },
    };
  },
};

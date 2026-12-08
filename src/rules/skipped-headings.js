import { findAttribute } from "../util/helpers.js";

export default {
  meta: {
    type: "problem",
    docs: {
      description: "Ensure headings are not skipped.",
      recommended: false,
    },
    schema: [],
    messages: {
      skippedHeadings: "Headings should not be skipped.",
      headingLevelSkipped: "Heading level {{level}} should not be skipped.",
    },
  },
  create: function (context) {
    const headingLevels = [];

    return {
      JSXOpeningElement(node) {
        if (node.name.type === "JSXIdentifier") {
          if (node.name.name === "Typography") {
            const variantAttr = findAttribute(node, "variant");
            const variant = variantAttr?.value?.value;
            const isHeadingVariant = /^h[1-6]$/.test(variant);

            if (isHeadingVariant) {
              const level = parseInt(variant[1], 10);
              const previousLevel =
                headingLevels.length > 0
                  ? headingLevels[headingLevels.length - 1]
                  : 0;

              if (headingLevels.length > 0 && level > previousLevel + 1) {
                context.report({
                  node,
                  messageId: "headingLevelSkipped",
                  data: {
                    level: previousLevel + 1,
                  },
                });
              }
              headingLevels.push(level);
            }
          } else if (/^h[1-6]$/.test(node.name.name)) {
            const level = parseInt(node.name.name[1], 10);
            const previousLevel =
              headingLevels.length > 0
                ? headingLevels[headingLevels.length - 1]
                : 0;

            if (headingLevels.length > 0 && level > previousLevel + 1) {
              context.report({
                node,
                messageId: "headingLevelSkipped",
                data: {
                  level: previousLevel + 1,
                },
              });
            }
            headingLevels.push(level);
          }
        }
      },
    };
  },
};

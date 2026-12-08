export default {
  meta: {
    type: "problem",
    docs: {
      description: "Do not use nested interactive elements",
      recommended: true,
      url: "",
    },
    messages: {
      nestedInteractive: "Nested interactive elements are not allowed",
    },
    schema: [],
  },
  create(context) {
    const disallowedCombinations = {
      button: ["button", "a"],
      a: ["a", "button"],
    };

    return {
      JSXOpeningElement(node) {
        if (node.name.type !== "JSXIdentifier") {
          return;
        }

        const parent = node.parent.parent;
        if (
          parent &&
          parent.type === "JSXElement" &&
          parent.openingElement.name.type === "JSXIdentifier" &&
          disallowedCombinations[node.name.name]?.includes(
            parent.openingElement.name.name,
          )
        ) {
          context.report({
            node,
            messageId: "nestedInteractive",
          });
        }
      },
    };
  },
};

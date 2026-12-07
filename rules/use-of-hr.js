export default {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "`hr` elements should only be used to separate content that is thematically related.",
      recommended: false,
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/hr#usage_notes",
    },
    messages: {
      useOfHr:
        "`hr` elements should only be used to separate content that is thematically related.",
      swapToDiv: "Use a styled `<div>` element instead of `<hr>`.",
    },
    hasSuggestions: true,
    schema: [],
  },
  create: function (context) {
    const TARGET_ELEMENTS = new Set(["hr", `Hr`]);
    return {
      JSXOpeningElement(node) {
        if (
          node.name.type === "JSXIdentifier" &&
          TARGET_ELEMENTS.has(node.name.name)
        ) {
          context.report({
            node,
            messageId: "useOfHr",
            suggest: [
              {
                messageId: "swapToDiv",
                fix: (fixer) => {
                  return [
                    fixer.replaceText(node.name, "div"),
                    fixer.insertTextAfter(
                      node.name,
                      ' style={{borderBottom: "1px solid #ccc"}}',
                    ),
                  ];
                },
              },
            ],
          });
        }
      },
    };
  },
};

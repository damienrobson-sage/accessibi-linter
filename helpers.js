export const findAttribute = (node, name) =>
  node.attributes.find(
    (attr) => attr.type === "JSXAttribute" && attr.name.name === name,
  );

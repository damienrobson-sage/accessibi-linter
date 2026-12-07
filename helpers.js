export const findAttribute = (node, name) =>
  node.attributes.find(
    (attr) => attr.type === "JSXAttribute" && attr.name.name === name,
  );

export function getLiteralAttributeValue(attribute) {
  if (!attribute) return undefined;
  if (attribute.value === null) return true;

  const value =
    attribute.value.type === "JSXExpressionContainer"
      ? attribute.value.expression
      : attribute.value;

  if (value.type === "UnaryExpression" && value.operator === "-" &&
      value.argument.type === "Literal" && typeof value.argument.value === "number") {
    return -value.argument.value;
  }
  return value.type === "Literal" ? value.value : undefined;
}

import missingRole from "./rules/missing-role.js";
import useOfHr from "./rules/use-of-hr.js";
import skippedHeadings from "./rules/skipped-headings.js";

export default {
  rules: {
    "missing-role": missingRole,
    "use-of-hr": useOfHr,
    "skipped-headings": skippedHeadings,
  },
};

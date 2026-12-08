import rule from "../src/rules/no-nested-interactive.js";
import ruleTester from "./rule-tester.js";

ruleTester.run("no-nested-interactive", rule, {
  valid: [
    '<><a href="#">Link</a><button>Click</button></>',
    '<><button>Click</button><a href="#">Link</a></>',
  ],
  invalid: [
    {
      code: '<a href="#"><button>Click</button></a>',
      errors: [{ messageId: "nestedInteractive" }],
    },
    {
      code: '<button><a href="#">Link</a></button>',
      errors: [{ messageId: "nestedInteractive" }],
    },
    {
      code: "<button><button>Link</button></button>",
      errors: [{ messageId: "nestedInteractive" }],
    },
  ],
});

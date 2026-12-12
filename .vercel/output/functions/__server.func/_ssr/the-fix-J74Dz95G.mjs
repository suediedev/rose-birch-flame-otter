import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/the-fix-J74Dz95G.js
var import_jsx_runtime = require_jsx_runtime();
var DOORS = [
	{
		id: "obenet",
		company: "Obenet",
		when: "Write 3–6 months before."
	},
	{
		id: "forsvarsmakten",
		company: "Försvarsmakten",
		when: "Write closer, or watch the jobs page."
	},
	{
		id: "netilo",
		company: "Netilo",
		when: "Write again nearer 2028."
	},
	{
		id: "vmar",
		company: "VMAR IT",
		when: "Write when it gets closer."
	},
	{
		id: "springflod",
		company: "Springflod",
		when: "End of 2027."
	}
];
function TheFix() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "chapter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "05 — The fix"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "What would fix it." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "lede",
				children: "Not a new program. A list that exists before anyone writes an email."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A public registry of capacity for future years. Not a promise of a job. A number. We can take two students in 2028. Write before this date." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Big employers could publish that themselves. Clear numbers. Clear deadlines. A working address. Not a store queue. Not a dead inbox. Not a ticket that says we have not forgotten you, and then tells you not to reply." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "That is the whole mechanism. A calendar, and a door that a student can find without guessing." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "The doors I am keeping" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Five companies named a time. That was the useful thing. I will write again when they said to." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "doors",
				children: DOORS.map((door) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/data",
					hash: door.id,
					children: door.company
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: door.when })] }, door.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This is not a complaint. It is the data." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The companies that said contact us later did the useful thing. I will keep the doors left open. The rest is public so the next person doesn't map it alone." })
		]
	});
}
//#endregion
export { TheFix as component };

import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as NextChapter } from "./next-chapter-s29g1hU1.mjs";
import { n as CATEGORY_LABEL, o as repliesById, t as Badge } from "./replies-DVxyiEhZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/autopsy-B4l-uQUC.js
var import_jsx_runtime = require_jsx_runtime();
var INBOX = repliesById([
	"obenet",
	"forsvarsmakten",
	"just-name-it",
	"thales",
	"cag",
	"stokab"
]);
function Autopsy() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "chapter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "04 — Autopsy"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "statement",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "statement-sans",
					children: "Why this happens."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "statement-serif",
					children: [" ", "The school assumes placements exist. The companies assume the school arranged them."]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "lede",
				children: "The companies assume the school already arranged it. Nobody is holding the list."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "There is no shared calendar, no broker, and no public page that says we can take one student in autumn 2028." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "If you start early, you get “too early.” If you wait, you get “already full.” I started early. I got both." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "On paper" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "source",
						children: "Skolverket, on what a vocational program has to be."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: "Apl ska förekomma på alla yrkesprogram i gymnasieskolan i minst 15 veckor." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "gloss",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "In English. " }), "Workplace learning is required on every vocational program. At least 15 weeks."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: "Huvudmannen ansvarar för att skaffa platser för det arbetsplatsförlagda lärandet och för att det arbetsplatsförlagda lärandet uppfyller kraven som finns för utbildningen." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "gloss",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "In English. " }), "The school organizer is responsible for finding the placements, and for making sure the weeks actually teach the program."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "That is the rule. I still had to find the weeks myself." })
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "In the inbox" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "source",
						children: "The same weeks, as companies wrote them back."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "inbox",
						children: INBOX.map((reply) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inbox-meta",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: reply.company }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: reply.category,
								children: CATEGORY_LABEL[reply.category]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: reply.quote })] }, reply.id))
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The rule says the weeks happen and the school finds the place. The inbox says the place is too soon, already taken, or not something they do. Nothing connects the two." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NextChapter, {
				to: "/the-fix",
				children: "Next — What would fix it"
			})
		]
	});
}
//#endregion
export { Autopsy as component };

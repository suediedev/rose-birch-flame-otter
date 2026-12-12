import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as NextChapter } from "./next-chapter-s29g1hU1.mjs";
import { a as replies, i as counts, n as CATEGORY_LABEL, t as Badge } from "./replies-DVxyiEhZ.mjs";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-BVqbCiyD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/data-Duyk0m-y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "hard-no",
		label: "Hard no"
	},
	{
		id: "too-early",
		label: "Too early"
	},
	{
		id: "referral",
		label: "Referral"
	},
	{
		id: "bounced",
		label: "Bounced"
	},
	{
		id: "open",
		label: "Open"
	}
];
function filterCount(id) {
	if (id === "all") return counts.total;
	if (id === "hard-no") return counts.hardNo;
	if (id === "too-early") return counts.tooEarly;
	if (id === "referral") return counts.referral;
	if (id === "bounced") return counts.bounced;
	return counts.open;
}
function DataPage() {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const visible = filter === "all" ? replies : replies.filter((reply) => reply.category === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "chapter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "03 — The replies"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "statement",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "statement-sans",
					children: "What came back."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "statement-serif",
					children: " These are the companies that wrote."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "lede",
				children: [
					counts.total,
					" companies wrote something. ",
					counts.hardNo,
					" hard nos, ",
					counts.tooEarly,
					" too early, ",
					counts.referral,
					" referrals, ",
					counts.bounced,
					" bounce, ",
					counts.open,
					" still open. The rest of the ",
					counts.sent,
					" never answered."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Some replied with an automated ticket before a person wrote back. I kept one card per company and quoted the reply that actually said something. Where a quote named a town, I removed it and left […]. The Swedish is theirs; the English beneath is my translation." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
				value: filter,
				onValueChange: (value) => setFilter(value),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
					"aria-label": "Filter replies",
					children: FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: item.id,
						children: [item.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tab-count",
							children: filterCount(item.id)
						})]
					}, item.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "reply-grid",
				children: visible.map((reply) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "reply-card",
					id: reply.id,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "reply-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: reply.company }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
								dateTime: reply.date,
								children: reply.dateLabel
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: reply.category,
							children: CATEGORY_LABEL[reply.category]
						}),
						reply.automatic ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "auto-note",
							children: "Automatic. No decision in it."
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: reply.quote }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "gloss",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "In English. " }), reply.translation]
						})
					]
				}, reply.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NextChapter, {
				to: "/autopsy",
				children: "Next — Why this happens"
			})
		]
	});
}
//#endregion
export { DataPage as component };

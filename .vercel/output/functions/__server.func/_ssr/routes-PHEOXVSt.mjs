import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as NextChapter } from "./next-chapter-s29g1hU1.mjs";
import { n as counts } from "./replies-Dxy_FW4B.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-PHEOXVSt.js
var import_jsx_runtime = require_jsx_runtime();
var STATS = [
	{
		value: String(counts.sent),
		label: "emails sent"
	},
	{
		value: String(counts.hardNo),
		label: "hard nos"
	},
	{
		value: String(counts.tooEarly),
		label: "too early"
	},
	{
		value: String(counts.referral),
		label: "referrals"
	}
];
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "chapter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "Sweden · December 2026"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "The internship that isn't really an internship." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "lede",
				children: "I sent 170 emails looking for APL. Almost nobody said yes."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "stats",
				children: STATS.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "stat-value",
					children: stat.value
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "stat-label",
					children: stat.label
				})] }, stat.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "What this is, if you are not from here" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Gymnasium is the Swedish secondary school after ninth grade. It lasts three years. You choose a track." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Some tracks are there to get you into university. Some are vocational. You learn a trade, and you are supposed to spend real time at a workplace while you are still in school." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I chose vocational IT. The other vocational programs I looked at do not pay much once you leave. University would mean years of math, and years at a desk, for work I can teach myself later if I need it. I wanted computers. So this is the track." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "APL is that workplace time. The letters stand for arbetsplatsförlagt lärande. It is mandatory. It counts toward the program. It is weeks inside a company, not a tour." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "It is not an internship in the American sense. Nobody is hiring you for the summer. You do not get a title. The point is that the school credits the weeks." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The school does not arrange the placements. At least mine does not. The weeks are still required. So I asked the companies myself." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NextChapter, {
				to: "/method",
				children: "Next — The experiment"
			})
		]
	});
}
//#endregion
export { Home as component };

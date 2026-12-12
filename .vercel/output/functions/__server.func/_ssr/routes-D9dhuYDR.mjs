import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as replies, i as counts, n as CATEGORY_LABEL, o as repliesById, t as Badge } from "./replies-DVxyiEhZ.mjs";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-BVqbCiyD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D9dhuYDR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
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
var INBOX = repliesById([
	"obenet",
	"forsvarsmakten",
	"just-name-it",
	"thales",
	"cag",
	"stokab"
]);
function Home() {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const visible = filter === "all" ? replies : replies.filter((r) => r.category === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "start",
			className: "section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "kicker",
					children: "Sweden · December 2026"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "statement",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "statement-sans",
						children: "APL."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "statement-serif",
						children: [" ", "Mandatory work experience — and you have to find it yourself."]
					})]
				}),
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Gymnasium is the Swedish upper-secondary school, after ninth grade. It runs three years, and students choose a track." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Some tracks prepare you for university. Others are vocational: you train for a trade and spend part of your education at a real workplace." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I'm in the vocational IT track. The other vocational programs I considered don't pay much afterward, and university meant years of math for work I can learn on my own. I wanted to work with computers, so this was the track." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "APL is that workplace time. The acronym stands for arbetsplatsförlagt lärande. It's mandatory and counts toward the program — weeks inside a company, not a tour." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "It's not an internship in the American sense. You're not being hired for the summer and you don't get a title. The point is that the school credits the weeks." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "My gymnasium is responsible for arranging APL, but in practice it only \"recommends\" that I fix it myself — even though that is not actually possible. The weeks are still required, so I asked the companies on my own." })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "method",
			className: "section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "kicker",
					children: "02 — Method"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "statement",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "statement-sans",
						children: "The approach."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "statement-serif",
						children: [" ", "No list existed, so I built one in an afternoon."]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I spent about two hours on a single email: where I am in school, the projects I actually build, and enough detail to show I was serious without being too long to read." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Then I collected addresses — company sites, contact pages, the usual inboxes — and scraped them. I used AI tools to deduplicate and drop companies that appeared twice." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The email itself was a plain, professional template. I sent it from my school address rather than a personal one, so it read as what it was." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "days",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Day one" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "100" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Day two" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "70" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "170" })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I asked about 2028 — spring, autumn, or both — roughly fifteen weeks across the last two years, which can be split. I said so, and asked each company to point me elsewhere if I'd written the wrong person." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Most didn't answer. What follows is every company that did." })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "replies",
			className: "section",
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
					onValueChange: (v) => setFilter(v),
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
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "autopsy",
			className: "section",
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The rule says the weeks happen and the school finds the place. The inbox says the place is too soon, already taken, or not something they do. Nothing connects the two." })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "fix",
			className: "section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "kicker",
					children: "05 — The fix"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "statement",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "statement-sans",
						children: "What would fix it."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "statement-serif",
						children: [" ", "Not a new program. A public list of capacity, published before anyone sends an email."]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A public registry of capacity for future years: not a job offer, just a number. \"We can take two students in 2028 — write before this date.\"" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Large employers could publish this themselves: clear numbers, clear deadlines, a working address. Not a queue at a store, not a dead inbox, not a ticket that says we haven't forgotten you and then tells you not to reply." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "That's the entire fix: a calendar and a way to reach the right person without guessing." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This is not a complaint. It is the data." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The companies that told me to come back later did the useful thing. I'll follow up when they said to. The rest is here so the next student doesn't have to piece it together alone." })
			]
		})
	] });
}
//#endregion
export { Home as component };

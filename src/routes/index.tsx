import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CATEGORY_LABEL,
  counts,
  replies,
  repliesById,
  type Category,
} from "@/data/replies";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Finding an APL placement — apl.libhax.tech",
      },
      {
        name: "description",
        content: "I sent 170 emails looking for APL. Almost nobody said yes.",
      },
      { name: "theme-color", content: "#0d0f0e" },
    ],
  }),
  component: Home,
});

const STATS = [
  { value: String(counts.sent), label: "emails sent" },
  { value: String(counts.hardNo), label: "hard nos" },
  { value: String(counts.tooEarly), label: "too early" },
  { value: String(counts.referral), label: "referrals" },
];

const FILTERS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "hard-no", label: "Hard no" },
  { id: "too-early", label: "Too early" },
  { id: "referral", label: "Referral" },
  { id: "bounced", label: "Bounced" },
  { id: "open", label: "Open" },
];

function filterCount(id: "all" | Category) {
  if (id === "all") return counts.total;
  if (id === "hard-no") return counts.hardNo;
  if (id === "too-early") return counts.tooEarly;
  if (id === "referral") return counts.referral;
  if (id === "bounced") return counts.bounced;
  return counts.open;
}

const INBOX = repliesById([
  "obenet",
  "forsvarsmakten",
  "just-name-it",
  "thales",
  "cag",
  "stokab",
]);

function Home() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const visible =
    filter === "all" ? replies : replies.filter((r) => r.category === filter);

  return (
    <>
      {/* ── 01 START ── */}
      <section id="start" className="section">
        <p className="kicker">Sweden · December 2026</p>
        <h1 className="statement">
          <span className="statement-sans">APL.</span>
          <span className="statement-serif">
            {" "}
            Mandatory work experience — and you have to find it yourself.
          </span>
        </h1>
        <p className="lede">I sent 170 emails looking for APL. Almost nobody said yes.</p>

        <ul className="stats">
          {STATS.map((stat) => (
            <li key={stat.label}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </li>
          ))}
        </ul>

        <h2>What this is, if you are not from here</h2>
        <p>
          Gymnasium is the Swedish upper-secondary school, after ninth grade. It runs three years,
          and students choose a track.
        </p>
        <p>
          Some tracks prepare you for university. Others are vocational: you train for a trade and
          spend part of your education at a real workplace.
        </p>
        <p>
          I'm in the vocational IT track. The other vocational programs I considered don't pay much
          afterward, and university meant years of math for work I can learn on my own. I wanted to
          work with computers, so this was the track.
        </p>
        <p>
          APL is that workplace time. The acronym stands for arbetsplatsförlagt lärande. It's
          mandatory and counts toward the program — weeks inside a company, not a tour.
        </p>
        <p>
          It's not an internship in the American sense. You're not being hired for the summer and
          you don't get a title. The point is that the school credits the weeks.
        </p>
        <p>
          My gymnasium is responsible for arranging APL, but in practice it only "recommends" that
          I fix it myself — even though that is not actually possible. The weeks are still required,
          so I asked the companies on my own.
        </p>
      </section>

      {/* ── 02 METHOD ── */}
      <section id="method" className="section">
        <p className="kicker">02 — Method</p>
        <h1 className="statement">
          <span className="statement-sans">The approach.</span>
          <span className="statement-serif">
            {" "}
            No list existed, so I built one in an afternoon.
          </span>
        </h1>

        <p>
          I spent about two hours on a single email: where I am in school, the projects I actually
          build, and enough detail to show I was serious without being too long to read.
        </p>
        <p>
          Then I collected addresses — company sites, contact pages, the usual inboxes — and scraped
          them. I used AI tools to deduplicate and drop companies that appeared twice.
        </p>
        <p>
          The email itself was a plain, professional template. I sent it from my school address
          rather than a personal one, so it read as what it was.
        </p>

        <ul className="days">
          <li>
            <span>Day one</span>
            <strong>100</strong>
          </li>
          <li>
            <span>Day two</span>
            <strong>70</strong>
          </li>
          <li>
            <span>Total</span>
            <strong>170</strong>
          </li>
        </ul>

        <p>
          I asked about 2028 — spring, autumn, or both — roughly fifteen weeks across the last two
          years, which can be split. I said so, and asked each company to point me elsewhere if I'd
          written the wrong person.
        </p>
        <p>Most didn't answer. What follows is every company that did.</p>
      </section>

      {/* ── 03 REPLIES ── */}
      <section id="replies" className="section">
        <p className="kicker">03 — The replies</p>
        <h1 className="statement">
          <span className="statement-sans">What came back.</span>
          <span className="statement-serif"> These are the companies that wrote.</span>
        </h1>
        <p className="lede">
          {counts.total} companies wrote something. {counts.hardNo} hard nos, {counts.tooEarly} too
          early, {counts.referral} referrals, {counts.bounced} bounce, {counts.open} still open. The
          rest of the {counts.sent} never answered.
        </p>
        <p>
          Some replied with an automated ticket before a person wrote back. I kept one card per
          company and quoted the reply that actually said something. Where a quote named a town, I
          removed it and left […]. The Swedish is theirs; the English beneath is my translation.
        </p>

        <Tabs value={filter} onValueChange={(v) => setFilter(v as "all" | Category)}>
          <TabsList aria-label="Filter replies">
            {FILTERS.map((item) => (
              <TabsTrigger key={item.id} value={item.id}>
                {item.label}
                <span className="tab-count">{filterCount(item.id)}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="reply-grid">
          {visible.map((reply) => (
            <article key={reply.id} className="reply-card" id={reply.id}>
              <header className="reply-head">
                <h2>{reply.company}</h2>
                <time dateTime={reply.date}>{reply.dateLabel}</time>
              </header>
              <Badge variant={reply.category}>{CATEGORY_LABEL[reply.category]}</Badge>
              {reply.automatic ? (
                <p className="auto-note">Automatic. No decision in it.</p>
              ) : null}
              <blockquote>{reply.quote}</blockquote>
              <p className="gloss">
                <span>In English. </span>
                {reply.translation}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ── 04 AUTOPSY ── */}
      <section id="autopsy" className="section">
        <p className="kicker">04 — Autopsy</p>
        <h1 className="statement">
          <span className="statement-sans">Why this happens.</span>
          <span className="statement-serif">
            {" "}
            The school assumes placements exist. The companies assume the school arranged them.
          </span>
        </h1>
        <p className="lede">
          The companies assume the school already arranged it. Nobody is holding the list.
        </p>

        <p>
          There is no shared calendar, no broker, and no public page that says we can take one
          student in autumn 2028.
        </p>
        <p>
          If you start early, you get “too early.” If you wait, you get “already full.” I started
          early. I got both.
        </p>

        <div className="split">
          <section>
            <h2>On paper</h2>
            <p className="source">Skolverket, on what a vocational program has to be.</p>
            <blockquote>
              Apl ska förekomma på alla yrkesprogram i gymnasieskolan i minst 15 veckor.
            </blockquote>
            <p className="gloss">
              <span>In English. </span>
              Workplace learning is required on every vocational program. At least 15 weeks.
            </p>
            <blockquote>
              Huvudmannen ansvarar för att skaffa platser för det arbetsplatsförlagda lärandet och
              för att det arbetsplatsförlagda lärandet uppfyller kraven som finns för utbildningen.
            </blockquote>
            <p className="gloss">
              <span>In English. </span>
              The school organizer is responsible for finding the placements, and for making sure the
              weeks actually teach the program.
            </p>
            <p>That is the rule. I still had to find the weeks myself.</p>
          </section>

          <section>
            <h2>In the inbox</h2>
            <p className="source">The same weeks, as companies wrote them back.</p>
            <ul className="inbox">
              {INBOX.map((reply) => (
                <li key={reply.id}>
                  <div className="inbox-meta">
                    <strong>{reply.company}</strong>
                    <Badge variant={reply.category}>{CATEGORY_LABEL[reply.category]}</Badge>
                  </div>
                  <blockquote>{reply.quote}</blockquote>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <p>
          The rule says the weeks happen and the school finds the place. The inbox says the place is
          too soon, already taken, or not something they do. Nothing connects the two.
        </p>
      </section>

      {/* ── 05 THE FIX ── */}
      <section id="fix" className="section">
        <p className="kicker">05 — The fix</p>
        <h1 className="statement">
          <span className="statement-sans">What would fix it.</span>
          <span className="statement-serif">
            {" "}
            Not a new program. A public list of capacity, published before anyone sends an email.
          </span>
        </h1>

        <p>
          A public registry of capacity for future years: not a job offer, just a number. "We can
          take two students in 2028 — write before this date."
        </p>
        <p>
          Large employers could publish this themselves: clear numbers, clear deadlines, a working
          address. Not a queue at a store, not a dead inbox, not a ticket that says we haven't
          forgotten you and then tells you not to reply.
        </p>
        <p>That's the entire fix: a calendar and a way to reach the right person without guessing.</p>

        <p>This is not a complaint. It is the data.</p>
        <p>
          The companies that told me to come back later did the useful thing. I'll follow up when
          they said to. The rest is here so the next student doesn't have to piece it together
          alone.
        </p>
      </section>
    </>
  );
}

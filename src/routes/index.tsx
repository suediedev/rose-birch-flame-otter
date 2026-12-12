import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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
        title: "The internship that isn't really an internship — apl.libhax.tech",
      },
      {
        name: "description",
        content: "I sent 170 emails looking for APL. Almost nobody said yes.",
      },
      { name: "theme-color", content: "#0a0a09" },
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

const DOORS = [
  { id: "obenet", company: "Obenet", when: "Write 3–6 months before." },
  { id: "forsvarsmakten", company: "Försvarsmakten", when: "Write closer, or watch the jobs page." },
  { id: "netilo", company: "Netilo", when: "Write again nearer 2028." },
  { id: "vmar", company: "VMAR IT", when: "Write when it gets closer." },
  { id: "springflod", company: "Springflod", when: "End of 2027." },
];

const SECTIONS = [
  { id: "start", label: "01" },
  { id: "method", label: "02" },
  { id: "replies", label: "03" },
  { id: "autopsy", label: "04" },
  { id: "fix", label: "05" },
];

function Home() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [active, setActive] = useState("start");
  const visible =
    filter === "all" ? replies : replies.filter((r) => r.category === filter);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* sticky side rail */}
      <nav className="side-rail" aria-label="Sections">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rail-dot"
            data-active={active === s.id ? "true" : "false"}
            title={s.label}
            aria-label={s.label}
          />
        ))}
      </nav>

      <header className="mast">
        <div className="mast-inner">
          <span>apl.libhax.tech</span>
          <span>Catdrout Technologies AB</span>
        </div>
      </header>

      {/* ── 01 START ── */}
      <section id="start" className="section">
        <p className="kicker">Sweden · December 2026</p>
        <h1 className="statement">
          <span className="statement-sans">The internship</span>
          <span className="statement-serif"> that isn't really an internship.</span>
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
          Gymnasium is the Swedish secondary school after ninth grade. It lasts three years. You
          choose a track.
        </p>
        <p>
          Some tracks are there to get you into university. Some are vocational. You learn a trade,
          and you are supposed to spend real time at a workplace while you are still in school.
        </p>
        <p>
          I chose vocational IT. The other vocational programs I looked at do not pay much once you
          leave. University would mean years of math, and years at a desk, for work I can teach
          myself later if I need it. I wanted computers. So this is the track.
        </p>
        <p>
          APL is that workplace time. The letters stand for arbetsplatsförlagt lärande. It is
          mandatory. It counts toward the program. It is weeks inside a company, not a tour.
        </p>
        <p>
          It is not an internship in the American sense. Nobody is hiring you for the summer. You do
          not get a title. The point is that the school credits the weeks.
        </p>
        <p>
          My gymnasium is responsible for arranging APL, but in practice it only "recommends" that
          I fix it myself — even though that is not actually possible. The weeks are still
          required, so I asked the companies on my own.
        </p>
      </section>

      {/* ── 02 METHOD ── */}
      <section id="method" className="section">
        <p className="kicker">02 — Method</p>
        <h1 className="statement">
          <span className="statement-sans">The experiment.</span>
          <span className="statement-serif"> I did not have a list. I had an afternoon.</span>
        </h1>

        <p>
          Two hours went into one email. Where I am in school, without the life story. The projects I
          actually build. Enough that a person could tell I was serious, and short enough that they
          might finish it.
        </p>
        <p>
          After that I collected addresses. Company sites, contact pages, the usual inboxes. I scraped
          them. Then I used AI tools to deduplicate, and to throw out the ones that were the same
          company twice.
        </p>
        <p>
          The email itself was a plain professional template. I sent it from my school address, not a
          private one. I wanted it to look like what it was.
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
          I was asking about 2028. Spring, autumn, or both. About fifteen weeks across the last two
          years of school. The weeks can be split. I said that. I also asked them to point me to
          someone else if I had written the wrong desk.
        </p>
        <p>Most desks did not answer. Below is every company that did.</p>
      </section>

      {/* ── 03 REPLIES ── */}
      <section id="replies" className="section section-wide">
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
          Some sent a ticket robot first and a person later. I kept one card per company, and I used
          the reply that actually said something. Where a reply named a town, I cut the town and left
          […]. The Swedish is theirs. The English under it is mine.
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
      <section id="autopsy" className="section section-wide">
        <p className="kicker">04 — Autopsy</p>
        <h1 className="statement">
          <span className="statement-sans">Why this happens.</span>
          <span className="statement-serif"> The school assumes the placements exist.</span>
        </h1>
        <p className="lede">
          The companies assume the school already arranged it. Nobody is holding the list.
        </p>

        <p>There is no shared calendar. There is no broker. There is no public page that says we can take one student in autumn 2028.</p>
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
              Huvudmannen ansvarar för att skaffa platser för det arbetsplatsförlagda lärandet och för
              att det arbetsplatsförlagda lärandet uppfyller kraven som finns för utbildningen.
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
          The rule says the weeks will happen, and that the school finds the place. The inbox says
          the place is too soon, or already taken, or not a thing they do. There is no shared place
          where those two sentences meet.
        </p>
      </section>

      {/* ── 05 THE FIX ── */}
      <section id="fix" className="section">
        <p className="kicker">05 — The fix</p>
        <h1 className="statement">
          <span className="statement-sans">What would fix it.</span>
          <span className="statement-serif"> Not a new program. A list that exists before anyone writes an email.</span>
        </h1>

        <p>
          A public registry of capacity for future years. Not a promise of a job. A number. We can
          take two students in 2028. Write before this date.
        </p>
        <p>
          Big employers could publish that themselves. Clear numbers. Clear deadlines. A working
          address. Not a store queue. Not a dead inbox. Not a ticket that says we have not forgotten
          you, and then tells you not to reply.
        </p>
        <p>That is the whole mechanism. A calendar, and a door that a student can find without guessing.</p>

        <h2>The doors I am keeping</h2>
        <p>Five companies named a time. That was the useful thing. I will write again when they said to.</p>
        <ul className="doors">
          {DOORS.map((door) => (
            <li key={door.id}>
              <a href={`#${door.id}`}>{door.company}</a>
              <span>{door.when}</span>
            </li>
          ))}
        </ul>

        <p>This is not a complaint. It is the data.</p>
        <p>
          The companies that said contact us later did the useful thing. I will keep the doors left
          open. The rest is public so the next person doesn't map it alone.
        </p>
      </section>

      <footer className="colophon">
        <div className="colophon-inner">
          <span>apl.libhax.tech</span>
          <span>Catdrout Technologies AB</span>
        </div>
      </footer>
    </>
  );
}

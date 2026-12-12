import { createFileRoute } from "@tanstack/react-router";
import { NextChapter } from "@/components/next-chapter";
import { counts } from "@/data/replies";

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

function Home() {
  return (
    <article className="chapter">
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
        The school does not arrange the placements. At least mine does not. The weeks are still
        required. So I asked the companies myself.
      </p>

      <NextChapter to="/method">Next — The experiment</NextChapter>
    </article>
  );
}

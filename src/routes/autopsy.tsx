import { createFileRoute } from "@tanstack/react-router";
import { NextChapter } from "@/components/next-chapter";
import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABEL, repliesById } from "@/data/replies";

export const Route = createFileRoute("/autopsy")({
  head: () => ({
    meta: [
      { title: "Why this happens — apl.libhax.tech" },
      {
        name: "description",
        content:
          "The school assumes the placements exist. The companies assume the school arranged it. Nobody is holding the list.",
      },
    ],
  }),
  component: Autopsy,
});

const INBOX = repliesById([
  "obenet",
  "forsvarsmakten",
  "just-name-it",
  "thales",
  "cag",
  "stokab",
]);

function Autopsy() {
  return (
    <article className="chapter">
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
        There is no shared calendar, no broker, and no public page that says we can take one student
        in autumn 2028.
      </p>
      <p>
        If you start early, you get “too early.” If you wait, you get “already full.” I started early.
        I got both.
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
        The rule says the weeks happen and the school finds the place. The inbox says the place is too
        soon, already taken, or not something they do. Nothing connects the two.
      </p>

      <NextChapter to="/the-fix">Next — What would fix it</NextChapter>
    </article>
  );
}

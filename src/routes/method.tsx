import { createFileRoute } from "@tanstack/react-router";
import { NextChapter } from "@/components/next-chapter";

export const Route = createFileRoute("/method")({
  head: () => ({
    meta: [
      { title: "The experiment — apl.libhax.tech" },
      {
        name: "description",
        content: "Two hours on one email. Then 100 the first day and 70 the next. 170 total.",
      },
    ],
  }),
  component: Method,
});

function Method() {
  return (
    <article className="chapter">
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
      <p>Most desks did not answer. The next page is every company that did.</p>

      <NextChapter to="/data">Next — The replies</NextChapter>
    </article>
  );
}

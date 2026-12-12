import { createFileRoute } from "@tanstack/react-router";
import { NextChapter } from "@/components/next-chapter";

export const Route = createFileRoute("/method")({
  head: () => ({
    meta: [
      { title: "The method — apl.libhax.tech" },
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
        The email itself was a plain, professional template. I sent it from my school address rather
        than a personal one, so it read as what it was.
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
      <p>Most didn't answer. The next page is every company that did.</p>

      <NextChapter to="/data">Next — The replies</NextChapter>
    </article>
  );
}

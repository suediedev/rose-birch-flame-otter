import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/the-fix")({
  head: () => ({
    meta: [
      { title: "What would fix it — apl.libhax.tech" },
      {
        name: "description",
        content:
          "A public registry of future-year capacity. Clear numbers, clear deadlines, and an address that works.",
      },
    ],
  }),
  component: TheFix,
});

function TheFix() {
  return (
    <article className="chapter">
      <p className="kicker">05 — The fix</p>
      <h1 className="statement">
        <span className="statement-sans">What would fix it.</span>
        <span className="statement-serif">
          {" "}
          Not a new program. A public list of capacity, published before anyone sends an email.
        </span>
      </h1>

      <p>
        A public registry of capacity for future years: not a job offer, just a number. "We can take
        two students in 2028 — write before this date."
      </p>
      <p>
        Large employers could publish this themselves: clear numbers, clear deadlines, a working
        address. Not a queue at a store, not a dead inbox, not a ticket that says we haven't forgotten
        you and then tells you not to reply.
      </p>
      <p>That's the entire fix: a calendar and a way to reach the right person without guessing.</p>

      <p>This is not a complaint. It is the data.</p>
      <p>
        The companies that told me to come back later did the useful thing. I'll follow up when they
        said to. The rest is here so the next student doesn't have to piece it together alone.
      </p>
    </article>
  );
}

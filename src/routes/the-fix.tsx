import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/the-fix")({
  head: () => ({
    meta: [
      { title: "What would fix it — apl.libhax.tech" },
      {
        name: "description",
        content: "A public registry of future-year capacity. Clear numbers, clear deadlines, and an address that works.",
      },
    ],
  }),
  component: TheFix,
});

const DOORS = [
  { id: "obenet", company: "Obenet", when: "Write 3–6 months before." },
  { id: "forsvarsmakten", company: "Försvarsmakten", when: "Write closer, or watch the jobs page." },
  { id: "netilo", company: "Netilo", when: "Write again nearer 2028." },
  { id: "vmar", company: "VMAR IT", when: "Write when it gets closer." },
  { id: "springflod", company: "Springflod", when: "End of 2027." },
];

function TheFix() {
  return (
    <article className="chapter">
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
            <Link to="/data" hash={door.id}>
              {door.company}
            </Link>
            <span>{door.when}</span>
          </li>
        ))}
      </ul>

      <p>This is not a complaint. It is the data.</p>
      <p>
        The companies that said contact us later did the useful thing. I will keep the doors left
        open. The rest is public so the next person doesn't map it alone.
      </p>
    </article>
  );
}

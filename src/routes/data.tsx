import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { NextChapter } from "@/components/next-chapter";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CATEGORY_LABEL,
  counts,
  replies,
  type Category,
} from "@/data/replies";

export const Route = createFileRoute("/data")({
  head: () => ({
    meta: [
      { title: "The replies — apl.libhax.tech" },
      {
        name: "description",
        content:
          "Every company that wrote back, quoted. Hard nos, too early, referrals, bounces, and the ones still open.",
      },
    ],
  }),
  component: DataPage,
});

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

function DataPage() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const visible =
    filter === "all" ? replies : replies.filter((reply) => reply.category === filter);

  return (
    <article className="chapter">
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
        Some replied with an automated ticket before a person wrote back. I kept one card per company
        and quoted the reply that actually said something. Where a quote named a town, I removed it
        and left […]. The Swedish is theirs; the English beneath is my translation.
      </p>

      <Tabs value={filter} onValueChange={(value) => setFilter(value as "all" | Category)}>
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

      <NextChapter to="/autopsy">Next — Why this happens</NextChapter>
    </article>
  );
}

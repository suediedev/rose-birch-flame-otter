import { Link } from "@tanstack/react-router";

export function NextChapter({
  to,
  children,
}: {
  to: "/" | "/method" | "/data" | "/autopsy" | "/the-fix";
  children: string;
}) {
  return (
    <p className="next-chapter">
      <Link to={to}>{children}</Link>
    </p>
  );
}

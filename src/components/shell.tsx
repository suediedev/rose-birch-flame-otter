import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

const CHAPTERS = [
  { n: 1, to: "/", index: "01", name: "Start" },
  { n: 2, to: "/method", index: "02", name: "Method" },
  { n: 3, to: "/data", index: "03", name: "Replies" },
  { n: 4, to: "/autopsy", index: "04", name: "Autopsy" },
  { n: 5, to: "/the-fix", index: "05", name: "The fix" },
] as const;

function chapterFromPath(path: string) {
  if (path.startsWith("/method")) return 2;
  if (path.startsWith("/data")) return 3;
  if (path.startsWith("/autopsy")) return 4;
  if (path.startsWith("/the-fix")) return 5;
  return 1;
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const chapter = chapterFromPath(pathname);
  const wide = pathname.startsWith("/data");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="site">
      <header className="mast">
        <div className="mast-inner">
          <span>apl.libhax.tech</span>
          <span>Catdrout Technologies AB</span>
        </div>
      </header>

      <div className="nav-wrap">
        <p className="count-bar">
          {String(chapter).padStart(2, "0")} / 05
        </p>
        <nav className="chapters" aria-label="Chapters">
          {CHAPTERS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="chapter-link"
              data-active={chapter === item.n ? "true" : "false"}
              aria-current={chapter === item.n ? "page" : undefined}
            >
              <span className="chapter-index">{item.index}</span>
              <span className="chapter-name">{item.name}</span>
            </Link>
          ))}
        </nav>
        <div
          className="progress"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={5}
          aria-valuenow={chapter}
          aria-label={`Chapter ${chapter} of 5`}
        >
          <div className="progress-fill" style={{ width: `${(chapter / 5) * 100}%` }} />
        </div>
      </div>

      <div className="desk">
        <div className={wide ? "sheet-frame is-wide" : "sheet-frame"}>
          <main key={pathname} className="sheet">
            {children}
          </main>
        </div>
      </div>

      <footer className="colophon">
        <div className="colophon-inner">
          <span>apl.libhax.tech</span>
          <span>Catdrout Technologies AB</span>
        </div>
      </footer>
    </div>
  );
}

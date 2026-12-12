import { useEffect, type ReactNode } from "react";

export function Shell({ children }: { children: ReactNode }) {
  useEffect(() => {
    const onScroll = () => {
      document.documentElement.style.setProperty(
        "--scroll-y",
        String(window.scrollY)
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="parallax-world">
      <div className="parallax-layer parallax-stars" aria-hidden />
      <div className="parallax-layer parallax-glow" aria-hidden />
      <div className="parallax-content">{children}</div>
    </div>
  );
}

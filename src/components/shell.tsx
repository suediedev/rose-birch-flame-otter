import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="site-name">
            apl.libhax.tech
          </Link>
          <span className="site-org">Catdrout Technologies AB</span>
        </div>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <span>apl.libhax.tech</span>
          <span>Catdrout Technologies AB</span>
        </div>
      </footer>
    </div>
  );
}

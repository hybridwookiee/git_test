import { Radio } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export function AppHeader() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm ${isActive ? "text-amber" : "text-mist/80 hover:text-paper"}`;

  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-paper">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-panel text-live shadow-live">
            <Radio className="h-4 w-4" />
          </span>
          <span className="display text-3xl leading-none">CLUBCAST</span>
        </Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/clubs" className={linkClass}>
            Stations
          </NavLink>
          <NavLink
            to="/create"
            className="rounded-full bg-amber px-3 py-1.5 text-sm font-semibold text-ink"
          >
            Start a station
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useDarkMode } from "@/hooks/useDarkMode";
import { useAuth } from "@/hooks/useAuth";
import { LucyLogo } from "@/components/branding/LucyLogo";

const studios = [
  ["All studios", "/studios"], ["AI Studio", "/studios/ai"], ["Audio Studio", "/studios/audio"], ["Dev Studio", "/studios/dev"], ["Lounges", "/lounges"],
];
const guides = [
  ["Business Credit Repair", "/guides/business-credit-repair"], ["SBA Loan Guide", "/guides/sba-loan-complete-guide"], ["Funding for Women Entrepreneurs", "/guides/funding-for-women-entrepreneurs"],
];
const pages = [["Features", "/features"], ["Tools", "/tools"], ["Pricing", "/pricing"], ["About", "/about"], ["Blog", "/blog"]];
const linkClass = ({ isActive }: { isActive: boolean }) => "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary " + (isActive ? "text-primary" : "text-foreground");

export function TopNav() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<"studios" | "guides" | null>(null);
  const { pathname } = useLocation();
  const { isDark, toggleDarkMode } = useDarkMode();
  const { isAuthenticated } = useAuth();
  useEffect(() => { setOpen(false); setMenu(null); }, [pathname]);
  const groups = [{ id: "studios" as const, label: "Studios", links: studios }, { id: "guides" as const, label: "Guides", links: guides }];
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 text-foreground" onKeyDown={event => { if (event.key === "Escape") { setMenu(null); setOpen(false); } }}>
      <div className="mx-auto flex h-16 max-w-[1328px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-bold tracking-tight" aria-label="Lucy AI home">
          <LucyLogo size="sm" showGlow={false} /><span>Lucy AI</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {groups.map(group => <div className="relative" key={group.id} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMenu(current => current === group.id ? null : current); }}>
            <button type="button" className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted" aria-expanded={menu === group.id} aria-controls={"lucy-nav-" + group.id} onClick={() => setMenu(current => current === group.id ? null : group.id)}>{group.label}<ChevronDown size={15} aria-hidden="true" /></button>
            {menu === group.id && <div id={"lucy-nav-" + group.id} className="absolute left-0 top-full z-50 mt-2 w-64 rounded-xl border border-border bg-background p-2 shadow-lg">{group.links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setMenu(null)} className="block rounded-md px-3 py-2 text-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary">{label}</NavLink>)}</div>}
          </div>)}
          {pages.map(([label,path]) => <NavLink className={linkClass} key={path} to={path}>{label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-md hover:bg-muted" type="button" aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleDarkMode}>{isDark ? <Sun size={19} /> : <Moon size={19} />}</button>
          {!isAuthenticated && <Link className="hidden sm:inline-flex rounded-md px-3 py-2 text-sm font-medium hover:bg-muted" to="/auth">Sign in</Link>}
          <Link className="hidden sm:inline-flex rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground" to={isAuthenticated ? "/chat" : "/auth"}>{isAuthenticated ? "Open Lucy" : "Start free"}</Link>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-md hover:bg-muted lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="lucy-mobile-navigation" onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav id="lucy-mobile-navigation" aria-label="Mobile navigation" className="max-h-[75vh] overflow-y-auto border-t border-border bg-background px-4 py-4 lg:hidden">
        <div className="grid grid-cols-2 gap-1">{pages.map(([label,path]) => <NavLink key={path} className={linkClass} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}</div>
        {groups.map(group => <div className="mt-4 border-t border-border pt-3" key={group.id}><p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{group.label}</p>{group.links.map(([label,path]) => <NavLink key={path} to={path} className={({isActive}) => "block " + linkClass({isActive})} onClick={() => setOpen(false)}>{label}</NavLink>)}</div>)}
        <Link className="mt-4 flex justify-center rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground" to={isAuthenticated ? "/chat" : "/auth"} onClick={() => setOpen(false)}>{isAuthenticated ? "Open Lucy" : "Sign in / start free"}</Link>
      </nav>}
    </header>
  );
}


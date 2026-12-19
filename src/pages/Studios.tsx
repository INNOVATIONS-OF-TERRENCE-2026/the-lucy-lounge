import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Search, Star, X, ChevronRight } from "lucide-react";
import { TopNav } from "@/components/navigation/TopNav";
import { StudiosSEO } from "@/components/seo/StudiosSEO";
import { useAuth } from "@/hooks/useAuth";
import { getStorageItem, setStorageItem } from "@/lib/safeBrowser";
import { PLATFORM_CATEGORIES, PUBLIC_DESTINATIONS, searchDestinations, type PlatformDestination, type PlatformCategory } from "@/navigation/platformCatalog";
import lucyLogo from "@/assets/lucy-logo.png";
import "./platform.css";

const FAVORITES_KEY = "lucy-studios-favorites-v1";
type Filter = "All" | "Favorites" | PlatformCategory;

function WorkspaceCard({ item, starred, toggle }: { item: PlatformDestination; starred: boolean; toggle: () => void }) {
  const Icon = item.icon;
  return (
    <article className="lucy-destination">
      <Link to={item.path} className="lucy-destination-link">
        <span className="lucy-icon-box"><Icon size={21} aria-hidden="true" /></span>
        <span className="lucy-destination-title">{item.title}</span>
        <span className="lucy-destination-description">{item.description}</span>
        <span className="lucy-destination-open">Open <ArrowRight size={15} aria-hidden="true" /></span>
      </Link>
      <button type="button" className="lucy-star" aria-label={(starred ? "Remove " : "Save ") + item.title + (starred ? " from favorites" : " to favorites")} aria-pressed={starred} onClick={toggle}>
        <Star size={19} fill={starred ? "currentColor" : "none"} aria-hidden="true" />
      </button>
    </article>
  );
}

export default function Studios() {
  const { user, isAuthenticated } = useAuth();
  const { pathname, search } = useLocation();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>(pathname === "/lounges" ? "Lounges" : "All");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const value: unknown = JSON.parse(getStorageItem(FAVORITES_KEY, "[]"));
      if (Array.isArray(value)) setFavorites(value.filter((id): id is string =>
        typeof id === "string" && PUBLIC_DESTINATIONS.some(item => item.id === id)
      ));
    } catch { /* Malformed or inaccessible device storage is non-fatal. */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) setStorageItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites, hydrated]);

  useEffect(() => {
    setFilter(pathname === "/lounges" ? "Lounges" : "All");
    setQuery(new URLSearchParams(search).get("q") || "");
  }, [pathname, search]);

  const visible = useMemo(() => searchDestinations(PUBLIC_DESTINATIONS.filter(item =>
    filter === "All" || (filter === "Favorites" ? favorites.includes(item.id) : item.category === filter)
  ), query), [query, filter, favorites]);

  const toggle = (id: string) => setFavorites(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  const name = typeof user?.user_metadata?.name === "string" ? user.user_metadata.name.trim().split(/\s+/)[0] : "";
  const filters: Filter[] = ["All", "Favorites", ...PLATFORM_CATEGORIES];

  return (
    <div className="lucy-platform min-h-screen-dvh">
      <StudiosSEO />
      <TopNav />
      <main className="lucy-shell lucy-workspace">
        <div className="lucy-breadcrumb"><Link to="/">Lucy Lounge</Link><ChevronRight size={14} aria-hidden="true" /><span>Studios</span></div>
        <section className="lucy-workspace-hero">
          <div>
            <p className="lucy-eyebrow">LUCY INTELLIGENCE</p>
            <h1>{isAuthenticated && name ? "Welcome, " + name : "Your intelligence workspace."}</h1>
            <p>Find every studio, tool and immersive experience in one place.</p>
            <Link className="lucy-primary" to="/chat">Start a conversation <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <img className="lucy-workspace-avatar" src={lucyLogo} alt="Lucy AI" width={132} height={132} />
        </section>
        <section aria-labelledby="workspace-heading" className="lucy-workspace-directory">
          <div className="lucy-section-heading">
            <div><h2 id="workspace-heading">Explore the ecosystem</h2><p>Open a workspace or save it to favorites on this device.</p></div>
            <label className="lucy-search">
              <Search size={18} aria-hidden="true" />
              <input type="search" value={query} placeholder="Search studios, tools, lounges..." aria-label="Search workspaces" onChange={e => setQuery(e.target.value)} />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={17} aria-hidden="true" /></button>}
            </label>
          </div>
          <div role="group" aria-label="Workspace filters" className="lucy-filters">
            {filters.map(value => <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value === "Favorites" && <Star size={15} aria-hidden="true" />}{value}</button>)}
          </div>
          <p className="lucy-results" role="status">{visible.length} {visible.length === 1 ? "workspace" : "workspaces"}</p>
          {visible.length === 0 ? <div className="lucy-empty"><h3>{filter === "Favorites" && !query ? "No favorites yet" : "No matching workspaces"}</h3><p>{filter === "Favorites" && !query ? "Select the star on a workspace to save it here." : "Try a different search or category."}</p><button className="lucy-secondary" onClick={() => { setQuery(""); setFilter("All"); }}>Browse all workspaces</button></div> : (
            <div className="lucy-destination-grid">
              {visible.map(item => <WorkspaceCard key={item.id} item={item} starred={favorites.includes(item.id)} toggle={() => toggle(item.id)} />)}
            </div>
          )}
        </section>
        <div className="lucy-workspace-bottom"><Link to="/features">Platform features</Link><Link to="/pricing">Plans</Link><Link to="/contact">Support</Link></div>
      </main>
    </div>
  );
}



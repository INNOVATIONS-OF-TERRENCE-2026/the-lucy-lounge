import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PUBLIC_DESTINATIONS } from "@/navigation/platformCatalog";

const featuredIds = ["chat", "dev", "audio", "creator", "listening", "neural", "media", "arcade", "tools"];
export const WhatsNewSection = () => (
  <section className="lucy-shell lucy-product-section" aria-labelledby="lucy-explore-title">
    <div className="lucy-section-heading">
      <div><p className="lucy-eyebrow">THE LUCY ECOSYSTEM</p><h2 id="lucy-explore-title">Every ambition has a workspace.</h2><p>Discover the tools and experiences already built into Lucy.</p></div>
      <Link className="lucy-text-link" to="/studios">All workspaces <ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
    <div className="lucy-destination-grid">
      {featuredIds.map(id => {
        const item = PUBLIC_DESTINATIONS.find(entry => entry.id === id);
        if (!item) return null;
        const Icon = item.icon;
        return <article className="lucy-destination" key={id}><Link to={item.path} className="lucy-destination-link"><span className="lucy-icon-box"><Icon size={23} aria-hidden="true" /></span><h3 className="lucy-destination-title">{item.title}</h3><span className="lucy-destination-description">{item.description}</span><span className="lucy-destination-open">Explore <ArrowRight size={15} aria-hidden="true" /></span></Link></article>;
      })}
    </div>
  </section>
);


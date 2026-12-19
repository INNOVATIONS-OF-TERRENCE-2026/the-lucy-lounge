import { Link } from "react-router-dom";
import { ArrowRight, Brain, Code, Headphones, Sparkles } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import lucyLogo from "@/assets/lucy-logo.png";

export const Hero = () => {
  const { isAuthenticated } = useAuth();
  return (
    <section className="lucy-hero lucy-shell" aria-labelledby="lucy-hero-title">
      <div className="lucy-hero-copy">
        <p className="lucy-eyebrow">LUCY AI · BEYOND INTELLIGENCE</p>
        <h1 id="lucy-hero-title">Think beyond.<br /><span>Create without limits.</span></h1>
        <p className="lucy-hero-description">One intelligent workspace for conversation, creative production, software development, music discovery and immersive experiences.</p>
        <div className="lucy-action-row">
          <Link className="lucy-primary" to={isAuthenticated ? "/chat" : "/auth"}>{isAuthenticated ? "Open Lucy" : "Get started free"} <ArrowRight size={19} aria-hidden="true" /></Link>
          <Link className="lucy-secondary" to="/studios">Explore studios</Link>
        </div>
        <p className="lucy-hero-byline">Designed and engineered by <Link to="/about/terrence-milliner">Terrence Milliner Sr.</Link> in Dallas, Texas.</p>
      </div>
      <div className="lucy-hero-portrait">
        <div className="lucy-portrait-image"><img src={lucyLogo} alt="Lucy AI, a futuristic digital companion" width={480} height={480} fetchPriority="high" /></div>
        <div className="lucy-portrait-label"><Sparkles size={19} aria-hidden="true" /><div><strong>Meet Lucy</strong><span>Your personal intelligence workspace</span></div></div>
        <div className="lucy-hero-capabilities" aria-label="Explore Lucy's studios">
          <Link to="/studios/ai"><Brain aria-hidden="true" size={19} /> Intelligence</Link>
          <Link to="/studios/dev"><Code aria-hidden="true" size={19} /> Development</Link>
          <Link to="/studios/audio"><Headphones aria-hidden="true" size={19} /> Audio</Link>
        </div>
      </div>
    </section>
  );
};


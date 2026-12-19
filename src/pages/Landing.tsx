import { SEOHead } from "@/components/seo/SEOHead";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";
import "./platform.css";
import { EmailCapture } from "@/components/landing/EmailCapture";
import { ShareButtons } from "@/components/landing/ShareButtons";
import { StructuredData } from "@/components/seo/StructuredData";
import { TopNav } from "@/components/navigation/TopNav";
import { WhatsNewSection } from "@/components/landing/WhatsNewSection";

const Landing = () => {
  // Landing page is intentionally accessible to all users (no auto-redirect)

  return (
    <>
      <SEOHead
        title="Lucy AI | Your Intelligence & Creative Workspace"
        description="Explore Lucy AI: conversation, creative tools, software development, music discovery and immersive studios in one intelligent workspace."
        keywords="Lucy AI, AI assistant, AI studio, AI creative workspace, AI development, music discovery, Lucy Lounge"
        image="/og-default.png"
        url="https://thelucylounge.com"
        canonical="https://thelucylounge.com"
      />

      <StructuredData type="WebSite" />
      <StructuredData type="Organization" />
      <StructuredData type="SoftwareApplication" />

      <div className="lucy-platform min-h-screen-dvh relative">
        <TopNav />

        <main className="relative z-10">
          <Hero />

          {/* ✅ New Updates Section */}
          <WhatsNewSection />

          <div className="lucy-legacy-section"><Features /></div>

          {/* Email Capture Section */}
          <section className="lucy-legacy-section py-12 px-4">
            <div className="container mx-auto max-w-4xl">
              <EmailCapture />
            </div>
          </section>

          {/* Share Section */}
          <section className="lucy-legacy-section py-10 px-4">
            <div className="container mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold mb-6">Share Lucy AI</h2>
              <p className="text-muted-foreground mb-8">Help us reach more people who can benefit from AI</p>
              <ShareButtons />
            </div>
          </section>

          <div className="lucy-legacy-section"><Pricing /><FAQ /></div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Landing;


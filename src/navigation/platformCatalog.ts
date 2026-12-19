import {
  MessageSquare, Brain, Headphones, Code, Sparkles, Film, Gamepad2, Globe, Eye,
  MoonStar, Users, History, Atom, Command, Wrench, FileText, Calculator, Database,
  Image, Compass, BookOpen, LayoutGrid,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type PlatformCategory = "Intelligence" | "Creation" | "Entertainment" | "Lounges" | "Utilities";
export interface PlatformDestination {
  id: string;
  title: string;
  description: string;
  path: string;
  category: PlatformCategory;
  icon: LucideIcon;
  keywords?: string;
  adminOnly?: boolean;
}

// Catalog entries point to existing routes. No new backend capability is implied.
export const PLATFORM_DESTINATIONS: readonly PlatformDestination[] = [
  { id: "chat", title: "Chat with Lucy", description: "Talk, reason, write and explore ideas.", path: "/chat", category: "Intelligence", icon: MessageSquare, keywords: "assistant conversation ai" },
  { id: "ai", title: "AI Studio", description: "Your home for AI-powered workflows.", path: "/studios/ai", category: "Intelligence", icon: Brain },
  { id: "rooms", title: "Rooms", description: "Explore shared conversation spaces.", path: "/rooms", category: "Intelligence", icon: Users },
  { id: "dev", title: "Dev Studio", description: "Build and iterate on software projects.", path: "/studios/dev", category: "Creation", icon: Code },
  { id: "audio", title: "Audio Studio", description: "Explore audio tools and music intelligence.", path: "/studios/audio", category: "Creation", icon: Headphones },
  { id: "creator", title: "Creator Studio", description: "Open the creative production workspace.", path: "/creator-studio", category: "Creation", icon: Sparkles },
  { id: "listening", title: "Listening Mode", description: "Discover music and personalized listening.", path: "/listening-mode", category: "Entertainment", icon: Headphones },
  { id: "explore", title: "Explore Mode", description: "Find music by mood and discovery journeys.", path: "/listening/explore", category: "Entertainment", icon: Compass },
  { id: "media", title: "Media Mode", description: "Explore movies, shows and video.", path: "/media", category: "Entertainment", icon: Film },
  { id: "arcade", title: "Lucy Arcade", description: "Explore games and interactive challenges.", path: "/arcade", category: "Entertainment", icon: Gamepad2 },
  { id: "neural", title: "Neural Mode", description: "Enter a focused environment for thinking.", path: "/neural", category: "Lounges", icon: Brain },
  { id: "dream", title: "Dream Mode", description: "Explore ideas in an immersive environment.", path: "/dream", category: "Lounges", icon: MoonStar },
  { id: "vision", title: "Vision Mode", description: "Explore Lucy's visual experience.", path: "/vision", category: "Lounges", icon: Eye },
  { id: "silent", title: "Silent Room", description: "Take a quiet moment away from distractions.", path: "/silent-room", category: "Lounges", icon: Users },
  { id: "memory", title: "Memory Timeline", description: "Revisit your history and memories.", path: "/timeline", category: "Lounges", icon: History },
  { id: "quantum", title: "Quantum Mode", description: "Enter Lucy's experimental immersive realm.", path: "/quantum", category: "Lounges", icon: Atom },
  { id: "presence", title: "Presence Mode", description: "Experience Lucy's ambient presence.", path: "/presence", category: "Lounges", icon: Sparkles },
  { id: "events", title: "World Events", description: "Explore the events environment.", path: "/events", category: "Lounges", icon: Globe },
  { id: "command", title: "Command Center", description: "Administrator-only system workspace.", path: "/command", category: "Lounges", icon: Command, adminOnly: true },
  { id: "tools", title: "AI Tools", description: "Browse the complete utility suite.", path: "/tools", category: "Utilities", icon: Wrench },
  { id: "marketplace", title: "Tools Marketplace", description: "Discover available tools.", path: "/tools/marketplace", category: "Utilities", icon: LayoutGrid },
  { id: "pdf", title: "PDF Extractor", description: "Extract content from PDF documents.", path: "/tools/pdf-extractor", category: "Utilities", icon: FileText },
  { id: "summary", title: "Website Summarizer", description: "Summarize web content.", path: "/tools/website-summarizer", category: "Utilities", icon: BookOpen },
  { id: "caption", title: "Image Captioning", description: "Generate descriptions for images.", path: "/tools/image-captioning", category: "Utilities", icon: Image },
  { id: "calculator", title: "Calculator", description: "Work through calculations.", path: "/tools/calculator", category: "Utilities", icon: Calculator },
  { id: "html", title: "HTML to Text", description: "Convert web markup to readable text.", path: "/tools/html-to-text", category: "Utilities", icon: FileText },
  { id: "data", title: "Data Analyzer", description: "Explore and analyze tabular data.", path: "/tools/data-analyzer", category: "Utilities", icon: Database },
  { id: "code", title: "Code Executor", description: "Open the existing code execution tool.", path: "/tools/code-executor", category: "Utilities", icon: Code },
  { id: "fetch", title: "Web Fetcher", description: "Retrieve web content.", path: "/tools/web-fetcher", category: "Utilities", icon: Globe },
];

export const PLATFORM_CATEGORIES: readonly PlatformCategory[] = ["Intelligence", "Creation", "Entertainment", "Lounges", "Utilities"];
export const PUBLIC_DESTINATIONS = PLATFORM_DESTINATIONS.filter(item => !item.adminOnly);
export function searchDestinations(items: readonly PlatformDestination[], query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter(item => {
    const haystack = [item.title, item.description, item.category, item.keywords, item.path].join(" ").toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
}


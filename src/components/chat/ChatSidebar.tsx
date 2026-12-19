import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { PLATFORM_DESTINATIONS, PUBLIC_DESTINATIONS } from "@/navigation/platformCatalog";
import { ThemeToggle } from "@/components/settings/ThemeToggle";
import { supabase } from "@/integrations/supabase/client";
import { Sidebar, SidebarHeader, SidebarContent, SidebarFooter } from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquarePlus, Search, LogOut, Settings, Home } from "lucide-react";
import { LucyLogo } from "@/components/branding/LucyLogo";
import { SettingsModal } from "./SettingsModal";
import { ColorThemeSelector } from "@/components/sidebar/ColorThemeSelector";
import { WeatherAmbientSelector } from "@/components/ambient/WeatherAmbientSelector";

interface Props {
  userId: string;
  currentConversationId: string | null;
  onConversationSelect: (id: string | null) => void;
}

export function ChatSidebar({ userId, currentConversationId, onConversationSelect }: Props) {
  const navigate = useNavigate();
  const [conversations, setConversations] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    supabase
      .from("conversations")
      .select("id,title,updated_at")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false })
      .then(({ data }) => data && setConversations(data));
  }, [userId]);

  const filtered = conversations.filter((c) => c.title?.toLowerCase().includes(search.toLowerCase()));

  const tools = PUBLIC_DESTINATIONS.filter(item => item.category === "Utilities");
  const lounges = PLATFORM_DESTINATIONS.filter(item => item.category === "Lounges" || item.category === "Entertainment");

  return (
    <Sidebar className="flex flex-col h-full overflow-hidden">
      <SidebarHeader className="p-4 space-y-4">
        <div className="flex items-center justify-between"><LucyLogo size="sm" showGlow /><ThemeToggle /></div>
        <Button asChild variant="outline" className="w-full"><Link to="/studios">Explore all Lucy workspaces</Link></Button>
        <Button className="w-full" onClick={() => onConversationSelect(null)}>
          <MessageSquarePlus className="mr-2 h-4 w-4" /> New Chat
        </Button>
      </SidebarHeader>

      <SidebarContent className="flex flex-col flex-1 min-h-0 overflow-hidden">
        <div className="px-4 pb-2 relative">
          <Search className="absolute mt-3 ml-3 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search chats" aria-label="Search conversations"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <ScrollArea className="flex-1 min-h-0 px-2">
          <div className="space-y-1">
            <div className="grid grid-cols-2 gap-1 pb-2"><Link to="/lounges" className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-muted">Lounges</Link><Link to="/tools" className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-muted">Tools</Link></div>
            {filtered.map((c) => (
              <Button
                key={c.id}
                variant={c.id === currentConversationId ? "secondary" : "ghost"}
                className="w-full justify-start"
                onClick={() => onConversationSelect(c.id)}
              >
                {c.title}
              </Button>
            ))}
          </div>

          {/* Tools Section */}
          <div className="mt-6 px-2">
            <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">AI Tools</p>
            <div className="space-y-1">
              {tools.map((t) => (
                <Button key={t.path} variant="ghost" className="w-full justify-start" onClick={() => navigate(t.path)}>
                  <t.icon className="mr-2 h-4 w-4" />
                  {t.title}
                </Button>
              ))}
            </div>
          </div>

          {/* Lounges Section */}
          <div className="mt-6 px-2">
            <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">Lounges & entertainment</p>
            <div className="space-y-1">
              {lounges.map((l) => (
                <Button key={l.path} variant="ghost" className="w-full justify-start" onClick={() => navigate(l.path)}>
                  <l.icon className="mr-2 h-4 w-4" />
                  {l.title}
                </Button>
              ))}
            </div>
          </div>
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter className="p-4 space-y-2">
        <ColorThemeSelector />
        <WeatherAmbientSelector />

        <Button variant="outline" onClick={() => navigate("/")}>
          <Home className="mr-2 h-4 w-4" /> Home
        </Button>

        <Button variant="outline" onClick={() => setShowSettings(true)}>
          <Settings className="mr-2 h-4 w-4" /> Settings
        </Button>


        <Button
          variant="destructive"
          onClick={async () => {
            await supabase.auth.signOut();
            navigate("/auth");
          }}
        >
          <LogOut className="mr-2 h-4 w-4" /> Sign Out
        </Button>
      </SidebarFooter>

      <SettingsModal open={showSettings} onOpenChange={setShowSettings} />
    </Sidebar>
  );
}



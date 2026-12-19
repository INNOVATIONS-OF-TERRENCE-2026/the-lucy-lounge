import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status: number) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
});

serve(async req => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return json({ error: "Service unavailable" }, 503);

  const token = req.headers.get("Authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!token) return json({ error: "Authentication required" }, 401);

  try {
    const adminClient = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: { user }, error: authError } = await adminClient.auth.getUser(token);
    if (authError || !user) return json({ error: "Authentication required" }, 401);

    // Verify the caller using the database role, not client-provided metadata.
    const { data: callerRole, error: roleError } = await adminClient
      .from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle();
    if (roleError) return json({ error: "Unable to verify permissions" }, 503);
    if (!callerRole) return json({ error: "Administrator access required" }, 403);

    let input: { email?: unknown };
    try { input = await req.json(); } catch { return json({ error: "Invalid request" }, 400); }
    if (!input || typeof input.email !== "string" || input.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
      return json({ error: "A valid email is required" }, 400);
    }
    const { data, error } = await adminClient.rpc("promote_admin_by_email", { user_email: input.email.trim().toLowerCase() });
    if (error) {
      console.error("[promote-admin] RPC failed", error.code);
      return json({ error: "Unable to update administrator role" }, 500);
    }
    return json(data, data?.success === false ? 404 : 200);
  } catch {
    console.error("[promote-admin] Request failed");
    return json({ error: "Unable to process request" }, 500);
  }
});


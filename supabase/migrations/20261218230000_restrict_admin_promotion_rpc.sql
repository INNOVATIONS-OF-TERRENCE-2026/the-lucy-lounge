-- Restrict the existing SECURITY DEFINER RPC to the server role.
-- The Edge Function independently verifies the caller's administrator role.
-- Apply only after checking the target database signature and staging role tests.
BEGIN;
REVOKE EXECUTE ON FUNCTION public.promote_admin_by_email(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.promote_admin_by_email(text) TO service_role;
COMMIT;


import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const app = read("src/App.tsx");
const catalog = read("src/navigation/platformCatalog.ts");
const routes = new Set([...app.matchAll(/<Route\s+path="([^"]+)"/g)].map(match => match[1]));
const destinations = [...catalog.matchAll(/\{ id: "([^"]+)", title: "[^"]+", description: "[^"]+", path: "([^"]+)"/g)];

test("catalog is complete, unique and every destination resolves to an existing route", () => {
  assert.ok(destinations.length >= 28);
  assert.equal(new Set(destinations.map(match => match[1])).size, destinations.length);
  for (const [, id, route] of destinations) assert.ok(routes.has(route), id + " has unknown route " + route);
});
test("production route contracts remain present", () => {
  for (const route of ["/", "/chat", "/auth", "/studios", "/tools", "/pricing", "/media", "/listening-mode", "/arcade", "/command", "/shared/:token"]) assert.ok(routes.has(route), route);
});
test("cold start does not force intro; failed chunks do not trigger automatic reload", () => {
  assert.match(app, /\[showIntro, setShowIntro\] = useState\(false\)/);
  assert.match(app, /get\("intro"\) === "1"/);
  assert.match(app, /lazy\(importFn\)/);
  assert.match(app, /<RouteRecoveryBoundary>/);
});
test("theme mode uses a separate storage key from brand palette", () => {
  const theme = read("src/hooks/useDarkMode.ts");
  assert.match(theme, /MODE_KEY = "lucy-color-mode"/);
  assert.doesNotMatch(theme, /setStorageItem\("lucy-theme"/);
});
test("workspace uses keyboard-native links, search and favorite controls", () => {
  const studios = read("src/pages/Studios.tsx");
  assert.match(studios, /<Link to=\{item.path\}/);
  assert.match(studios, /aria-label="Search workspaces"/);
  assert.match(studios, /aria-pressed=\{starred\}/);
  assert.match(studios, /getStorageItem\(FAVORITES_KEY/);
});
test("administrator promotion checks verified identity and role before privileged RPC", () => {
  const edge = read("supabase/functions/promote-admin/index.ts");
  const identity = edge.indexOf("auth.getUser(token)");
  const role = edge.indexOf('if (!callerRole)');
  const rpc = edge.indexOf('rpc("promote_admin_by_email"');
  assert.ok(identity >= 0 && role > identity && rpc > role);
  const migration = read("supabase/migrations/20261218230000_restrict_admin_promotion_rpc.sql");
  assert.match(migration, /REVOKE EXECUTE.*FROM PUBLIC, anon, authenticated/);
  assert.match(migration, /GRANT EXECUTE.*TO service_role/);
});
test("paid-plan interest and contact do not claim a payment or message submission", () => {
  assert.match(read("src/components/landing/Pricing.tsx"), /plan.name === "Free" \? "\/auth" : "\/contact"/);
  const contact = read("src/pages/Contact.tsx");
  assert.match(contact, /mailto:hello@thelucylounge.com/);
  assert.doesNotMatch(contact, /Simulate form submission|Message Sent!/);
});


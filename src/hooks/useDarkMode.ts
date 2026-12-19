import { useEffect, useSyncExternalStore } from "react";
import { getStorageItem, setStorageItem, isBrowser } from "@/lib/safeBrowser";

// Do not reuse lucy-theme: that key belongs to the branded color palette system.
const MODE_KEY = "lucy-color-mode";
let darkMode = true;
let initialized = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
function getSnapshot() { return darkMode; }
function getServerSnapshot() { return true; }
function applyMode(dark: boolean) {
  darkMode = dark;
  if (isBrowser()) document.documentElement.classList.toggle("dark", dark);
  listeners.forEach(listener => listener());
}
function initialize() {
  if (initialized || !isBrowser()) return;
  initialized = true;
  const stored = getStorageItem(MODE_KEY);
  const oldHeaderMode = getStorageItem("theme");
  const oldMode = getStorageItem("lucy-theme");
  const preference = [stored, oldHeaderMode, oldMode].find(mode => mode === "dark" || mode === "light");
  applyMode(preference !== "light");
  setStorageItem(MODE_KEY, preference === "light" ? "light" : "dark");
}
export const useDarkMode = () => {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  useEffect(initialize, []);
  const toggleDarkMode = () => {
    initialize();
    applyMode(!darkMode);
    setStorageItem(MODE_KEY, darkMode ? "dark" : "light");
  };
  return { isDark, toggleDarkMode };
};


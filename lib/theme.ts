export interface TenantTheme {
  id: string;
  name: string;
  /** oklch color value for --accent (primary brand color) */
  accent: string;
  /** hex for color swatches in UI */
  hex: string;
}

export const THEME_PRESETS: TenantTheme[] = [
  { id: "indigo",  name: "Indigo",  accent: "oklch(0.6204 0.195 253.83)", hex: "#6366f1" },
  { id: "violet",  name: "Violet",  accent: "oklch(0.600 0.220 280)",     hex: "#7c3aed" },
  { id: "sky",     name: "Sky",     accent: "oklch(0.620 0.150 225)",     hex: "#0ea5e9" },
  { id: "emerald", name: "Emerald", accent: "oklch(0.580 0.180 150)",     hex: "#10b981" },
  { id: "teal",    name: "Teal",    accent: "oklch(0.590 0.140 185)",     hex: "#14b8a6" },
  { id: "rose",    name: "Rose",    accent: "oklch(0.620 0.220 5)",       hex: "#f43f5e" },
  { id: "amber",   name: "Amber",   accent: "oklch(0.720 0.165 60)",      hex: "#f59e0b" },
  { id: "orange",  name: "Orange",  accent: "oklch(0.680 0.200 35)",      hex: "#f97316" },
];

const STORAGE_KEY = "zenforce_tenant_themes";

export function getTenantThemeId(tenantSlug: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, string>;
    return map[tenantSlug] ?? null;
  } catch { return null; }
}

export function getTenantTheme(tenantSlug: string): TenantTheme | null {
  const id = getTenantThemeId(tenantSlug);
  if (!id) return null;
  return THEME_PRESETS.find((t) => t.id === id) ?? null;
}

export function setTenantTheme(tenantSlug: string, themeId: string): void {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    map[tenantSlug] = themeId;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch { /* ignore */ }
}

export function applyTheme(theme: TenantTheme | null): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (!theme) {
    root.style.removeProperty("--accent");
    root.style.removeProperty("--accent-foreground");
  } else {
    root.style.setProperty("--accent", theme.accent);
    // Keep foreground white for all presets (sufficient contrast for medium-lightness oklch)
    root.style.setProperty("--accent-foreground", "oklch(0.9911 0 0)");
  }
}

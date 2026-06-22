// ── Branding Service ──────────────────────────────────────────────────────────
// Per-tenant branding: colours, typography, logo, and identity.
// Replaces the simple theme-preset system for full customisation.

import { recordAudit, getActor, buildDiff } from "./audit";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface BrandingColors {
  primary:          string; // → --accent         (buttons, active nav, focus)
  secondary:        string; // → --tenant-secondary (secondary actions)
  accent:           string; // → --tenant-accent    (decorative highlights)
  background:       string; // → --background
  surface:          string; // → --surface          (cards, panels)
  foreground:       string; // → --foreground       (primary text)
  muted:            string; // → --muted            (secondary text)
  border:           string; // → --border
  sidebarBg:        string; // → --sidebar-bg       (sidebar background)
  sidebarFg:        string; // → --sidebar-fg       (sidebar text)
}

export type FontFamily = "geist" | "inter" | "poppins" | "roboto" | "dm-sans";
export type BorderRadius = "none" | "sm" | "md" | "lg" | "xl";

export interface TenantBranding {
  tenantSlug:    string;
  displayName:   string;
  tagline?:      string;
  logoUrl?:      string;
  faviconUrl?:   string;
  colors:        BrandingColors;
  font:          FontFamily;
  borderRadius:  BorderRadius;
  updatedAt:     string;
}

// ── Font metadata ─────────────────────────────────────────────────────────────

export const FONT_META: Record<FontFamily, { label: string; stack: string }> = {
  "geist":    { label: "Geist (Default)", stack: "var(--font-geist-sans), sans-serif" },
  "inter":    { label: "Inter",           stack: "Inter, system-ui, sans-serif"       },
  "poppins":  { label: "Poppins",         stack: "Poppins, sans-serif"                },
  "roboto":   { label: "Roboto",          stack: "Roboto, Arial, sans-serif"          },
  "dm-sans":  { label: "DM Sans",         stack: "'DM Sans', sans-serif"             },
};

export const RADIUS_META: Record<BorderRadius, { label: string; value: string }> = {
  "none": { label: "Sharp",    value: "0rem"    },
  "sm":   { label: "Subtle",   value: "0.25rem" },
  "md":   { label: "Default",  value: "0.5rem"  },
  "lg":   { label: "Rounded",  value: "0.75rem" },
  "xl":   { label: "Pill",     value: "1rem"    },
};

// ── Default branding (Zenforce standard) ─────────────────────────────────────

export const DEFAULT_COLORS: BrandingColors = {
  primary:    "#6366f1",  // indigo
  secondary:  "#0ea5e9",  // sky
  accent:     "#f59e0b",  // amber
  background: "#f8f8fa",  // near-white
  surface:    "#ffffff",  // pure white
  foreground: "#1a1a2e",  // near-black
  muted:      "#6b7280",  // cool gray
  border:     "#e5e7eb",  // light gray
  sidebarBg:  "#ffffff",  // white sidebar
  sidebarFg:  "#374151",  // dark gray text
};

function defaultBranding(tenantSlug: string, displayName: string): TenantBranding {
  return {
    tenantSlug,
    displayName,
    colors: { ...DEFAULT_COLORS },
    font: "geist",
    borderRadius: "md",
    updatedAt: new Date().toISOString(),
  };
}

// ── Storage ───────────────────────────────────────────────────────────────────

const STORAGE_KEY  = "zenforce_tenant_branding";
const SEEDED_KEY   = "zenforce_branding_seeded_v1";

export function getAllBranding(): Record<string, TenantBranding> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getTenantBranding(tenantSlug: string, displayName = ""): TenantBranding {
  const all = getAllBranding();
  return all[tenantSlug] ?? defaultBranding(tenantSlug, displayName || tenantSlug);
}

function saveBranding(all: Record<string, TenantBranding>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function seedBranding(): void {
  if (typeof window === "undefined") return;
  if (localStorage.getItem(SEEDED_KEY)) return;
  // Pre-seed Acme Corp with a slightly customised palette
  const all = getAllBranding();
  all["acmecorp"] = {
    ...defaultBranding("acmecorp", "Acme Corp"),
    colors: { ...DEFAULT_COLORS, primary: "#6366f1" },
  };
  saveBranding(all);
  localStorage.setItem(SEEDED_KEY, "1");
}

// ── CRUD ──────────────────────────────────────────────────────────────────────

export function updateTenantBranding(
  tenantSlug: string,
  tenantName: string,
  updates: Partial<Omit<TenantBranding, "tenantSlug" | "updatedAt">>
): TenantBranding {
  const actor = getActor();
  const all   = getAllBranding();
  const before = all[tenantSlug] ?? defaultBranding(tenantSlug, tenantName);

  const updated: TenantBranding = {
    ...before,
    ...updates,
    colors:    { ...before.colors,    ...(updates.colors    ?? {}) },
    tenantSlug,
    displayName: updates.displayName ?? before.displayName,
    updatedAt: new Date().toISOString(),
  };

  all[tenantSlug] = updated;
  saveBranding(all);

  // Diff on flat color keys + top-level fields
  const flatBefore = { ...before.colors, font: before.font, borderRadius: before.borderRadius, displayName: before.displayName };
  const flatAfter  = { ...updated.colors, font: updated.font, borderRadius: updated.borderRadius, displayName: updated.displayName };
  const labels: Record<string, string> = {
    primary: "Primary Colour", secondary: "Secondary Colour", accent: "Accent Colour",
    background: "Background", surface: "Surface", foreground: "Text Colour",
    muted: "Muted Text", border: "Border Colour", sidebarBg: "Sidebar Background", sidebarFg: "Sidebar Text",
    font: "Font", borderRadius: "Border Radius", displayName: "Display Name",
  };
  const changes = buildDiff(flatBefore as Record<string, unknown>, flatAfter as Record<string, unknown>, labels as never);

  recordAudit({
    ...actor,
    action: "branding.updated",
    resource: "branding",
    resourceId: tenantSlug,
    resourceName: tenantName,
    summary: `Updated branding for ${tenantName} — ${changes.length} setting${changes.length !== 1 ? "s" : ""} changed`,
    changes,
    severity: "info",
  });

  return updated;
}

export function resetTenantBranding(tenantSlug: string, tenantName: string): TenantBranding {
  const actor   = getActor();
  const all     = getAllBranding();
  const reset   = defaultBranding(tenantSlug, tenantName);
  all[tenantSlug] = reset;
  saveBranding(all);

  recordAudit({
    ...actor,
    action: "branding.reset",
    resource: "branding",
    resourceId: tenantSlug,
    resourceName: tenantName,
    summary: `Reset branding for ${tenantName} to Zenforce defaults`,
    severity: "warning",
  });

  return reset;
}

// ── CSS application ───────────────────────────────────────────────────────────
// Converts hex values to the correct CSS variables on :root.
// HeroUI reads --accent, --background, --surface, --foreground, --border, --muted.

function hexToOklch(hex: string): string {
  // Parse hex → sRGB [0,1]
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  // Linear sRGB
  const lr = r <= 0.04045 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  const lg = g <= 0.04045 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
  const lb = b <= 0.04045 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);

  // XYZ D65
  const x = lr * 0.4122214708 + lg * 0.5363325363 + lb * 0.0514459929;
  const y = lr * 0.2119034982 + lg * 0.6806995451 + lb * 0.1073969566;
  const z = lr * 0.0883024619 + lg * 0.2817188376 + lb * 0.6299787005;

  // OKLab
  const l_ = Math.cbrt(0.8189330101 * x + 0.3618667424 * y - 0.1288597137 * z);
  const m_ = Math.cbrt(0.0329845436 * x + 0.9293118715 * y + 0.0361456387 * z);
  const s_ = Math.cbrt(0.0482003018 * x + 0.2643662691 * y + 0.6338517070 * z);

  const L  = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
  const a  = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
  const bv = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;

  // OKLch
  const C = Math.sqrt(a * a + bv * bv);
  const H = (Math.atan2(bv, a) * 180) / Math.PI;
  const hue = H < 0 ? H + 360 : H;

  return `oklch(${L.toFixed(4)} ${C.toFixed(4)} ${hue.toFixed(2)})`;
}

export function applyBranding(branding: TenantBranding | null): void {
  if (typeof document === "undefined") return;

  const root = document.documentElement;

  if (!branding) {
    // Remove all tenant overrides
    [
      "--accent", "--accent-foreground",
      "--background", "--surface", "--foreground",
      "--border", "--muted",
      "--tenant-secondary", "--tenant-accent",
      "--sidebar-bg", "--sidebar-fg",
      "--radius",
    ].forEach((v) => root.style.removeProperty(v));
    return;
  }

  const c = branding.colors;

  // Core HeroUI variables (oklch for proper color-mix calculations)
  root.style.setProperty("--accent",            hexToOklch(c.primary));
  root.style.setProperty("--accent-foreground", "oklch(0.9911 0 0)"); // near-white
  root.style.setProperty("--background",        hexToOklch(c.background));
  root.style.setProperty("--surface",           hexToOklch(c.surface));
  root.style.setProperty("--foreground",        hexToOklch(c.foreground));
  root.style.setProperty("--border",            hexToOklch(c.border));
  root.style.setProperty("--muted",             hexToOklch(c.muted));

  // Custom tenant variables (consumed by Sidebar and other components)
  root.style.setProperty("--tenant-secondary", hexToOklch(c.secondary));
  root.style.setProperty("--tenant-accent",    hexToOklch(c.accent));
  root.style.setProperty("--sidebar-bg",       c.sidebarBg);  // hex is fine for background-color
  root.style.setProperty("--sidebar-fg",       hexToOklch(c.sidebarFg));

  // Border radius
  const radiusValue = RADIUS_META[branding.borderRadius].value;
  root.style.setProperty("--radius", radiusValue);

  // Font (applied via body style — CSS vars can't change @font-face)
  document.body.style.fontFamily = FONT_META[branding.font].stack;
}

// ── Quick-access colour presets ───────────────────────────────────────────────
// Used in the BrandingEditor colour swatches for fast picks.

export const COLOR_SWATCHES = [
  "#6366f1", "#7c3aed", "#2563eb", "#0ea5e9", "#0891b2",
  "#059669", "#16a34a", "#84cc16", "#d97706", "#f59e0b",
  "#ea580c", "#dc2626", "#e11d48", "#db2777", "#9333ea",
  "#64748b", "#374151", "#1e293b", "#ffffff", "#f3f4f6",
];

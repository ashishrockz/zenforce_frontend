"use client";

import { useState, useEffect, useCallback } from "react";
import { Button, cn } from "@heroui/react";
import { Palette, Type, Eye, RotateCcw, Save, Check } from "lucide-react";
import { ColorField } from "./ColorField";
import {
  getTenantBranding, updateTenantBranding, resetTenantBranding, applyBranding,
  type TenantBranding, type BrandingColors, type FontFamily, type BorderRadius,
  DEFAULT_COLORS, FONT_META, RADIUS_META,
} from "@/lib/branding";

// ── Mini live preview ─────────────────────────────────────────────────────────

function BrandingPreview({ colors, borderRadius }: { colors: BrandingColors; borderRadius: BorderRadius }) {
  const r = RADIUS_META[borderRadius].value;

  return (
    <div
      className="overflow-hidden border border-border"
      style={{ borderRadius: r, backgroundColor: colors.background }}
    >
      {/* Fake sidebar */}
      <div className="flex h-48">
        <div
          className="w-28 flex-shrink-0 p-2"
          style={{ backgroundColor: colors.sidebarBg, borderRight: `1px solid ${colors.border}` }}
        >
          <div
            className="mb-3 flex items-center gap-1.5 px-1 py-1"
            style={{ color: colors.sidebarFg }}
          >
            <div className="h-4 w-4 rounded text-[9px] flex items-center justify-center font-bold text-white" style={{ backgroundColor: colors.primary }}>Z</div>
            <span className="text-[9px] font-semibold">Zenforce</span>
          </div>
          {["Dashboard", "Employees", "Leave", "Reports"].map((item, i) => (
            <div
              key={item}
              className="mb-1 rounded px-2 py-1 text-[8px]"
              style={
                i === 0
                  ? { backgroundColor: `${colors.primary}20`, color: colors.primary, fontWeight: 600 }
                  : { color: colors.sidebarFg, opacity: 0.7 }
              }
            >
              {item}
            </div>
          ))}
        </div>

        {/* Fake main area */}
        <div className="flex-1 p-3 space-y-2">
          <div className="text-[10px] font-semibold" style={{ color: colors.foreground }}>Dashboard</div>
          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-1.5">
            {["Employees", "On Leave", "Attendance"].map((s) => (
              <div
                key={s}
                className="rounded p-1.5 text-center"
                style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}` }}
              >
                <div className="text-[11px] font-bold" style={{ color: colors.primary }}>—</div>
                <div className="text-[8px]" style={{ color: colors.muted }}>{s}</div>
              </div>
            ))}
          </div>
          {/* Button */}
          <button
            className="mt-1 rounded px-2 py-1 text-[8px] font-semibold text-white"
            style={{ backgroundColor: colors.primary, borderRadius: r }}
          >
            + Add Employee
          </button>
          {/* Card */}
          <div
            className="rounded p-2 text-[8px]"
            style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}`, color: colors.foreground }}
          >
            <div className="font-medium mb-1" style={{ color: colors.accent }}>Announcement</div>
            <div style={{ color: colors.muted }}>Company-wide update from HR...</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Tab strip ─────────────────────────────────────────────────────────────────

type TabId = "colors" | "identity" | "typography";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "colors",     label: "Colours",    icon: <Palette className="h-3.5 w-3.5" /> },
  { id: "identity",   label: "Identity",   icon: <Eye     className="h-3.5 w-3.5" /> },
  { id: "typography", label: "Typography", icon: <Type    className="h-3.5 w-3.5" /> },
];

// ── Props ─────────────────────────────────────────────────────────────────────

interface BrandingEditorProps {
  tenantSlug: string;
  tenantName: string;
  onSaved?: () => void;
}

export function BrandingEditor({ tenantSlug, tenantName, onSaved }: BrandingEditorProps) {
  const [tab, setTab] = useState<TabId>("colors");
  const [branding, setBranding] = useState<TenantBranding | null>(null);
  const [saved, setSaved] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    const b = getTenantBranding(tenantSlug, tenantName);
    setBranding(b);
    setDirty(false);
  }, [tenantSlug, tenantName]);

  const setColor = useCallback((key: keyof BrandingColors, val: string) => {
    setBranding((prev) => prev ? { ...prev, colors: { ...prev.colors, [key]: val } } : prev);
    setDirty(true);
  }, []);

  function setField<K extends keyof TenantBranding>(key: K, val: TenantBranding[K]) {
    setBranding((prev) => prev ? { ...prev, [key]: val } : prev);
    setDirty(true);
  }

  function handleSave() {
    if (!branding) return;
    const updated = updateTenantBranding(tenantSlug, tenantName, branding);
    applyBranding(updated);
    setSaved(true);
    setDirty(false);
    setTimeout(() => { setSaved(false); onSaved?.(); }, 1500);
  }

  function handleReset() {
    const reset = resetTenantBranding(tenantSlug, tenantName);
    setBranding(reset);
    applyBranding(reset);
    setDirty(false);
  }

  if (!branding) {
    return <div className="flex items-center justify-center py-16 text-sm text-muted-foreground">Loading…</div>;
  }

  return (
    <div className="space-y-5">
      {/* Live preview */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <Eye className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Live Preview</span>
          {dirty && <span className="text-[11px] text-warning">· Unsaved changes</span>}
        </div>
        <BrandingPreview colors={branding.colors} borderRadius={branding.borderRadius} />
      </div>

      {/* Tab strip */}
      <div className="flex border-b border-border">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-xs font-medium transition-colors",
              tab === t.id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Colours tab ─────────────────────────────────────────────────────── */}
      {tab === "colors" && (
        <div className="space-y-5">
          <div className="rounded-xl border border-border bg-surface p-4">
            <h3 className="mb-3 text-sm font-semibold text-foreground">Brand Colours</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ColorField
                label="Primary Colour"
                description="Buttons, active nav items, links, and focus rings"
                value={branding.colors.primary}
                defaultValue={DEFAULT_COLORS.primary}
                onChange={(v) => setColor("primary", v)}
              />
              <ColorField
                label="Secondary Colour"
                description="Secondary actions and alternative highlights"
                value={branding.colors.secondary}
                defaultValue={DEFAULT_COLORS.secondary}
                onChange={(v) => setColor("secondary", v)}
              />
              <ColorField
                label="Accent Colour"
                description="Decorative highlights, badges, and callouts"
                value={branding.colors.accent}
                defaultValue={DEFAULT_COLORS.accent}
                onChange={(v) => setColor("accent", v)}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-4">
            <h3 className="mb-3 text-sm font-semibold text-foreground">Background & Surface</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ColorField
                label="Page Background"
                description="The main page background colour"
                value={branding.colors.background}
                defaultValue={DEFAULT_COLORS.background}
                onChange={(v) => setColor("background", v)}
              />
              <ColorField
                label="Surface (Cards)"
                description="Cards, panels, and elevated components"
                value={branding.colors.surface}
                defaultValue={DEFAULT_COLORS.surface}
                onChange={(v) => setColor("surface", v)}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-4">
            <h3 className="mb-3 text-sm font-semibold text-foreground">Text & Borders</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ColorField
                label="Text Colour"
                description="Primary foreground text"
                value={branding.colors.foreground}
                defaultValue={DEFAULT_COLORS.foreground}
                onChange={(v) => setColor("foreground", v)}
              />
              <ColorField
                label="Muted Text"
                description="Secondary / helper text"
                value={branding.colors.muted}
                defaultValue={DEFAULT_COLORS.muted}
                onChange={(v) => setColor("muted", v)}
              />
              <ColorField
                label="Border Colour"
                description="Lines, dividers, and input borders"
                value={branding.colors.border}
                defaultValue={DEFAULT_COLORS.border}
                onChange={(v) => setColor("border", v)}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-4">
            <h3 className="mb-3 text-sm font-semibold text-foreground">Sidebar</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ColorField
                label="Sidebar Background"
                description="Sidebar panel background colour"
                value={branding.colors.sidebarBg}
                defaultValue={DEFAULT_COLORS.sidebarBg}
                onChange={(v) => setColor("sidebarBg", v)}
              />
              <ColorField
                label="Sidebar Text"
                description="Navigation labels and icons in the sidebar"
                value={branding.colors.sidebarFg}
                defaultValue={DEFAULT_COLORS.sidebarFg}
                onChange={(v) => setColor("sidebarFg", v)}
              />
            </div>
          </div>
        </div>
      )}

      {/* ── Identity tab ──────────────────────────────────────────────────── */}
      {tab === "identity" && (
        <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
          <h3 className="text-sm font-semibold text-foreground">Tenant Identity</h3>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Display Name</label>
            <input
              type="text"
              value={branding.displayName}
              onChange={(e) => setField("displayName", e.target.value)}
              placeholder={tenantName}
              className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <p className="text-[11px] text-muted-foreground">Shown in the sidebar logo area</p>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Tagline</label>
            <input
              type="text"
              value={branding.tagline ?? ""}
              onChange={(e) => setField("tagline", e.target.value)}
              placeholder="e.g. Your workforce, simplified"
              className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Logo URL</label>
            <input
              type="url"
              value={branding.logoUrl ?? ""}
              onChange={(e) => setField("logoUrl", e.target.value)}
              placeholder="https://example.com/logo.png"
              className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {branding.logoUrl && (
              <img
                src={branding.logoUrl}
                alt="Logo preview"
                className="mt-2 h-10 w-auto rounded border border-border object-contain"
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
            )}
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Favicon URL</label>
            <input
              type="url"
              value={branding.faviconUrl ?? ""}
              onChange={(e) => setField("faviconUrl", e.target.value)}
              placeholder="https://example.com/favicon.ico"
              className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>
      )}

      {/* ── Typography tab ──────────────────────────────────────────────────── */}
      {tab === "typography" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Font Family</h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {(Object.entries(FONT_META) as [FontFamily, typeof FONT_META[FontFamily]][]).map(([key, meta]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setField("font", key)}
                  className={cn(
                    "flex items-center justify-between rounded-lg border p-3 text-left transition-all",
                    branding.font === key
                      ? "border-primary/30 bg-primary/5"
                      : "border-border bg-background hover:border-border/60 hover:bg-muted/20"
                  )}
                >
                  <div>
                    <p className="text-sm font-medium text-foreground" style={{ fontFamily: meta.stack }}>
                      {meta.label}
                    </p>
                    <p className="text-[10px] text-muted-foreground" style={{ fontFamily: meta.stack }}>
                      The quick brown fox
                    </p>
                  </div>
                  {branding.font === key && (
                    <Check className="h-4 w-4 text-primary" strokeWidth={3} />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-4 space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Border Radius</h3>
            <div className="flex flex-wrap gap-2">
              {(Object.entries(RADIUS_META) as [BorderRadius, typeof RADIUS_META[BorderRadius]][]).map(([key, meta]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setField("borderRadius", key)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl border p-3 transition-all",
                    branding.borderRadius === key
                      ? "border-primary/30 bg-primary/5"
                      : "border-border bg-background hover:bg-muted/20"
                  )}
                >
                  <div
                    className="h-8 w-8 border-2 border-primary bg-primary/10"
                    style={{ borderRadius: meta.value }}
                  />
                  <span className="text-xs font-medium text-foreground">{meta.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action bar */}
      <div className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3">
        <Button variant="outline" onPress={handleReset} className="flex items-center gap-1.5">
          <RotateCcw className="h-3.5 w-3.5" />
          Reset to defaults
        </Button>
        <Button
          variant="primary"
          onPress={handleSave}
          isDisabled={!dirty && !saved}
          className="flex items-center gap-1.5"
        >
          {saved ? (
            <><Check className="h-3.5 w-3.5" strokeWidth={3} /> Saved!</>
          ) : (
            <><Save className="h-3.5 w-3.5" /> Save Branding</>
          )}
        </Button>
      </div>
    </div>
  );
}

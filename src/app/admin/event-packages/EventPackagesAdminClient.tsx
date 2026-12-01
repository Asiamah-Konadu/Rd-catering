"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Calculator,
  CheckCircle2,
  Crown,
  ExternalLink,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  UtensilsCrossed,
} from "lucide-react";
import {
  DEFAULT_EVENT_PACKAGES_CONFIG,
  type CustomOptionCategory,
  type EventCustomOption,
  type EventPackagesConfig,
  type EventPresetPackage,
  type EventServiceAddOn,
  type PresetPackageTierId,
} from "@/lib/event-packages";

interface Props {
  initialConfig: EventPackagesConfig;
}

type AdminTab = "presets" | "custom" | "addons";

const CATEGORY_OPTIONS: { value: CustomOptionCategory; label: string }[] = [
  { value: "starch", label: "Starches & Mains" },
  { value: "protein", label: "Proteins" },
  { value: "side", label: "Sides & Extras" },
  { value: "drink", label: "Local Drinks" },
];

export function EventPackagesAdminClient({ initialConfig }: Props) {
  const router = useRouter();
  const [config, setConfig] = useState<EventPackagesConfig>(initialConfig);
  const [activeTab, setActiveTab] = useState<AdminTab>("presets");
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const updateConfig = (
    updater: (prev: EventPackagesConfig) => EventPackagesConfig
  ) => {
    setConfig((prev) => updater(prev));
    setHasUnsavedChanges(true);
    setStatusMessage(null);
  };

  // ── Preset Tier Helpers ──────────────────────────────────────────────────
  const updatePreset = (
    id: PresetPackageTierId,
    patch: Partial<EventPresetPackage>
  ) => {
    updateConfig((prev) => ({
      ...prev,
      presets: prev.presets.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const updateHighlight = (
    tierId: PresetPackageTierId,
    index: number,
    value: string
  ) => {
    updateConfig((prev) => ({
      ...prev,
      presets: prev.presets.map((p) => {
        if (p.id !== tierId) return p;
        const next = [...p.highlights];
        next[index] = value;
        return { ...p, highlights: next };
      }),
    }));
  };

  const moveHighlight = (
    tierId: PresetPackageTierId,
    index: number,
    direction: -1 | 1
  ) => {
    updateConfig((prev) => ({
      ...prev,
      presets: prev.presets.map((p) => {
        if (p.id !== tierId) return p;
        const target = index + direction;
        if (target < 0 || target >= p.highlights.length) return p;
        const next = [...p.highlights];
        [next[index], next[target]] = [next[target], next[index]];
        return { ...p, highlights: next };
      }),
    }));
  };

  const removeHighlight = (tierId: PresetPackageTierId, index: number) => {
    updateConfig((prev) => ({
      ...prev,
      presets: prev.presets.map((p) => {
        if (p.id !== tierId) return p;
        return {
          ...p,
          highlights: p.highlights.filter((_, i) => i !== index),
        };
      }),
    }));
  };

  const addHighlight = (tierId: PresetPackageTierId) => {
    updateConfig((prev) => ({
      ...prev,
      presets: prev.presets.map((p) => {
        if (p.id !== tierId) return p;
        return {
          ...p,
          highlights: [...p.highlights, "New included item"],
        };
      }),
    }));
  };

  const togglePresetAddOn = (tierId: PresetPackageTierId, addOnId: string) => {
    updateConfig((prev) => ({
      ...prev,
      presets: prev.presets.map((p) => {
        if (p.id !== tierId) return p;
        const exists = p.includedAddOnIds.includes(addOnId);
        return {
          ...p,
          includedAddOnIds: exists
            ? p.includedAddOnIds.filter((id) => id !== addOnId)
            : [...p.includedAddOnIds, addOnId],
        };
      }),
    }));
  };

  // ── Custom Menu Option Helpers ───────────────────────────────────────────
  const updateCustomOption = (
    index: number,
    patch: Partial<EventCustomOption>
  ) => {
    updateConfig((prev) => ({
      ...prev,
      customOptions: prev.customOptions.map((item, i) =>
        i === index ? { ...item, ...patch } : item
      ),
    }));
  };

  const addCustomOption = (category: CustomOptionCategory = "starch") => {
    const newId = `custom-${Date.now()}`;
    updateConfig((prev) => ({
      ...prev,
      customOptions: [
        ...prev.customOptions,
        {
          id: newId,
          name: "New Dish Option",
          category,
          pricePerGuest: 25,
        },
      ],
    }));
  };

  const removeCustomOption = (index: number) => {
    updateConfig((prev) => ({
      ...prev,
      customOptions: prev.customOptions.filter((_, i) => i !== index),
    }));
  };

  // ── Service Add-On Helpers ───────────────────────────────────────────────
  const updateAddOn = (index: number, patch: Partial<EventServiceAddOn>) => {
    updateConfig((prev) => ({
      ...prev,
      serviceAddOns: prev.serviceAddOns.map((item, i) =>
        i === index ? { ...item, ...patch } : item
      ),
    }));
  };

  const addServiceAddOn = () => {
    const newId = `addon-${Date.now()}`;
    updateConfig((prev) => ({
      ...prev,
      serviceAddOns: [
        ...prev.serviceAddOns,
        {
          id: newId,
          name: "New Service Add-On",
          description: "Describe what this service includes",
          pricingType: "flat",
          price: 300,
        },
      ],
    }));
  };

  const removeServiceAddOn = (index: number) => {
    updateConfig((prev) => {
      const removed = prev.serviceAddOns[index];
      return {
        ...prev,
        serviceAddOns: prev.serviceAddOns.filter((_, i) => i !== index),
        presets: removed
          ? prev.presets.map((p) => ({
              ...p,
              includedAddOnIds: p.includedAddOnIds.filter(
                (id) => id !== removed.id
              ),
            }))
          : prev.presets,
      };
    });
  };

  // ── Save & Reset ─────────────────────────────────────────────────────────
  const handleSave = async () => {
    setIsSaving(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/admin/event-packages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save event package settings");
      }

      if (data.config) {
        setConfig(data.config);
      }

      setHasUnsavedChanges(false);
      setStatusMessage({
        type: "success",
        text: "Event package prices and included items saved! The live /events calculator is updated.",
      });
      router.refresh();
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "An unexpected error occurred";
      setStatusMessage({ type: "error", text: msg });
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetToDefaults = () => {
    setConfig(DEFAULT_EVENT_PACKAGES_CONFIG);
    setHasUnsavedChanges(true);
    setStatusMessage({
      type: "success",
      text: "Default package pricing and items loaded. Click Save Changes to publish them.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
            <Calculator className="w-3.5 h-3.5" />
            <span>Events Page Configuration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Event Packages &amp; Calculator
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Update per-guest pricing, included items, custom menu options, and optional add-ons shown on the{" "}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-semibold text-slate-700">
              /events
            </code>{" "}
            package calculator.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/events#package-calculator"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Calculator</span>
          </Link>

          <button
            type="button"
            onClick={handleResetToDefaults}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition disabled:opacity-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restore Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-slate-950 font-black text-xs sm:text-sm shadow-sm transition disabled:opacity-50"
          >
            {isSaving ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{hasUnsavedChanges ? "Save Changes*" : "Save Changes"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Status Alert */}
      {statusMessage && (
        <div
          className={`p-4 rounded-xl flex items-start gap-3 border ${
            statusMessage.type === "success"
              ? "bg-emerald-50 text-emerald-900 border-emerald-200"
              : "bg-red-50 text-red-900 border-red-200"
          }`}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          )}
          <span className="text-sm font-medium">{statusMessage.text}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab("presets")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeTab === "presets"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Crown className="w-4 h-4 text-amber-600" />
          <span>Regular, Premium &amp; Deluxe ({config.presets.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("custom")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeTab === "custom"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 text-amber-600" />
          <span>Custom Menu Items ({config.customOptions.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("addons")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeTab === "addons"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>Service Add-Ons ({config.serviceAddOns.length})</span>
        </button>
      </div>

      {/* ─── TAB 1: PRESET TIERS (Regular, Premium, Deluxe) ─────────────── */}
      {activeTab === "presets" && (
        <div className="space-y-6">
          {config.presets.map((preset) => {
            const TierIcon =
              preset.id === "deluxe"
                ? Crown
                : preset.id === "premium"
                  ? Star
                  : UtensilsCrossed;

            return (
              <div
                key={preset.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
              >
                {/* Card Header */}
                <div className="bg-slate-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center">
                      <TierIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-black">{preset.name}</h2>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-amber-300">
                          Tier ID: {preset.id}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{preset.tagline}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                      Rate per guest
                    </span>
                    <strong className="text-xl font-black text-amber-400">
                      GH₵ {preset.pricePerGuest}
                    </strong>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-6">
                  {/* Core Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Package Name
                      </label>
                      <input
                        type="text"
                        value={preset.name}
                        onChange={(e) =>
                          updatePreset(preset.id, { name: e.target.value })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Price per Guest (GH₵)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step="1"
                        value={preset.pricePerGuest}
                        onChange={(e) =>
                          updatePreset(preset.id, {
                            pricePerGuest: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Tagline
                      </label>
                      <input
                        type="text"
                        value={preset.tagline}
                        onChange={(e) =>
                          updatePreset(preset.id, { tagline: e.target.value })
                        }
                        placeholder="e.g. Celebration Banquet"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Badge (optional)
                      </label>
                      <input
                        type="text"
                        value={preset.badge ?? ""}
                        onChange={(e) =>
                          updatePreset(preset.id, { badge: e.target.value })
                        }
                        placeholder="e.g. Most Popular"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Best For Subtitle
                    </label>
                    <input
                      type="text"
                      value={preset.bestFor}
                      onChange={(e) =>
                        updatePreset(preset.id, { bestFor: e.target.value })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                    />
                  </div>

                  {/* Included Items List */}
                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          Included Items &amp; Highlights
                        </h3>
                        <p className="text-xs text-slate-500">
                          Shown to customers under &quot;What&apos;s Included in{" "}
                          {preset.name}&quot;.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addHighlight(preset.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Item</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {preset.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) =>
                              updateHighlight(preset.id, idx, e.target.value)
                            }
                            placeholder="Included dish or service..."
                            className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                          />
                          <button
                            type="button"
                            onClick={() => moveHighlight(preset.id, idx, -1)}
                            disabled={idx === 0}
                            title="Move up"
                            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveHighlight(preset.id, idx, 1)}
                            disabled={idx === preset.highlights.length - 1}
                            title="Move down"
                            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeHighlight(preset.id, idx)}
                            title="Remove item"
                            className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}

                      {preset.highlights.length === 0 && (
                        <p className="text-xs text-slate-400 italic py-2">
                          No items listed yet. Click &quot;Add Item&quot; above.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Included Service Add-Ons */}
                  {config.serviceAddOns.length > 0 && (
                    <div className="pt-4 border-t border-slate-100 space-y-2.5">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          Service Add-Ons Already Included in {preset.name}
                        </h3>
                        <p className="text-xs text-slate-500">
                          Checked add-ons show as &quot;Included in your selection&quot; so customers aren&apos;t double-charged.
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {config.serviceAddOns.map((addon) => {
                          const checked = preset.includedAddOnIds.includes(
                            addon.id
                          );
                          return (
                            <label
                              key={addon.id}
                              className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold cursor-pointer transition ${
                                checked
                                  ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  togglePresetAddOn(preset.id, addon.id)
                                }
                                className="rounded accent-emerald-600 w-4 h-4"
                              />
                              <span>{addon.name}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ─── TAB 2: CUSTOM MENU BUILDER ITEMS ───────────────────────────── */}
      {activeTab === "custom" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-black text-slate-900">
                Custom Package Dish Options
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Customers picking the <strong>Custom</strong> package select dishes from these categories. Prices are per guest in GH₵.
              </p>
            </div>
            <button
              type="button"
              onClick={() => addCustomOption("starch")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black transition shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Dish Option</span>
            </button>
          </div>

          <div className="space-y-6">
            {CATEGORY_OPTIONS.map((cat) => {
              const rows = config.customOptions
                .map((opt, idx) => ({ opt, idx }))
                .filter(({ opt }) => opt.category === cat.value);

              return (
                <div key={cat.value} className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-600">
                      {cat.label} ({rows.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => addCustomOption(cat.value)}
                      className="text-xs font-bold text-amber-700 hover:text-amber-900 inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add {cat.label}</span>
                    </button>
                  </div>

                  {rows.length === 0 ? (
                    <div className="text-xs text-slate-400 italic p-3 rounded-xl bg-slate-50 border border-dashed border-slate-200">
                      No items in {cat.label}.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {rows.map(({ opt, idx }) => (
                        <div
                          key={opt.id}
                          className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center p-3 rounded-xl bg-slate-50 border border-slate-200"
                        >
                          <div className="sm:col-span-5">
                            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1 sm:hidden">
                              Dish Name
                            </label>
                            <input
                              type="text"
                              value={opt.name}
                              onChange={(e) =>
                                updateCustomOption(idx, { name: e.target.value })
                              }
                              placeholder="Dish name"
                              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:border-amber-500"
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1 sm:hidden">
                              Category
                            </label>
                            <select
                              value={opt.category}
                              onChange={(e) =>
                                updateCustomOption(idx, {
                                  category: e.target.value as CustomOptionCategory,
                                })
                              }
                              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                            >
                              {CATEGORY_OPTIONS.map((c) => (
                                <option key={c.value} value={c.value}>
                                  {c.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="sm:col-span-3">
                            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1 sm:hidden">
                              Price / Guest (GH₵)
                            </label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                                GH₵
                              </span>
                              <input
                                type="number"
                                min={0}
                                step="1"
                                value={opt.pricePerGuest}
                                onChange={(e) =>
                                  updateCustomOption(idx, {
                                    pricePerGuest: Math.max(
                                      0,
                                      Number(e.target.value) || 0
                                    ),
                                  })
                                }
                                className="w-full pl-11 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-900 focus:outline-none focus:border-amber-500"
                              />
                            </div>
                          </div>

                          <div className="sm:col-span-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() => removeCustomOption(idx)}
                              title="Remove dish option"
                              className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 bg-white"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── TAB 3: OPTIONAL SERVICE ADD-ONS ────────────────────────────── */}
      {activeTab === "addons" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-black text-slate-900">
                Optional Service &amp; Event Add-Ons
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Configure chafing dishes, banquet stewards, drink bars, or starters. Flat fees apply once per event; per-guest fees scale with guest count.
              </p>
            </div>
            <button
              type="button"
              onClick={addServiceAddOn}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black transition shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Service Add-On</span>
            </button>
          </div>

          <div className="space-y-3">
            {config.serviceAddOns.map((addon, idx) => (
              <div
                key={addon.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                  <div className="sm:col-span-5">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Add-On Name
                    </label>
                    <input
                      type="text"
                      value={addon.name}
                      onChange={(e) => updateAddOn(idx, { name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Pricing Type
                    </label>
                    <select
                      value={addon.pricingType}
                      onChange={(e) =>
                        updateAddOn(idx, {
                          pricingType:
                            e.target.value === "per_guest" ? "per_guest" : "flat",
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                    >
                      <option value="flat">Flat Fee (per event)</option>
                      <option value="per_guest">Per Guest</option>
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Price (GH₵)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="1"
                      value={addon.price}
                      onChange={(e) =>
                        updateAddOn(idx, {
                          price: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-900 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="sm:col-span-1 flex sm:justify-end sm:pt-6">
                    <button
                      type="button"
                      onClick={() => removeServiceAddOn(idx)}
                      title="Delete add-on"
                      className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 bg-white"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Short Description
                  </label>
                  <input
                    type="text"
                    value={addon.description}
                    onChange={(e) =>
                      updateAddOn(idx, { description: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            ))}

            {config.serviceAddOns.length === 0 && (
              <p className="text-xs text-slate-400 italic py-4 text-center">
                No optional service add-ons configured. Click &quot;Add Service Add-On&quot; above to add one.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Bottom Save Bar */}
      <div className="flex items-center justify-between gap-4 pt-2 border-t border-slate-200">
        <span className="text-xs text-slate-500">
          {hasUnsavedChanges
            ? "You have unsaved changes."
            : "All changes are synced with the live /events calculator."}
        </span>
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-slate-950 font-black text-sm shadow-sm transition disabled:opacity-50"
        >
          {isSaving ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Event Packages</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

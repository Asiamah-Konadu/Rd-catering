"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Calculator,
  Check,
  Crown,
  MessageCircle,
  Phone,
  SlidersHorizontal,
  Sparkles,
  Star,
  UsersRound,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS_CONTACT } from "@/lib/business";
import {
  DEFAULT_EVENT_PACKAGES_CONFIG,
  type CustomOptionCategory,
  type EventPackagesConfig,
  type PackageTierId,
} from "@/lib/event-packages";

const GUEST_PRESETS = [25, 50, 100, 150, 250, 400];

const EVENT_TYPES = [
  "Wedding / Engagement",
  "Birthday Celebration",
  "Corporate Event",
  "Private Party / Dinner",
  "Funeral / Thanksgiving",
];

function formatGHS(amount: number) {
  return `GH₵ ${Math.round(amount).toLocaleString("en-US")}`;
}

type EventPackageCalculatorProps = {
  whatsappUrl: string | null;
  packageConfig?: EventPackagesConfig;
};

export function EventPackageCalculator({
  whatsappUrl,
  packageConfig = DEFAULT_EVENT_PACKAGES_CONFIG,
}: EventPackageCalculatorProps) {
  const { presets, customOptions, serviceAddOns } = packageConfig;

  const [selectedTier, setSelectedTier] = useState<PackageTierId>("premium");
  const [guests, setGuests] = useState<number>(100);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [customSelections, setCustomSelections] = useState<string[]>(() => {
    const preferred = ["jollof", "grilled-chicken", "salad", "shito"];
    const validPreferred = preferred.filter((id) =>
      customOptions.some((opt) => opt.id === id)
    );
    if (validPreferred.length > 0) return validPreferred;
    const firstStarch = customOptions.find((o) => o.category === "starch")?.id;
    const firstProtein = customOptions.find((o) => o.category === "protein")?.id;
    const firstSide = customOptions.find((o) => o.category === "side")?.id;
    return [firstStarch, firstProtein, firstSide].filter(
      (id): id is string => Boolean(id)
    );
  });
  const [occasion, setOccasion] = useState<string>("");
  const [eventDate, setEventDate] = useState<string>("");
  const [venue, setVenue] = useState<string>("");
  const [today, setToday] = useState<string>("");

  useEffect(() => {
    const now = new Date();
    setToday(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
        now.getDate()
      ).padStart(2, "0")}`
    );
  }, []);

  const activePreset = useMemo(
    () => presets.find((p) => p.id === selectedTier) ?? null,
    [presets, selectedTier]
  );

  const safeGuests = Number.isFinite(guests) && guests >= 1 ? Math.round(guests) : 1;

  // Compute menu cost per guest
  const customMenuPerGuest = useMemo(() => {
    return customOptions
      .filter((opt) => customSelections.includes(opt.id))
      .reduce((sum, opt) => sum + opt.pricePerGuest, 0);
  }, [customOptions, customSelections]);

  const hasCustomDrinkSelected = useMemo(
    () =>
      customOptions.some(
        (opt) => opt.category === "drink" && customSelections.includes(opt.id)
      ),
    [customOptions, customSelections]
  );

  const basePerGuest =
    selectedTier === "custom" ? customMenuPerGuest : activePreset?.pricePerGuest ?? 0;

  // Compute add-on costs (skipping add-ons already included in the active preset)
  const includedAddOnIds = useMemo(
    () => activePreset?.includedAddOnIds ?? [],
    [activePreset]
  );

  const activeExtraAddOns = useMemo(() => {
    return serviceAddOns.filter(
      (addon) =>
        selectedAddOns.includes(addon.id) &&
        !includedAddOnIds.includes(addon.id) &&
        // Avoid double-charging drinks in Custom if user already selected custom drink items
        !(selectedTier === "custom" && addon.id === "drinks" && hasCustomDrinkSelected)
    );
  }, [
    serviceAddOns,
    selectedAddOns,
    includedAddOnIds,
    selectedTier,
    hasCustomDrinkSelected,
  ]);

  const addOnPerGuest = activeExtraAddOns
    .filter((a) => a.pricingType === "per_guest")
    .reduce((sum, a) => sum + a.price, 0);

  const addOnFlat = activeExtraAddOns
    .filter((a) => a.pricingType === "flat")
    .reduce((sum, a) => sum + a.price, 0);

  const menuSubtotal = basePerGuest * safeGuests;
  const addOnsTotal = addOnPerGuest * safeGuests + addOnFlat;
  const estimatedTotal = menuSubtotal + addOnsTotal;
  const effectivePerGuest = safeGuests > 0 ? estimatedTotal / safeGuests : 0;

  function toggleCustomOption(id: string) {
    setCustomSelections((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function toggleAddOn(id: string) {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function buildWhatsAppEstimateUrl(): string | null {
    if (!whatsappUrl) return null;

    const packageTitle =
      selectedTier === "custom"
        ? "Custom Package"
        : `${activePreset?.name ?? "Event"} Package`;

    const selectedCustomNames = customOptions
      .filter((o) => customSelections.includes(o.id))
      .map((o) => o.name);

    const lines = [
      "Hello Rich-Dons Catering! I calculated an event catering estimate on your website:",
      "",
      `• Package: ${packageTitle}`,
      `• Estimated Guests: ${safeGuests}`,
    ];

    if (selectedTier === "custom") {
      lines.push(
        `• Custom Menu Picks: ${
          selectedCustomNames.length > 0
            ? selectedCustomNames.join(", ")
            : "Open to kitchen recommendations"
        }`
      );
    }

    if (activeExtraAddOns.length > 0) {
      lines.push(
        `• Added Services: ${activeExtraAddOns.map((a) => a.name).join(", ")}`
      );
    }

    if (estimatedTotal > 0) {
      lines.push(`• Estimated Rate: ~${formatGHS(effectivePerGuest)} / guest`);
      lines.push(`• Estimated Total: ~${formatGHS(estimatedTotal)}`);
    } else {
      lines.push("• Quote: Please help me build a custom quote");
    }

    if (occasion) lines.push(`• Occasion: ${occasion}`);
    if (eventDate) lines.push(`• Preferred Date: ${eventDate}`);
    if (venue.trim()) lines.push(`• Venue / Area: ${venue.trim()}`);

    lines.push("", "Please let me know availability and help finalize our menu.");

    const destination = new URL(whatsappUrl);
    destination.searchParams.set("text", lines.join("\n"));
    return destination.toString();
  }

  const directWhatsAppUrl = useMemo(() => {
    if (!whatsappUrl) return null;
    const destination = new URL(whatsappUrl);
    destination.searchParams.set(
      "text",
      "Hello Rich-Dons Catering! I'd like to skip the calculator and chat directly on WhatsApp about catering for my upcoming event."
    );
    return destination.toString();
  }, [whatsappUrl]);

  const estimateWhatsAppUrl = buildWhatsAppEstimateUrl();

  const customGroups: {
    key: CustomOptionCategory;
    label: string;
  }[] = [
    { key: "starch", label: "Starches & Mains" },
    { key: "protein", label: "Proteins" },
    { key: "side", label: "Sides & Extras" },
    { key: "drink", label: "Local Drinks" },
  ];

  return (
    <section
      id="package-calculator"
      className="bg-[#191411] text-white py-20 px-4 sm:px-6 relative overflow-hidden scroll-mt-20"
      aria-labelledby="calculator-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,210,138,0.1),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-10">
        {/* Section Header + Direct "Just WhatsApp Us" Escape Hatch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-wide uppercase">
              <Calculator size={14} />
              <span>Event Package Calculator</span>
            </div>

            <h2
              id="calculator-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-tight"
            >
              Estimate your feast.<br />
              <span className="text-amber-300">Or just WhatsApp us.</span>
            </h2>

            <p className="text-amber-100/75 text-sm sm:text-base leading-relaxed">
              Choose between our Regular, Premium, Deluxe, or Custom catering packages and set
              your guest count for an instant GH₵ estimate—or skip straight to WhatsApp and let
              our kitchen plan it with you.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {directWhatsAppUrl && (
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black transition active:scale-[0.98] shadow-lg"
              >
                <MessageCircle size={18} />
                <span>Skip Calculator · Just WhatsApp Us</span>
              </a>
            )}
            <a
              href={`tel:+233${BUSINESS_CONTACT.phones[0].slice(1)}`}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 text-amber-100 text-xs sm:text-sm font-bold transition"
            >
              <Phone size={16} className="text-amber-400" />
              <span>{BUSINESS_CONTACT.phones[0]}</span>
            </a>
          </div>
        </div>

        {/* 4 Package Tier Cards: Regular, Premium, Deluxe, Custom */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          role="radiogroup"
          aria-label="Select catering package tier"
        >
          {presets.map((pkg) => {
            const isSelected = selectedTier === pkg.id;
            const TierIcon = pkg.id === "deluxe" ? Crown : pkg.id === "premium" ? Star : UtensilsCrossed;
            return (
              <button
                key={pkg.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedTier(pkg.id)}
                className={`text-left rounded-3xl p-5 border transition-all flex flex-col justify-between relative cursor-pointer ${
                  isSelected
                    ? "bg-[#2a211b] border-amber-400 ring-2 ring-amber-400/30 shadow-xl"
                    : "bg-[#231d19] border-[#3e322b] hover:border-amber-500/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isSelected
                          ? "bg-amber-500 text-[#191411]"
                          : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      <TierIcon size={18} />
                    </span>
                    {pkg.badge ? (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {pkg.badge}
                      </span>
                    ) : isSelected ? (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Selected
                      </span>
                    ) : null}
                  </div>

                  <h3 className="text-xl font-serif font-bold text-white">{pkg.name}</h3>
                  <p className="text-xs text-amber-200/60 font-medium">{pkg.tagline}</p>

                  <div className="mt-4 pb-4 border-b border-white/10 flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-amber-300">
                      {formatGHS(pkg.pricePerGuest)}
                    </span>
                    <span className="text-xs text-amber-100/60">/ guest</span>
                  </div>

                  <p className="text-[11px] text-amber-200/70 mt-3 leading-relaxed">
                    {pkg.bestFor}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-bold">
                  <span className={isSelected ? "text-amber-300" : "text-amber-100/60"}>
                    {isSelected ? "Active selection" : `Choose ${pkg.name}`}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      isSelected
                        ? "bg-amber-400 border-amber-400 text-[#191411]"
                        : "border-white/25"
                    }`}
                  >
                    {isSelected && <Check size={12} strokeWidth={3} />}
                  </span>
                </div>
              </button>
            );
          })}

          {/* Custom Package Card */}
          <button
            type="button"
            role="radio"
            aria-checked={selectedTier === "custom"}
            onClick={() => setSelectedTier("custom")}
            className={`text-left rounded-3xl p-5 border transition-all flex flex-col justify-between relative cursor-pointer ${
              selectedTier === "custom"
                ? "bg-[#2a211b] border-amber-400 ring-2 ring-amber-400/30 shadow-xl"
                : "bg-[#231d19] border-[#3e322b] hover:border-amber-500/40"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    selectedTier === "custom"
                      ? "bg-amber-500 text-[#191411]"
                      : "bg-amber-500/10 text-amber-400"
                  }`}
                >
                  <SlidersHorizontal size={18} />
                </span>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-amber-200 border border-white/15">
                  Build Your Own
                </span>
              </div>

              <h3 className="text-xl font-serif font-bold text-white">Custom</h3>
              <p className="text-xs text-amber-200/60 font-medium">Tailored Dish Builder</p>

              <div className="mt-4 pb-4 border-b border-white/10 flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-amber-300">
                  {customMenuPerGuest > 0 ? formatGHS(customMenuPerGuest) : "Flexible"}
                </span>
                <span className="text-xs text-amber-100/60">
                  {customMenuPerGuest > 0 ? "/ guest" : "menu"}
                </span>
              </div>

              <p className="text-[11px] text-amber-200/70 mt-3 leading-relaxed">
                Pick exact starches, proteins, sides &amp; drinks for your crowd.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-bold">
              <span
                className={selectedTier === "custom" ? "text-amber-300" : "text-amber-100/60"}
              >
                {selectedTier === "custom" ? "Active selection" : "Customize Menu"}
              </span>
              <span
                className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  selectedTier === "custom"
                    ? "bg-amber-400 border-amber-400 text-[#191411]"
                    : "border-white/25"
                }`}
              >
                {selectedTier === "custom" && <Check size={12} strokeWidth={3} />}
              </span>
            </div>
          </button>
        </div>

        {/* Configurator & Live Estimate Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 cols: Guest Count + Included / Custom Dishes + Add-ons + Optional Context */}
          <div className="lg:col-span-7 space-y-6 bg-[#231d19] border border-[#3e322b] rounded-3xl p-6 sm:p-7">
            {/* 1. Guest Count */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <label
                  htmlFor="calc-guests-input"
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-200"
                >
                  <UsersRound size={15} className="text-amber-400" />
                  <span>1. Number of Guests</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="calc-guests-input"
                    type="number"
                    min={1}
                    max={5000}
                    value={guests}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setGuests(Number.isNaN(val) ? 1 : Math.max(1, Math.min(5000, val)));
                    }}
                    className="w-24 bg-[#181310] border border-white/20 rounded-xl px-3 py-1.5 text-center text-sm font-black text-amber-300 focus:outline-none focus:border-amber-400"
                  />
                  <span className="text-xs text-amber-100/60 font-semibold">guests</span>
                </div>
              </div>

              <input
                type="range"
                aria-label="Guest count slider"
                min={10}
                max={500}
                step={5}
                value={Math.min(500, Math.max(10, safeGuests))}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />

              <div className="flex flex-wrap gap-2 mt-3">
                {GUEST_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setGuests(preset)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      safeGuests === preset
                        ? "bg-amber-500 text-[#191411] border-amber-400"
                        : "bg-[#181310] text-amber-100/80 border-white/10 hover:border-amber-500/40"
                    }`}
                  >
                    {preset} guests
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Included Menu OR Custom Dish Picker */}
            <div className="pt-5 border-t border-white/10">
              {selectedTier !== "custom" && activePreset ? (
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-200">
                      <Sparkles size={15} className="text-amber-400" />
                      <span>2. What&apos;s Included in {activePreset.name}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedTier("custom")}
                      className="text-xs font-bold text-amber-300 hover:text-amber-200 underline underline-offset-4 cursor-pointer"
                    >
                      Want to pick exact dishes? Switch to Custom
                    </button>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activePreset.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-amber-100/90 bg-[#181310] border border-white/[0.07] rounded-xl p-3"
                      >
                        <Check size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-200">
                      <SlidersHorizontal size={15} className="text-amber-400" />
                      <span>2. Build Your Custom Menu</span>
                    </span>
                    <span className="text-xs text-amber-200/70">
                      {customSelections.length} items selected ({formatGHS(customMenuPerGuest)} / guest)
                    </span>
                  </div>

                  <div className="space-y-4">
                    {customGroups.map((group) => {
                      const items = customOptions.filter(
                        (opt) => opt.category === group.key
                      );
                      if (items.length === 0) return null;
                      return (
                        <div key={group.key}>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-200/60 mb-2">
                            {group.label}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {items.map((opt) => {
                              const active = customSelections.includes(opt.id);
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => toggleCustomOption(opt.id)}
                                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-2 cursor-pointer ${
                                    active
                                      ? "bg-amber-500/20 border-amber-400 text-amber-200"
                                      : "bg-[#181310] border-white/10 text-amber-100/70 hover:border-white/25"
                                  }`}
                                >
                                  <span>{opt.name}</span>
                                  <span className="text-[11px] opacity-75">
                                    +{formatGHS(opt.pricePerGuest)}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Optional Service & Banquet Add-Ons */}
            <div className="pt-5 border-t border-white/10">
              <div className="text-xs font-black uppercase tracking-wider text-amber-200 mb-3">
                3. Optional Service &amp; Event Add-Ons
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {serviceAddOns.map((addon) => {
                  const isIncludedInPreset = includedAddOnIds.includes(addon.id);
                  const isIncludedViaCustomDrinks =
                    selectedTier === "custom" &&
                    addon.id === "drinks" &&
                    hasCustomDrinkSelected;
                  const isIncluded = isIncludedInPreset || isIncludedViaCustomDrinks;
                  const isChecked = isIncluded || selectedAddOns.includes(addon.id);

                  return (
                    <button
                      key={addon.id}
                      type="button"
                      disabled={isIncluded}
                      aria-pressed={isChecked}
                      onClick={() => toggleAddOn(addon.id)}
                      className={`text-left p-3.5 rounded-2xl border transition flex items-start justify-between gap-3 ${
                        isIncluded
                          ? "bg-emerald-950/35 border-emerald-500/30 cursor-default"
                          : isChecked
                            ? "bg-amber-500/15 border-amber-400 cursor-pointer"
                            : "bg-[#181310] border-white/10 hover:border-white/25 cursor-pointer"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-white">{addon.name}</div>
                        <div className="text-[11px] text-amber-100/60 leading-snug">
                          {addon.description}
                        </div>
                        <div className="text-[11px] font-black pt-0.5">
                          {isIncluded ? (
                            <span className="text-emerald-400">Included in your selection</span>
                          ) : (
                            <span className="text-amber-300">
                              +{formatGHS(addon.price)}{" "}
                              {addon.pricingType === "per_guest" ? "/ guest" : "flat"}
                            </span>
                          )}
                        </div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                          isIncluded
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : isChecked
                              ? "bg-amber-400 border-amber-400 text-[#191411]"
                              : "border-white/25"
                        }`}
                      >
                        {isChecked && <Check size={12} strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Optional Event Details (for cleaner WhatsApp summary) */}
            <div className="pt-5 border-t border-white/10">
              <div className="text-xs font-black uppercase tracking-wider text-amber-200 mb-3">
                4. Event Details <span className="text-amber-200/50 font-medium">(Optional)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="calc-occasion" className="block text-[11px] text-amber-100/60 mb-1">
                    Occasion
                  </label>
                  <select
                    id="calc-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full bg-[#181310] border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="">Any celebration</option>
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="calc-date" className="block text-[11px] text-amber-100/60 mb-1">
                    Preferred Date
                  </label>
                  <input
                    id="calc-date"
                    type="date"
                    min={today || undefined}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-[#181310] border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label htmlFor="calc-venue" className="block text-[11px] text-amber-100/60 mb-1">
                    Venue / Area in Accra
                  </label>
                  <input
                    id="calc-venue"
                    type="text"
                    placeholder="e.g. East Legon"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full bg-[#181310] border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Sticky Live Quote Summary & WhatsApp CTAs */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="bg-[#2a211b] border border-amber-500/35 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-amber-400">
                    Your Estimate Summary
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-white mt-0.5">
                    {selectedTier === "custom" ? "Custom Package" : `${activePreset?.name} Package`}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-black border border-amber-500/30 shrink-0">
                  {safeGuests} guests
                </span>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between text-amber-100/80">
                  <span>
                    Menu ({formatGHS(basePerGuest)} × {safeGuests} guests)
                  </span>
                  <span className="font-bold text-white">{formatGHS(menuSubtotal)}</span>
                </div>

                {activeExtraAddOns.map((addon) => {
                  const lineTotal =
                    addon.pricingType === "per_guest" ? addon.price * safeGuests : addon.price;
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between text-amber-100/80"
                    >
                      <span className="pr-3">{addon.name}</span>
                      <span className="font-bold text-white shrink-0">
                        +{formatGHS(lineTotal)}
                      </span>
                    </div>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-white/10 flex items-end justify-between">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-200/70">
                      Estimated Total
                    </div>
                    <div className="text-xs text-amber-200/60 mt-0.5">
                      ~{formatGHS(effectivePerGuest)} per guest
                    </div>
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-amber-300 tracking-tight">
                    {estimatedTotal > 0 ? formatGHS(estimatedTotal) : "Custom"}
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-amber-100/60 leading-relaxed bg-[#181310] border border-white/10 rounded-xl p-3">
                This is a transparent planning guide. Final pricing, delivery logistics, and
                exact dish ratios are confirmed directly with our team on WhatsApp.
              </p>

              {/* Primary CTA: Send Calculated Estimate */}
              {estimateWhatsAppUrl ? (
                <a
                  href={estimateWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-4 px-5 rounded-2xl bg-[#c74325] hover:bg-[#a8351c] text-white text-xs sm:text-sm font-black transition active:scale-[0.98] shadow-lg"
                >
                  <MessageCircle size={18} />
                  <span>Send This Package Estimate on WhatsApp</span>
                </a>
              ) : (
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/30 text-xs text-rose-200 text-center">
                  WhatsApp link unavailable. Please call {BUSINESS_CONTACT.phones[0]} directly.
                </div>
              )}

              {/* Alternative CTA: Just WhatsApp Us */}
              {directWhatsAppUrl && (
                <div className="pt-2 border-t border-white/10 text-center space-y-2.5">
                  <p className="text-xs text-amber-100/70">
                    Not sure what to pick yet? Skip the numbers and talk with us directly.
                  </p>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-black transition"
                  >
                    <MessageCircle size={17} />
                    <span>Just WhatsApp Us Directly</span>
                  </a>
                </div>
              )}
            </div>

            {/* Direct Kitchen Phone & WhatsApp Info Cards */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`https://wa.me/${BUSINESS_CONTACT.whatsappInternational.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition"
              >
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
                  <MessageCircle size={16} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-amber-200/60 uppercase">WhatsApp</div>
                  <div className="text-xs font-bold text-white truncate">
                    {BUSINESS_CONTACT.whatsapp}
                  </div>
                </div>
              </a>

              <a
                href={`tel:+233${BUSINESS_CONTACT.phones[0].slice(1)}`}
                className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition"
              >
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
                  <Phone size={16} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-amber-200/60 uppercase">Kitchen Line</div>
                  <div className="text-xs font-bold text-white truncate">
                    {BUSINESS_CONTACT.phones[0]}
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

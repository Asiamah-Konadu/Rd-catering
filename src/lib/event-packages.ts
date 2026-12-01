import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

export type PresetPackageTierId = "regular" | "premium" | "deluxe";
export type PackageTierId = PresetPackageTierId | "custom";
export type CustomOptionCategory = "starch" | "protein" | "side" | "drink";

export type EventPresetPackage = {
  id: PresetPackageTierId;
  name: string;
  tagline: string;
  pricePerGuest: number;
  badge?: string;
  bestFor: string;
  highlights: string[];
  includedAddOnIds: string[];
};

export type EventCustomOption = {
  id: string;
  name: string;
  category: CustomOptionCategory;
  pricePerGuest: number;
};

export type EventServiceAddOn = {
  id: string;
  name: string;
  description: string;
  pricingType: "flat" | "per_guest";
  price: number;
};

export type EventPackagesConfig = {
  presets: EventPresetPackage[];
  customOptions: EventCustomOption[];
  serviceAddOns: EventServiceAddOn[];
};

export const EVENT_PACKAGES_CACHE_TAG = "event-packages-config";

export const DEFAULT_PRESET_PACKAGES: EventPresetPackage[] = [
  {
    id: "regular",
    name: "Regular",
    tagline: "Essential Feast",
    pricePerGuest: 85,
    badge: "",
    bestFor: "Casual birthdays, home gatherings & office lunches",
    highlights: [
      "1 Signature Rice or Staple (Jollof, Fried Rice, or Waakye)",
      "1 Protein Choice (Grilled Chicken, Kentucky, or Fried Fish)",
      "Ghanaian Salad & Signature Shito",
      "Packed trays or ready-to-serve buffet foil setup",
    ],
    includedAddOnIds: [],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Celebration Banquet",
    pricePerGuest: 135,
    badge: "Most Popular",
    bestFor: "Engagements, milestone birthdays & corporate events",
    highlights: [
      "2 Signature Starches (Smoky Jollof + Fried Rice or Waakye)",
      "2 Protein Choices (Grilled Chicken + Fish or Spiced Beef)",
      "Ghanaian Salad, Kelewele & Signature Shito",
      "1 Chilled Local Drink per guest (Sobolo or Pineapple Ginger)",
      "Golden Chafing Dish & Warmer Setup included",
    ],
    includedAddOnIds: ["chafing", "drinks"],
  },
  {
    id: "deluxe",
    name: "Deluxe",
    tagline: "Royal Grand Table",
    pricePerGuest: 195,
    badge: "All-Inclusive",
    bestFor: "Weddings, executive galas & VIP receptions",
    highlights: [
      "3 Starches & Traditional Station (Jollof, Fried Rice, Waakye / Banku)",
      "3 Premium Proteins (Grilled Chicken, Whole Tilapia/Fish & Goat/Beef)",
      "Full Sides + Small Chops & Pastries Welcome Starter",
      "2 Chilled Local Drinks per guest",
      "Roll-Top Chafing Setup & Dedicated Banquet Stewards",
    ],
    includedAddOnIds: ["chafing", "stewards", "drinks", "small-chops"],
  },
];

export const DEFAULT_CUSTOM_MENU_OPTIONS: EventCustomOption[] = [
  { id: "jollof", name: "Smoky Party Jollof", category: "starch", pricePerGuest: 30 },
  { id: "fried-rice", name: "Garden Fried Rice", category: "starch", pricePerGuest: 30 },
  { id: "waakye", name: "Spiced Waakye", category: "starch", pricePerGuest: 32 },
  { id: "vermicelli", name: "Vermicelli Rice", category: "starch", pricePerGuest: 28 },
  { id: "swallow", name: "Banku / Fufu & Soup", category: "starch", pricePerGuest: 45 },
  { id: "grilled-chicken", name: "Charcoal Grilled Chicken", category: "protein", pricePerGuest: 35 },
  { id: "kentucky-chicken", name: "Kentucky Fried Chicken", category: "protein", pricePerGuest: 32 },
  { id: "fried-fish", name: "Crispy Fried Fish", category: "protein", pricePerGuest: 35 },
  { id: "grilled-tilapia", name: "Grilled Whole Tilapia", category: "protein", pricePerGuest: 55 },
  { id: "goat-beef", name: "Spiced Goat / Beef", category: "protein", pricePerGuest: 45 },
  { id: "salad", name: "Ghanaian Salad", category: "side", pricePerGuest: 20 },
  { id: "kelewele", name: "Kelewele / Fried Plantain", category: "side", pricePerGuest: 15 },
  { id: "kosua", name: "Kosua ne Mako", category: "side", pricePerGuest: 20 },
  { id: "shito", name: "Table Shito Portions", category: "side", pricePerGuest: 10 },
  { id: "sobolo", name: "Chilled Sobolo", category: "drink", pricePerGuest: 15 },
  { id: "pineapple-ginger", name: "Pineapple Ginger Drink", category: "drink", pricePerGuest: 18 },
];

export const DEFAULT_SERVICE_ADDONS: EventServiceAddOn[] = [
  {
    id: "chafing",
    name: "Golden Chafing Dish & Warmer Setup",
    description: "Roll-top warmers, serving spoons & food temperature setup",
    pricingType: "flat",
    price: 450,
  },
  {
    id: "stewards",
    name: "Dedicated Banquet Stewards (2 Staff)",
    description: "On-site serving attendants for smooth buffet replenishment",
    pricingType: "flat",
    price: 600,
  },
  {
    id: "drinks",
    name: "Chilled Sobolo & Pineapple Ginger Bar",
    description: "1 chilled bottle/cup per guest",
    pricingType: "per_guest",
    price: 15,
  },
  {
    id: "small-chops",
    name: "Small Chops & Pastries Starter",
    description: "Spring rolls, samosas, puff-puff & kebabs",
    pricingType: "per_guest",
    price: 25,
  },
];

export const DEFAULT_EVENT_PACKAGES_CONFIG: EventPackagesConfig = {
  presets: DEFAULT_PRESET_PACKAGES,
  customOptions: DEFAULT_CUSTOM_MENU_OPTIONS,
  serviceAddOns: DEFAULT_SERVICE_ADDONS,
};

const VALID_CATEGORIES = new Set<CustomOptionCategory>([
  "starch",
  "protein",
  "side",
  "drink",
]);

function toSlugId(value: string, fallback: string): string {
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || fallback;
}

function toSafePrice(value: unknown, fallback: number): number {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return Math.round(num * 100) / 100;
}

export function sanitizeEventPackagesConfig(raw: unknown): EventPackagesConfig {
  const input =
    typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};

  // 1. Service Add-Ons
  const rawAddOns = Array.isArray(input.serviceAddOns) ? input.serviceAddOns : null;
  const usedAddOnIds = new Set<string>();
  const serviceAddOns: EventServiceAddOn[] = rawAddOns
    ? rawAddOns
        .map((item, idx): EventServiceAddOn | null => {
          if (typeof item !== "object" || item === null) return null;
          const obj = item as Record<string, unknown>;
          const name = typeof obj.name === "string" ? obj.name.trim() : "";
          if (!name) return null;

          const baseId =
            typeof obj.id === "string" && obj.id.trim()
              ? toSlugId(obj.id, `addon-${idx + 1}`)
              : toSlugId(name, `addon-${idx + 1}`);
          let uniqueId = baseId;
          let counter = 2;
          while (usedAddOnIds.has(uniqueId)) {
            uniqueId = `${baseId}-${counter++}`;
          }
          usedAddOnIds.add(uniqueId);

          return {
            id: uniqueId,
            name,
            description:
              typeof obj.description === "string" ? obj.description.trim() : "",
            pricingType: obj.pricingType === "per_guest" ? "per_guest" : "flat",
            price: toSafePrice(obj.price, 0),
          };
        })
        .filter((x): x is EventServiceAddOn => x !== null)
    : DEFAULT_SERVICE_ADDONS;

  const validAddOnIds = new Set(serviceAddOns.map((a) => a.id));

  // 2. Custom Menu Options
  const rawCustom = Array.isArray(input.customOptions) ? input.customOptions : null;
  const usedCustomIds = new Set<string>();
  const customOptions: EventCustomOption[] = rawCustom
    ? rawCustom
        .map((item, idx): EventCustomOption | null => {
          if (typeof item !== "object" || item === null) return null;
          const obj = item as Record<string, unknown>;
          const name = typeof obj.name === "string" ? obj.name.trim() : "";
          if (!name) return null;

          const baseId =
            typeof obj.id === "string" && obj.id.trim()
              ? toSlugId(obj.id, `item-${idx + 1}`)
              : toSlugId(name, `item-${idx + 1}`);
          let uniqueId = baseId;
          let counter = 2;
          while (usedCustomIds.has(uniqueId)) {
            uniqueId = `${baseId}-${counter++}`;
          }
          usedCustomIds.add(uniqueId);

          const rawCategory = obj.category as CustomOptionCategory;
          const category: CustomOptionCategory = VALID_CATEGORIES.has(rawCategory)
            ? rawCategory
            : "starch";

          return {
            id: uniqueId,
            name,
            category,
            pricePerGuest: toSafePrice(obj.pricePerGuest, 0),
          };
        })
        .filter((x): x is EventCustomOption => x !== null)
    : DEFAULT_CUSTOM_MENU_OPTIONS;

  // 3. Preset Tiers (Regular, Premium, Deluxe)
  const rawPresets = Array.isArray(input.presets) ? input.presets : [];
  const rawById = new Map<string, Record<string, unknown>>();
  for (const item of rawPresets) {
    if (typeof item === "object" && item !== null) {
      const obj = item as Record<string, unknown>;
      if (typeof obj.id === "string") {
        rawById.set(obj.id, obj);
      }
    }
  }

  const presets: EventPresetPackage[] = DEFAULT_PRESET_PACKAGES.map((def) => {
    const saved = rawById.get(def.id);
    if (!saved) {
      return {
        ...def,
        includedAddOnIds: def.includedAddOnIds.filter((id) => validAddOnIds.has(id)),
      };
    }

    const highlights = Array.isArray(saved.highlights)
      ? saved.highlights
          .filter((h): h is string => typeof h === "string")
          .map((h) => h.trim())
          .filter(Boolean)
      : def.highlights;

    const includedAddOnIds = Array.isArray(saved.includedAddOnIds)
      ? saved.includedAddOnIds.filter(
          (id): id is string => typeof id === "string" && validAddOnIds.has(id)
        )
      : def.includedAddOnIds.filter((id) => validAddOnIds.has(id));

    return {
      id: def.id,
      name:
        typeof saved.name === "string" && saved.name.trim()
          ? saved.name.trim()
          : def.name,
      tagline:
        typeof saved.tagline === "string" && saved.tagline.trim()
          ? saved.tagline.trim()
          : def.tagline,
      pricePerGuest: toSafePrice(saved.pricePerGuest, def.pricePerGuest),
      badge: typeof saved.badge === "string" ? saved.badge.trim() : def.badge ?? "",
      bestFor:
        typeof saved.bestFor === "string" && saved.bestFor.trim()
          ? saved.bestFor.trim()
          : def.bestFor,
      highlights,
      includedAddOnIds,
    };
  });

  return {
    presets,
    customOptions,
    serviceAddOns,
  };
}

export async function fetchEventPackagesConfig(): Promise<EventPackagesConfig> {
  try {
    const row = await prisma.eventPackageConfig.findUnique({
      where: { id: "singleton" },
    });

    if (!row || !row.configJson) {
      return DEFAULT_EVENT_PACKAGES_CONFIG;
    }

    const parsed = JSON.parse(row.configJson);
    return sanitizeEventPackagesConfig(parsed);
  } catch (error) {
    // Graceful fallback if D1 migration hasn't been applied yet
    console.error("Failed to fetch event packages config:", error);
    return DEFAULT_EVENT_PACKAGES_CONFIG;
  }
}

export const getEventPackagesConfig = unstable_cache(
  fetchEventPackagesConfig,
  ["event-packages-config"],
  { revalidate: 120, tags: [EVENT_PACKAGES_CACHE_TAG] }
);

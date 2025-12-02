import { beautyPreset } from "./beauty";
import { ebookGeilsdaPreset } from "./ebook-geilsda";
import { elegantPreset } from "./elegant";
import { fashionPreset } from "./fashion";
import { kidsPreset } from "./kids";
import { leadCapturePreset } from "./lead-capture";
import { pricingPreset } from "./pricing";
import { vibrantHeroPreset } from "./vibrant-hero";

export const landingPresets = {
  pricing: pricingPreset,
  vibrantHero: vibrantHeroPreset,
  leadCapture: leadCapturePreset,
  fashion: fashionPreset,
  kids: kidsPreset,
  ebookGeilsda: ebookGeilsdaPreset,
  beauty: beautyPreset,
  elegant: elegantPreset,
} as const;

export type LandingPresetId = keyof typeof landingPresets;

export const DEFAULT_LANDING_PRESET: LandingPresetId = "pricing";
export const LANDING_PRESET_ORDER: LandingPresetId[] = [
  "pricing",
  "vibrantHero",
  "leadCapture",
  "fashion",
  "kids",
  "ebookGeilsda",
  "beauty",
  "elegant",
];

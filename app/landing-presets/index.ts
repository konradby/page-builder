import { beautyPreset } from "./beauty";
import { ebookGeilsdaPreset } from "./ebook-geilsda";
import { elegantPreset } from "./elegant";
import { fashionPreset } from "./fashion";
import { kidsPreset } from "./kids";
import { universalPreset } from "./universal";

export const landingPresets = {
  universal: universalPreset,
  fashion: fashionPreset,
  kids: kidsPreset,
  ebookGeilsda: ebookGeilsdaPreset,
  beauty: beautyPreset,
  elegant: elegantPreset,
} as const;

export type LandingPresetId = keyof typeof landingPresets;

export const DEFAULT_LANDING_PRESET: LandingPresetId = "universal";
export const LANDING_PRESET_ORDER: LandingPresetId[] = [
  "universal",
  "fashion",
  "kids",
  "ebookGeilsda",
  "beauty",
  "elegant",
];

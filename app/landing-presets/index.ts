import { beautyPreset } from "./beauty";
import { ebookGeilsdaPreset } from "./ebook-geilsda";
import { elegantPreset } from "./elegant";
import { fashionPreset } from "./fashion";
import { kidsPreset } from "./kids";

export const landingPresets = {
  fashion: fashionPreset,
  kids: kidsPreset,
  ebookGeilsda: ebookGeilsdaPreset,
  beauty: beautyPreset,
  elegant: elegantPreset,
} as const;

export type LandingPresetId = keyof typeof landingPresets;

export const DEFAULT_LANDING_PRESET: LandingPresetId = "fashion";
export const LANDING_PRESET_ORDER: LandingPresetId[] = [
  "fashion",
  "kids",
  "ebookGeilsda",
  "beauty",
  "elegant",
];

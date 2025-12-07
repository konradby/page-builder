"use client";

import { useRouter } from "next/navigation";
import { TemplateSelector } from "../components/TemplateSelector";
import type { LandingPresetId } from "../landing-presets";

export default function ChooseTemplatePage() {
  const router = useRouter();

  const handleSelect = (variant: LandingPresetId) => {
    // Przekieruj do edytora z wybranym szablonem
    // Możemy przekazać wariant przez query params lub przez kontekst
    router.push(`/ai-editor?variant=${variant}`);
  };

  return <TemplateSelector onSelect={handleSelect} />;
}

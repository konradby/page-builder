import { Editor } from "@grapesjs/react";
import grapesjs from "grapesjs";
import type { Editor as GrapesEditor } from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import { useCallback, useEffect, useRef } from "react";
import { landingPresets, type LandingPresetId } from "../../landing-presets";

// Funkcja pomocnicza do wyciągnięcia body content i CSS z pełnego HTML
function extractBodyAndStyles(fullHtml: string): { body: string; css: string } {
  const parser = new DOMParser();
  const doc = parser.parseFromString(fullHtml, "text/html");

  const bodyContent = doc.body.innerHTML;
  const styleTags = Array.from(doc.querySelectorAll("style"));
  const css = styleTags.map((tag) => tag.textContent || "").join("\n");

  // Dodaj style tag do body content jeśli są style
  const bodyWithStyles = css
    ? `<style>${css}</style>${bodyContent}`
    : bodyContent;

  return { body: bodyWithStyles, css };
}

import { EditorLoader } from "./EditorLoader";

interface VisualEditorProps {
  activeVariant: LandingPresetId;
  isLoading?: boolean;
  onEditorReady?: (editor: GrapesEditor) => void;
}

export function VisualEditor({
  activeVariant,
  isLoading,
  onEditorReady,
}: VisualEditorProps) {
  const editorRef = useRef<GrapesEditor | null>(null);

  const loadPresetToEditor = useCallback(
    (variant: LandingPresetId, editor: GrapesEditor) => {
      const fullHtml = landingPresets[variant].html.trim();
      const { body } = extractBodyAndStyles(fullHtml);

      editor.setComponents(body);
    },
    []
  );

  const handleEditorReady = useCallback(
    (editor: GrapesEditor) => {
      editorRef.current = editor;
      loadPresetToEditor(activeVariant, editor);
      onEditorReady?.(editor);
    },
    [loadPresetToEditor, activeVariant, onEditorReady]
  );

  // Aktualizuj edytor gdy zmienia się wariant
  useEffect(() => {
    if (editorRef.current) {
      loadPresetToEditor(activeVariant, editorRef.current);
    }
  }, [activeVariant, loadPresetToEditor]);

  return (
    <section className="flex flex-1 min-h-0 w-full relative">
      <Editor
        grapesjs={grapesjs}
        onEditor={(editor) => handleEditorReady(editor)}
        options={{
          height: "100%",
          width: "100%",
          storageManager: false,
          canvas: {
            styles: [],
          },
          deviceManager: {
            devices: [
              {
                name: "Desktop",
                width: "",
              },
              {
                name: "Tablet",
                width: "768px",
                widthMedia: "992px",
              },
              {
                name: "Mobile",
                width: "320px",
                widthMedia: "768px",
              },
            ],
          },
        }}
        className="gjs-editor w-full h-full"
        style={{ height: "100%", width: "100%" }}
      />
      {isLoading && <EditorLoader />}
    </section>
  );
}

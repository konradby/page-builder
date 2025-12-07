import { Editor } from "@grapesjs/react";
import type { Editor as GrapesEditor } from "grapesjs";
import grapesjs from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import { useCallback, useEffect, useRef } from "react";
import { useBuilderContext } from "../../contexts/BuilderContext";
import { EditorLoader } from "./EditorLoader";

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

interface VisualEditorProps {
  html?: string;
}

export function VisualEditor({ html }: VisualEditorProps) {
  const editorRef = useRef<GrapesEditor | null>(null);
  const { setEditor, setSelectedElement, isProcessing } = useBuilderContext();

  const loadHtmlToEditor = useCallback(
    (htmlContent: string, editor: GrapesEditor) => {
      if (!htmlContent) return;
      const { body } = extractBodyAndStyles(htmlContent);
      editor.setComponents(body);
    },
    []
  );

  const handleEditorReady = useCallback(
    (editor: GrapesEditor) => {
      editorRef.current = editor;
      if (html) {
        loadHtmlToEditor(html, editor);
      }
      setEditor(editor);
    },
    [html, loadHtmlToEditor, setEditor]
  );

  // Dodaj event listenery po załadowaniu edytora
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    const handleComponentSelected = (component: any) => {
      console.log("Component selected event:", component);
      setSelectedElement(component);
    };

    const handleComponentDeselected = () => {
      console.log("Component deselected event");
      setSelectedElement(null);
    };

    // Sprawdź aktualnie wybrany komponent przy inicjalizacji
    const checkSelected = () => {
      const selected = editor.getSelected();
      console.log("Checking selected component:", selected);
      if (selected) {
        setSelectedElement(selected);
      } else {
        setSelectedElement(null);
      }
    };

    // Sprawdź od razu
    checkSelected();

    // Nasłuchuj na wybór elementu w GrapesJS - różne możliwe eventy
    editor.on("component:selected", handleComponentSelected);
    editor.on("component:deselected", handleComponentDeselected);

    // Alternatywne eventy
    editor.on("component:update:selected", handleComponentSelected);

    const handleCanvasClick = () => {
      // Sprawdź wybór po kliknięciu w canvas
      setTimeout(checkSelected, 100);
    };
    editor.on("canvas:click", handleCanvasClick);

    // Sprawdzaj wybór okresowo (fallback)
    const intervalId = setInterval(checkSelected, 500);

    // Cleanup
    return () => {
      try {
        editor.off("component:selected", handleComponentSelected);
        editor.off("component:deselected", handleComponentDeselected);
        editor.off("component:update:selected", handleComponentSelected);
        editor.off("canvas:click", handleCanvasClick);
      } catch (error) {
        console.warn("Error removing event listeners:", error);
      }
      clearInterval(intervalId);
    };
  }, [setSelectedElement]);

  // Aktualizuj edytor gdy zmienia się HTML
  useEffect(() => {
    if (editorRef.current && html) {
      loadHtmlToEditor(html, editorRef.current);
    }
  }, [html, loadHtmlToEditor]);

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
      {isProcessing && <EditorLoader />}
    </section>
  );
}

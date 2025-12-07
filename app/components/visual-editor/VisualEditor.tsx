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
      // Ignoruj deselekcję, jeśli nastąpiła z powodu utraty fokusu (np. kliknięcie w input chatu)
      // W GrapesJS deselekcja następuje zazwyczaj przed nową selekcją lub przy kliknięciu w tło
      // Aby uniknąć migania "Cała strona", możemy opóźnić null'owanie
      // Ale lepiej po prostu nie czyścić selekcji automatycznie przy deselekcji,
      // chyba że jest to wyraźne kliknięcie w tło
    };

    // Sprawdź aktualnie wybrany komponent przy inicjalizacji
    const checkSelected = () => {
      const selected = editor.getSelected();
      console.log("Checking selected component:", selected);

      // Obsługa przypadku, gdy getSelected zwraca tablicę (multiselect)
      const selectedComponent = Array.isArray(selected)
        ? selected[0]
        : selected;

      if (selectedComponent) {
        setSelectedElement(selectedComponent);
      }
      // Nie czyścimy jeśli nic nie jest wybrane, aby zachować ostatni wybór
      // chyba że chcemy wymusić reset
    };

    // Sprawdź od razu
    checkSelected();

    // Nasłuchuj na wybór elementu w GrapesJS
    editor.on("component:selected", handleComponentSelected);

    // Nie nasłuchujemy na component:deselected aby uniknąć problemu z utratą fokusu
    // editor.on("component:deselected", handleComponentDeselected);

    const handleCanvasClick = (event: any) => {
      // Sprawdź czy kliknięto w komponent czy w puste miejsce
      // Jeśli kliknięto w puste miejsce (wrapper), można odznaczyć
      // Ale musimy być ostrożni, wrapper to też komponent

      // Zamiast polegać na deselekcji, polegamy na tym co zwróci getSelected
      setTimeout(() => {
        const selected = editor.getSelected();
        const selectedComponent = Array.isArray(selected)
          ? selected[0]
          : selected;

        if (selectedComponent) {
          setSelectedElement(selectedComponent);
        } else {
          // Jeśli nic nie jest wybrane po kliknięciu w canvas, to znaczy że odznaczono
          setSelectedElement(null);
        }
      }, 50);
    };
    editor.on("canvas:click", handleCanvasClick);

    // Sprawdzaj wybór okresowo (fallback)
    const intervalId = setInterval(checkSelected, 500);

    // Cleanup
    return () => {
      try {
        editor.off("component:selected", handleComponentSelected);
        // editor.off("component:deselected", handleComponentDeselected);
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

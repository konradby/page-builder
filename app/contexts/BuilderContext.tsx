"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  ReactNode,
} from "react";
import type { Editor as GrapesEditor } from "grapesjs";
import { useAIChat } from "../hooks/useAIChat";
import type { ChatMessage } from "../components/side-chat/ChatMessages";

interface BuilderContextType {
  getEditor: () => GrapesEditor | null;
  selectedElement: any;
  setEditor: (editor: GrapesEditor | null) => void;
  setSelectedElement: (element: any) => void;
  // Chat
  messages: ChatMessage[];
  isProcessing: boolean;
  sendMessage: (message: string) => void;
}

const BuilderContext = createContext<BuilderContextType | undefined>(undefined);

export function BuilderContextProvider({ children }: { children: ReactNode }) {
  const editorRef = useRef<GrapesEditor | null>(null);
  const [selectedElement, setSelectedElement] = useState<any>(null);

  const setEditor = useCallback((editor: GrapesEditor | null) => {
    editorRef.current = editor;
  }, []);

  const getEditor = useCallback(() => {
    return editorRef.current;
  }, []);

  // Użyj hooka useAIChat wewnątrz kontekstu
  const { messages, isProcessing, sendMessage } = useAIChat({
    getEditor,
    selectedElement,
  });

  const value: BuilderContextType = {
    getEditor,
    selectedElement,
    setEditor,
    setSelectedElement,
    messages,
    isProcessing,
    sendMessage,
  };

  return (
    <BuilderContext.Provider value={value}>{children}</BuilderContext.Provider>
  );
}

export function useBuilderContext() {
  const context = useContext(BuilderContext);
  if (context === undefined) {
    throw new Error(
      "useBuilderContext must be used within a BuilderContextProvider"
    );
  }
  return context;
}

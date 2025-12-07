# AI Editor - Dokumentacja techniczna

## Przegląd

System AI Editor wykorzystuje OpenRouter API z modelem Claude 3.5 Sonnet do generowania i modyfikowania stron landing page w edytorze GrapesJS. Użytkownik komunikuje się z AI przez interfejs chatu, a AI automatycznie aktualizuje zawartość edytora.

## Architektura

```
┌─────────────┐
│  Chat UI    │
│ (SideChat)  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  page.tsx   │
│ useAIChat() │
└──────┬──────┘
       │
       ├─────────────────┐
       ▼                 ▼
┌─────────────┐   ┌──────────────┐
│ VisualEditor│   │ /api/ai/chat │
│ (GrapesJS)  │   └──────┬───────┘
└─────────────┘          │
                         ▼
                  ┌──────────────┐
                  │  OpenRouter  │
                  │     API      │
                  └──────────────┘
```

## Konfiguracja

### Wymagane zmienne środowiskowe

Utwórz plik `.env.local` w głównym katalogu projektu:

```env
OPENROUTER_API_KEY=sk-or-...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Uzyskanie klucza API OpenRouter

1. Zarejestruj się na [OpenRouter.ai](https://openrouter.ai)
2. Przejdź do sekcji API Keys
3. Utwórz nowy klucz API
4. Skopiuj klucz do `.env.local`

## Komponenty

### 1. API Route (`app/api/ai/chat/route.ts`)

Endpoint POST obsługujący komunikację z OpenRouter API.

**Request:**

```typescript
{
  message: string;              // Wiadomość użytkownika
  currentHtml?: string;         // Obecny HTML z edytora
  conversationHistory?: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}
```

**Response:**

```typescript
{
  message: string;              // Tekstowa odpowiedź AI
  html?: string;                // Nowy/zmodyfikowany HTML (opcjonalnie)
  action: 'generate' | 'modify' | 'none';
}
```

**Model:** `anthropic/claude-3.5-sonnet`

### 2. Hook useAIChat (`app/hooks/useAIChat.ts`)

React hook zarządzający stanem konwersacji i komunikacją z API.

**API:**

```typescript
const { messages, isProcessing, sendMessage } = useAIChat({
  getEditor: () => GrapesEditor | null;
});
```

**Funkcjonalność:**

- Zarządzanie historią wiadomości
- Wysyłanie zapytań do API
- Aktualizacja edytora po otrzymaniu HTML
- Obsługa stanów loading i błędów

### 3. VisualEditor (`app/components/visual-editor/VisualEditor.tsx`)

Komponent edytora GrapesJS z możliwością przekazania referencji do edytora.

**Props:**

```typescript
{
  activeVariant: LandingPresetId;
  isLoading?: boolean;
  onEditorReady?: (editor: GrapesEditor) => void;
}
```

## System Prompt

AI otrzymuje szczegółowy system prompt definiujący:

1. **Rolę:** Asystent page-buildera "Shopable AI"
2. **Zadania:**

   - Generowanie nowego HTML na podstawie opisu
   - Modyfikowanie istniejącego HTML
   - Odpowiadanie na pytania

3. **Format odpowiedzi:** JSON z polami:

   - `message`: Tekstowa odpowiedź
   - `html`: Pełny HTML (opcjonalnie)
   - `action`: Typ akcji

4. **Zasady HTML:**
   - Używanie inline CSS (`style="..."`)
   - Responsywny design z media queries
   - Kompatybilność z GrapesJS
   - Style w tagu `<style>` na początku HTML

## Format HTML

AI generuje HTML w następującym formacie:

```html
<style>
  /* CSS styles */
  @media (max-width: 768px) {
    ...;
  }
</style>
<div style="...">
  <!-- Content -->
</div>
```

GrapesJS automatycznie parsuje ten format i wyodrębnia style do osobnej sekcji.

## Przykłady użycia

### Generowanie nowej strony

**Użytkownik:** "Stwórz landing page dla sklepu z elektroniką"

**AI Response:**

```json
{
  "message": "Stworzyłem landing page dla sklepu z elektroniką z sekcjami hero, produkty i kontakt.",
  "html": "<style>...</style><div>...</div>",
  "action": "generate"
}
```

### Modyfikacja istniejącej strony

**Użytkownik:** "Zmień kolor tła na niebieski"

**AI Response:**

```json
{
  "message": "Zmieniłem kolor tła na niebieski (#3b82f6).",
  "html": "<style>body { background: #3b82f6; }</style>...",
  "action": "modify"
}
```

### Pytanie bez zmian

**Użytkownik:** "Jakie kolory są użyte na stronie?"

**AI Response:**

```json
{
  "message": "Na stronie użyto następujących kolorów: #ffffff (biały), #1f2937 (szary), #3b82f6 (niebieski).",
  "action": "none"
}
```

## Obsługa błędów

Hook `useAIChat` automatycznie obsługuje błędy:

- **Brak klucza API:** Zwraca błąd 500 z komunikatem
- **Błąd OpenRouter API:** Loguje błąd i wyświetla komunikat użytkownikowi
- **Nieprawidłowy JSON:** Traktuje odpowiedź jako zwykłą wiadomość tekstową
- **Błąd sieci:** Wyświetla komunikat o błędzie komunikacji

## Optymalizacja

### Ograniczenie tokenów

- `max_tokens: 16000` - wystarczające dla większości stron
- `temperature: 0.7` - balans między kreatywnością a spójnością

### Cache konwersacji

Historia konwersacji jest przekazywana do API, co pozwala AI na:

- Kontekstowe zrozumienie poprzednich zmian
- Spójność w modyfikacjach
- Lepsze zrozumienie intencji użytkownika

## Rozszerzenia

### Dodanie nowych modeli

W `app/api/ai/chat/route.ts` zmień:

```typescript
const MODEL = "anthropic/claude-3.5-sonnet";
```

Dostępne modele:

- `anthropic/claude-3.5-sonnet` (domyślny)
- `openai/gpt-4-turbo`
- `google/gemini-pro-1.5`

### Customizacja system promptu

Edytuj `SYSTEM_PROMPT` w `app/api/ai/chat/route.ts` aby dostosować zachowanie AI.

## Troubleshooting

### AI nie zwraca HTML

**Problem:** AI zwraca tylko tekstową odpowiedź bez HTML.

**Rozwiązanie:** Sprawdź system prompt - upewnij się, że AI rozumie format JSON.

### HTML nie jest aplikowany

**Problem:** AI zwraca HTML, ale edytor się nie aktualizuje.

**Rozwiązanie:**

1. Sprawdź czy `editorRef.current` nie jest null
2. Sprawdź format HTML - musi być kompatybilny z GrapesJS
3. Sprawdź konsolę przeglądarki pod kątem błędów

### Błąd "Brak klucza API"

**Problem:** Aplikacja zwraca błąd o braku klucza API.

**Rozwiązanie:**

1. Sprawdź czy `.env.local` istnieje
2. Sprawdź czy `OPENROUTER_API_KEY` jest ustawione
3. Zrestartuj serwer deweloperski (`yarn dev`)

## Bezpieczeństwo

- Klucz API jest przechowywany tylko po stronie serwera (`.env.local`)
- Klucz nie jest eksponowany w kodzie klienckim
- Wszystkie requesty do OpenRouter przechodzą przez API route Next.js

## Licencja

Ten system wykorzystuje OpenRouter API, które wymaga aktywnego konta i opłat za użycie zgodnie z cennikiem OpenRouter.

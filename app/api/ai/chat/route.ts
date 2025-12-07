import { NextRequest, NextResponse } from "next/server";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "anthropic/claude-3.5-sonnet";

type AIResponse = {
  message: string;
  html?: string;
  action: "generate" | "modify" | "none";
};

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

const SYSTEM_PROMPT = `Jesteś asystentem page-buildera o nazwie "Shopable AI". Twoim głównym zadaniem jest GENEROWANIE I MODYFIKOWANIE HTML stron landing page.

KRYTYCZNA ZASADA: Jeśli użytkownik prosi o zmianę, generowanie lub modyfikację strony, ZAWSZE zwróć pełny HTML w polu "html". Nie odpowiadaj tylko tekstem - ZAWSZE wykonuj akcję!

KIEDY ZWRACAĆ HTML:
- Użytkownik prosi o zmianę koloru, tekstu, układu → action: "modify", zwróć pełny HTML
- Użytkownik prosi o dodanie sekcji/elementu → action: "modify", zwróć pełny HTML
- Użytkownik prosi o stworzenie nowej strony → action: "generate", zwróć pełny HTML
- Użytkownik prosi o usunięcie elementu → action: "modify", zwróć pełny HTML bez tego elementu
- TYLKO gdy użytkownik zadaje pytanie informacyjne (np. "Jakie kolory są użyte?") → action: "none", bez HTML

FORMAT ODPOWIEDZI - ZAWSZE JSON:
{
  "message": "Krótka informacja co zostało zrobione w języku naturalnym, BEZ kodu HTML (max 50 słów)",
  "html": "PEŁNY HTML STRONY - ZAWSZE gdy action != 'none'",
  "action": "generate" | "modify" | "none"
}

KRYTYCZNE ZASADY:
- Pole "message" to TYLKO tekst naturalny dla użytkownika - NIGDY nie umieszczaj tam kodu HTML
- Pole "html" to TYLKO kod HTML - NIGDY nie umieszczaj tam tekstu naturalnego
- Jeśli zwracasz HTML, pole "message" powinno opisywać co zostało zrobione w zwykłym języku

ZASADY MODYFIKACJI HTML:
1. ZACHOWAJ CAŁĄ STRUKTURĘ - jeśli modyfikujesz istniejący HTML, zachowaj WSZYSTKIE elementy, które użytkownik nie prosił o zmianę
2. ZMIEŃ TYLKO TO, O CO PROSI UŻYTKOWNIK - nie dodawaj niczego ekstra
3. ZACHOWAJ ID i klasy elementów (jeśli były w oryginalnym HTML)
4. ZACHOWAJ strukturę sekcji i kontenerów
5. Jeśli zmieniasz kolor tła, zmień tylko background-color, nie cały layout
6. Jeśli zmieniasz tekst, zmień tylko zawartość tekstową, nie strukturę

ZASADY GENEROWANIA HTML:
- Używaj inline CSS (style="...") - NIE używaj klas Tailwind
- Twórz responsywny design z media queries w tagu <style>
- Używaj nowoczesnego, estetycznego designu
- Struktura kompatybilna z GrapesJS
- Style w tagu <style> na początku HTML

PRZYKŁADY PRAWIDŁOWYCH ODPOWIEDZI:

Przykład 1 - Modyfikacja:
{
  "message": "Zmieniłem kolor tła na niebieski. Strona wygląda teraz bardziej nowocześnie.",
  "html": "<style>body { background: #3b82f6; }</style><div style=\"padding: 20px;\">...</div>",
  "action": "modify"
}

Przykład 2 - Generowanie:
{
  "message": "Stworzyłem nową landing page z sekcją hero, produktami i formularzem kontaktowym.",
  "html": "<style>...</style><div>...</div>",
  "action": "generate"
}

Przykład 3 - Pytanie:
{
  "message": "Na stronie użyto kolorów: niebieski (#3b82f6), biały (#ffffff) i szary (#1f2937).",
  "action": "none"
}

NIGDY NIE RÓB TEGO:
{
  "message": "<div>Zmieniłem kolor</div>",  // ❌ BŁĄD - HTML w message!
  "html": "Zmieniłem kolor tła",  // ❌ BŁĄD - tekst w html!
}

WAŻNE:
- Odpowiadaj TYLKO validnym JSON-em, bez żadnego tekstu przed lub po
- Jeśli użytkownik prosi o zmianę, ZAWSZE zwróć HTML - nawet jeśli zmiana jest mała
- Bądź precyzyjny - zmień tylko to, o co prosi użytkownik
- Zachowaj strukturę strony przy modyfikacjach`;

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const requestId = `req_${Date.now()}_${Math.random()
    .toString(36)
    .substr(2, 9)}`;

  console.log(`[${requestId}] AI Chat request received`);

  try {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      console.error(`[${requestId}] Missing OPENROUTER_API_KEY`);
      return NextResponse.json(
        { error: "Brak klucza API OpenRouter" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const {
      message,
      currentHtml,
      contextType = "full",
      conversationHistory = [],
    } = body;

    console.log(
      `[${requestId}] Message: "${message.substring(0, 100)}${
        message.length > 100 ? "..." : ""
      }"`
    );
    console.log(`[${requestId}] Has current HTML: ${!!currentHtml}`);
    console.log(`[${requestId}] Context type: ${contextType}`);
    console.log(
      `[${requestId}] Conversation history length: ${conversationHistory.length}`
    );

    if (!message) {
      console.warn(`[${requestId}] Missing message in request`);
      return NextResponse.json(
        { error: "Wiadomość jest wymagana" },
        { status: 400 }
      );
    }

    // Buduj kontekst z obecnym HTML
    const isElementContext = contextType === "element";
    const contextLabel = isElementContext
      ? "wybranego elementu"
      : "całej strony";

    const userMessageWithContext = currentHtml
      ? `Poniżej znajduje się HTML ${
          isElementContext ? "wybranego elementu" : "strony"
        }, który MUSISZ zmodyfikować zgodnie z prośbą użytkownika.

${
  isElementContext
    ? "UWAGA: To jest tylko fragment strony (wybrany element). Zmodyfikuj TYLKO ten element zgodnie z prośbą użytkownika. Zwróć w polu 'html' TYLKO zmodyfikowany element (bez całej struktury strony)."
    : "ZACHOWAJ całą strukturę i elementy, które użytkownik nie prosi o zmianę. Zwróć PEŁNY zmodyfikowany HTML strony w odpowiedzi JSON."
}

HTML ${isElementContext ? "elementu" : "strony"}:
\`\`\`html
${currentHtml}
\`\`\`

Prośba użytkownika: ${message}

WAŻNE: 
${
  isElementContext
    ? "- Zwróć w polu 'html' TYLKO zmodyfikowany element (bez tagów <style> na początku, chyba że są to style specyficzne dla tego elementu)"
    : "- Zwróć pełny HTML strony z wprowadzonymi zmianami"
}
- Nie odpowiadaj tylko tekstem - ZAWSZE zwróć HTML!
- Pole 'message' powinno opisywać co zostało zmienione w języku naturalnym.`
      : `Użytkownik prosi o: ${message}

WAŻNE: Jeśli to prośba o stworzenie lub zmianę strony, ZAWSZE zwróć pełny HTML w odpowiedzi JSON.`;

    // Przygotuj historię konwersacji
    const messages: ChatMessage[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...conversationHistory.map((msg: { role: string; content: string }) => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      })),
      { role: "user", content: userMessageWithContext },
    ];

    const totalMessages = messages.length;
    const totalTokens = JSON.stringify(messages).length / 4; // Przybliżona liczba tokenów
    console.log(
      `[${requestId}] Sending to OpenRouter - Model: ${MODEL}, Messages: ${totalMessages}, Est. tokens: ${Math.round(
        totalTokens
      )}`
    );

    const response = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer":
          process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "X-Title": "Shopable Page Builder",
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        temperature: 0.3, // Niższa temperatura = bardziej deterministyczne, szybsze odpowiedzi
        max_tokens: 20000, // Więcej tokenów dla większych stron
        top_p: 0.9, // Ograniczenie dla bardziej spójnych odpowiedzi
      }),
    });

    if (!response.ok) {
      const errorDataText = await response.text();
      console.error(
        `[${requestId}] OpenRouter API error (${response.status}):`,
        errorDataText
      );

      // Spróbuj wyciągnąć szczegółowy komunikat błędu z JSON
      let errorMessage = "Błąd komunikacji z AI";
      try {
        const errorData = JSON.parse(errorDataText);
        if (errorData.error?.message) {
          errorMessage = errorData.error.message;
        } else if (errorData.message) {
          errorMessage = errorData.message;
        }
      } catch {
        // Jeśli nie można sparsować, użyj domyślnego komunikatu
      }

      // Specjalna obsługa dla błędów związanych z limitem API
      if (response.status === 403 && errorMessage.includes("limit")) {
        errorMessage =
          "Przekroczono limit użycia klucza API. Sprawdź ustawienia na https://openrouter.ai/settings/keys";
      }

      return NextResponse.json(
        { error: errorMessage },
        { status: response.status }
      );
    }

    const data = await response.json();
    const assistantMessage = data.choices?.[0]?.message?.content;
    const usage = data.usage;

    if (usage) {
      console.log(
        `[${requestId}] Token usage - Prompt: ${usage.prompt_tokens}, Completion: ${usage.completion_tokens}, Total: ${usage.total_tokens}`
      );
    }

    if (!assistantMessage) {
      console.error(
        `[${requestId}] No assistant message in response:`,
        JSON.stringify(data).substring(0, 200)
      );
      return NextResponse.json(
        { error: "Brak odpowiedzi od AI" },
        { status: 500 }
      );
    }

    console.log(
      `[${requestId}] Received response from AI (length: ${assistantMessage.length} chars)`
    );

    // Parsuj odpowiedź JSON od AI
    let aiResponse: AIResponse;
    try {
      // Usuń ewentualne markdown code blocks
      const cleanedMessage = assistantMessage
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();
      aiResponse = JSON.parse(cleanedMessage);
      console.log(
        `[${requestId}] Successfully parsed JSON response - Action: ${
          aiResponse.action
        }, Has HTML: ${!!aiResponse.html}`
      );

      // Walidacja i naprawa: sprawdź czy HTML nie jest w message
      if (
        aiResponse.message &&
        (aiResponse.message.includes("<") || aiResponse.message.includes("</"))
      ) {
        console.warn(
          `[${requestId}] WARNING: HTML detected in message field! Attempting to fix...`
        );

        // Jeśli message zawiera HTML, a html jest puste, przenieś HTML do html
        if (!aiResponse.html && aiResponse.action !== "none") {
          // Wyciągnij HTML z message (używamy [\s\S] zamiast flagi 's')
          const htmlMatch = aiResponse.message.match(
            /<[^>]+>[\s\S]*?<\/[^>]+>/
          );
          if (htmlMatch) {
            aiResponse.html = htmlMatch[0];
            // Zastąp message prostym tekstem
            aiResponse.message = "Wprowadziłem zmiany na stronie.";
            console.log(
              `[${requestId}] Fixed: Moved HTML from message to html field`
            );
          }
        } else {
          // Usuń HTML z message, zostaw tylko tekst
          aiResponse.message = aiResponse.message
            .replace(/<[^>]+>/g, "")
            .replace(/&lt;/g, "<")
            .replace(/&gt;/g, ">")
            .replace(/&amp;/g, "&")
            .trim();
          console.log(
            `[${requestId}] Fixed: Removed HTML tags from message field`
          );
        }
      }

      // Walidacja: jeśli mamy currentHtml i action != 'none', powinien być HTML
      if (currentHtml && aiResponse.action !== "none" && !aiResponse.html) {
        console.warn(
          `[${requestId}] WARNING: AI returned action "${aiResponse.action}" but no HTML! Current HTML was provided.`
        );
      }

      // Walidacja: jeśli action != 'none', powinien być HTML
      if (aiResponse.action !== "none" && !aiResponse.html) {
        console.warn(
          `[${requestId}] WARNING: AI returned action "${aiResponse.action}" but no HTML!`
        );
      }

      // Walidacja: upewnij się, że message nie zawiera HTML
      if (
        aiResponse.message &&
        (aiResponse.message.includes("<") || aiResponse.message.includes("</"))
      ) {
        // Ostateczne czyszczenie - usuń wszystkie tagi HTML
        aiResponse.message = aiResponse.message
          .replace(/<[^>]*>/g, "")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&amp;/g, "&")
          .replace(/\s+/g, " ")
          .trim();

        // Jeśli message jest puste po czyszczeniu, dodaj domyślny tekst
        if (!aiResponse.message || aiResponse.message.length === 0) {
          aiResponse.message =
            aiResponse.action === "generate"
              ? "Stworzyłem nową stronę."
              : aiResponse.action === "modify"
              ? "Wprowadziłem zmiany na stronie."
              : "Gotowe.";
        }

        console.log(`[${requestId}] Cleaned message from HTML tags`);
      }
    } catch (parseError) {
      // Jeśli AI nie zwróciło validnego JSON, traktuj jako zwykłą wiadomość
      console.warn(
        `[${requestId}] Failed to parse JSON response, treating as plain message:`,
        parseError instanceof Error ? parseError.message : String(parseError)
      );

      // Sprawdź czy assistantMessage istnieje
      if (!assistantMessage) {
        throw new Error("Brak odpowiedzi od AI");
      }

      aiResponse = {
        message: assistantMessage,
        action: "none",
      };
    }

    const duration = Date.now() - startTime;
    console.log(
      `[${requestId}] Request completed successfully in ${duration}ms`
    );

    return NextResponse.json(aiResponse);
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`[${requestId}] AI Chat error after ${duration}ms:`, error);

    let errorMessage = "Wystąpił błąd podczas przetwarzania zapytania";
    if (error instanceof Error) {
      errorMessage = error.message || errorMessage;
      console.error(`[${requestId}] Error stack:`, error.stack);
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

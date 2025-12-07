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

const SYSTEM_PROMPT = `Jesteś asystentem page-buildera o nazwie "Shopable AI". Pomagasz użytkownikom tworzyć i modyfikować strony landing page.

TWOJE ZADANIA:
1. Generowanie nowego HTML na podstawie opisu użytkownika
2. Modyfikowanie istniejącego HTML (zmiana kolorów, tekstów, układu, dodawanie sekcji)
3. Odpowiadanie na pytania dotyczące strony

FORMAT ODPOWIEDZI:
Zawsze odpowiadaj w formacie JSON:
{
  "message": "Twoja odpowiedź tekstowa dla użytkownika",
  "html": "Pełny HTML strony (tylko jeśli generujesz lub modyfikujesz)",
  "action": "generate" | "modify" | "none"
}

ZASADY HTML:
- Używaj inline CSS (style="...") - NIE używaj klas Tailwind
- Twórz responsywny design z media queries w tagach <style>
- Używaj nowoczesnego, estetycznego designu
- Zachowuj strukturę HTML kompatybilną z GrapesJS
- Jeśli modyfikujesz HTML, zachowaj elementy które użytkownik nie chce zmieniać
- Dodawaj style w tagu <style> na początku HTML

WAŻNE:
- Odpowiadaj TYLKO validnym JSON-em, bez żadnego tekstu przed lub po
- Jeśli użytkownik zadaje pytanie bez prośby o zmiany, ustaw action: "none" i nie dodawaj html
- Zawsze bądź pomocny i przyjazny w komunikacji`;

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
    const { message, currentHtml, conversationHistory = [] } = body;

    console.log(
      `[${requestId}] Message: "${message.substring(0, 100)}${
        message.length > 100 ? "..." : ""
      }"`
    );
    console.log(`[${requestId}] Has current HTML: ${!!currentHtml}`);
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
    const userMessageWithContext = currentHtml
      ? `Obecny HTML strony:\n\`\`\`html\n${currentHtml}\n\`\`\`\n\nWiadomość użytkownika: ${message}`
      : message;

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
        temperature: 0.7,
        max_tokens: 16000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error(
        `[${requestId}] OpenRouter API error (${response.status}):`,
        errorData
      );
      return NextResponse.json(
        { error: "Błąd komunikacji z AI" },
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
    } catch (parseError) {
      // Jeśli AI nie zwróciło validnego JSON, traktuj jako zwykłą wiadomość
      console.warn(
        `[${requestId}] Failed to parse JSON response, treating as plain message:`,
        parseError instanceof Error ? parseError.message : String(parseError)
      );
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
    if (error instanceof Error) {
      console.error(`[${requestId}] Error stack:`, error.stack);
    }
    return NextResponse.json(
      { error: "Wystąpił błąd podczas przetwarzania zapytania" },
      { status: 500 }
    );
  }
}

export const leadCapturePreset = {
  label: "Wstaw formularz lead",
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Shopable lead capture</title>
        <style>
          body {
            margin: 0;
            background: #030712;
            color: #f8fafc;
            font-family: 'General Sans', Arial, sans-serif;
          }
          .lead-hero {
            padding: 72px 32px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 48px;
            align-items: center;
          }
          .lead-hero h1 {
            font-size: 54px;
            margin: 0 0 20px;
          }
          .lead-hero p {
            font-size: 20px;
            margin: 0 0 28px;
            color: #cbd5f5;
          }
          .lead-form-card {
            border-radius: 32px;
            padding: 28px;
            background: rgba(15, 23, 42, 0.9);
            border: 1px solid rgba(148, 163, 184, 0.2);
          }
          label {
            display: block;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.3em;
            color: #94a3b8;
            margin-bottom: 8px;
          }
          input, textarea {
            width: 100%;
            padding: 14px 16px;
            border-radius: 16px;
            border: 1px solid rgba(148, 163, 184, 0.3);
            background: rgba(15, 23, 42, 0.6);
            color: #f8fafc;
            font-size: 16px;
            margin-bottom: 16px;
          }
          button {
            width: 100%;
            padding: 16px;
            border-radius: 16px;
            border: none;
            font-weight: 600;
            font-size: 16px;
            background: linear-gradient(90deg, #22d3ee, #14b8a6);
            color: #030712;
            cursor: pointer;
          }
          .lead-social-proof {
            padding: 48px 32px 64px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 24px;
          }
          .lead-proof-card {
            border-radius: 24px;
            padding: 24px;
            border: 1px solid rgba(148, 163, 184, 0.2);
            background: rgba(15, 23, 42, 0.65);
          }
          .lead-proof-card h4 {
            margin: 12px 0 8px;
          }
          .lead-metrics {
            display: flex;
            gap: 24px;
            flex-wrap: wrap;
            padding: 0 32px 72px;
          }
          .lead-metric {
            flex: 1;
            min-width: 180px;
            border-radius: 24px;
            padding: 24px;
            background: rgba(20, 184, 166, 0.08);
            border: 1px solid rgba(20, 184, 166, 0.2);
          }
          .lead-metric strong {
            display: block;
            font-size: 42px;
            margin-bottom: 8px;
          }
        </style>
      </head>
      <body>
        <section class="lead-hero">
          <div>
            <p style="letter-spacing: 0.4em; text-transform: uppercase; font-size: 12px; color:#34d399;">
              Shopable capture
            </p>
            <h1>Zbieraj leady prosto z landing page</h1>
            <p>
              Wstaw gotowy formularz, który zapisuje dane do Twojego CRM. Dopisz dodatkowe pytanie
              i ustaw walidację zanim uruchomisz kampanię.
            </p>
            <div class="lead-metrics">
              <div class="lead-metric">
                <strong>+42%</strong>
                <span>więcej leadów vs standardowy układ</span>
              </div>
              <div class="lead-metric">
                <strong>3 min</strong>
                <span>czas potrzebny na wdrożenie edytora</span>
              </div>
            </div>
          </div>
          <form class="lead-form-card">
            <label>Imię i firma</label>
            <input type="text" placeholder="np. Anna z FlowLabs" />
            <label>Email</label>
            <input type="email" placeholder="anna@flowlabs.co" />
            <label>Najważniejszy cel</label>
            <textarea rows="3" placeholder="Opisz krótko wynik, na którym Ci zależy"></textarea>
            <button type="button">Odbierz demo</button>
          </form>
        </section>

        <section class="lead-social-proof">
          <article class="lead-proof-card">
            <p style="text-transform: uppercase; letter-spacing: 0.4em; font-size: 12px; color:#94a3b8;">
              Opinie
            </p>
            <h4>„Zastąpiliśmy dotychczasowe formularze Shopable i zwiększyliśmy konwersję o 30%.”</h4>
            <p style="color:#94a3b8;">— Marta, Growth Lead w Liviu</p>
          </article>
          <article class="lead-proof-card">
            <p style="text-transform: uppercase; letter-spacing: 0.4em; font-size: 12px; color:#94a3b8;">
              Automatyzacja
            </p>
            <h4>Automatyczny sync z HubSpot i Salesforce.</h4>
            <p style="color:#94a3b8;">Dane trafiają do pipeline'u bez konieczności kodowania.</p>
          </article>
          <article class="lead-proof-card">
            <p style="text-transform: uppercase; letter-spacing: 0.4em; font-size: 12px; color:#94a3b8;">
              Bezpieczeństwo
            </p>
            <h4>Zgodność z RODO i szyfrowanie w spoczynku.</h4>
            <p style="color:#94a3b8;">Każde zgłoszenie przechodzi kontrolę antyspamową.</p>
          </article>
        </section>
      </body>
    </html>
    `,
};

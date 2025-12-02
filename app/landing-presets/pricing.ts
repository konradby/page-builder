export const pricingPreset = {
  label: "Dodaj sekcję pricing",
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Shopable pricing</title>
        <style>
          body {
            margin: 0;
            background: #020617;
            color: #e2e8f0;
            font-family: 'Space Grotesk', Arial, sans-serif;
          }
          .hero {
            padding: 72px 32px;
            text-align: center;
            background: radial-gradient(circle at top, #34d399 0%, #0f172a 60%);
          }
          .hero h1 {
            font-size: 52px;
            margin-bottom: 18px;
            letter-spacing: -1px;
          }
          .hero p {
            font-size: 18px;
            max-width: 620px;
            margin: 0 auto 36px;
            color: #cbd5f5;
          }
          .hero-actions {
            display: flex;
            justify-content: center;
            gap: 12px;
            flex-wrap: wrap;
          }
          .hero a {
            display: inline-block;
            padding: 14px 32px;
            border-radius: 999px;
            text-decoration: none;
            font-weight: 600;
          }
          .hero a.primary {
            background: #f8fafc;
            color: #020617;
          }
          .hero a.secondary {
            border: 1px solid rgba(248, 250, 252, 0.3);
            color: #f8fafc;
          }
          .pricing {
            padding: 64px 32px 80px;
            background: #010512;
          }
          .pricing-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 24px;
          }
          .pricing-card {
            border: 1px solid rgba(248, 250, 252, 0.08);
            border-radius: 28px;
            padding: 28px;
            background: rgba(15, 23, 42, 0.8);
          }
          .pricing-card h3 {
            margin: 0 0 12px;
          }
          .price {
            font-size: 36px;
            margin: 16px 0;
          }
          ul {
            list-style: none;
            padding: 0;
            margin: 0 0 20px;
          }
          li {
            margin-bottom: 8px;
            color: #94a3b8;
          }
          .features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 24px;
            padding: 0 32px 72px;
            background: #020617;
          }
          .feature-card {
            border: 1px solid rgba(248, 250, 252, 0.08);
            border-radius: 24px;
            padding: 24px;
            background: rgba(15, 23, 42, 0.65);
          }
        </style>
      </head>
      <body>
        <section class="hero">
          <p style="letter-spacing: 0.4em; text-transform: uppercase; font-size: 12px;">
            Shopable builder
          </p>
          <h1>Zbuduj landing page i ofertę pricingową w jednym miejscu</h1>
          <p>
            Gotowe warianty sekcji, które możesz miksować w edytorze. Zacznij od hero, a potem
            aktywuj sekcję planów cenowych, by użytkownik od razu wiedział, co wybrać.
          </p>
          <div class="hero-actions">
            <a href="#" class="primary">Rozpocznij darmowy okres</a>
            <a href="#" class="secondary">Zobacz bibliotekę layoutów</a>
          </div>
        </section>

        <section class="pricing">
          <div class="pricing-grid">
            <article class="pricing-card">
              <p style="text-transform: uppercase; letter-spacing: 0.4em; font-size: 12px; color: #94a3b8;">
                Starter
              </p>
              <h3>Solidny start</h3>
              <p class="price">29 zł<span style="font-size:16px; color:#94a3b8;">/msc</span></p>
              <ul>
                <li>2 projekty landing page</li>
                <li>Eksport HTML / React</li>
                <li>Podstawowe blokowanie sekcji</li>
              </ul>
              <a href="#" class="primary" style="background:#34d399;color:#020617;">Wybierz plan</a>
            </article>

            <article class="pricing-card" style="border-color:#34d399;">
              <p style="text-transform: uppercase; letter-spacing: 0.4em; font-size: 12px; color: #34d399;">
                Scale
              </p>
              <h3>Zespołowy flow</h3>
              <p class="price">79 zł<span style="font-size:16px; color:#94a3b8;">/msc</span></p>
              <ul>
                <li>Nieograniczone projekty</li>
                <li>Automatyczne warianty AI</li>
                <li>Integracje z CRM i CMS</li>
              </ul>
              <a href="#" class="primary" style="background:#34d399;color:#020617;">Aktywuj Scale</a>
            </article>

            <article class="pricing-card">
              <p style="text-transform: uppercase; letter-spacing: 0.4em; font-size: 12px; color: #94a3b8;">
                Enterprise
              </p>
              <h3>Pełna customizacja</h3>
              <p class="price">Zapytaj</p>
              <ul>
                <li>Dedykowane moduły</li>
                <li>Wsparcie migration</li>
                <li>SLA i szkolenia</li>
              </ul>
              <a href="#" class="secondary">Kontakt</a>
            </article>
          </div>
        </section>

        <section class="features">
          <div class="feature-card">
            <h3>Personalizacja</h3>
            <p>Ułóż warianty treści według segmentu i testuj je w jednym flow projektowym.</p>
          </div>
          <div class="feature-card">
            <h3>Analiza</h3>
            <p>Porównuj wyniki konwersji sekcji pricing z włączonym trackowaniem zdarzeń.</p>
          </div>
          <div class="feature-card">
            <h3>Integracje</h3>
            <p>Synchronizuj komponenty z CMS-em i generuj strony jednym kliknięciem.</p>
          </div>
        </section>
      </body>
    </html>
    `,
};

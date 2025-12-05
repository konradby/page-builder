export const vibrantHeroPreset = {
  label: "Zmień kolory hero",
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Shopable gradient hero</title>
        <style>
          body {
            margin: 0;
            background: #050315;
            color: #f1f5f9;
            font-family: 'Inter', Arial, sans-serif;
          }
          .vib-hero {
            padding: 96px 32px 80px;
            text-align: left;
            background: linear-gradient(135deg, #ff80b5 0%, #9089fc 35%, #34d399 100%);
            color: #050315;
          }
          .vib-hero h1 {
            font-size: 64px;
            max-width: 720px;
            margin: 0 0 24px;
            line-height: 1.05;
          }
          .vib-hero p {
            font-size: 20px;
            max-width: 540px;
            margin: 0 0 32px;
            color: rgba(5, 3, 21, 0.75);
          }
          .vib-hero-cta {
            display: flex;
            gap: 16px;
            flex-wrap: wrap;
          }
          .vib-hero-cta a {
            padding: 16px 32px;
            border-radius: 18px;
            text-decoration: none;
            font-weight: 600;
            font-size: 16px;
          }
          .vib-hero-cta a.vib-primary {
            background: #050315;
            color: #f1f5f9;
          }
          .vib-hero-cta a.vib-secondary {
            border: 2px solid rgba(5, 3, 21, 0.3);
            color: #050315;
          }
          .vib-sections {
            padding: 72px 32px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 28px;
          }
          .vib-section-card {
            border-radius: 24px;
            padding: 28px;
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid rgba(241, 245, 249, 0.08);
          }
          .vib-section-card h3 {
            margin: 0 0 12px;
          }
          .vib-section-card p {
            margin: 0;
            color: #cbd5f5;
            line-height: 1.5;
          }
          .vib-insight {
            grid-column: span 2;
            background: rgba(52, 211, 153, 0.08);
            border-color: rgba(52, 211, 153, 0.2);
            color: #a7f3d0;
          }
          @media (max-width: 720px) {
            .vib-insight {
              grid-column: span 1;
            }
          }
        </style>
      </head>
      <body>
        <section class="vib-hero">
          <p style="letter-spacing: 0.4em; text-transform: uppercase; font-size: 12px;">
            Shopable palette
          </p>
          <h1>Hero, które przyciąga wzrok intensywnym gradientem</h1>
          <p>
            Wybierz wariant kolorystyczny, który bardziej pasuje do Twojej marki. Ta kompozycja
            skupia uwagę na treści i natychmiast kieruje do CTA.
          </p>
          <div class="vib-hero-cta">
            <a href="#" class="vib-primary">Aktywuj gradient hero</a>
            <a href="#" class="vib-secondary">Podgląd na żywo</a>
          </div>
        </section>

        <section class="vib-sections">
          <article class="vib-section-card vib-insight">
            <p style="text-transform: uppercase; letter-spacing: 0.4em; font-size: 12px;">Insight</p>
            <h3>90% userów angażuje się w pierwszych 3 sekundach</h3>
            <p>Zmieniony kolor hero poprawia wskaźnik scroll depth i CTR na CTA nawet o 18%.</p>
          </article>
          <article class="vib-section-card">
            <p style="text-transform: uppercase; letter-spacing: 0.4em; font-size: 12px;">Sekcja</p>
            <h3>Storytelling</h3>
            <p>Dopisz 3 zdania narracji, które podkreślają różnicę między kolorami produktowymi.</p>
          </article>
          <article class="vib-section-card">
            <p style="text-transform: uppercase; letter-spacing: 0.4em; font-size: 12px;">Sekcja</p>
            <h3>CTA duo</h3>
            <p>Dodaj podwójne CTA z różnym kontrastem, aby użytkownik miał wybór ścieżki.</p>
          </article>
        </section>
      </body>
    </html>
    `,
};

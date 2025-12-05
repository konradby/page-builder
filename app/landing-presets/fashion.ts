export const fashionPreset = {
  label: "Szablon fashion",
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Fashion Collection</title>
        <style>
          body {
            margin: 0;
            background: #0a0a0a;
            color: #f5f5f5;
            font-family: 'Playfair Display', 'Georgia', serif;
          }
          .fashion-topbar {
            background: #0a0a0a;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            padding: 24px 32px;
            position: sticky;
            top: 0;
            z-index: 100;
          }
          .fashion-topbar-container {
            max-width: 1400px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .fashion-logo {
            font-size: 28px;
            font-weight: 300;
            color: #f5f5f5;
            letter-spacing: 4px;
            text-decoration: none;
            text-transform: uppercase;
          }
          .fashion-nav {
            display: flex;
            gap: 48px;
            align-items: center;
          }
          .fashion-nav a {
            color: #d4d4d4;
            text-decoration: none;
            font-size: 13px;
            letter-spacing: 2px;
            text-transform: uppercase;
            transition: color 0.3s;
            font-weight: 300;
          }
          .fashion-nav a:hover {
            color: #f5f5f5;
          }
          .fashion-hero {
            padding: 120px 32px;
            text-align: center;
            background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%);
            position: relative;
            overflow: hidden;
          }
          .fashion-hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: radial-gradient(circle at 30% 50%, rgba(255, 182, 193, 0.1) 0%, transparent 50%);
          }
          .fashion-hero-content {
            position: relative;
            z-index: 1;
          }
          .fashion-hero h1 {
            font-size: 72px;
            margin: 0 0 24px;
            letter-spacing: 4px;
            font-weight: 300;
            text-transform: uppercase;
          }
          .fashion-hero p {
            font-size: 20px;
            max-width: 600px;
            margin: 0 auto 40px;
            color: #d4d4d4;
            font-style: italic;
            letter-spacing: 1px;
          }
          .fashion-hero-cta {
            display: flex;
            justify-content: center;
            gap: 16px;
            flex-wrap: wrap;
          }
          .fashion-hero-cta a {
            padding: 16px 40px;
            border-radius: 0;
            text-decoration: none;
            font-weight: 500;
            letter-spacing: 2px;
            text-transform: uppercase;
            font-size: 14px;
            transition: all 0.3s;
          }
          .fashion-hero-cta a.fashion-primary {
            background: #f5f5f5;
            color: #0a0a0a;
            border: 2px solid #f5f5f5;
          }
          .fashion-hero-cta a.fashion-primary:hover {
            background: transparent;
            color: #f5f5f5;
          }
          .fashion-hero-cta a.fashion-secondary {
            border: 2px solid #f5f5f5;
            color: #f5f5f5;
            background: transparent;
          }
          .fashion-hero-cta a.fashion-secondary:hover {
            background: #f5f5f5;
            color: #0a0a0a;
          }
          .fashion-collection {
            padding: 80px 32px;
            background: #0a0a0a;
          }
          .fashion-collection-header {
            text-align: center;
            margin-bottom: 60px;
          }
          .fashion-collection-header h2 {
            font-size: 48px;
            margin: 0 0 16px;
            letter-spacing: 3px;
            font-weight: 300;
            text-transform: uppercase;
          }
          .fashion-collection-header p {
            font-size: 18px;
            color: #a3a3a3;
            font-style: italic;
            letter-spacing: 1px;
          }
          .fashion-collection-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 32px;
            max-width: 1400px;
            margin: 0 auto;
          }
          .fashion-collection-item {
            position: relative;
            overflow: hidden;
            background: #1a1a1a;
            aspect-ratio: 3/4;
            cursor: pointer;
            transition: transform 0.3s;
          }
          .fashion-collection-item:hover {
            transform: translateY(-8px);
          }
          .fashion-collection-item-image {
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 48px;
            color: #404040;
          }
          .fashion-collection-item-overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            background: linear-gradient(to top, rgba(10, 10, 10, 0.95) 0%, transparent 100%);
            padding: 24px;
            transform: translateY(100%);
            transition: transform 0.3s;
          }
          .fashion-collection-item:hover .fashion-collection-item-overlay {
            transform: translateY(0);
          }
          .fashion-collection-item h3 {
            font-size: 20px;
            margin: 0 0 8px;
            letter-spacing: 1px;
            text-transform: uppercase;
          }
          .fashion-collection-item p {
            font-size: 16px;
            color: #a3a3a3;
            margin: 0;
          }
          .fashion-features {
            padding: 80px 32px;
            background: #1a1a1a;
          }
          .fashion-features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 48px;
            max-width: 1200px;
            margin: 0 auto;
          }
          .fashion-feature-item {
            text-align: center;
          }
          .fashion-feature-icon {
            font-size: 48px;
            margin-bottom: 24px;
            color: #f5f5f5;
          }
          .fashion-feature-item h3 {
            font-size: 20px;
            margin: 0 0 12px;
            letter-spacing: 1px;
            text-transform: uppercase;
            font-weight: 400;
          }
          .fashion-feature-item p {
            font-size: 16px;
            color: #a3a3a3;
            line-height: 1.6;
            margin: 0;
          }
          .fashion-cta-section {
            padding: 100px 32px;
            text-align: center;
            background: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%);
          }
          .fashion-cta-section h2 {
            font-size: 56px;
            margin: 0 0 24px;
            letter-spacing: 3px;
            font-weight: 300;
            text-transform: uppercase;
          }
          .fashion-cta-section p {
            font-size: 20px;
            color: #a3a3a3;
            max-width: 600px;
            margin: 0 auto 40px;
            font-style: italic;
          }
          .fashion-cta-section a {
            display: inline-block;
            padding: 18px 48px;
            background: #f5f5f5;
            color: #0a0a0a;
            text-decoration: none;
            font-weight: 500;
            letter-spacing: 2px;
            text-transform: uppercase;
            font-size: 14px;
            border: 2px solid #f5f5f5;
            transition: all 0.3s;
          }
          .fashion-cta-section a:hover {
            background: transparent;
            color: #f5f5f5;
          }
          .fashion-footer {
            background: #0a0a0a;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            padding: 80px 32px 40px;
          }
          .fashion-footer-container {
            max-width: 1400px;
            margin: 0 auto;
          }
          .fashion-footer-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 60px;
            margin-bottom: 60px;
          }
          .fashion-footer-section h3 {
            font-size: 16px;
            margin: 0 0 24px;
            color: #f5f5f5;
            font-weight: 300;
            letter-spacing: 3px;
            text-transform: uppercase;
          }
          .fashion-footer-section p,
          .fashion-footer-section a {
            font-size: 14px;
            color: #8a8a8a;
            line-height: 1.8;
            text-decoration: none;
            display: block;
            margin-bottom: 12px;
            font-weight: 300;
            letter-spacing: 1px;
          }
          .fashion-footer-section a:hover {
            color: #f5f5f5;
          }
          .fashion-footer-bottom {
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            padding-top: 40px;
            text-align: center;
            font-size: 13px;
            color: #6a6a6a;
            font-weight: 300;
            letter-spacing: 1px;
          }
          @media (max-width: 768px) {
            .fashion-hero h1 {
              font-size: 48px;
            }
            .fashion-collection-header h2 {
              font-size: 36px;
            }
            .fashion-cta-section h2 {
              font-size: 40px;
            }
          }
        </style>
      </head>
      <body>
        <header class="fashion-topbar">
          <div class="fashion-topbar-container">
            <a href="#" class="fashion-logo">Fashion</a>
            <nav class="fashion-nav">
              <a href="#">Kolekcje</a>
              <a href="#">O nas</a>
              <a href="#">Kontakt</a>
              <a href="#">Koszyk</a>
            </nav>
          </div>
        </header>

        <section class="fashion-hero">
          <div class="fashion-hero-content">
            <p style="letter-spacing: 0.4em; text-transform: uppercase; font-size: 12px; color: #a3a3a3; margin-bottom: 16px;">
              Nowa Kolekcja
            </p>
            <h1>Elegancja w każdym detalu</h1>
            <p>
              Odkryj naszą najnowszą kolekcję, gdzie klasyka spotyka się z nowoczesnością. 
              Stwórz swój unikalny styl z naszymi ekskluzywnymi projektami.
            </p>
            <div class="fashion-hero-cta">
              <a href="#" class="fashion-primary">Przeglądaj kolekcję</a>
              <a href="#" class="fashion-secondary">O nas</a>
            </div>
          </div>
        </section>

        <section class="fashion-collection">
          <div class="fashion-collection-header">
            <h2>Nasze Kolekcje</h2>
            <p>Wybierz styl, który najlepiej Cię definiuje</p>
          </div>
          <div class="fashion-collection-grid">
            <article class="fashion-collection-item">
              <div class="fashion-collection-item-image">👗</div>
              <div class="fashion-collection-item-overlay">
                <h3>Kolekcja Wiosenna</h3>
                <p>Świeże kolory i lekkie materiały</p>
              </div>
            </article>
            <article class="fashion-collection-item">
              <div class="fashion-collection-item-image">👔</div>
              <div class="fashion-collection-item-overlay">
                <h3>Elegancja Biznesowa</h3>
                <p>Klasyczne fasony dla profesjonalistów</p>
              </div>
            </article>
            <article class="fashion-collection-item">
              <div class="fashion-collection-item-image">👠</div>
              <div class="fashion-collection-item-overlay">
                <h3>Akcesoria Premium</h3>
                <p>Dopełnij swój look wyjątkowymi dodatkami</p>
              </div>
            </article>
            <article class="fashion-collection-item">
              <div class="fashion-collection-item-image">🧥</div>
              <div class="fashion-collection-item-overlay">
                <h3>Kolekcja Zimowa</h3>
                <p>Ciepło i styl w jednym</p>
              </div>
            </article>
          </div>
        </section>

        <section class="fashion-features">
          <div class="fashion-features-grid">
            <div class="fashion-feature-item">
              <div class="fashion-feature-icon">✨</div>
              <h3>Premium Quality</h3>
              <p>Wszystkie nasze produkty są wykonane z najwyższej jakości materiałów, gwarantując trwałość i komfort.</p>
            </div>
            <div class="fashion-feature-item">
              <div class="fashion-feature-icon">🌍</div>
              <h3>Zrównoważona Moda</h3>
              <p>Dbamy o środowisko, oferując ekologiczne rozwiązania w każdej kolekcji.</p>
            </div>
            <div class="fashion-feature-item">
              <div class="fashion-feature-icon">🚚</div>
              <h3>Darmowa Dostawa</h3>
              <p>Bezpłatna dostawa przy zamówieniach powyżej 500 zł. Szybka realizacja w 24-48h.</p>
            </div>
            <div class="fashion-feature-item">
              <div class="fashion-feature-icon">↩️</div>
              <h3>Łatwe Zwroty</h3>
              <p>Masz 30 dni na zwrot produktu. Proces zwrotu jest prosty i bezproblemowy.</p>
            </div>
          </div>
        </section>

        <section class="fashion-cta-section">
          <h2>Dołącz do nas</h2>
          <p>
            Zapisz się do naszego newslettera i otrzymaj 15% zniżki na pierwsze zamówienie. 
            Bądź na bieżąco z najnowszymi trendami i ekskluzywnymi ofertami.
          </p>
          <a href="#">Zapisz się teraz</a>
        </section>

        <footer class="fashion-footer">
          <div class="fashion-footer-container">
            <div class="fashion-footer-grid">
              <div class="fashion-footer-section">
                <h3>Fashion</h3>
                <p>Elegancja w każdym detalu. Odkryj naszą ekskluzywną kolekcję ubrań i akcesoriów.</p>
              </div>
              <div class="fashion-footer-section">
                <h3>Kolekcje</h3>
                <a href="#">Wiosenna</a>
                <a href="#">Biznesowa</a>
                <a href="#">Zimowa</a>
                <a href="#">Akcesoria</a>
              </div>
              <div class="fashion-footer-section">
                <h3>Informacje</h3>
                <a href="#">O nas</a>
                <a href="#">Kontakt</a>
                <a href="#">Zwroty</a>
                <a href="#">Dostawa</a>
              </div>
              <div class="fashion-footer-section">
                <h3>Kontakt</h3>
                <p>email@fashion.pl</p>
                <p>+48 123 456 789</p>
                <p>ul. Modowa 1<br>00-000 Warszawa</p>
              </div>
            </div>
            <div class="fashion-footer-bottom">
              <p>&copy; 2024 Fashion. Wszystkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  `,
};

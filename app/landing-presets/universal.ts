export const universalPreset = {
  label: "Szablon uniwersalny",
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Uniwersalny Szablon</title>
        <style>
          :root {
            --universal-primary: #0071e3;
            --universal-primary-dark: #0077ed;
            --universal-secondary: #1d1d1f;
            --universal-text-main: #1d1d1f;
            --universal-text-muted: #86868b;
            --universal-bg-light: #fbfbfd;
            --universal-white: #ffffff;
            --universal-black: #000000;
          }

          .universal-body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', system-ui, 'Helvetica Neue', Helvetica, Arial, sans-serif;
            color: var(--universal-text-main);
            line-height: 1.47059;
            letter-spacing: -0.022em;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            background-color: var(--universal-white);
          }

          .universal-container {
            max-width: 980px;
            margin: 0 auto;
            padding: 0 20px;
          }

          .universal-header {
            background: rgba(255, 255, 255, 0.72);
            backdrop-filter: saturate(180%) blur(20px);
            -webkit-backdrop-filter: saturate(180%) blur(20px);
            position: sticky;
            top: 0;
            z-index: 9999;
            height: 48px;
            display: flex;
            align-items: center;
            border-bottom: 1px solid rgba(0,0,0,0.1);
          }

          .universal-nav-wrapper {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            font-size: 12px;
          }

          .universal-logo {
            font-size: 17px;
            font-weight: 600;
            color: var(--universal-text-main);
            text-decoration: none;
            display: flex;
            align-items: center;
            opacity: 0.9;
            transition: opacity 0.3s;
          }

          .universal-logo:hover {
            opacity: 1;
          }

          .universal-nav-links {
            display: flex;
            gap: 40px;
            align-items: center;
            margin: 0 60px;
          }

          .universal-nav-links a {
            color: var(--universal-text-main);
            text-decoration: none;
            font-weight: 400;
            opacity: 0.8;
            transition: opacity 0.3s;
            white-space: nowrap;
          }

          .universal-nav-links a:hover {
            opacity: 1;
          }

          .universal-btn {
            display: inline-block;
            padding: 6px 14px;
            border-radius: 980px;
            font-weight: 400;
            font-size: 12px;
            text-decoration: none;
            transition: all 0.3s;
            cursor: pointer;
          }

          .universal-btn-primary {
            background: #0071e3;
            color: #ffffff;
            transition: all 0.2s ease;
          }

          .universal-btn-primary:hover {
            background: #0077ed;
            opacity: 0.9;
          }

          .universal-btn-outline {
            color: #0071e3;
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 6px 0;
            background: transparent;
          }

          .universal-btn-outline:hover {
            text-decoration: underline;
          }

          .universal-hero {
            padding: 80px 0 60px;
            text-align: center;
            background: var(--universal-white);
          }

          .universal-hero-content {
            max-width: 700px;
            margin: 0 auto;
          }

          .universal-badge {
            display: inline-block;
            font-size: 12px;
            font-weight: 600;
            color: var(--universal-text-muted);
            margin-bottom: 16px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }

          .universal-hero h1 {
            font-size: 56px;
            line-height: 1.07143;
            font-weight: 600;
            letter-spacing: -0.005em;
            margin: 0 0 12px;
            color: var(--universal-secondary);
          }

          .universal-hero p {
            font-size: 24px;
            line-height: 1.2381;
            font-weight: 400;
            letter-spacing: 0.012em;
            color: var(--universal-text-main);
            margin: 0 auto 32px;
            max-width: 600px;
          }

          .universal-hero-actions {
            display: flex;
            justify-content: center;
            gap: 32px;
            align-items: center;
            margin-top: 20px;
          }
          
          .universal-hero-actions .universal-btn-primary {
            padding: 11px 24px;
            font-size: 17px;
          }
          
          .universal-hero-actions .universal-btn-outline {
            font-size: 17px;
            color: #0071e3;
          }

          .universal-features {
            padding: 100px 0;
            background: var(--universal-bg-light);
          }

          .universal-section-header {
            text-align: center;
            max-width: 680px;
            margin: 0 auto 60px;
          }

          .universal-section-header h2 {
            font-size: 40px;
            line-height: 1.1;
            font-weight: 600;
            letter-spacing: 0em;
            margin: 0 0 12px;
            color: var(--universal-secondary);
          }
          
          .universal-section-header p {
            font-size: 21px;
            line-height: 1.381;
            font-weight: 400;
            letter-spacing: 0.011em;
            color: var(--universal-text-muted);
          }

          .universal-features-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
          }

          .universal-feature-card {
            padding: 36px;
            border-radius: 18px;
            background: var(--universal-white);
            transition: all 0.3s ease;
            text-align: center;
            border: 1px solid rgba(0,0,0,0.02);
            box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          }

          .universal-feature-card:hover {
            box-shadow: 0 12px 32px rgba(0,0,0,0.08);
            transform: translateY(-4px);
          }

          .universal-icon-box {
            width: 56px;
            height: 56px;
            background: var(--universal-bg-light);
            border-radius: 50%;
            margin: 0 auto 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--universal-text-main);
            font-size: 24px;
          }

          .universal-feature-card h3 {
            margin: 0 0 10px;
            font-size: 21px;
            line-height: 1.2;
            font-weight: 600;
            color: var(--universal-secondary);
          }

          .universal-feature-card p {
            margin: 0;
            font-size: 15px;
            line-height: 1.5;
            color: var(--universal-text-muted);
          }

          .universal-stats {
            padding: 100px 0;
            background: var(--universal-white);
          }

          .universal-stats-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 40px;
            text-align: center;
            border-top: 1px solid var(--universal-bg-light);
            border-bottom: 1px solid var(--universal-bg-light);
            padding: 60px 0;
          }

          .universal-stat-number {
            font-size: 48px;
            line-height: 1.1;
            font-weight: 600;
            margin-bottom: 6px;
            color: var(--universal-text-main);
          }

          .universal-stat-label {
            font-size: 15px;
            font-weight: 500;
            color: var(--universal-text-muted);
          }

          .universal-cta {
            padding: 100px 0;
            text-align: center;
            background: var(--universal-bg-light);
            color: var(--universal-text-main);
          }

          .universal-cta-card {
            max-width: 700px;
            margin: 0 auto;
          }

          .universal-cta h2 {
            font-size: 48px;
            line-height: 1.1;
            font-weight: 600;
            margin: 0 0 16px;
            color: var(--universal-text-main);
          }

          .universal-cta p {
            font-size: 21px;
            line-height: 1.4;
            font-weight: 400;
            margin: 0 auto 32px;
            max-width: 500px;
            color: var(--universal-text-muted);
          }

          .universal-btn-black {
            background: var(--universal-secondary);
            color: var(--universal-white);
            padding: 10px 22px;
            font-size: 15px;
            border-radius: 980px;
            display: inline-block;
            text-decoration: none;
            transition: background 0.2s;
          }

          .universal-btn-black:hover {
            background: #000;
          }

          .universal-footer {
            padding: 50px 0 30px;
            background: var(--universal-bg-light);
            font-size: 11px;
            color: var(--universal-text-muted);
            border-top: 1px solid #d2d2d7;
          }

          .universal-footer-grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 30px;
            margin-bottom: 30px;
            padding-bottom: 30px;
            border-bottom: 1px solid #d2d2d7;
          }
          
          .universal-footer-col h4 {
            font-size: 11px;
            font-weight: 600;
            margin: 0 0 10px;
            color: var(--universal-text-main);
          }

          .universal-footer-links {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .universal-footer-links a {
            color: var(--universal-text-muted);
            text-decoration: none;
            font-size: 11px;
          }

          .universal-footer-links a:hover {
            text-decoration: underline;
            color: var(--universal-text-main);
          }

          .universal-footer-bottom {
            display: flex;
            justify-content: space-between;
            color: #86868b;
            font-size: 11px;
            align-items: center;
          }

          @media (max-width: 1024px) {
            .universal-features-grid {
              grid-template-columns: repeat(2, 1fr);
            }
            .universal-stats-grid {
              grid-template-columns: repeat(2, 1fr);
            }
            .universal-footer-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 768px) {
            .universal-hero h1 {
              font-size: 36px;
            }
            .universal-nav-links {
              display: none;
            }
            .universal-features-grid {
              grid-template-columns: 1fr;
            }
            .universal-stats-grid {
              grid-template-columns: 1fr;
              gap: 24px;
            }
            .universal-footer-grid {
              grid-template-columns: 1fr;
              gap: 24px;
            }
            .universal-footer-bottom {
              flex-direction: column;
              gap: 12px;
              text-align: center;
            }
          }
        </style>
      </head>
      <body class="universal-body">
        <header class="universal-header">
          <div class="universal-container">
            <div class="universal-nav-wrapper">
              <a href="#" class="universal-logo">
                Universal
              </a>
              <nav class="universal-nav-links">
                <a href="#">Funkcje</a>
                <a href="#">Rozwiązania</a>
                <a href="#">Dla biznesu</a>
                <a href="#">Wsparcie</a>
              </nav>
              <div style="display: flex; gap: 12px; align-items: center;">
                 <a href="#" class="universal-btn universal-btn-primary">Kup</a>
              </div>
            </div>
          </div>
        </header>

        <section class="universal-hero">
          <div class="universal-container">
            <div class="universal-hero-content">
              <span class="universal-badge">Nowość</span>
              <h1>Universal Pro</h1>
              <p>
                Moc, której potrzebujesz. Prostota, którą pokochasz.
              </p>
              <div class="universal-hero-actions">
                <a href="#" class="universal-btn universal-btn-primary">Kup</a>
                <a href="#" class="universal-btn universal-btn-outline">Dowiedz się więcej ></a>
              </div>
            </div>
          </div>
        </section>

        <section class="universal-features">
          <div class="universal-container">
            <div class="universal-section-header">
              <h2>Genialnie prosty.</h2>
              <p>Zaprojektowany tak, aby każdy mógł z niego korzystać od pierwszej chwili.</p>
            </div>
            <div class="universal-features-grid">
              <div class="universal-feature-card">
                <div class="universal-icon-box">⚡</div>
                <h3>Niesamowita wydajność</h3>
                <p>Zoptymalizowany kod zapewnia błyskawiczne ładowanie i płynne działanie.</p>
              </div>
              <div class="universal-feature-card">
                <div class="universal-icon-box">🔒</div>
                <h3>Prywatność w standardzie</h3>
                <p>Twoje dane należą tylko do Ciebie. Bezpieczeństwo wbudowane w rdzeń systemu.</p>
              </div>
              <div class="universal-feature-card">
                <div class="universal-icon-box">♻️</div>
                <h3>Ekosystem</h3>
                <p>Wszystkie Twoje urządzenia współpracują ze sobą w idealnej harmonii.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="universal-stats">
          <div class="universal-container">
            <div class="universal-stats-grid">
              <div>
                <div class="universal-stat-number">M1</div>
                <div class="universal-stat-label">Czip nowej generacji</div>
              </div>
              <div>
                <div class="universal-stat-number">5G</div>
                <div class="universal-stat-label">Superszybka łączność</div>
              </div>
              <div>
                <div class="universal-stat-number">XDR</div>
                <div class="universal-stat-label">Wyświetlacz Retina</div>
              </div>
              <div>
                <div class="universal-stat-number">24h</div>
                <div class="universal-stat-label">Praca na baterii</div>
              </div>
            </div>
          </div>
        </section>

        <section class="universal-cta">
          <div class="universal-container">
            <div class="universal-cta-card">
              <div class="universal-cta-content">
                <h2>Universal Pro.</h2>
                <p>Najbardziej zaawansowany system, jaki kiedykolwiek stworzyliśmy.</p>
                <a href="#" class="universal-btn universal-btn-black">Kup Universal Pro</a>
              </div>
            </div>
          </div>
        </section>

        <footer class="universal-footer">
          <div class="universal-container">
            <div class="universal-footer-bottom">
              <div>&copy; 2024 Universal Inc. Wszelkie prawa zastrzeżone.</div>
              <div style="display: flex; gap: 20px;">
                <a href="#">Polityka prywatności</a>
                <a href="#">Warunki korzystania</a>
                <a href="#">Sprzedaż i zwroty</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  `,
};

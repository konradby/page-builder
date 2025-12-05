export const elegantPreset = {
  label: "Szablon elegancki",
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Elegant Design</title>
        <style>
          body {
            margin: 0;
            background: #fafafa;
            color: #2c2c2c;
            font-family: 'Cormorant Garamond', 'Georgia', serif;
            line-height: 1.7;
          }
          .elegant-topbar {
            background: #ffffff;
            border-bottom: 1px solid #e5e5e5;
            padding: 20px 32px;
            position: sticky;
            top: 0;
            z-index: 100;
          }
          .elegant-topbar-container {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .elegant-logo {
            font-size: 24px;
            font-weight: 400;
            color: #2c2c2c;
            letter-spacing: 2px;
            text-decoration: none;
          }
          .elegant-nav {
            display: flex;
            gap: 40px;
            align-items: center;
          }
          .elegant-nav a {
            color: #6a6a6a;
            text-decoration: none;
            font-size: 14px;
            letter-spacing: 1px;
            text-transform: uppercase;
            transition: color 0.3s;
            font-weight: 300;
          }
          .elegant-nav a:hover {
            color: #2c2c2c;
          }
          .elegant-hero {
            padding: 140px 32px;
            text-align: center;
            background: #f5f5f5;
            position: relative;
          }
          .elegant-hero-content {
            max-width: 800px;
            margin: 0 auto;
          }
          .elegant-hero-subtitle {
            font-size: 14px;
            letter-spacing: 4px;
            text-transform: uppercase;
            color: #8a8a8a;
            margin-bottom: 32px;
            font-weight: 300;
          }
          .elegant-hero h1 {
            font-size: 64px;
            margin: 0 0 32px;
            font-weight: 300;
            color: #2c2c2c;
            letter-spacing: 2px;
            line-height: 1.2;
          }
          .elegant-hero p {
            font-size: 20px;
            margin: 0 0 48px;
            color: #6a6a6a;
            font-weight: 300;
            line-height: 1.8;
          }
          .elegant-hero-cta {
            display: flex;
            justify-content: center;
            gap: 16px;
            flex-wrap: wrap;
          }
          .elegant-hero-cta a {
            padding: 16px 40px;
            border-radius: 0;
            text-decoration: none;
            font-weight: 400;
            font-size: 14px;
            letter-spacing: 2px;
            text-transform: uppercase;
            transition: all 0.3s;
            border: 1px solid #2c2c2c;
          }
          .elegant-hero-cta a.elegant-primary {
            background: #2c2c2c;
            color: #fafafa;
            border-color: #2c2c2c;
          }
          .elegant-hero-cta a.elegant-primary:hover {
            background: #1a1a1a;
          }
          .elegant-hero-cta a.elegant-secondary {
            background: transparent;
            color: #2c2c2c;
            border-color: #8a8a8a;
          }
          .elegant-hero-cta a.elegant-secondary:hover {
            background: #f5f5f5;
            border-color: #2c2c2c;
          }
          .elegant-content-section {
            padding: 100px 32px;
            background: #ffffff;
          }
          .elegant-content-container {
            max-width: 1200px;
            margin: 0 auto;
          }
          .elegant-section-header {
            text-align: center;
            margin-bottom: 80px;
          }
          .elegant-section-header h2 {
            font-size: 48px;
            margin: 0 0 20px;
            color: #2c2c2c;
            font-weight: 300;
            letter-spacing: 2px;
          }
          .elegant-section-header p {
            font-size: 18px;
            color: #8a8a8a;
            margin: 0;
            font-weight: 300;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
          }
          .elegant-features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 60px;
            margin-top: 60px;
          }
          .elegant-feature-item {
            text-align: center;
          }
          .elegant-feature-number {
            font-size: 48px;
            color: #d4d4d4;
            margin-bottom: 24px;
            font-weight: 300;
            letter-spacing: 1px;
          }
          .elegant-feature-item h3 {
            font-size: 24px;
            margin: 0 0 16px;
            color: #2c2c2c;
            font-weight: 400;
            letter-spacing: 1px;
          }
          .elegant-feature-item p {
            font-size: 16px;
            color: #6a6a6a;
            line-height: 1.8;
            margin: 0;
            font-weight: 300;
          }
          .elegant-gallery {
            padding: 100px 32px;
            background: #f5f5f5;
          }
          .elegant-gallery-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 40px;
            max-width: 1400px;
            margin: 0 auto;
          }
          .elegant-gallery-item {
            background: #ffffff;
            padding: 60px 40px;
            text-align: center;
            border: 1px solid #e5e5e5;
            transition: all 0.3s;
          }
          .elegant-gallery-item:hover {
            border-color: #d4d4d4;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          }
          .elegant-gallery-icon {
            font-size: 64px;
            color: #b8b8b8;
            margin-bottom: 32px;
            opacity: 0.6;
          }
          .elegant-gallery-item h3 {
            font-size: 22px;
            margin: 0 0 16px;
            color: #2c2c2c;
            font-weight: 400;
            letter-spacing: 1px;
          }
          .elegant-gallery-item p {
            font-size: 15px;
            color: #8a8a8a;
            line-height: 1.8;
            margin: 0;
            font-weight: 300;
          }
          .elegant-testimonials {
            padding: 100px 32px;
            background: #ffffff;
          }
          .elegant-testimonials-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 60px;
            max-width: 1200px;
            margin: 0 auto;
          }
          .elegant-testimonial-item {
            text-align: center;
          }
          .elegant-testimonial-quote {
            font-size: 24px;
            line-height: 1.8;
            color: #2c2c2c;
            margin: 0 0 40px;
            font-style: italic;
            font-weight: 300;
            position: relative;
          }
          .elegant-testimonial-quote::before {
            content: '"';
            font-size: 80px;
            color: #e5e5e5;
            position: absolute;
            top: -20px;
            left: -20px;
            font-family: Georgia, serif;
            line-height: 1;
          }
          .elegant-testimonial-author {
            font-size: 16px;
            color: #8a8a8a;
            letter-spacing: 1px;
            text-transform: uppercase;
            font-weight: 300;
          }
          .elegant-cta-section {
            padding: 120px 32px;
            text-align: center;
            background: #2c2c2c;
            color: #fafafa;
          }
          .elegant-cta-content {
            max-width: 700px;
            margin: 0 auto;
          }
          .elegant-cta-section h2 {
            font-size: 56px;
            margin: 0 0 32px;
            color: #fafafa;
            font-weight: 300;
            letter-spacing: 2px;
          }
          .elegant-cta-section p {
            font-size: 18px;
            color: #d4d4d4;
            margin: 0 0 48px;
            line-height: 1.8;
            font-weight: 300;
          }
          .elegant-cta-section a {
            display: inline-block;
            padding: 18px 50px;
            background: transparent;
            color: #fafafa;
            text-decoration: none;
            font-weight: 400;
            font-size: 14px;
            letter-spacing: 2px;
            text-transform: uppercase;
            border: 1px solid #fafafa;
            transition: all 0.3s;
          }
          .elegant-cta-section a:hover {
            background: #fafafa;
            color: #2c2c2c;
          }
          .elegant-footer {
            background: #2c2c2c;
            color: #fafafa;
            padding: 80px 32px 40px;
          }
          .elegant-footer-container {
            max-width: 1200px;
            margin: 0 auto;
          }
          .elegant-footer-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 60px;
            margin-bottom: 60px;
          }
          .elegant-footer-section h3 {
            font-size: 18px;
            margin: 0 0 24px;
            color: #fafafa;
            font-weight: 400;
            letter-spacing: 2px;
            text-transform: uppercase;
          }
          .elegant-footer-section p,
          .elegant-footer-section a {
            font-size: 14px;
            color: #d4d4d4;
            line-height: 1.8;
            text-decoration: none;
            display: block;
            margin-bottom: 12px;
            font-weight: 300;
          }
          .elegant-footer-section a:hover {
            color: #fafafa;
          }
          .elegant-footer-bottom {
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            padding-top: 40px;
            text-align: center;
            font-size: 14px;
            color: #8a8a8a;
            font-weight: 300;
          }
          .elegant-divider {
            height: 1px;
            background: #e5e5e5;
            max-width: 1200px;
            margin: 80px auto;
          }
          @media (max-width: 768px) {
            .elegant-hero h1 {
              font-size: 42px;
            }
            .elegant-section-header h2 {
              font-size: 36px;
            }
            .elegant-cta-section h2 {
              font-size: 40px;
            }
            .elegant-testimonial-quote {
              font-size: 20px;
            }
          }
        </style>
      </head>
      <body>
        <header class="elegant-topbar">
          <div class="elegant-topbar-container">
            <a href="#" class="elegant-logo">Studio</a>
            <nav class="elegant-nav">
              <a href="#">O nas</a>
              <a href="#">Projekty</a>
              <a href="#">Usługi</a>
              <a href="#">Kontakt</a>
            </nav>
          </div>
        </header>

        <section class="elegant-hero">
          <div class="elegant-hero-content">
            <div class="elegant-hero-subtitle">Minimalistyczna Elegancja</div>
            <h1>Stwórz Niezapomniane Doświadczenie</h1>
            <p>
              Wierzymy w siłę prostoty i precyzji. Każdy detal jest przemyślany, 
              każdy element ma swoje miejsce. Odkryj piękno w minimalizmie.
            </p>
            <div class="elegant-hero-cta">
              <a href="#" class="elegant-primary">Rozpocznij</a>
              <a href="#" class="elegant-secondary">Dowiedz się więcej</a>
            </div>
          </div>
        </section>

        <section class="elegant-content-section">
          <div class="elegant-content-container">
            <div class="elegant-section-header">
              <h2>Nasze Zasady</h2>
              <p>Filozofia, która przyświeca każdemu naszemu projektowi</p>
            </div>
            <div class="elegant-features-grid">
              <div class="elegant-feature-item">
                <div class="elegant-feature-number">01</div>
                <h3>Prostota</h3>
                <p>
                  Wierzymy, że mniej znaczy więcej. Każdy element jest celowy 
                  i przemyślany, tworząc harmonijną całość bez zbędnych ozdób.
                </p>
              </div>
              <div class="elegant-feature-item">
                <div class="elegant-feature-number">02</div>
                <h3>Precyzja</h3>
                <p>
                  Dbałość o szczegóły to podstawa. Każdy aspekt projektu jest 
                  dopracowany do perfekcji, zapewniając spójność i profesjonalizm.
                </p>
              </div>
              <div class="elegant-feature-item">
                <div class="elegant-feature-number">03</div>
                <h3>Funkcjonalność</h3>
                <p>
                  Piękno idzie w parze z użytecznością. Projektujemy rozwiązania, 
                  które są nie tylko estetyczne, ale przede wszystkim praktyczne.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div class="elegant-divider"></div>

        <section class="elegant-gallery">
          <div class="elegant-content-container">
            <div class="elegant-section-header">
              <h2>Nasze Projekty</h2>
              <p>Przykłady naszych realizacji</p>
            </div>
            <div class="elegant-gallery-grid">
              <div class="elegant-gallery-item">
                <div class="elegant-gallery-icon">◼</div>
                <h3>Branding</h3>
                <p>
                  Kompleksowe projekty identyfikacji wizualnej, które budują 
                  silną i spójną markę.
                </p>
              </div>
              <div class="elegant-gallery-item">
                <div class="elegant-gallery-icon">◼</div>
                <h3>Design</h3>
                <p>
                  Eleganckie rozwiązania projektowe, które łączą estetykę 
                  z funkcjonalnością.
                </p>
              </div>
              <div class="elegant-gallery-item">
                <div class="elegant-gallery-icon">◼</div>
                <h3>Strategia</h3>
                <p>
                  Przemyślane podejście do każdego projektu, oparte na 
                  głębokim zrozumieniu potrzeb.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div class="elegant-divider"></div>

        <section class="elegant-testimonials">
          <div class="elegant-content-container">
            <div class="elegant-section-header">
              <h2>Opinie</h2>
              <p>Co mówią nasi klienci</p>
            </div>
            <div class="elegant-testimonials-grid">
              <div class="elegant-testimonial-item">
                <p class="elegant-testimonial-quote">
                  Współpraca przebiegła w sposób profesjonalny i bezproblemowy. 
                  Rezultat przerósł nasze oczekiwania.
                </p>
                <div class="elegant-testimonial-author">Jan Kowalski, CEO</div>
              </div>
              <div class="elegant-testimonial-item">
                <p class="elegant-testimonial-quote">
                  Elegancja i prostota w każdym detalu. Projekt idealnie odzwierciedla 
                  wartości naszej marki.
                </p>
                <div class="elegant-testimonial-author">Anna Nowak, Dyrektor Marketingu</div>
              </div>
            </div>
          </div>
        </section>

        <section class="elegant-cta-section">
          <div class="elegant-cta-content">
            <h2>Rozpocznijmy Współpracę</h2>
            <p>
              Jesteśmy gotowi, aby pomóc Ci stworzyć coś wyjątkowego. 
              Skontaktuj się z nami i porozmawiajmy o Twoim projekcie.
            </p>
            <a href="#">Skontaktuj się</a>
          </div>
        </section>

        <footer class="elegant-footer">
          <div class="elegant-footer-container">
            <div class="elegant-footer-grid">
              <div class="elegant-footer-section">
                <h3>Studio</h3>
                <p>Tworzymy eleganckie rozwiązania projektowe, które łączą estetykę z funkcjonalnością.</p>
              </div>
              <div class="elegant-footer-section">
                <h3>Nawigacja</h3>
                <a href="#">O nas</a>
                <a href="#">Projekty</a>
                <a href="#">Usługi</a>
                <a href="#">Kontakt</a>
              </div>
              <div class="elegant-footer-section">
                <h3>Kontakt</h3>
                <p>email@studio.pl</p>
                <p>+48 123 456 789</p>
                <p>ul. Przykładowa 1<br>00-000 Warszawa</p>
              </div>
              <div class="elegant-footer-section">
                <h3>Śledź nas</h3>
                <a href="#">Instagram</a>
                <a href="#">LinkedIn</a>
                <a href="#">Behance</a>
              </div>
            </div>
            <div class="elegant-footer-bottom">
              <p>&copy; 2024 Studio. Wszystkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  `,
};

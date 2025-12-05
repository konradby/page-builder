export const ebookGeilsdaPreset = {
  label: "Ebook: Jak inwestować na geilsdzie",
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Jak inwestować na geilsdzie - Ebook</title>
        <style>
          body {
            margin: 0;
            background: #0f172a;
            color: #f1f5f9;
            font-family: 'Inter', 'Segoe UI', sans-serif;
          }
          .ebook-hero {
            padding: 100px 32px;
            text-align: center;
            background: linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1e40af 100%);
            position: relative;
            overflow: hidden;
          }
          .ebook-hero::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -10%;
            width: 600px;
            height: 600px;
            background: radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%);
            border-radius: 50%;
          }
          .ebook-hero-content {
            position: relative;
            z-index: 1;
            max-width: 900px;
            margin: 0 auto;
          }
          .ebook-hero-badge {
            display: inline-block;
            padding: 8px 20px;
            background: rgba(59, 130, 246, 0.2);
            border: 1px solid rgba(59, 130, 246, 0.4);
            border-radius: 50px;
            font-size: 14px;
            font-weight: 600;
            color: #93c5fd;
            margin-bottom: 24px;
            letter-spacing: 0.5px;
          }
          .ebook-hero h1 {
            font-size: 64px;
            margin: 0 0 24px;
            font-weight: 800;
            line-height: 1.1;
            background: linear-gradient(135deg, #ffffff 0%, #93c5fd 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .ebook-hero-subtitle {
            font-size: 24px;
            margin: 0 0 40px;
            color: #cbd5e1;
            font-weight: 400;
            line-height: 1.5;
          }
          .ebook-hero-cta {
            display: flex;
            justify-content: center;
            gap: 16px;
            flex-wrap: wrap;
            margin-top: 40px;
          }
          .ebook-hero-cta a {
            padding: 18px 48px;
            border-radius: 12px;
            text-decoration: none;
            font-weight: 700;
            font-size: 18px;
            transition: all 0.3s;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
          }
          .ebook-hero-cta a.ebook-primary {
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
            color: #ffffff;
          }
          .ebook-hero-cta a.ebook-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 30px rgba(59, 130, 246, 0.4);
          }
          .ebook-hero-cta a.ebook-secondary {
            background: transparent;
            color: #ffffff;
            border: 2px solid rgba(255, 255, 255, 0.3);
          }
          .ebook-hero-cta a.ebook-secondary:hover {
            background: rgba(255, 255, 255, 0.1);
            border-color: rgba(255, 255, 255, 0.5);
          }
          .ebook-product-section {
            padding: 100px 32px;
            background: #1e293b;
          }
          .ebook-product-container {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: center;
          }
          .ebook-product-image {
            background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
            border-radius: 20px;
            padding: 60px;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          }
          .ebook-product-image-icon {
            font-size: 120px;
            margin-bottom: 20px;
          }
          .ebook-product-image h3 {
            font-size: 28px;
            margin: 0;
            color: #ffffff;
            font-weight: 700;
          }
          .ebook-product-info h2 {
            font-size: 42px;
            margin: 0 0 24px;
            color: #ffffff;
            font-weight: 700;
          }
          .ebook-product-info p {
            font-size: 18px;
            line-height: 1.8;
            color: #cbd5e1;
            margin: 0 0 32px;
          }
          .ebook-product-price {
            display: flex;
            align-items: baseline;
            gap: 16px;
            margin-bottom: 32px;
          }
          .ebook-product-price .ebook-current {
            font-size: 48px;
            font-weight: 800;
            color: #3b82f6;
          }
          .ebook-product-price .ebook-old {
            font-size: 28px;
            color: #64748b;
            text-decoration: line-through;
          }
          .ebook-product-price .ebook-discount {
            font-size: 18px;
            background: #10b981;
            color: #ffffff;
            padding: 4px 12px;
            border-radius: 8px;
            font-weight: 700;
          }
          .ebook-buy-button {
            display: block;
            width: 100%;
            padding: 20px;
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
            color: #ffffff;
            text-decoration: none;
            text-align: center;
            font-weight: 700;
            font-size: 20px;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(59, 130, 246, 0.4);
            transition: all 0.3s;
            margin-bottom: 16px;
          }
          .ebook-buy-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 30px rgba(59, 130, 246, 0.5);
          }
          .ebook-guarantee {
            text-align: center;
            font-size: 14px;
            color: #94a3b8;
            margin-top: 16px;
          }
          .ebook-benefits {
            padding: 100px 32px;
            background: #0f172a;
          }
          .ebook-benefits-header {
            text-align: center;
            margin-bottom: 60px;
          }
          .ebook-benefits-header h2 {
            font-size: 48px;
            margin: 0 0 16px;
            color: #ffffff;
            font-weight: 700;
          }
          .ebook-benefits-header p {
            font-size: 20px;
            color: #cbd5e1;
            margin: 0;
          }
          .ebook-benefits-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 32px;
            max-width: 1200px;
            margin: 0 auto;
          }
          .ebook-benefit-card {
            background: #1e293b;
            padding: 32px;
            border-radius: 16px;
            border: 1px solid rgba(59, 130, 246, 0.2);
            transition: all 0.3s;
          }
          .ebook-benefit-card:hover {
            border-color: rgba(59, 130, 246, 0.5);
            transform: translateY(-4px);
            box-shadow: 0 8px 30px rgba(59, 130, 246, 0.2);
          }
          .ebook-benefit-icon {
            font-size: 40px;
            margin-bottom: 16px;
          }
          .ebook-benefit-card h3 {
            font-size: 22px;
            margin: 0 0 12px;
            color: #ffffff;
            font-weight: 700;
          }
          .ebook-benefit-card p {
            font-size: 16px;
            line-height: 1.6;
            color: #cbd5e1;
            margin: 0;
          }
          .ebook-testimonials {
            padding: 100px 32px;
            background: #1e293b;
          }
          .ebook-testimonials-header {
            text-align: center;
            margin-bottom: 60px;
          }
          .ebook-testimonials-header h2 {
            font-size: 48px;
            margin: 0 0 16px;
            color: #ffffff;
            font-weight: 700;
          }
          .ebook-testimonials-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 32px;
            max-width: 1200px;
            margin: 0 auto;
          }
          .ebook-testimonial-card {
            background: #0f172a;
            padding: 32px;
            border-radius: 16px;
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
          .ebook-testimonial-stars {
            color: #fbbf24;
            font-size: 20px;
            margin-bottom: 16px;
          }
          .ebook-testimonial-text {
            font-size: 16px;
            line-height: 1.8;
            color: #cbd5e1;
            margin: 0 0 20px;
            font-style: italic;
          }
          .ebook-testimonial-author {
            display: flex;
            align-items: center;
            gap: 12px;
          }
          .ebook-testimonial-author-avatar {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            font-weight: 700;
            color: #ffffff;
          }
          .ebook-testimonial-author-info h4 {
            font-size: 16px;
            margin: 0 0 4px;
            color: #ffffff;
            font-weight: 700;
          }
          .ebook-testimonial-author-info p {
            font-size: 14px;
            margin: 0;
            color: #94a3b8;
          }
          .ebook-cta-section {
            padding: 100px 32px;
            text-align: center;
            background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
          }
          .ebook-cta-section h2 {
            font-size: 56px;
            margin: 0 0 24px;
            color: #ffffff;
            font-weight: 800;
          }
          .ebook-cta-section p {
            font-size: 22px;
            color: #e0e7ff;
            max-width: 700px;
            margin: 0 auto 40px;
            line-height: 1.6;
          }
          .ebook-cta-section a {
            display: inline-block;
            padding: 22px 60px;
            background: #ffffff;
            color: #1e40af;
            text-decoration: none;
            font-weight: 700;
            font-size: 20px;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            transition: all 0.3s;
          }
          .ebook-cta-section a:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 30px rgba(0, 0, 0, 0.4);
          }
          .ebook-header {
            padding: 20px 32px;
            background: #0f172a;
            border-bottom: 1px solid rgba(59, 130, 246, 0.2);
            position: sticky;
            top: 0;
            z-index: 100;
          }
          .ebook-header-container {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .ebook-logo {
            font-size: 24px;
            font-weight: 700;
            color: #ffffff;
            text-decoration: none;
            background: linear-gradient(135deg, #ffffff 0%, #93c5fd 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .ebook-nav {
            display: flex;
            gap: 32px;
          }
          .ebook-nav a {
            color: #cbd5e1;
            text-decoration: none;
            font-size: 16px;
            font-weight: 500;
            transition: color 0.3s;
          }
          .ebook-nav a:hover {
            color: #ffffff;
          }
          .ebook-footer {
            background: #0f172a;
            padding: 60px 32px 30px;
            border-top: 1px solid rgba(59, 130, 246, 0.2);
          }
          .ebook-footer-container {
            max-width: 1200px;
            margin: 0 auto;
            text-align: center;
          }
          .ebook-footer p {
            color: #64748b;
            font-size: 14px;
          }
          @media (max-width: 968px) {
            .ebook-product-container {
              grid-template-columns: 1fr;
            }
            .ebook-hero h1 {
              font-size: 42px;
            }
            .ebook-benefits-header h2,
            .ebook-testimonials-header h2 {
              font-size: 36px;
            }
            .ebook-cta-section h2 {
              font-size: 40px;
            }
          }
        </style>
      </head>
      <body>
        <header class="ebook-header">
          <div class="ebook-header-container">
            <a href="#" class="ebook-logo">Geilsda Invest</a>
            <nav class="ebook-nav">
              <a href="#szczegoly">Co w środku</a>
              <a href="#opinie">Opinie</a>
              <a href="#kup">Kup Teraz</a>
            </nav>
          </div>
        </header>
        <section class="ebook-hero">
          <div class="ebook-hero-content">
            <div class="ebook-hero-badge">📚 Ebook Premium</div>
            <h1>Jak inwestować na geilsdzie</h1>
            <p class="ebook-hero-subtitle">
              Kompletny przewodnik po inwestowaniu w nieruchomości na platformie geilsda. 
              Odkryj sprawdzone strategie i zacznij budować swój portfel już dziś.
            </p>
            <div class="ebook-hero-cta">
              <a href="#kup" class="ebook-primary">Kup Teraz</a>
              <a href="#szczegoly" class="ebook-secondary">Zobacz Szczegóły</a>
            </div>
          </div>
        </section>

        <section class="ebook-product-section" id="szczegoly">
          <div class="ebook-product-container">
            <div class="ebook-product-image">
              <div class="ebook-product-image-icon">📖</div>
              <h3>Ebook PDF</h3>
            </div>
            <div class="ebook-product-info">
              <h2>Co znajdziesz w ebooku?</h2>
              <p>
                "Jak inwestować na geilsdzie" to kompleksowy przewodnik, który przeprowadzi Cię 
                przez cały proces inwestowania w nieruchomości. Od podstawowych pojęć, przez 
                analizę rynku, aż po zaawansowane strategie budowania portfela inwestycyjnego.
              </p>
              <p>
                Ebook zawiera praktyczne przykłady, case studies i gotowe narzędzia, które 
                pomogą Ci podjąć świadome decyzje inwestycyjne i uniknąć kosztownych błędów.
              </p>
              <div class="ebook-product-price">
                <span class="ebook-current">97 zł</span>
                <span class="ebook-old">197 zł</span>
                <span class="ebook-discount">-50%</span>
              </div>
              <a href="#kup" class="ebook-buy-button">Kup Teraz - 97 zł</a>
              <p class="ebook-guarantee">✅ 30-dniowa gwarancja zwrotu pieniędzy</p>
            </div>
          </div>
        </section>

        <section class="ebook-benefits">
          <div class="ebook-benefits-header">
            <h2>Co zyskasz dzięki temu ebookowi?</h2>
            <p>Praktyczna wiedza, która zmieni Twoje podejście do inwestowania</p>
          </div>
          <div class="ebook-benefits-grid">
            <div class="ebook-benefit-card">
              <div class="ebook-benefit-icon">🎯</div>
              <h3>Sprawdzone Strategie</h3>
              <p>Poznaj metody inwestowania, które działają w praktyce. Uniknij błędów, które kosztują innych tysiące złotych.</p>
            </div>
            <div class="ebook-benefit-card">
              <div class="ebook-benefit-icon">📊</div>
              <h3>Analiza Rynku</h3>
              <p>Naucz się oceniać potencjał inwestycyjny nieruchomości i identyfikować najlepsze okazje na rynku.</p>
            </div>
            <div class="ebook-benefit-card">
              <div class="ebook-benefit-icon">💰</div>
              <h3>Zarządzanie Portfelem</h3>
              <p>Dowiedz się, jak budować i zarządzać portfelem inwestycyjnym, aby maksymalizować zyski i minimalizować ryzyko.</p>
            </div>
            <div class="ebook-benefit-card">
              <div class="ebook-benefit-icon">🔧</div>
              <h3>Praktyczne Narzędzia</h3>
              <p>Otrzymaj gotowe szablony i kalkulatory, które ułatwią Ci analizę inwestycji i podejmowanie decyzji.</p>
            </div>
            <div class="ebook-benefit-card">
              <div class="ebook-benefit-icon">📈</div>
              <h3>Case Studies</h3>
              <p>Przeanalizuj realne przykłady inwestycji - zarówno sukcesów, jak i porażek - aby uczyć się na doświadczeniach innych.</p>
            </div>
            <div class="ebook-benefit-card">
              <div class="ebook-benefit-icon">🚀</div>
              <h3>Szybki Start</h3>
              <p>Zacznij inwestować już dziś. Ebook zawiera plan działania krok po kroku, który możesz wdrożyć natychmiast.</p>
            </div>
          </div>
        </section>

        <section class="ebook-testimonials">
          <div class="ebook-testimonials-header">
            <h2>Co mówią czytelnicy?</h2>
            <p>Opinie osób, które już skorzystały z ebooka</p>
          </div>
          <div class="ebook-testimonials-grid">
            <div class="ebook-testimonial-card">
              <div class="ebook-testimonial-stars">★★★★★</div>
              <p class="ebook-testimonial-text">
                "Ten ebook całkowicie zmienił moje podejście do inwestowania. Dzięki praktycznym 
                przykładom i jasnym wyjaśnieniom, w końcu zrozumiałem, jak działa rynek nieruchomości. 
                Polecam każdemu, kto myśli o inwestycjach!"
              </p>
              <div class="ebook-testimonial-author">
                <div class="ebook-testimonial-author-avatar">MK</div>
                <div class="ebook-testimonial-author-info">
                  <h4>Marek Kowalski</h4>
                  <p>Inwestor, Warszawa</p>
                </div>
              </div>
            </div>
            <div class="ebook-testimonial-card">
              <div class="ebook-testimonial-stars">★★★★★</div>
              <p class="ebook-testimonial-text">
                "Najlepsza inwestycja w moją edukację finansową. Ebook jest napisany w przystępny 
                sposób, a zawarte w nim strategie są naprawdę działające. W ciągu 3 miesięcy 
                udało mi się zrealizować pierwszą inwestycję!"
              </p>
              <div class="ebook-testimonial-author">
                <div class="ebook-testimonial-author-avatar">AK</div>
                <div class="ebook-testimonial-author-info">
                  <h4>Anna Nowak</h4>
                  <p>Przedsiębiorca, Kraków</p>
                </div>
              </div>
            </div>
            <div class="ebook-testimonial-card">
              <div class="ebook-testimonial-stars">★★★★★</div>
              <p class="ebook-testimonial-text">
                "Kompleksowy przewodnik, który odpowiada na wszystkie pytania początkującego 
                inwestora. Szczególnie wartościowe były case studies i praktyczne narzędzia. 
                Warto każdej złotówki!"
              </p>
              <div class="ebook-testimonial-author">
                <div class="ebook-testimonial-author-avatar">PZ</div>
                <div class="ebook-testimonial-author-info">
                  <h4>Piotr Zieliński</h4>
                  <p>Konsultant, Gdańsk</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="ebook-cta-section" id="kup">
          <h2>Gotowy na start?</h2>
          <p>
            Nie czekaj dłużej. Zacznij budować swój portfel inwestycyjny już dziś. 
            Kup ebook "Jak inwestować na geilsdzie" i dołącz do grona świadomych inwestorów.
          </p>
          <a href="#">Kup Teraz za 97 zł</a>
        </section>
        <footer class="ebook-footer">
          <div class="ebook-footer-container">
            <p>&copy; 2024 Geilsda Invest. Wszelkie prawa zastrzeżone.</p>
          </div>
        </footer>
      </body>
    </html>
  `,
};

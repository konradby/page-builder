export const beautyPreset = {
  label: "Szablon beauty",
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Beauty Collection</title>
        <style>
          body {
            margin: 0;
            background: #faf5ff;
            color: #1f2937;
            font-family: 'Cormorant Garamond', 'Georgia', serif;
          }
          .beauty-topbar {
            background: #ffffff;
            border-bottom: 1px solid rgba(192, 132, 252, 0.2);
            padding: 24px 32px;
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          }
          .beauty-topbar-container {
            max-width: 1400px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .beauty-logo {
            font-size: 28px;
            font-weight: 400;
            color: #4c1d95;
            letter-spacing: 2px;
            text-decoration: none;
          }
          .beauty-nav {
            display: flex;
            gap: 40px;
            align-items: center;
          }
          .beauty-nav a {
            color: #6b21a8;
            text-decoration: none;
            font-size: 15px;
            letter-spacing: 1px;
            transition: color 0.3s;
            font-weight: 400;
          }
          .beauty-nav a:hover {
            color: #4c1d95;
          }
          .beauty-hero {
            padding: 100px 32px;
            text-align: center;
            background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 50%, #ddd6fe 100%);
            position: relative;
            overflow: hidden;
          }
          .beauty-hero::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -10%;
            width: 500px;
            height: 500px;
            background: radial-gradient(circle, rgba(192, 132, 252, 0.3) 0%, transparent 70%);
            border-radius: 50%;
          }
          .beauty-hero::after {
            content: '';
            position: absolute;
            bottom: -30%;
            right: -5%;
            width: 400px;
            height: 400px;
            background: radial-gradient(circle, rgba(167, 139, 250, 0.2) 0%, transparent 70%);
            border-radius: 50%;
          }
          .beauty-hero-content {
            position: relative;
            z-index: 1;
            max-width: 800px;
            margin: 0 auto;
          }
          .beauty-hero-badge {
            display: inline-block;
            padding: 10px 24px;
            background: rgba(192, 132, 252, 0.2);
            border: 2px solid rgba(192, 132, 252, 0.4);
            border-radius: 50px;
            font-size: 14px;
            font-weight: 600;
            color: #7c3aed;
            margin-bottom: 24px;
            letter-spacing: 1px;
            text-transform: uppercase;
          }
          .beauty-hero h1 {
            font-size: 72px;
            margin: 0 0 24px;
            font-weight: 400;
            color: #4c1d95;
            letter-spacing: 2px;
            line-height: 1.1;
          }
          .beauty-hero p {
            font-size: 22px;
            margin: 0 0 40px;
            color: #6b21a8;
            font-style: italic;
            line-height: 1.6;
          }
          .beauty-hero-cta {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
          }
          .beauty-hero-cta a {
            padding: 18px 48px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            font-size: 16px;
            letter-spacing: 1px;
            transition: all 0.3s;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          }
          .beauty-hero-cta a.beauty-primary {
            background: linear-gradient(135deg, #a855f7 0%, #9333ea 100%);
            color: #ffffff;
          }
          .beauty-hero-cta a.beauty-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 30px rgba(168, 85, 247, 0.4);
          }
          .beauty-hero-cta a.beauty-secondary {
            background: transparent;
            color: #7c3aed;
            border: 2px solid #a855f7;
          }
          .beauty-hero-cta a.beauty-secondary:hover {
            background: rgba(168, 85, 247, 0.1);
          }
          .beauty-products {
            padding: 100px 32px;
            background: #ffffff;
          }
          .beauty-products-header {
            text-align: center;
            margin-bottom: 80px;
          }
          .beauty-products-header h2 {
            font-size: 56px;
            margin: 0 0 20px;
            color: #4c1d95;
            font-weight: 400;
            letter-spacing: 2px;
          }
          .beauty-products-header p {
            font-size: 20px;
            color: #6b21a8;
            font-style: italic;
            margin: 0;
          }
          .beauty-products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 40px;
            max-width: 1400px;
            margin: 0 auto;
          }
          .beauty-product-card {
            background: #ffffff;
            border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
            transition: all 0.3s;
            border: 1px solid rgba(192, 132, 252, 0.2);
          }
          .beauty-product-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 40px rgba(168, 85, 247, 0.2);
            border-color: #a855f7;
          }
          .beauty-product-image {
            width: 100%;
            height: 320px;
            background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 100px;
            position: relative;
            overflow: hidden;
          }
          .beauty-product-image::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(192, 132, 252, 0.3) 0%, transparent 70%);
            animation: shimmer 3s ease-in-out infinite;
          }
          @keyframes shimmer {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(180deg); }
          }
          .beauty-product-info {
            padding: 32px;
          }
          .beauty-product-category {
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: #a855f7;
            font-weight: 600;
            margin-bottom: 12px;
          }
          .beauty-product-info h3 {
            font-size: 26px;
            margin: 0 0 12px;
            color: #4c1d95;
            font-weight: 400;
            letter-spacing: 1px;
          }
          .beauty-product-info p {
            font-size: 16px;
            color: #6b21a8;
            margin: 0 0 20px;
            line-height: 1.6;
            font-style: italic;
          }
          .beauty-product-price {
            font-size: 32px;
            font-weight: 600;
            color: #7c3aed;
            margin-bottom: 20px;
          }
          .beauty-product-btn {
            display: inline-block;
            width: 100%;
            padding: 14px;
            background: linear-gradient(135deg, #a855f7 0%, #9333ea 100%);
            color: #ffffff;
            text-decoration: none;
            text-align: center;
            border-radius: 50px;
            font-weight: 600;
            letter-spacing: 1px;
            transition: all 0.3s;
          }
          .beauty-product-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 20px rgba(168, 85, 247, 0.4);
          }
          .beauty-features {
            padding: 100px 32px;
            background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%);
          }
          .beauty-features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 40px;
            max-width: 1200px;
            margin: 0 auto;
          }
          .beauty-feature-card {
            text-align: center;
            background: #ffffff;
            padding: 40px 32px;
            border-radius: 24px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
            border: 1px solid rgba(192, 132, 252, 0.2);
            transition: all 0.3s;
          }
          .beauty-feature-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 30px rgba(168, 85, 247, 0.15);
            border-color: #a855f7;
          }
          .beauty-feature-icon {
            font-size: 56px;
            margin-bottom: 24px;
          }
          .beauty-feature-card h3 {
            font-size: 24px;
            margin: 0 0 16px;
            color: #4c1d95;
            font-weight: 400;
            letter-spacing: 1px;
          }
          .beauty-feature-card p {
            font-size: 16px;
            color: #6b21a8;
            line-height: 1.7;
            margin: 0;
            font-style: italic;
          }
          .beauty-testimonials {
            padding: 100px 32px;
            background: #ffffff;
          }
          .beauty-testimonials-header {
            text-align: center;
            margin-bottom: 80px;
          }
          .beauty-testimonials-header h2 {
            font-size: 56px;
            margin: 0 0 20px;
            color: #4c1d95;
            font-weight: 400;
            letter-spacing: 2px;
          }
          .beauty-testimonials-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 40px;
            max-width: 1200px;
            margin: 0 auto;
          }
          .beauty-testimonial-card {
            background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%);
            padding: 40px;
            border-radius: 24px;
            border: 1px solid rgba(192, 132, 252, 0.3);
            position: relative;
          }
          .beauty-testimonial-card::before {
            content: '"';
            position: absolute;
            top: 20px;
            left: 30px;
            font-size: 80px;
            color: rgba(168, 85, 247, 0.2);
            font-family: Georgia, serif;
            line-height: 1;
          }
          .beauty-testimonial-stars {
            color: #fbbf24;
            font-size: 20px;
            margin-bottom: 20px;
          }
          .beauty-testimonial-text {
            font-size: 17px;
            line-height: 1.8;
            color: #4c1d95;
            margin: 0 0 24px;
            font-style: italic;
            position: relative;
            z-index: 1;
          }
          .beauty-testimonial-author {
            display: flex;
            align-items: center;
            gap: 16px;
          }
          .beauty-testimonial-author-avatar {
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: linear-gradient(135deg, #a855f7 0%, #9333ea 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            font-weight: 600;
            color: #ffffff;
            box-shadow: 0 4px 15px rgba(168, 85, 247, 0.3);
          }
          .beauty-testimonial-author-info h4 {
            font-size: 18px;
            margin: 0 0 4px;
            color: #4c1d95;
            font-weight: 600;
          }
          .beauty-testimonial-author-info p {
            font-size: 14px;
            margin: 0;
            color: #6b21a8;
            font-style: italic;
          }
          .beauty-cta-section {
            padding: 120px 32px;
            text-align: center;
            background: linear-gradient(135deg, #a855f7 0%, #9333ea 100%);
            position: relative;
            overflow: hidden;
          }
          .beauty-cta-section::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -20%;
            width: 600px;
            height: 600px;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
            border-radius: 50%;
          }
          .beauty-cta-content {
            position: relative;
            z-index: 1;
          }
          .beauty-cta-section h2 {
            font-size: 64px;
            margin: 0 0 24px;
            color: #ffffff;
            font-weight: 400;
            letter-spacing: 2px;
          }
          .beauty-cta-section p {
            font-size: 22px;
            color: #f3e8ff;
            max-width: 700px;
            margin: 0 auto 50px;
            line-height: 1.7;
            font-style: italic;
          }
          .beauty-cta-section a {
            display: inline-block;
            padding: 22px 60px;
            background: #ffffff;
            color: #7c3aed;
            text-decoration: none;
            font-weight: 600;
            font-size: 18px;
            letter-spacing: 1px;
            border-radius: 50px;
            box-shadow: 0 4px 25px rgba(0, 0, 0, 0.2);
            transition: all 0.3s;
          }
          .beauty-cta-section a:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 35px rgba(0, 0, 0, 0.3);
          }
          .beauty-footer {
            background: #ffffff;
            border-top: 1px solid rgba(192, 132, 252, 0.2);
            padding: 80px 32px 40px;
          }
          .beauty-footer-container {
            max-width: 1400px;
            margin: 0 auto;
          }
          .beauty-footer-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 60px;
            margin-bottom: 60px;
          }
          .beauty-footer-section h3 {
            font-size: 20px;
            margin: 0 0 24px;
            color: #4c1d95;
            font-weight: 400;
            letter-spacing: 1px;
          }
          .beauty-footer-section p,
          .beauty-footer-section a {
            font-size: 15px;
            color: #6b21a8;
            line-height: 1.8;
            text-decoration: none;
            display: block;
            margin-bottom: 12px;
            font-weight: 300;
            font-style: italic;
          }
          .beauty-footer-section a:hover {
            color: #4c1d95;
          }
          .beauty-footer-bottom {
            border-top: 1px solid rgba(192, 132, 252, 0.2);
            padding-top: 40px;
            text-align: center;
            font-size: 14px;
            color: #9333ea;
            font-weight: 300;
          }
          @media (max-width: 768px) {
            .beauty-hero h1 {
              font-size: 48px;
            }
            .beauty-products-header h2,
            .beauty-testimonials-header h2 {
              font-size: 40px;
            }
            .beauty-cta-section h2 {
              font-size: 48px;
            }
          }
        </style>
      </head>
      <body>
        <header class="beauty-topbar">
          <div class="beauty-topbar-container">
            <a href="#" class="beauty-logo">Beauty</a>
            <nav class="beauty-nav">
              <a href="#">Produkty</a>
              <a href="#">O nas</a>
              <a href="#">Poradnik</a>
              <a href="#">Kontakt</a>
            </nav>
          </div>
        </header>

        <section class="beauty-hero">
          <div class="beauty-hero-content">
            <div class="beauty-hero-badge">✨ Nowa Kolekcja</div>
            <h1>Odkryj Swoje Naturalne Piękno</h1>
            <p>
              Ekskluzywne kosmetyki stworzone z myślą o Twojej skórze. 
              Naturalne składniki, luksusowa formuła i niepowtarzalny efekt.
            </p>
            <div class="beauty-hero-cta">
              <a href="#" class="beauty-primary">Przeglądaj Kolekcję</a>
              <a href="#" class="beauty-secondary">Dowiedz Się Więcej</a>
            </div>
          </div>
        </section>

        <section class="beauty-products">
          <div class="beauty-products-header">
            <h2>Nasze Produkty</h2>
            <p>Wybierz to, co najlepsze dla Twojej skóry</p>
          </div>
          <div class="beauty-products-grid">
            <article class="beauty-product-card">
              <div class="beauty-product-image">💄</div>
              <div class="beauty-product-info">
                <div class="beauty-product-category">Makijaż</div>
                <h3>Paleta Cieni Premium</h3>
                <p>Intensywne kolory, długotrwała trwałość i delikatna formuła dla Twoich powiek.</p>
                <div class="beauty-product-price">149 zł</div>
                <a href="#" class="beauty-product-btn">Dodaj do koszyka</a>
              </div>
            </article>
            <article class="beauty-product-card">
              <div class="beauty-product-image">🧴</div>
              <div class="beauty-product-info">
                <div class="beauty-product-category">Pielęgnacja</div>
                <h3>Serum Witaminowe</h3>
                <p>Odżywcze serum z witaminą C i kwasem hialuronowym dla promiennej cery.</p>
                <div class="beauty-product-price">199 zł</div>
                <a href="#" class="beauty-product-btn">Dodaj do koszyka</a>
              </div>
            </article>
            <article class="beauty-product-card">
              <div class="beauty-product-image">💋</div>
              <div class="beauty-product-info">
                <div class="beauty-product-category">Usta</div>
                <h3>Szminka Matowa</h3>
                <p>Długotrwała szminka w intensywnych kolorach z matowym wykończeniem.</p>
                <div class="beauty-product-price">79 zł</div>
                <a href="#" class="beauty-product-btn">Dodaj do koszyka</a>
              </div>
            </article>
            <article class="beauty-product-card">
              <div class="beauty-product-image">✨</div>
              <div class="beauty-product-info">
                <div class="beauty-product-category">Highlighter</div>
                <h3>Rozświetlacz Twarzy</h3>
                <p>Dodaj blasku swojej cerze z naszym kultowym rozświetlaczem w perłowym odcieniu.</p>
                <div class="beauty-product-price">129 zł</div>
                <a href="#" class="beauty-product-btn">Dodaj do koszyka</a>
              </div>
            </article>
          </div>
        </section>

        <section class="beauty-features">
          <div class="beauty-features-grid">
            <div class="beauty-feature-card">
              <div class="beauty-feature-icon">🌿</div>
              <h3>Naturalne Składniki</h3>
              <p>Wszystkie nasze produkty zawierają wyłącznie naturalne, certyfikowane składniki pochodzenia roślinnego.</p>
            </div>
            <div class="beauty-feature-card">
              <div class="beauty-feature-icon">✨</div>
              <h3>Luksusowa Formuła</h3>
              <p>Zaawansowane formuły opracowane przez ekspertów, które zapewniają najlepsze rezultaty.</p>
            </div>
            <div class="beauty-feature-card">
              <div class="beauty-feature-icon">💚</div>
              <h3>Bez Testów na Zwierzętach</h3>
              <p>Jesteśmy dumni z tego, że wszystkie nasze produkty są cruelty-free i wegańskie.</p>
            </div>
            <div class="beauty-feature-card">
              <div class="beauty-feature-icon">🎁</div>
              <h3>Ekskluzywne Opakowania</h3>
              <p>Każdy produkt jest starannie zapakowany, tworząc niezapomniane doświadczenie zakupowe.</p>
            </div>
          </div>
        </section>

        <section class="beauty-testimonials">
          <div class="beauty-testimonials-header">
            <h2>Opinie Klientek</h2>
            <p>Co mówią o naszych produktach</p>
          </div>
          <div class="beauty-testimonials-grid">
            <div class="beauty-testimonial-card">
              <div class="beauty-testimonial-stars">★★★★★</div>
              <p class="beauty-testimonial-text">
                Najlepsze kosmetyki, jakie kiedykolwiek używałam! Serum witaminowe całkowicie 
                zmieniło moją cerę. Skóra jest promienna i nawilżona. Polecam z całego serca!
              </p>
              <div class="beauty-testimonial-author">
                <div class="beauty-testimonial-author-avatar">KW</div>
                <div class="beauty-testimonial-author-info">
                  <h4>Katarzyna Wiśniewska</h4>
                  <p>Klientka od 2 lat</p>
                </div>
              </div>
            </div>
            <div class="beauty-testimonial-card">
              <div class="beauty-testimonial-stars">★★★★★</div>
              <p class="beauty-testimonial-text">
                Paleta cieni to absolutny must-have! Kolory są intensywne, łatwo się nakładają 
                i trzymają cały dzień. Opakowanie jest piękne, a jakość produktu na najwyższym poziomie.
              </p>
              <div class="beauty-testimonial-author">
                <div class="beauty-testimonial-author-avatar">AM</div>
                <div class="beauty-testimonial-author-info">
                  <h4>Anna Majewska</h4>
                  <p>Make-up artist</p>
                </div>
              </div>
            </div>
            <div class="beauty-testimonial-card">
              <div class="beauty-testimonial-stars">★★★★★</div>
              <p class="beauty-testimonial-text">
                Szminki są niesamowite! Długotrwałe, nie wysuszają ust i mają piękne kolory. 
                Cieszę się, że marka jest cruelty-free. To ważne dla mnie jako weganki.
              </p>
              <div class="beauty-testimonial-author">
                <div class="beauty-testimonial-author-avatar">MK</div>
                <div class="beauty-testimonial-author-info">
                  <h4>Magdalena Kowalczyk</h4>
                  <p>Blogerka beauty</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="beauty-cta-section">
          <div class="beauty-cta-content">
            <h2>Dołącz do Klubu Piękna</h2>
            <p>
              Zapisz się do naszego newslettera i otrzymaj 15% zniżki na pierwsze zamówienie. 
              Otrzymuj ekskluzywne oferty, porady beauty i informacje o nowościach jako pierwsza.
            </p>
            <a href="#">Zapisz się Teraz</a>
          </div>
        </section>

        <footer class="beauty-footer">
          <div class="beauty-footer-container">
            <div class="beauty-footer-grid">
              <div class="beauty-footer-section">
                <h3>Beauty</h3>
                <p>Ekskluzywne kosmetyki stworzone z myślą o Twojej skórze. Naturalne składniki i luksusowa formuła.</p>
              </div>
              <div class="beauty-footer-section">
                <h3>Produkty</h3>
                <a href="#">Makijaż</a>
                <a href="#">Pielęgnacja</a>
                <a href="#">Usta</a>
                <a href="#">Highlighter</a>
              </div>
              <div class="beauty-footer-section">
                <h3>Informacje</h3>
                <a href="#">O nas</a>
                <a href="#">Kontakt</a>
                <a href="#">Zwroty</a>
                <a href="#">Dostawa</a>
              </div>
              <div class="beauty-footer-section">
                <h3>Kontakt</h3>
                <p>email@beauty.pl</p>
                <p>+48 123 456 789</p>
                <p>ul. Piękna 1<br>00-000 Warszawa</p>
              </div>
            </div>
            <div class="beauty-footer-bottom">
              <p>&copy; 2024 Beauty. Wszystkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  `,
};

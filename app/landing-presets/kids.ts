export const kidsPreset = {
  label: "Szablon kids",
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Kids Collection</title>
        <style>
          body {
            margin: 0;
            background: #fef3c7;
            color: #1f2937;
            font-family: 'Comic Sans MS', 'Arial Rounded MT Bold', sans-serif;
          }
          .kids-hero {
            padding: 80px 32px;
            text-align: center;
            background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #f97316 100%);
            position: relative;
            overflow: hidden;
          }
          .kids-hero::before {
            content: '🎈';
            position: absolute;
            top: 20px;
            right: 50px;
            font-size: 80px;
            opacity: 0.3;
            animation: float 3s ease-in-out infinite;
          }
          .kids-hero::after {
            content: '⭐';
            position: absolute;
            bottom: 30px;
            left: 80px;
            font-size: 60px;
            opacity: 0.3;
            animation: float 2s ease-in-out infinite;
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          .kids-hero-content {
            position: relative;
            z-index: 1;
          }
          .kids-hero h1 {
            font-size: 64px;
            margin: 0 0 24px;
            color: #ffffff;
            text-shadow: 3px 3px 0px rgba(0, 0, 0, 0.2);
            font-weight: 700;
          }
          .kids-hero p {
            font-size: 22px;
            max-width: 650px;
            margin: 0 auto 40px;
            color: #ffffff;
            text-shadow: 2px 2px 0px rgba(0, 0, 0, 0.1);
            font-weight: 500;
          }
          .kids-hero-cta {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
          }
          .kids-hero-cta a {
            padding: 18px 40px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 700;
            font-size: 18px;
            transition: all 0.3s;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          }
          .kids-hero-cta a.kids-primary {
            background: #ffffff;
            color: #f97316;
          }
          .kids-hero-cta a.kids-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
          }
          .kids-hero-cta a.kids-secondary {
            background: #10b981;
            color: #ffffff;
          }
          .kids-hero-cta a.kids-secondary:hover {
            background: #059669;
            transform: translateY(-3px);
          }
          .kids-products {
            padding: 80px 32px;
            background: #ffffff;
          }
          .kids-products-header {
            text-align: center;
            margin-bottom: 60px;
          }
          .kids-products-header h2 {
            font-size: 52px;
            margin: 0 0 16px;
            color: #1f2937;
            font-weight: 700;
          }
          .kids-products-header p {
            font-size: 20px;
            color: #6b7280;
            margin: 0;
          }
          .kids-products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 32px;
            max-width: 1400px;
            margin: 0 auto;
          }
          .kids-product-card {
            background: #ffffff;
            border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s, box-shadow 0.3s;
            border: 4px solid transparent;
          }
          .kids-product-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
            border-color: #fbbf24;
          }
          .kids-product-image {
            width: 100%;
            height: 280px;
            background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 80px;
          }
          .kids-product-info {
            padding: 24px;
          }
          .kids-product-info h3 {
            font-size: 24px;
            margin: 0 0 12px;
            color: #1f2937;
            font-weight: 700;
          }
          .kids-product-info p {
            font-size: 16px;
            color: #6b7280;
            margin: 0 0 16px;
            line-height: 1.5;
          }
          .kids-product-price {
            font-size: 28px;
            font-weight: 700;
            color: #f97316;
            margin-bottom: 16px;
          }
          .kids-product-btn {
            display: inline-block;
            padding: 12px 24px;
            background: #fbbf24;
            color: #1f2937;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 700;
            transition: all 0.3s;
          }
          .kids-product-btn:hover {
            background: #f59e0b;
            transform: scale(1.05);
          }
          .kids-features {
            padding: 80px 32px;
            background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
          }
          .kids-features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 40px;
            max-width: 1200px;
            margin: 0 auto;
          }
          .kids-feature-card {
            text-align: center;
            background: #ffffff;
            padding: 32px 24px;
            border-radius: 20px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          }
          .kids-feature-icon {
            font-size: 64px;
            margin-bottom: 20px;
          }
          .kids-feature-card h3 {
            font-size: 22px;
            margin: 0 0 12px;
            color: #1f2937;
            font-weight: 700;
          }
          .kids-feature-card p {
            font-size: 16px;
            color: #6b7280;
            line-height: 1.6;
            margin: 0;
          }
          .kids-cta-section {
            padding: 100px 32px;
            text-align: center;
            background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          }
          .kids-cta-section h2 {
            font-size: 56px;
            margin: 0 0 24px;
            color: #1f2937;
            font-weight: 700;
          }
          .kids-cta-section p {
            font-size: 22px;
            color: #6b7280;
            max-width: 650px;
            margin: 0 auto 40px;
            font-weight: 500;
          }
          .kids-cta-section a {
            display: inline-block;
            padding: 20px 50px;
            background: #f97316;
            color: #ffffff;
            text-decoration: none;
            font-weight: 700;
            font-size: 18px;
            border-radius: 50px;
            box-shadow: 0 4px 15px rgba(249, 115, 22, 0.4);
            transition: all 0.3s;
          }
          .kids-cta-section a:hover {
            background: #ea580c;
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(249, 115, 22, 0.5);
          }
          .kids-header {
            padding: 16px 32px;
            background: #ffffff;
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
            position: sticky;
            top: 0;
            z-index: 100;
          }
          .kids-header-container {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .kids-logo {
            font-size: 28px;
            font-weight: 700;
            color: #f97316;
            text-decoration: none;
            font-family: 'Comic Sans MS', 'Arial Rounded MT Bold', sans-serif;
          }
          .kids-nav {
            display: flex;
            gap: 24px;
          }
          .kids-nav a {
            color: #4b5563;
            text-decoration: none;
            font-weight: 700;
            transition: color 0.3s;
          }
          .kids-nav a:hover {
            color: #f97316;
          }
          .kids-footer {
             background: #ffffff;
             padding: 40px 32px;
             text-align: center;
             margin-top: 0;
          }
          @media (max-width: 768px) {
            .kids-hero h1 {
              font-size: 42px;
            }
            .kids-products-header h2 {
              font-size: 36px;
            }
            .kids-cta-section h2 {
              font-size: 40px;
            }
          }
        </style>
      </head>
      <body>
        <header class="kids-header">
          <div class="kids-header-container">
             <a href="#" class="kids-logo">KidsJoy</a>
             <nav class="kids-nav">
               <a href="#">Zabawki</a>
               <a href="#">Ubranka</a>
               <a href="#">Promocje</a>
             </nav>
          </div>
        </header>
        <section class="kids-hero">
          <div class="kids-hero-content">
            <h1>🎉 Świat Pełen Kolorów! 🎉</h1>
            <p>
              Odkryj naszą magiczną kolekcję ubrań i zabawek dla dzieci. 
              Bezpieczne, kolorowe i pełne radości produkty, które pokochają Twoje maluchy!
            </p>
            <div class="kids-hero-cta">
              <a href="#" class="kids-primary">Zobacz Kolekcję</a>
              <a href="#" class="kids-secondary">🎁 Promocje</a>
            </div>
          </div>
        </section>

        <section class="kids-products">
          <div class="kids-products-header">
            <h2>Nasze Produkty</h2>
            <p>Wszystko, czego potrzebuje Twoje dziecko</p>
          </div>
          <div class="kids-products-grid">
            <article class="kids-product-card">
              <div class="kids-product-image">👕</div>
              <div class="kids-product-info">
                <h3>Ubranka dla Maluchów</h3>
                <p>Materiały przyjazne dla skóry, wygodne i kolorowe ubranka w różnych rozmiarach.</p>
                <div class="kids-product-price">od 49 zł</div>
                <a href="#" class="kids-product-btn">Kup Teraz</a>
              </div>
            </article>
            <article class="kids-product-card">
              <div class="kids-product-image">🧸</div>
              <div class="kids-product-info">
                <h3>Zabawki Edukacyjne</h3>
                <p>Rozwijające kreatywność i wyobraźnię zabawki, które uczą przez zabawę.</p>
                <div class="kids-product-price">od 39 zł</div>
                <a href="#" class="kids-product-btn">Kup Teraz</a>
              </div>
            </article>
            <article class="kids-product-card">
              <div class="kids-product-image">👟</div>
              <div class="kids-product-info">
                <h3>Buty Sportowe</h3>
                <p>Wygodne i trwałe buty idealne do zabawy i aktywności na świeżym powietrzu.</p>
                <div class="kids-product-price">od 89 zł</div>
                <a href="#" class="kids-product-btn">Kup Teraz</a>
              </div>
            </article>
            <article class="kids-product-card">
              <div class="kids-product-image">🎨</div>
              <div class="kids-product-info">
                <h3>Zestawy Kreatywne</h3>
                <p>Farby, kredki, plastelina i inne materiały do twórczej zabawy dla małych artystów.</p>
                <div class="kids-product-price">od 29 zł</div>
                <a href="#" class="kids-product-btn">Kup Teraz</a>
              </div>
            </article>
          </div>
        </section>

        <section class="kids-features">
          <div class="kids-features-grid">
            <div class="kids-feature-card">
              <div class="kids-feature-icon">✅</div>
              <h3>Bezpieczne Materiały</h3>
              <p>Wszystkie produkty są certyfikowane i wykonane z bezpiecznych, nietoksycznych materiałów.</p>
            </div>
            <div class="kids-feature-card">
              <div class="kids-feature-icon">🎨</div>
              <h3>Kolorowe Wzory</h3>
              <p>Radosne kolory i przyjazne wzory, które rozwijają wyobraźnię i sprawiają radość.</p>
            </div>
            <div class="kids-feature-card">
              <div class="kids-feature-icon">📏</div>
              <h3>Różne Rozmiary</h3>
              <p>Dostępne rozmiary od 0 do 14 lat, aby dopasować produkty do każdego dziecka.</p>
            </div>
            <div class="kids-feature-card">
              <div class="kids-feature-icon">🚚</div>
              <h3>Szybka Dostawa</h3>
              <p>Darmowa dostawa przy zamówieniach powyżej 150 zł. Realizacja w 24-48 godzin.</p>
            </div>
          </div>
        </section>

        <section class="kids-cta-section">
          <h2>🎁 Dołącz do Klubu Malucha!</h2>
          <p>
            Zapisz się do naszego newslettera i otrzymaj 20% zniżki na pierwsze zamówienie. 
            Otrzymuj ekskluzywne oferty i informacje o nowościach jako pierwszy!
          </p>
          <a href="#">Zapisz się Teraz</a>
        </section>
        <footer class="kids-footer">
           <p>&copy; 2024 KidsJoy. Wszystkie prawa zastrzeżone. 🎈</p>
        </footer>
      </body>
    </html>
  `,
};

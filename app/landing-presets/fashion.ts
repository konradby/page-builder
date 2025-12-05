export const fashionPreset = {
  label: "Szablon fashion",
  html: `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Fashion Collection</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Lato:wght@300;400;700&display=swap');

          body {
            margin: 0;
            background: #ffffff;
            color: #1a1a1a;
            font-family: 'Lato', sans-serif;
            line-height: 1.6;
          }
          h1, h2, h3, h4 {
            font-family: 'Cinzel', serif;
            font-weight: 400;
            margin-top: 0;
          }
          .fashion-topbar {
            background: #ffffff;
            border-bottom: 1px solid #f0f0f0;
            padding: 20px 40px;
            position: sticky;
            top: 0;
            z-index: 100;
          }
          .fashion-topbar-container {
            max-width: 1600px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .fashion-logo {
            font-size: 24px;
            font-family: 'Cinzel', serif;
            color: #000000;
            letter-spacing: 2px;
            text-decoration: none;
            text-transform: uppercase;
            font-weight: 600;
          }
          .fashion-nav {
            display: flex;
            gap: 32px;
          }
          .fashion-nav a {
            color: #333333;
            text-decoration: none;
            font-size: 13px;
            letter-spacing: 1px;
            text-transform: uppercase;
            transition: color 0.3s;
            font-weight: 400;
          }
          .fashion-nav a:hover {
            color: #8c7b6e;
          }
          .fashion-icons {
            display: flex;
            gap: 20px;
            font-size: 18px;
            color: #333;
          }
          .fashion-hero {
            padding: 0;
            text-align: center;
            position: relative;
            height: 80vh;
            min-height: 600px;
            background-color: #f9f7f5;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
          }
          /* Symulacja zdjęcia w tle dla hero */
          .fashion-hero-bg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(to right, #fdfbf9 50%, #f2efeb 50%);
            z-index: 0;
          }
          .fashion-hero-content {
            position: relative;
            z-index: 1;
            max-width: 800px;
            padding: 40px;
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(5px);
            border: 1px solid rgba(255, 255, 255, 0.5);
          }
          .fashion-hero h1 {
            font-size: 48px;
            margin: 0 0 24px;
            letter-spacing: 2px;
            color: #1a1a1a;
            text-transform: uppercase;
          }
          .fashion-hero p {
            font-size: 16px;
            max-width: 500px;
            margin: 0 auto 32px;
            color: #555;
            font-style: italic;
          }
          .fashion-hero-cta {
            display: flex;
            justify-content: center;
            gap: 16px;
          }
          .fashion-hero-cta a {
            padding: 14px 36px;
            text-decoration: none;
            font-size: 13px;
            text-transform: uppercase;
            letter-spacing: 2px;
            transition: all 0.3s;
            border: 1px solid #1a1a1a;
          }
          .fashion-hero-cta a.fashion-primary {
            background: #1a1a1a;
            color: #ffffff;
          }
          .fashion-hero-cta a.fashion-primary:hover {
            background: #333;
            border-color: #333;
          }
          .fashion-hero-cta a.fashion-secondary {
            background: transparent;
            color: #1a1a1a;
          }
          .fashion-hero-cta a.fashion-secondary:hover {
            background: #1a1a1a;
            color: #fff;
          }
          .fashion-categories {
            padding: 80px 40px;
            background: #ffffff;
          }
          .fashion-categories-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            max-width: 1600px;
            margin: 0 auto;
          }
          .fashion-category-card {
            position: relative;
            height: 500px;
            background: #f5f5f5;
            display: flex;
            align-items: flex-end;
            justify-content: center;
            text-decoration: none;
            overflow: hidden;
            transition: all 0.5s ease;
          }
          .fashion-category-card:hover .fashion-category-img {
            transform: scale(1.05);
          }
          .fashion-category-img {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-size: cover;
            background-position: center;
            transition: transform 0.8s ease;
            /* Placeholder colors for images */
            background-color: #e8e4e1;
          }
          .fashion-category-overlay {
            position: relative;
            z-index: 1;
            background: #ffffff;
            padding: 15px 30px;
            margin-bottom: 40px;
            text-align: center;
            min-width: 150px;
            transition: all 0.3s;
          }
          .fashion-category-card:hover .fashion-category-overlay {
            background: #1a1a1a;
          }
          .fashion-category-overlay h3 {
            margin: 0;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: #1a1a1a;
            font-family: 'Lato', sans-serif;
            font-weight: 400;
          }
          .fashion-category-card:hover .fashion-category-overlay h3 {
            color: #ffffff;
          }
          .fashion-new-arrivals {
            padding: 80px 40px;
            background: #ffffff;
          }
          .fashion-section-title {
            text-align: center;
            margin-bottom: 60px;
          }
          .fashion-section-title h2 {
            font-size: 32px;
            letter-spacing: 2px;
            margin-bottom: 10px;
            text-transform: uppercase;
          }
          .fashion-section-title p {
            color: #888;
            font-style: italic;
          }
          .fashion-products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 40px 20px;
            max-width: 1600px;
            margin: 0 auto;
          }
          .fashion-product-card {
            background: #ffffff;
            transition: all 0.3s;
            cursor: pointer;
          }
          .fashion-product-image-wrapper {
            position: relative;
            overflow: hidden;
            aspect-ratio: 3/4;
            margin-bottom: 16px;
            background-color: #f9f9f9;
          }
          .fashion-product-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 40px;
            color: #ddd;
          }
          .fashion-product-card:hover .fashion-product-image {
            transform: scale(1.03);
          }
          .fashion-product-tags {
            position: absolute;
            top: 10px;
            left: 10px;
            display: flex;
            flex-direction: column;
            gap: 5px;
          }
          .fashion-tag {
            padding: 4px 8px;
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
            background: #ffffff;
            color: #1a1a1a;
          }
          .fashion-tag.new {
            background: #1a1a1a;
            color: #ffffff;
          }
          .fashion-product-info {
            text-align: left;
          }
          .fashion-product-name {
            font-size: 14px;
            font-weight: 400;
            margin: 0 0 6px;
            color: #1a1a1a;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .fashion-product-price {
            font-size: 14px;
            color: #555;
            font-family: 'Lato', sans-serif;
          }
          .fashion-about-section {
            padding: 100px 40px;
            background: #f9f7f5;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: center;
            max-width: 1600px;
            margin: 0 auto;
          }
          .fashion-about-content h2 {
            font-size: 36px;
            margin-bottom: 24px;
            text-transform: uppercase;
            letter-spacing: 2px;
          }
          .fashion-about-content p {
            font-size: 16px;
            color: #555;
            margin-bottom: 32px;
            max-width: 500px;
          }
          .fashion-about-image {
            height: 500px;
            background: #e8e4e1;
            width: 100%;
          }
          .fashion-newsletter {
            padding: 80px 20px;
            text-align: center;
            background: #1a1a1a;
            color: #ffffff;
          }
          .fashion-newsletter h2 {
            font-size: 28px;
            margin-bottom: 16px;
            letter-spacing: 2px;
            text-transform: uppercase;
            color: #ffffff;
          }
          .fashion-newsletter p {
            color: #ccc;
            margin-bottom: 32px;
            font-size: 14px;
          }
          .fashion-newsletter-form {
            display: flex;
            justify-content: center;
            max-width: 500px;
            margin: 0 auto;
            border-bottom: 1px solid #555;
          }
          .fashion-newsletter-input {
            flex: 1;
            background: transparent;
            border: none;
            padding: 12px 0;
            color: #ffffff;
            font-family: 'Lato', sans-serif;
            outline: none;
          }
          .fashion-newsletter-input::placeholder {
            color: #666;
          }
          .fashion-newsletter-btn {
            background: transparent;
            border: none;
            color: #ffffff;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-size: 12px;
            cursor: pointer;
            padding: 0 20px;
          }
          .fashion-footer {
            background: #ffffff;
            padding: 80px 40px 40px;
            border-top: 1px solid #f0f0f0;
          }
          .fashion-footer-grid {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr 1fr;
            gap: 40px;
            max-width: 1600px;
            margin: 0 auto 60px;
          }
          .fashion-footer-col h4 {
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 24px;
            font-family: 'Lato', sans-serif;
            font-weight: 700;
          }
          .fashion-footer-links a {
            display: block;
            color: #666;
            text-decoration: none;
            margin-bottom: 12px;
            font-size: 13px;
            transition: color 0.3s;
          }
          .fashion-footer-links a:hover {
            color: #000;
          }
          .fashion-footer-bottom {
            text-align: center;
            padding-top: 40px;
            border-top: 1px solid #f0f0f0;
            color: #999;
            font-size: 12px;
          }
          @media (max-width: 1024px) {
            .fashion-categories-grid {
              grid-template-columns: repeat(2, 1fr);
            }
            .fashion-about-section {
              grid-template-columns: 1fr;
              padding: 60px 20px;
            }
          }
          @media (max-width: 768px) {
            .fashion-topbar {
              padding: 15px 20px;
            }
            .fashion-nav {
              display: none; /* Mobile menu would be needed */
            }
            .fashion-hero h1 {
              font-size: 32px;
            }
            .fashion-categories-grid {
              grid-template-columns: 1fr;
            }
            .fashion-footer-grid {
              grid-template-columns: 1fr;
              gap: 30px;
            }
          }
        </style>
      </head>
      <body>
        <header class="fashion-topbar">
          <div class="fashion-topbar-container">
            <a href="#" class="fashion-logo">LUMIÈRE</a>
            <nav class="fashion-nav">
              <a href="#">Nowości</a>
              <a href="#">Kolekcja</a>
              <a href="#">Buty</a>
              <a href="#">Akcesoria</a>
              <a href="#">Sale</a>
            </nav>
            <div class="fashion-icons">
              <span>PL / EN</span>
              <span>Konto</span>
              <span>Koszyk (0)</span>
            </div>
          </div>
        </header>

        <section class="fashion-hero">
          <div class="fashion-hero-bg"></div>
          <div class="fashion-hero-content">
            <h1>Nowa Kolekcja Jesień/Zima</h1>
            <p>
              Odkryj ponadczasową elegancję i najwyższą jakość materiałów.
              Stworzone dla kobiet ceniących klasykę w nowoczesnym wydaniu.
            </p>
            <div class="fashion-hero-cta">
              <a href="#" class="fashion-primary">Zobacz Kolekcję</a>
              <a href="#" class="fashion-secondary">O Nas</a>
            </div>
          </div>
        </section>

        <section class="fashion-categories">
          <div class="fashion-categories-grid">
            <a href="#" class="fashion-category-card">
              <div class="fashion-category-img" style="background-color: #e6dcd3;"></div>
              <div class="fashion-category-overlay">
                <h3>Swetry</h3>
              </div>
            </a>
            <a href="#" class="fashion-category-card">
              <div class="fashion-category-img" style="background-color: #d9d0c7;"></div>
              <div class="fashion-category-overlay">
                <h3>Płaszcze</h3>
              </div>
            </a>
            <a href="#" class="fashion-category-card">
              <div class="fashion-category-img" style="background-color: #cec2b8;"></div>
              <div class="fashion-category-overlay">
                <h3>Sukienki</h3>
              </div>
            </a>
          </div>
        </section>

        <section class="fashion-new-arrivals">
          <div class="fashion-section-title">
            <h2>Wybrane dla Ciebie</h2>
            <p>Najchętniej wybierane modele tego sezonu</p>
          </div>
          
          <div class="fashion-products-grid">
            <article class="fashion-product-card">
              <div class="fashion-product-image-wrapper">
                <div class="fashion-product-tags">
                  <span class="fashion-tag new">New</span>
                </div>
                <div class="fashion-product-image">🧥</div>
              </div>
              <div class="fashion-product-info">
                <h3 class="fashion-product-name">Wełniany płaszcz Camel</h3>
                <div class="fashion-product-price">899.00 PLN</div>
              </div>
            </article>

            <article class="fashion-product-card">
              <div class="fashion-product-image-wrapper">
                <div class="fashion-product-image">🧶</div>
              </div>
              <div class="fashion-product-info">
                <h3 class="fashion-product-name">Sweter Kaszmirowy Beige</h3>
                <div class="fashion-product-price">459.00 PLN</div>
              </div>
            </article>

            <article class="fashion-product-card">
              <div class="fashion-product-image-wrapper">
                <div class="fashion-product-tags">
                  <span class="fashion-tag">Bestseller</span>
                </div>
                <div class="fashion-product-image">👗</div>
              </div>
              <div class="fashion-product-info">
                <h3 class="fashion-product-name">Sukienka Jedwabna Midi</h3>
                <div class="fashion-product-price">699.00 PLN</div>
              </div>
            </article>

            <article class="fashion-product-card">
              <div class="fashion-product-image-wrapper">
                <div class="fashion-product-image">👢</div>
              </div>
              <div class="fashion-product-info">
                <h3 class="fashion-product-name">Skórzane Botki Black</h3>
                <div class="fashion-product-price">599.00 PLN</div>
              </div>
            </article>
          </div>
        </section>

        <section class="fashion-about-section">
          <div class="fashion-about-image"></div>
          <div class="fashion-about-content">
            <h2>O marce LUMIÈRE</h2>
            <p>
              Jesteśmy polską marką odzieżową stworzoną z miłości do minimalizmu i naturalnych tkanin. 
              Nasze kolekcje powstają w krótkich seriach, dbając o każdy detal wykończenia.
              Wierzymy, że jakość obroni się sama, a klasyka nigdy nie wychodzi z mody.
            </p>
            <a href="#" style="text-decoration: underline; color: #1a1a1a; text-transform: uppercase; font-size: 13px; letter-spacing: 1px;">Czytaj więcej</a>
          </div>
        </section>

        <section class="fashion-newsletter">
          <h2>Zostań z nami</h2>
          <p>Zapisz się do newslettera i otrzymaj 10% zniżki na pierwsze zakupy</p>
          <form class="fashion-newsletter-form">
            <input type="email" class="fashion-newsletter-input" placeholder="Twój adres email">
            <button type="submit" class="fashion-newsletter-btn">Zapisz się</button>
          </form>
        </section>

        <footer class="fashion-footer">
          <div class="fashion-footer-grid">
            <div class="fashion-footer-col">
              <a href="#" class="fashion-logo" style="font-size: 20px; display: block; margin-bottom: 20px;">LUMIÈRE</a>
              <p style="color: #666; font-size: 13px; line-height: 1.8;">
                Ponadczasowa elegancja w nowoczesnym wydaniu.<br>
                Materiały najwyższej jakości.<br>
                Made in Poland.
              </p>
            </div>
            <div class="fashion-footer-col">
              <h4>Sklep</h4>
              <div class="fashion-footer-links">
                <a href="#">Nowości</a>
                <a href="#">Bestsellery</a>
                <a href="#">Kolekcje</a>
                <a href="#">Karty podarunkowe</a>
              </div>
            </div>
            <div class="fashion-footer-col">
              <h4>Informacje</h4>
              <div class="fashion-footer-links">
                <a href="#">O nas</a>
                <a href="#">Kontakt</a>
                <a href="#">Wysyłka i zwroty</a>
                <a href="#">Regulamin</a>
              </div>
            </div>
            <div class="fashion-footer-col">
              <h4>Kontakt</h4>
              <div class="fashion-footer-links">
                <a href="#">hello@lumiere.pl</a>
                <a href="#">+48 123 456 789</a>
                <span style="display:block; color: #666; font-size: 13px; margin-top: 10px;">Pon-Pt: 9:00 - 17:00</span>
              </div>
            </div>
          </div>
          <div class="fashion-footer-bottom">
            <p>&copy; 2024 LUMIÈRE Store. Wszelkie prawa zastrzeżone.</p>
          </div>
        </footer>
      </body>
    </html>
  `,
};

"use client";

export default function home() {
  return (
    <main className="store">

      {/* TOP BRAND HEADER */}
      <header className="header">
        <div className="brand">
            <h1>=NORTHLAND=</h1>
            <h1>LINEN-HUB</h1>
          <p>=WEAVE · STYLE · LIVE BETTER=</p>
        </div>

        <nav>
          <a href="#home">.HOME.</a>
          <a href="/mens">.MEN.</a>
          <a href="/women">.WOMEN.</a>
          <a href="/fabrics">.LINEN FABRICS.</a>
          <a href="/product">.PRODUCT.</a>
          <a href="#about">.ABOUT US.</a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span>THE NATURAL LINEN COLLECTION</span>
          <h2>
            Elegance in
            <br />
            Every Thread.
          </h2>
          <p>
            Discover effortless linen fashion made for
            comfort, simplicity and timeless style.
          </p>
          <a href="#collections" className="main-button">
            DISCOVER OUR COLLECTION
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro" id="about">
        <span>OUR PHILOSOPHY</span>
        <h2>Natural by Choice. Elegant by Design.</h2>
        <p>
          We believe in simple fashion that feels beautiful.
          Explore natural linen clothing and fabrics designed
          for everyday comfort and effortless elegance.
        </p>
      </section>

      {/* COLLECTIONS */}
      <section className="collections" id="collections">

        <div className="section-title">
          <span>EXPLORE NORTHLAND</span>
          <h2>Our Collections</h2>
          <p>Find your own expression of natural style.</p>
        </div>

        <div className="collection-grid">

          {/* MEN */}
          <a href="/mens" className="collection-card men">
            <div className="card-content">
              <span>EVERYDAY SOPHISTICATION</span>
              <h3>Men's Linen</h3>
              <p>Shirts · Trousers · Casual Wear</p>
              <b>EXPLORE →</b>
            </div>
          </a>

          {/* WOMEN */}
          <a href="/women" className="collection-card women">
            <div className="card-content">
              <span>EFFORTLESS FEMININITY</span>
              <h3>Women's Linen</h3>
              <p>Dresses · Shirts · Co-ord Sets</p>
              <b>EXPLORE →</b>
            </div>
          </a>

          {/* FABRICS */}
          <a href="/fabrics" className="collection-card fabrics">
            <div className="card-content">
              <span>MADE FOR CREATIVITY</span>
              <h3>Linen Fabrics</h3>
              <p>Natural Textures · Beautiful Colours</p>
              <b>EXPLORE →</b>
            </div>
         </a>
         {/* PRODUCT*/}
         <a href="/product" className="shop-button">
           SHOP NOW
         </a>
         </div>
      </section>

      {/* MEN'S FEATURE */}
      <section className="feature men-feature" id="men">
        <div>
          <span>THE MEN'S EDIT</span>
          <h2>Simple. Refined. Comfortable.</h2>
          <p>
            Discover relaxed linen shirts, classic trousers
            and versatile everyday essentials.
          </p>
          <a href="/mens">VIEW MEN'S COLLECTION →</a>
        </div>
      </section>

      {/* WOMEN'S FEATURE */}
      <section className="feature women-feature" id="women">
        <div>
          <span>THE WOMEN'S EDIT</span>
          <h2>Beauty in Every Detail.</h2>
          <p>
            Explore elegant linen dresses, relaxed shirts,
            coordinated outfits and timeless silhouettes.
          </p>
          <a href="/women">VIEW WOMEN'S COLLECTION →</a>
        </div>
      </section>

      {/* FABRICS */}
      <section className="fabric-section" id="fabrics">
        <span>FEEL THE DIFFERENCE</span>
        <h2>Pure Linen. Endless Possibilities.</h2>
        <p>
          Discover natural textures and beautiful fabrics
          for your personal style.
        </p>
        <a href="/fabrics">EXPLORE FABRICS →</a>
      </section>

      {/* FOOTER */}
      <footer>
        <h2>NORTHLAND- LINEN HUB</h2>
        <p>=WEAVE · STYLE · LIVE BETTER=</p>
        <div className="footer-links">
          <a href="#home">.HOME.</a>
          <a href="#men">.MEN.</a>
          <a href="#women">.WOMEN.</a>
          <a href="#fabrics">.LINEN FABRICS.</a>
        </div>
        <small>© 2026 NORTHLAND LINEN HUB. ALL RIGHTS RESERVED.</small>
      </footer>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .store {
          background: #f7f2e9;
          color: #51402e;
          font-family: Arial, sans-serif;
        }

        .header {
          background: #c7a065;
          text-align: center;
          padding: 22px 15px 18px;
        }

        .brand {
          display: flex;
          align-items: center;
          flex-direction: column;
          gap: 5px;
        }

        .brand img {
          width: 145px;
          height: 75px;
          object-fit: contain;
        }

        .brand h1 {
          font-family: Georgia, serif;
          font-weight: 500;
          font-size: 30px;
          letter-spacing: 3px;
          margin: 2px 0;
          color: #0b0600;
        }

        .brand p {
          font-size: 9px;
          letter-spacing: 4px;
          color: #0a0702;
          margin: 4px 0 15px;
        }

        nav {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 30px;
          padding-top: 15px;
          border-top: 1px solid #e3d8c8;
        }

        nav a {
          text-decoration: none;
          font-size: 11px;
          letter-spacing: 2px;
          color: #090501;
        }

        nav a:hover {
          color: #8f6a41;
        }

        .hero {
          min-height: 620px;
          display: flex;
          align-items: center;
          padding: 70px 9%;
          background-image:
            linear-gradient(
              90deg,
              rgba(39, 31, 23, 0.65),
              rgba(39, 31, 23, 0.08)
            ),
            url("https://clarvyna.com/cdn/shop/files/clarvyna-vestido-midi-lino-beige.jpg?v=1782564969&width=1946&utm_source=chatgpt.com");
          background-size: cover;
          background-position: center 35%;
          color: #fffaf2;
        }

        .hero-content {
          max-width: 600px;
        }

        .hero-content span,
        .section-title span,
        .intro span,
        .feature span,
        .fabric-section span {
          font-size: 10px;
          letter-spacing: 4px;
          color: #ce9954;
        }

        .hero h2 {
          font-family: Georgia, serif;
          font-size: clamp(48px, 7vw, 82px);
          font-weight: 400;
          line-height: 1.08;
          margin: 24px 0;
        }

        .hero-content p {
          max-width: 430px;
          line-height: 1.9;
          font-size: 15px;
          color: #f2e8dc;
        }

        .main-button {
          display: inline-block;
          margin-top: 24px;
          padding: 17px 28px;
          background: #b39570;
          color: white;
          text-decoration: none;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .main-button:hover {
          background: #8c7051;
        }

        .intro {
          text-align: center;
          max-width: 750px;
          margin: auto;
          padding: 100px 25px;
        }

        .intro h2,
        .section-title h2,
        .feature h2,
        .fabric-section h2 {
          font-family: Georgia, serif;
          font-size: clamp(34px, 4vw, 49px);
          font-weight: 400;
          color: #594531;
          line-height: 1.2;
        }

        .intro p,
        .section-title p {
          color: #857665;
          line-height: 1.9;
          font-size: 14px;
        }

        .collections {
          padding: 40px 6% 100px;
        }

        .section-title {
          text-align: center;
          margin-bottom: 45px;
        }

        .collection-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .collection-card {
          min-height: 480px;
          display: flex;
          align-items: flex-end;
          text-decoration: none;
          color: white;
          background-size: cover;
          background-position: center;
          position: relative;
          overflow: hidden;
          transition: background-size 0.4s;
        }

        .men {
          background-image:
            linear-gradient(
              to top,
              rgba(37, 29, 21, 0.78),
              transparent 75%
            ),
            url("https://www.andamen.com/cdn/shop/files/04_e6e2f742-b89e-46f7-bddf-87a51afc2bf9.jpg?v=1750852055&width=1946&utm_source=chatgpt.com");
          background-color: #c9b49a;
        }

        .women {
          background-image:
            linear-gradient(
              to top,
              rgba(37, 29, 21, 0.78),
              transparent 75%
            ),
            url("https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85");
          background-color: #c9b49a;
        }

        .fabrics {
          background-image:
            linear-gradient(
              to top,
              rgba(37, 29, 21, 0.78),
              transparent 75%
            ),
            url("https://images.unsplash.com/photo-1520004434532-668416a08753?auto=format&fit=crop&w=900&q=85");
          background-color: #c9b49a;
        }

        .card-content {
          padding: 30px;
        }

        .card-content span {
          font-size: 9px;
          letter-spacing: 2px;
        }

        .card-content h3 {
          font-family: Georgia, serif;
          font-size: 32px;
          font-weight: 400;
          margin: 12px 0;
        }

        .card-content p {
          font-size: 12px;
          color: #eee3d5;
        }

        .card-content b {
          display: inline-block;
          font-size: 10px;
          letter-spacing: 2px;
          margin-top: 14px;
          font-weight: 400;
        }

        .feature {
          min-height: 520px;
          display: flex;
          align-items: center;
          padding: 70px 9%;
          background-size: cover;
          background-position: center;
          margin-bottom: 20px;
        }

        .feature > div {
          max-width: 500px;
          padding: 35px;
          background: rgba(247, 242, 233, 0.9);
        }

        .feature p {
          color: #796a58;
          font-size: 14px;
          line-height: 1.9;
        }

        .feature a,
        .fabric-section a {
          display: inline-block;
          margin-top: 20px;
          color: #725638;
          text-decoration: none;
          font-size: 10px;
          letter-spacing: 2px;
          border-bottom: 1px solid #a68a66;
          padding-bottom: 7px;
        }

        .men-feature {
          background-image:
            url("https://kalapuri.com/cdn/shop/files/MKC1352_7-mens-dharma-paan-kapshi-kolhapuri-womens-paramparik-chapli-kolhapuri.jpg?v=1782280942&utm_source=chatgpt.com");
        }

        .women-feature {
          justify-content: flex-end;
          background-image:
            url("https://www.arienti.lk/cdn/shop/files/267502_EvelynDress_Week11Linen_2026_2.jpg?v=1774266798&utm_source=chatgpt.com");
        }

        .fabric-section {
          text-align: center;
          padding: 100px 25px;
          background: #e9dfd0;
        }

        .fabric-section p {
          color: #796b59;
          line-height: 1.8;
        }

        footer {
          text-align: center;
          background: #51402e;
          color: #f7f2e9;
          padding: 60px 20px;
        }

        footer h2 {
          font-family: Georgia, serif;
          font-size: 25px;
          letter-spacing: 3px;
          font-weight: 400;
        }

        footer p {
          font-size: 9px;
          letter-spacing: 4px;
          color: #d0b895;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 25px;
          margin: 30px 0;
        }

        .footer-links a {
          color: #f7f2e9;
          text-decoration: none;
          font-size: 12px;
        }

        footer small {
          font-size: 9px;
          letter-spacing: 2px;
          color: #d2c1a9;
        }

        @media (max-width: 800px) {
          .collection-grid {
            grid-template-columns: 1fr;
          }

          .collection-card {
            min-height: 450px;
          }

          nav {
            gap: 16px;
          }

          .feature {
            min-height: 450px;
            padding: 30px 5%;
          }
        }

        @media (max-width: 500px) {
          .brand h1 {
            font-size: 20px;
            letter-spacing: 2px;
          }

          .hero {
            min-height: 500px;
            padding: 45px 25px;
          }

          .feature > div {
            padding: 24px;
          }

          .feature h2 {
            font-size: 34px;
          }
        }
      `}</style>
    </main>
  );
}
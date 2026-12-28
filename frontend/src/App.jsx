
import "./App.css";

function App() {
  return (
    <div className="app-shell">

      {/* ========================================
          HEADER - GŁÓWNA NAWIGACJA
      ======================================== */}

      <header className="site-header">

        {/* LOGO I NAZWA */}
        <a className="brand" href="#home">

          <img
            src="/images/DISQRA_logo_transparent.png"
            alt=""
          />

          <span>DISQRA</span>

        </a>

        {/* LINKI NAGŁÓWKA */}
        <nav className="header-nav" aria-label="Nawigacja główna">

          <a href="#about">O projekcie</a>

          <a href="#how-it-works">Jak działa?</a>

          <a href="mailto:info@disqra.com">Kontakt</a>

        </nav>

      </header>


      {/* ========================================
          MAIN - GŁÓWNY UKŁAD STRONY
      ======================================== */}

      <main className="layout" id="how-it-works">


        {/* ========================================
            SEKCJA 1 - PRACA
        ======================================== */}

        <section className="candidate">

          <h2>Praca</h2>

          <nav aria-label="Menu pracy">

            <ul>

              <li>
                <a href="/oferty-pracy">Oferty pracy</a>
              </li>

              <li>
                <a href="/zapisane-oferty">Zapisane oferty pracy</a>
              </li>

              <li>
                <a href="/profil-pracownika">Profil pracownika</a>
              </li>

              <li>
                <a href="/cv">CV</a>
              </li>

              <li>
                <a href="/powiadomienia">Powiadomienia</a>
              </li>

            </ul>

          </nav>

        </section>


        {/* ========================================
            SEKCJA 2 - REKRUTACJA
        ======================================== */}

        <section className="employer">

          <h2>Rekrutacja</h2>

          <nav aria-label="Menu rekrutacji">

            <ul>

              <li>
                <a href="/dodaj-oferte">Dodaj ofertę pracy</a>
              </li>

              <li>
                <a href="/zarzadzanie-ofertami">
                  Zarządzanie ofertami pracy
                </a>
              </li>

              <li>
                <a href="/profil-rekrutera">Profil rekrutera</a>
              </li>

              <li>
                <a href="/baza-kandydatow">Baza kandydatów</a>
              </li>

              <li>
                <a href="/powiadomienia-rekrutacja">Powiadomienia</a>
              </li>

            </ul>

          </nav>

        </section>


        {/* ========================================
            SEKCJA 3 - DYSKUSJA
        ======================================== */}

        <section className="discussion">

          <h2>Dyskusja</h2>

          <nav aria-label="Menu dyskusji">

            <ul>

              <li>
                <a href="/dyskusja/oferty">Oferty</a>
              </li>

              <li>
                <a href="/dyskusja/firmy">Firmy</a>
              </li>

              <li>
                <a href="/forum">Forum</a>
              </li>

              <li>
                <a href="/powiadomienia-dyskusje">Powiadomienia</a>
              </li>

            </ul>

          </nav>

        </section>


        {/* ========================================
            SEKCJA 4 - FIRMA
        ======================================== */}

        <section className="company">

          <h2>Firma</h2>

          <nav aria-label="Menu firmy">

            <ul>

              <li>
                <a href="/lista-firm">Lista firm</a>
              </li>

              <li>
                <a href="/profil-firmy">Profil firmy</a>
              </li>

              <li>
                <a href="/punktacja-disqra">Punktacja Disqra</a>
              </li>

              <li>
                <a href="/powiadomienia-firmy">Powiadomienia</a>
              </li>

            </ul>

          </nav>

        </section>


        {/* ========================================
            LINIE ROZDZIELAJĄCE SEKCJE
        ======================================== */}

        <div className="line-horizontal"></div>

        <div className="line-vertical"></div>


        {/* ========================================
            CENTRALNE LOGO DISQRA
        ======================================== */}

        <section className="center" aria-label="Disqra">

          <img
            src="/images/DISQRA_logo_transparent.png"
            alt="Logo Disqra"
          />

        </section>

      </main>


      {/* ========================================
          FOOTER - STOPKA
      ======================================== */}

      <footer className="site-footer" id="about">

        {/* INFORMACJE O PROJEKCIE */}
        <div className="footer-left">

          <span className="copyright">
            © 2026 DISQRA
          </span>

          <span className="footer-slogan">
            Każda oferta rozpoczyna dyskusję.
          </span>

        </div>

        {/* WERSJA APLIKACJI */}
        <div className="footer-version">

          <span className="version-indicator"></span>

          <span>Wersja 0.1.0</span>

          <span className="version-label">MVP</span>

        </div>

      </footer>

    </div>
  );
}

export default App;

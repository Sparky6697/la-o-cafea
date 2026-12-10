function Header({ site, cartCount }) {
  return (
    <>
      <nav className="site-nav">
        <div className="container site-nav-inner">
          <a href="#despre" className="site-brand">
            <span>{site.name}</span>
            <img src="/logo.jpg" alt="Logo La o cafea" className="site-logo" />
          </a>
          <ul className="site-nav-links">
            <li>
              <a href="#despre">Despre</a>
            </li>
            <li>
              <a href="#meniu">Meniu</a>
            </li>
            <li>
              <a href="#comanda">
                Comanda{cartCount > 0 ? ` (${cartCount})` : ''}
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <header id="despre" className="hero">
        <div className="container">
          <p className="hero-tagline">{site.tagline}</p>
          <h1 className="hero-title">
            <span>{site.name}</span>
            <img src="/logo.jpg" alt="Logo La o cafea" className="hero-logo" />
          </h1>
          <p className="hero-description">{site.description}</p>

          <div className="info-grid">
            <div className="info-box">
              <div className="info-label">Program</div>
              {site.hours.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="info-box">
              <div className="info-label">Adresa</div>
              <p>{site.address}</p>
            </div>

            <div className="info-box">
              <div className="info-label">Telefon</div>
              <p>{site.phone}</p>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;

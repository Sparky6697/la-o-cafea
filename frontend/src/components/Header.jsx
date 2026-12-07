function Header({ site, cartCount }) {
  return (
    <>
      <nav className="site-nav">
        <div className="container site-nav-inner">
          <a href="#despre" className="site-brand">
            {site.name}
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
                Comandă{cartCount > 0 ? ` (${cartCount})` : ''}
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <header id="despre" className="hero">
        <div className="container">
          <p className="hero-tagline">{site.tagline}</p>
          <h1>{site.name}</h1>
          <p className="hero-description">{site.description}</p>

          <div className="info-grid">
            <div className="info-box">
              <div className="info-label">Program</div>
              {site.hours.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="info-box">
              <div className="info-label">Adresă</div>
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

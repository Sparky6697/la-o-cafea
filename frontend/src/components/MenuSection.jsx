function MenuSection({ items, currency, cart, onAddItem }) {
  function getQty(productId) {
    const found = cart.find((item) => item.productId === productId);
    return found ? found.quantity : 0;
  }

  return (
    <section id="meniu" className="page-section">
      <div className="container">
        <div className="section-header">
          <h2>Meniu</h2>
          <p className="section-subtitle">
            Alege produsele dorite pentru a le adăuga în comandă.
          </p>
        </div>

        <div className="menu-grid">
          {items.map((item) => {
            const qty = getQty(item.id);

            return (
              <article key={item.id} className="menu-item">
                <div>
                  <span className="menu-item-category">{item.category}</span>
                  <h3 className="menu-item-name">{item.name}</h3>
                  <p className="menu-item-desc">{item.description}</p>
                </div>

                <div className="menu-item-actions">
                  <span className="menu-item-price">
                    {item.price} {currency}
                  </span>
                  <button
                    type="button"
                    className={qty > 0 ? 'btn' : 'btn btn-secondary'}
                    onClick={() => onAddItem(item)}
                  >
                    {qty > 0 ? `Adaugă (${qty})` : 'Adaugă'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default MenuSection;

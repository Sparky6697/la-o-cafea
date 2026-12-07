function MenuSection({ items, currency, cart, onAddItem }) {
  // Collect unique category names in the order they appear in site.js
  const categories = [...new Set(items.map((item) => item.category))];

  function getQuantityInCart(productId) {
    const found = cart.find((entry) => entry.productId === productId);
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

        {categories.map((category) => {
          const categoryItems = items.filter(
            (item) => item.category === category
          );

          return (
            <div key={category} className="menu-group">
              <h3 className="menu-category-title">{category}</h3>
              <div className="menu-grid">
                {categoryItems.map((item) => {
                  const qty = getQuantityInCart(item.id);

                  return (
                    <article key={item.id} className="menu-item">
                      <div>
                        <h4 className="menu-item-name">{item.name}</h4>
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
          );
        })}
      </div>
    </section>
  );
}

export default MenuSection;

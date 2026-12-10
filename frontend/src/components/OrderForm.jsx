import { useState } from 'react';

function OrderForm({
  cart,
  orders,
  isDemo,
  currency,
  onChangeQty,
  onRemoveItem,
  onSendOrder,
}) {
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');

  const total = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  async function handleSubmit(event) {
    event.preventDefault();

    if (cart.length === 0) {
      setError('Adaugă cel puțin un produs din meniu.');
      return;
    }

    if (customerName.trim().length < 2) {
      setError('Introdu numele tău (minim 2 caractere).');
      return;
    }

    if (notes.trim().length > 150) {
      setError('Observațiile pot avea maxim 150 de caractere.');
      return;
    }

    setError('');

    const result = await onSendOrder({
      customerName: customerName.trim(),
      notes: notes.trim(),
      items: cart,
      total,
    });

    if (result.isDemo) {
      setConfirmation(
        'Serverul backend nu este conectat — comanda a fost salvată în modul demo local.'
      );
    } else {
      setConfirmation('Comanda a fost trimisă către server.');
    }

    setCustomerName('');
    setNotes('');
  }

  return (
    <section id="comanda" className="page-section">
      <div className="container">
        <div className="section-header">
          <h2>Comandă</h2>
          <p className="section-subtitle">
            Verifică produsele alese, completează numele și trimite comanda.
          </p>
        </div>

        {confirmation && (
          <div className="order-confirmation">
            <p>{confirmation}</p>
          </div>
        )}

        <div className="order-layout">
          <div className="order-card">
            <h3>Produse selectate</h3>

            {cart.length === 0 ? (
              <p className="empty-state">
                Nu ai selectat niciun produs încă. Apasă „Adaugă” din meniu.
              </p>
            ) : (
              <>
                <ul className="cart-list">
                  {cart.map((item) => (
                    <li key={item.productId} className="cart-row">
                      <div className="cart-item-info">
                        <span className="cart-item-name">{item.name}</span>
                        <span className="cart-item-unit">
                          {item.unitPrice} {currency} / buc
                        </span>
                      </div>

                      <div className="cart-row-right">
                        <div className="qty-controls">
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => onChangeQty(item.productId, -1)}
                          >
                            -
                          </button>
                          <span className="qty-value">{item.quantity}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => onChangeQty(item.productId, 1)}
                          >
                            +
                          </button>
                        </div>

                        <span className="cart-item-subtotal">
                          {item.unitPrice * item.quantity} {currency}
                        </span>

                        <button
                          type="button"
                          className="btn-link"
                          onClick={() => onRemoveItem(item.productId)}
                        >
                          Șterge
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="cart-total">
                  <span>Total</span>
                  <strong>
                    {total} {currency}
                  </strong>
                </div>
              </>
            )}
          </div>

          <form className="order-card" onSubmit={handleSubmit}>
            <h3>Detalii comandă</h3>

            <div className="form-field">
              <label htmlFor="customerName">Nume client *</label>
              <input
                id="customerName"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ex: Andrei Popescu"
              />
            </div>

            <div className="form-field">
              <label htmlFor="orderNotes">Observații (opțional)</label>
              <textarea
                id="orderNotes"
                rows="3"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: fără zahăr, lapte de ovăz"
              />
              <small className="order-meta">{notes.length}/150 caractere</small>
            </div>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-full">
              Trimite comanda ({total} {currency})
            </button>
          </form>
        </div>

        <div className="orders-block">
          <h3>Comenzi trimise ({orders.length})</h3>
          {isDemo && (
            <p className="status-banner status-banner-demo">
              Mod demo local (backend-ul nu este pornit; comenzile rămân în
              localStorage).
            </p>
          )}

          {orders.length === 0 ? (
            <p className="empty-state">Nu există comenzi trimise încă.</p>
          ) : (
            <ul className="orders-list">
              {orders.map((order) => (
                <li key={order.id} className="order-history-item">
                  <div className="order-history-top">
                    <strong>{order.customerName}</strong>
                    <span>
                      {order.total} {currency}
                    </span>
                  </div>
                  <p className="order-history-items">
                    {order.items
                      .map((item) => `${item.quantity} x ${item.name}`)
                      .join(', ')}
                  </p>
                  {order.notes && (
                    <p className="order-history-notes">
                      Observații: {order.notes}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default OrderForm;

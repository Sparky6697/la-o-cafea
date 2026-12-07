import { useState } from 'react';

function OrderForm({
  cart,
  currency,
  lastOrder,
  isSubmitting,
  onUpdateQuantity,
  onRemoveItem,
  onSubmitOrder,
  onClearConfirmation,
}) {
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const total = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = customerName.trim();
    const trimmedNotes = notes.trim();

    if (cart.length === 0) {
      setError('Adaugă cel puțin un produs din meniu înainte să trimiți comanda.');
      return;
    }

    if (trimmedName.length < 2) {
      setError('Introdu numele tău (minim 2 caractere).');
      return;
    }

    if (trimmedNotes.length > 150) {
      setError('Observațiile pot avea maxim 150 de caractere.');
      return;
    }

    setError('');
    await onSubmitOrder({
      customerName: trimmedName,
      notes: trimmedNotes,
      items: cart,
      total,
    });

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

        {lastOrder && (
          <div className="order-confirmation" role="status">
            <div className="order-confirmation-header">
              <h3>Comandă confirmată (#{lastOrder.id})</h3>
              <button
                type="button"
                className="btn-link"
                onClick={onClearConfirmation}
              >
                Închide
              </button>
            </div>
            <p>
              Mulțumim, <strong>{lastOrder.customerName}</strong>! Comanda ta a
              fost înregistrată.
            </p>
            {lastOrder.isDemo && (
              <p className="confirmation-demo-note">
                Serverul backend nu este conectat — comanda a fost salvată în
                modul demo local.
              </p>
            )}
            <ul className="confirmation-items">
              {lastOrder.items.map((item) => (
                <li key={item.productId}>
                  {item.quantity} x {item.name} — {item.unitPrice * item.quantity}{' '}
                  {currency}
                </li>
              ))}
            </ul>
            {lastOrder.notes && (
              <p className="confirmation-notes">
                Observații: {lastOrder.notes}
              </p>
            )}
            <p className="confirmation-total">
              Total: {lastOrder.total} {currency}
            </p>
          </div>
        )}

        <div className="order-layout">
          <div className="order-card">
            <h3>Produse selectate</h3>

            {cart.length === 0 ? (
              <p className="empty-state">
                Nu ai selectat încă niciun produs. Apasă „Adaugă” pe orice
                produs din meniu.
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
                            aria-label={`Scade cantitatea pentru ${item.name}`}
                            onClick={() => onUpdateQuantity(item.productId, -1)}
                          >
                            -
                          </button>
                          <span className="qty-value">{item.quantity}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Crește cantitatea pentru ${item.name}`}
                            onClick={() => onUpdateQuantity(item.productId, 1)}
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
                  <span>Total de plată</span>
                  <strong>
                    {total} {currency}
                  </strong>
                </div>
              </>
            )}
          </div>

          <form className="order-card" onSubmit={handleSubmit} noValidate>
            <h3>Detalii comandă</h3>

            <div className="form-field">
              <label htmlFor="customerName">Nume client *</label>
              <input
                id="customerName"
                type="text"
                value={customerName}
                onChange={(event) => {
                  setCustomerName(event.target.value);
                  if (error) setError('');
                }}
                placeholder="Ex: Andrei Popescu"
              />
            </div>

            <div className="form-field">
              <label htmlFor="orderNotes">Observații (opțional)</label>
              <textarea
              
                id="orderNotes"
                rows="3"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Ex: fără zahăr, lapte de ovăz, ridicare la 10:30"
              />
              <small className="order-meta">{notes.length}/150 caractere</small>
            </div>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-full"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Se trimite comanda...'
                : `Trimite comanda (${total} ${currency})`}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default OrderForm;

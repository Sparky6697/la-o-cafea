function formatOrderDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';

  return date.toLocaleString('ro-RO', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function OrderList({
  orders,
  currency,
  isLoading,
  isDemo,
  onClearDemoOrders,
}) {
  return (
    <section className="page-section">
      <div className="container">
        <div className="orders-header">
          <div>
            <h2>Comenzi trimise ({orders.length})</h2>
            <p className="section-subtitle">
              Istoricul comenzilor recente din sesiunea curentă.
            </p>
          </div>

          {isDemo && orders.length > 0 && (
            <button
              type="button"
              className="btn-link"
              onClick={onClearDemoOrders}
            >
              Șterge comenzile demo
            </button>
          )}
        </div>

        <div
          className={
            isDemo
              ? 'status-banner status-banner-demo'
              : 'status-banner status-banner-live'
          }
        >
          {isDemo
            ? 'Serverul backend nu este conectat — aplicația rulează în modul demo local (comenzile sunt salvate în browser).'
            : 'Conectat la serverul backend — comenzile sunt salvate prin API.'}
        </div>

        {isLoading ? (
          <p className="empty-state">Se încarcă comenzile...</p>
        ) : orders.length === 0 ? (
          <p className="empty-state">
            Nu există încă comenzi înregistrate. Trimite o comandă din
            formularul de mai sus.
          </p>
        ) : (
          <ul className="orders-list">
            {orders.map((order) => (
              <li key={order.id} className="order-history-item">
                <div className="order-history-top">
                  <div>
                    <strong>{order.customerName}</strong>
                    <span className="order-meta">
                      {' '}
                      · #{order.id}
                      {order.createdAt
                        ? ` · ${formatOrderDate(order.createdAt)}`
                        : ''}
                    </span>
                  </div>
                  <span className="order-status-tag">
                    {order.status === 'RECEIVED' ? 'Primită' : order.status}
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

                <p className="order-history-total">
                  Total: {order.total} {currency}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default OrderList;

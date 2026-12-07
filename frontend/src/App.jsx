import { useState } from 'react';
import { siteConfig } from './config/site';
import Header from './components/Header';
import MenuSection from './components/MenuSection';
import OrderForm from './components/OrderForm';

function App() {
  const [cart, setCart] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function handleAddItem(product) {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.productId === product.id
      );

      if (existing) {
        return currentCart.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentCart,
        {
          productId: product.id,
          name: product.name,
          unitPrice: product.price,
          quantity: 1,
        },
      ];
    });
  }

  function handleUpdateQuantity(productId, delta) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveItem(productId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.productId !== productId)
    );
  }

  function handleSubmitOrder(orderPayload) {
    // Stage 3 will send this payload to POST /api/orders with localStorage fallback
    const createdOrder = {
      id: Date.now(),
      ...orderPayload,
      status: 'RECEIVED',
      createdAt: new Date().toISOString(),
    };

    setLastOrder(createdOrder);
    setCart([]);
  }

  return (
    <div>
      <Header site={siteConfig} cartCount={cartCount} />

      <main>
        <MenuSection
          items={siteConfig.menu}
          currency={siteConfig.currency}
          cart={cart}
          onAddItem={handleAddItem}
        />

        <OrderForm
          cart={cart}
          currency={siteConfig.currency}
          lastOrder={lastOrder}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onSubmitOrder={handleSubmitOrder}
          onClearConfirmation={() => setLastOrder(null)}
        />
      </main>

      <footer className="site-footer">
        <div className="container">
          {siteConfig.name} — {siteConfig.address}
        </div>
      </footer>
    </div>
  );
}

export default App;

import { useEffect, useState } from 'react';
import { siteConfig } from './config/site';
import {
  clearDemoOrders,
  createOrder,
  fetchOrders,
} from './services/ordersApi';
import Header from './components/Header';
import MenuSection from './components/MenuSection';
import OrderForm from './components/OrderForm';
import OrderList from './components/OrderList';

function App() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isLoadingOrders, setIsLoadingOrders] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    async function loadOrders() {
      const result = await fetchOrders();
      setOrders(result.orders);
      setIsDemoMode(result.isDemo);
      setIsLoadingOrders(false);
    }

    loadOrders();
  }, []);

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

  async function handleSubmitOrder(orderPayload) {
    setIsSubmitting(true);
    const result = await createOrder(orderPayload);

    setLastOrder({ ...result.order, isDemo: result.isDemo });
    setOrders((currentOrders) => [result.order, ...currentOrders]);
    setIsDemoMode(result.isDemo);
    setCart([]);
    setIsSubmitting(false);
  }

  function handleClearDemoOrders() {
    clearDemoOrders();
    setOrders([]);
    setLastOrder(null);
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
          isSubmitting={isSubmitting}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onSubmitOrder={handleSubmitOrder}
          onClearConfirmation={() => setLastOrder(null)}
        />

        <OrderList
          orders={orders}
          currency={siteConfig.currency}
          isLoading={isLoadingOrders}
          isDemo={isDemoMode}
          onClearDemoOrders={handleClearDemoOrders}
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

import { useEffect, useState } from 'react';
import { siteConfig } from './config/site';
import { getOrders, sendOrder } from './services/ordersApi';
import Header from './components/Header';
import MenuSection from './components/MenuSection';
import OrderForm from './components/OrderForm';

function App() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isDemo, setIsDemo] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    getOrders().then((result) => {
      setOrders(result.orders);
      setIsDemo(result.isDemo);
    });
  }, []);

  function handleAddItem(product) {
    const existing = cart.find((item) => item.productId === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          productId: product.id,
          name: product.name,
          unitPrice: product.price,
          quantity: 1,
        },
      ]);
    }
  }

  function handleChangeQty(productId, delta) {
    const updated = cart
      .map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + delta }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updated);
  }

  function handleRemoveItem(productId) {
    setCart(cart.filter((item) => item.productId !== productId));
  }

  async function handleSendOrder(orderData) {
    const result = await sendOrder(orderData);
    setOrders([result.order, ...orders]);
    setIsDemo(result.isDemo);
    setCart([]);
    return result;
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
          orders={orders}
          isDemo={isDemo}
          currency={siteConfig.currency}
          onChangeQty={handleChangeQty}
          onRemoveItem={handleRemoveItem}
          onSendOrder={handleSendOrder}
        />
      </main>

      <footer className="site-footer">
        <div className="container">
          {siteConfig.name} - {siteConfig.address}
        </div>
      </footer>
    </div>
  );
}

export default App;

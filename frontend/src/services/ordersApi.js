const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
const STORAGE_KEY = 'cafe_orders';

function loadLocalOrders() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

export async function getOrders() {
  try {
    const res = await fetch(`${API_URL}/api/orders`);
    if (!res.ok) throw new Error('Backend error');
    const data = await res.json();
    return { orders: data, isDemo: false };
  } catch {
    return { orders: loadLocalOrders(), isDemo: true };
  }
}

export async function sendOrder(order) {
  try {
    const res = await fetch(`${API_URL}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
    if (!res.ok) throw new Error('Backend error');
    const savedOrder = await res.json();
    return { order: savedOrder, isDemo: false };
  } catch {
    const demoOrder = {
      id: Date.now(),
      ...order,
      status: 'RECEIVED',
      createdAt: new Date().toISOString(),
    };

    const current = loadLocalOrders();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([demoOrder, ...current]));
    return { order: demoOrder, isDemo: true };
  }
}

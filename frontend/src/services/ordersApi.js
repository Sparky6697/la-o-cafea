const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:8080'
).replace(/\/$/, '');

const STORAGE_KEY = 'cafe_demo_orders';

function readLocalOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalOrders(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

export async function fetchOrders() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/orders`);

    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }

    const data = await response.json();
    const orders = Array.isArray(data) ? data : [];
    return { orders, isDemo: false };
  } catch {
    // Fallback to localStorage when the Spring Boot backend is not running
    return { orders: readLocalOrders(), isDemo: true };
  }
}

export async function createOrder(orderPayload) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderPayload),
    });

    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }

    const createdOrder = await response.json();
    return { order: createdOrder, isDemo: false };
  } catch {
    const demoOrder = {
      id: Date.now(),
      ...orderPayload,
      status: 'RECEIVED',
      createdAt: new Date().toISOString(),
    };

    const existing = readLocalOrders();
    writeLocalOrders([demoOrder, ...existing]);

    return { order: demoOrder, isDemo: true };
  }
}

export function clearDemoOrders() {
  localStorage.removeItem(STORAGE_KEY);
}

import { ORDERS, PRODUCTS } from "@/mock";
import type { Order } from "@/types/order";

/** Totals use current catalogue prices because the demo data stores no paid amounts. */
function withProducts(order: Order) {
  const lines = order.lines.flatMap(({ productId, quantity }) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    return product ? [{ product, quantity }] : [];
  });
  return { ...order, lines, total: lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0) };
}

export async function getOrders() {
  return ORDERS.map(withProducts);
}

export async function getOrder(id: string) {
  const order = ORDERS.find((o) => o.id === id);
  return order ? withProducts(order) : null;
}

import type { Order } from "@/types/order";

export const ORDERS: Order[] = [
  { id: "RM-INV-204817", date: "2026-12-02", method: "UPI", lines: [{ productId: "rm-101", quantity: 2 }, { productId: "rm-102", quantity: 1 }, { productId: "rm-109", quantity: 1 }] },
  { id: "RM-INV-198442", date: "2026-11-21", method: "Card", lines: [{ productId: "rm-115", quantity: 1 }, { productId: "rm-116", quantity: 1 }] },
];

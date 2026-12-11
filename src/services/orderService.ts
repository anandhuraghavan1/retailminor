import {
  extractArray,
  fetchBackend,
  type BackendCustomer,
  type BackendTransaction,
} from "@/lib/backendApi";
import { getProductsFromDb } from "@/lib/productsDb";
import type { Product } from "@/types/retail";

export interface ResolvedOrderLine {
  product: Product;
  quantity: number;
}

export interface ResolvedOrder {
  id: string;
  date: string;
  method: "UPI" | "Card";
  total: number;
  gatePassToken?: string;
  lines: ResolvedOrderLine[];
}

function mapTransactionToOrder(
  tx: BackendTransaction,
  products: Product[]
): ResolvedOrder {
  const lines: ResolvedOrderLine[] = (tx.items ?? []).map((item) => {
    const id = String(item.productId || item.id || "");
    const existing = products.find((p) => p.id === id);
    const unitPrice = Number(item.unitPrice ?? item.price ?? existing?.price ?? 0);
    const product: Product = existing ?? {
      id: id || item.name,
      name: item.name,
      barcode: "",
      category: "Pantry & Grains",
      price: unitPrice,
      unit: "1 unit",
      weightGrams: 0,
      stock: 0,
      reorderThreshold: 0,
      forecastDailyDemand: 0,
      aisle: "Store",
      brand: "RetailMiner",
      description: item.name,
      origin: "Store",
      rating: 4.5,
      emoji: "🛒",
      accentBg: "bg-emerald-50",
      frequentlyBoughtWith: [],
      tags: [],
    };
    return { product, quantity: item.quantity };
  });

  const computedTotal = lines.reduce(
    (sum, l) => sum + l.product.price * l.quantity,
    0
  );

  return {
    id: String(tx.receiptId || tx.transactionId || tx.id || tx._id || ""),
    date: tx.timestamp || tx.createdAt || new Date().toISOString(),
    method: tx.paymentMethod === "Card" ? "Card" : "UPI",
    total: Number(tx.grandTotal ?? tx.totalAmount ?? computedTotal),
    gatePassToken: tx.gatePassToken,
    lines,
  };
}

export async function getOrders(customerId = "default"): Promise<ResolvedOrder[]> {
  const [customerPayload, products] = await Promise.all([
    fetchBackend<BackendCustomer | { customer?: BackendCustomer }>(
      `/customers/${encodeURIComponent(customerId)}`
    ),
    getProductsFromDb(),
  ]);

  if (!customerPayload) return [];
  const customer =
    "customer" in customerPayload && customerPayload.customer
      ? customerPayload.customer
      : (customerPayload as BackendCustomer);

  const transactions = extractArray<BackendTransaction>(
    customer.transactions ?? customer.orders ?? customerPayload,
    ["transactions", "orders", "data"]
  );

  return transactions.map((tx) => mapTransactionToOrder(tx, products));
}

export async function getOrder(id: string): Promise<ResolvedOrder | null> {
  const [txPayload, products] = await Promise.all([
    fetchBackend<BackendTransaction | { transaction?: BackendTransaction }>(
      `/transactions/${encodeURIComponent(id)}`
    ),
    getProductsFromDb(),
  ]);

  if (!txPayload) return null;
  const tx =
    "transaction" in txPayload && txPayload.transaction
      ? txPayload.transaction
      : (txPayload as BackendTransaction);

  if (!tx || (!tx.id && !tx._id && !tx.receiptId && !tx.transactionId)) {
    return null;
  }

  return mapTransactionToOrder(tx, products);
}

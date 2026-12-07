"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { PRODUCTS, findProductByBarcode } from "@/data/products";
import {
  calculateBillSummary,
  getCartRecommendations,
} from "@/lib/recommendations";
import {
  CartItem,
  Product,
  RecommendationResult,
  SmartBasketTelemetry,
} from "@/types/retail";

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (
    product: Product,
    quantity?: number,
    source?: "web" | "smart-basket-scanner"
  ) => void;
  scanBarcode: (code: string) => { ok: boolean; message: string; product?: Product };
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  lastScanMessage: string | null;
  billSummary: ReturnType<typeof calculateBillSummary>;
  recommendations: RecommendationResult[];
  telemetry: SmartBasketTelemetry;
  weightMismatchGrams: number;
  setWeightMismatchGrams: (grams: number) => void;
  measuredWeightGrams: number;
  isWeightVerified: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "retailminer_smart_basket_v1";

const DEFAULT_TELEMETRY: SmartBasketTelemetry = {
  deviceId: "RM-BSK-042",
  firmware: "v2.4.1-esp32",
  esp32Status: "Online",
  batteryPercent: 87,
  loadCellConnected: true,
  scannerReady: true,
  wifiRssi: -54,
  lastHeartbeat: "Just now",
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [lastScanMessage, setLastScanMessage] = useState<string | null>(null);
  const [weightMismatchGrams, setWeightMismatchGrams] = useState(0);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { id: string; quantity: number; scannedAt: string; source: "web" | "smart-basket-scanner" }[];
        const restored: CartItem[] = [];
        for (const entry of parsed) {
          const prod = PRODUCTS.find((p) => p.id === entry.id);
          if (prod && entry.quantity > 0) {
            restored.push({
              product: prod,
              quantity: entry.quantity,
              scannedAt: entry.scannedAt,
              source: entry.source ?? "web",
            });
          }
        }
        setItems(restored);
      }
    } catch {
      // Ignore invalid local storage state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const compact = items.map((i) => ({
        id: i.product.id,
        quantity: i.quantity,
        scannedAt: i.scannedAt,
        source: i.source,
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (
      product: Product,
      quantity = 1,
      source: "web" | "smart-basket-scanner" = "web"
    ) => {
      setItems((prev) => {
        const idx = prev.findIndex((i) => i.product.id === product.id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + quantity,
            scannedAt: new Date().toISOString(),
            source,
          };
          return updated;
        }
        return [
          ...prev,
          {
            product,
            quantity,
            scannedAt: new Date().toISOString(),
            source,
          },
        ];
      });
      setLastScanMessage(`Scanned ${product.name} (${product.weightGrams}g)`);
    },
    []
  );

  const scanBarcode = useCallback(
    (code: string) => {
      const matched = findProductByBarcode(code);
      if (!matched) {
        const msg = `Barcode "${code}" not found in store catalog.`;
        setLastScanMessage(msg);
        return { ok: false, message: msg };
      }
      addItem(matched, 1, "smart-basket-scanner");
      return {
        ok: true,
        message: `Added ${matched.name} · ₹${matched.price} (${matched.weightGrams}g)`,
        product: matched,
      };
    },
    [addItem]
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setWeightMismatchGrams(0);
    setLastScanMessage(null);
  }, []);

  const billSummary = useMemo(() => calculateBillSummary(items), [items]);
  const recommendations = useMemo(
    () => getCartRecommendations(items, 4),
    [items]
  );

  const measuredWeightGrams = Math.max(
    0,
    billSummary.expectedWeightGrams + weightMismatchGrams
  );
  const isWeightVerified = Math.abs(weightMismatchGrams) <= 25;

  const value: CartContextValue = {
    items,
    isDrawerOpen,
    setDrawerOpen,
    addItem,
    scanBarcode,
    updateQuantity,
    removeItem,
    clearCart,
    lastScanMessage,
    billSummary,
    recommendations,
    telemetry: DEFAULT_TELEMETRY,
    weightMismatchGrams,
    setWeightMismatchGrams,
    measuredWeightGrams,
    isWeightVerified,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}

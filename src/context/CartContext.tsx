"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  fetchBackend,
  mapBackendProduct,
  type BackendSession,
} from "@/lib/backendApi";
import {
  calculateBillSummary,
  getCartRecommendations,
} from "@/lib/recommendations";
import { TELEMETRY } from "@/services/basketService";
import { useBasket } from "@/context/BasketContext";
import { useAuth } from "@/hooks/useAuth";
import {
  CartItem,
  Product,
  RecommendationResult,
  SmartBasketTelemetry,
} from "@/types/retail";

interface CartContextValue {
  items: CartItem[];
  catalog: Product[];
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (
    product: Product,
    quantity?: number,
    source?: "web" | "smart-basket-scanner"
  ) => void;
  scanBarcode: (
    code: string
  ) => Promise<{ ok: boolean; message: string; product?: Product }>;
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
  verificationStatus: string;
  sessionStatus: string | null;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "retailminer_smart_basket_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { basketId, sessionId } = useBasket();
  const { user } = useAuth();
  const cartKey = basketId
    ? `basket:${basketId}`
    : user?.email
    ? `user:${user.email}`
    : "guest";
  const [catalog, setCatalog] = useState<Product[]>([]);
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [lastScanMessage, setLastScanMessage] = useState<string | null>(null);
  const [weightMismatchGrams, setWeightMismatchGrams] = useState(0);
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([]);
  const [sessionState, setSessionState] = useState<{
    expectedTotalWeight: number;
    actualMeasuredWeight: number;
    verificationStatus: string;
    sessionStatus: string;
  } | null>(null);

  // Load live catalog from /api/products (backed by http://localhost:5000/api/products)
  useEffect(() => {
    fetch("/api/products")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.products)) {
          setCatalog(data.products);
        }
      })
      .catch(() => {});
  }, []);

  // Restore cart from MongoDB (/api/cart) or localStorage once catalog is available
  useEffect(() => {
    if (catalog.length === 0) return;
    let active = true;

    const restoreCart = async () => {
      try {
        const res = await fetch(`/api/cart?key=${encodeURIComponent(cartKey)}`);
        const data = res.ok ? await res.json() : null;
        if (!active) return;

        const remoteEntries = Array.isArray(data?.items) ? data.items : [];
        if (remoteEntries.length > 0) {
          const restored: CartItem[] = [];
          for (const entry of remoteEntries) {
            const prod = catalog.find((p) => p.id === entry.id);
            if (prod && entry.quantity > 0) {
              restored.push({
                product: prod,
                quantity: entry.quantity,
                scannedAt: entry.scannedAt || new Date().toISOString(),
                source: entry.source ?? "smart-basket-scanner",
              });
            }
          }
          setItems(restored);
          setHydrated(true);
          return;
        }
      } catch {
        // Fallback to localStorage below
      }

      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved && active) {
          const parsed = JSON.parse(saved) as {
            id: string;
            quantity: number;
            scannedAt: string;
            source: "web" | "smart-basket-scanner";
          }[];
          const restored: CartItem[] = [];
          for (const entry of parsed) {
            const prod = catalog.find((p) => p.id === entry.id);
            if (prod && entry.quantity > 0) {
              restored.push({
                product: prod,
                quantity: entry.quantity,
                scannedAt: entry.scannedAt,
                source: entry.source ?? "web",
              });
            }
          }
          if (restored.length > 0) setItems(restored);
        }
      } catch {
        // Ignore invalid local storage state
      } finally {
        if (active) setHydrated(true);
      }
    };

    restoreCart();
    return () => {
      active = false;
    };
  }, [catalog, cartKey]);

  // Poll active Smart Basket session from GET http://localhost:5000/api/sessions/:sessionId
  useEffect(() => {
    if (!sessionId) {
      setSessionState(null);
      return;
    }

    let active = true;
    const syncSession = async () => {
      const payload = await fetchBackend<{ session?: BackendSession } | BackendSession>(
        `/sessions/${encodeURIComponent(sessionId)}`
      );
      if (!active || !payload) return;
      const session =
        "session" in payload && payload.session
          ? payload.session
          : (payload as BackendSession);

      setSessionState({
        expectedTotalWeight: Number(session.expectedTotalWeight ?? 0),
        actualMeasuredWeight: Number(session.actualMeasuredWeight ?? 0),
        verificationStatus: session.verificationStatus ?? "Pending",
        sessionStatus: session.sessionStatus ?? "Active",
      });

      if (Array.isArray(session.items)) {
        const syncedItems: CartItem[] = [];
        for (const entry of session.items) {
          const itemId = String(entry.productId || entry.id || "");
          const prod =
            (entry.product ? mapBackendProduct(entry.product) : null) ||
            catalog.find((p) => p.id === itemId || p.barcode === entry.barcode);
          if (prod && entry.quantity > 0) {
            syncedItems.push({
              product: prod,
              quantity: entry.quantity,
              scannedAt: new Date().toISOString(),
              source: "smart-basket-scanner",
            });
          }
        }
        setItems(syncedItems);
      }
    };

    syncSession();
    const timer = setInterval(syncSession, 4000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [sessionId, catalog]);

  useEffect(() => {
    if (!hydrated) return;
    const compact = items.map((i) => ({
      id: i.product.id,
      quantity: i.quantity,
      scannedAt: i.scannedAt,
      source: i.source,
    }));

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }

    const timer = window.setTimeout(() => {
      fetch("/api/cart", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cartKey,
          basketId: basketId ?? undefined,
          userEmail: user?.email ?? undefined,
          items: compact,
        }),
      }).catch(() => {});
    }, 300);

    return () => window.clearTimeout(timer);
  }, [items, hydrated, cartKey, basketId, user?.email]);

  // Fetch recommendations from /api/recommendations
  useEffect(() => {
    fetch("/api/recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({ id: i.product.id, quantity: i.quantity })),
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.recommendations)) {
          setRecommendations(data.recommendations);
        } else {
          setRecommendations(getCartRecommendations(items, 4));
        }
      })
      .catch(() => {
        setRecommendations(getCartRecommendations(items, 4));
      });
  }, [items]);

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
    async (code: string) => {
      const trimmed = code.trim();
      let matched = catalog.find(
        (p) =>
          p.barcode === trimmed ||
          p.id.toLowerCase() === trimmed.toLowerCase()
      );

      if (!matched && trimmed) {
        try {
          const res = await fetch(
            `/api/products?barcode=${encodeURIComponent(trimmed)}`,
            { cache: "no-store" }
          );
          if (res.ok) {
            const data = await res.json();
            if (data?.product) {
              matched = data.product as Product;
              setCatalog((prev) =>
                prev.some((p) => p.id === matched!.id)
                  ? prev
                  : [...prev, matched!]
              );
            }
          }
        } catch {
          // Ignore network error and fall through to not-found message
        }
      }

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
    [addItem, catalog]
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
    fetch(`/api/cart?key=${encodeURIComponent(cartKey)}`, {
      method: "DELETE",
    }).catch(() => {});
  }, [cartKey]);

  const billSummary = useMemo(() => {
    const base = calculateBillSummary(items);
    if (sessionState) {
      return {
        ...base,
        expectedWeightGrams: sessionState.expectedTotalWeight,
      };
    }
    return base;
  }, [items, sessionState]);

  const measuredWeightGrams = sessionState
    ? sessionState.actualMeasuredWeight
    : Math.max(0, billSummary.expectedWeightGrams + weightMismatchGrams);

  const verificationStatus = sessionState
    ? sessionState.verificationStatus
    : Math.abs(weightMismatchGrams) <= 25
    ? "Verified"
    : "Mismatch";

  const isWeightVerified = verificationStatus === "Verified";

  const value: CartContextValue = {
    items,
    catalog,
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
    telemetry: TELEMETRY,
    weightMismatchGrams,
    setWeightMismatchGrams,
    measuredWeightGrams,
    isWeightVerified,
    verificationStatus,
    sessionStatus: sessionState?.sessionStatus ?? null,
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

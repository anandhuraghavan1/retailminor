"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

interface BasketContextValue {
  basketId: string | null;
  connect: (id: string) => void;
  disconnect: () => void;
  savedIds: string[];
  saveToList: (ids: string[], label: string) => void;
  removeFromList: (id: string) => void;
  clearList: () => void;
  notify: (message: string) => void;
}

const BasketContext = createContext<BasketContextValue | null>(null);
const KEY = "retailminer_basket_link_v1";

export function BasketProvider({ children }: { children: React.ReactNode }) {
  const [basketId, setBasketId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
      if (typeof saved.basketId === "string") setBasketId(saved.basketId);
      if (Array.isArray(saved.savedIds)) setSavedIds(saved.savedIds);
    } catch {
      // Ignore invalid stored state
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify({ basketId, savedIds }));
  }, [ready, basketId, savedIds]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const connect = useCallback((id: string) => {
    setBasketId(id);
    setToast(`Basket ${id} connected`);
  }, []);

  const disconnect = useCallback(() => {
    setBasketId(null);
    setToast("Basket disconnected");
  }, []);

  const saveToList = useCallback((ids: string[], label: string) => {
    setSavedIds((prev) => Array.from(new Set([...prev, ...ids])));
    setToast(`${label} saved to your shopping list`);
  }, []);

  const removeFromList = useCallback((id: string) => {
    setSavedIds((prev) => prev.filter((saved) => saved !== id));
  }, []);

  const clearList = useCallback(() => setSavedIds([]), []);

  return (
    <BasketContext.Provider
      value={{ basketId, connect, disconnect, savedIds, saveToList, removeFromList, clearList, notify: setToast }}
    >
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-24 z-50 flex justify-center px-4">
        {toast && (
          <p className="animate-rise rounded-full bg-ink px-5 py-3 text-sm font-medium text-white shadow-lg">
            {toast}
          </p>
        )}
      </div>
    </BasketContext.Provider>
  );
}

export function useBasket() {
  const ctx = useContext(BasketContext);
  if (!ctx) throw new Error("useBasket must be used within a BasketProvider");
  return ctx;
}

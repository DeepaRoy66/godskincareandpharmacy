"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { BranchOption } from "@/features/branches/branch.types";
import { CartDrawer } from "./cart-drawer";

export interface CartProductInput {
  id: number;
  slug: string;
  name: string;
  brandName: string;
  price: number;
  image: string;
  size: string;
  stock: number;
}

export interface CartItem extends CartProductInput {
  quantity: number;
}

interface ToastState {
  id: number;
  message: string;
  showCartAction?: boolean;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  hydrated: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: CartProductInput, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  notify: (message: string) => void;
}

const STORAGE_KEY = "god-cart-v1";

const CartContext = createContext<CartContextValue | null>(null);

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "number" &&
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.brandName === "string" &&
    typeof item.price === "number" &&
    typeof item.image === "string" &&
    typeof item.size === "string" &&
    typeof item.stock === "number" &&
    typeof item.quantity === "number" &&
    item.quantity > 0
  );
}

export function CartProvider({ children, branches }: { children: ReactNode; branches: BranchOption[] }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<number | null>(null);

  // Load persisted bag once on mount.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed.filter(isCartItem));
      }
    } catch {
      // Corrupt or unavailable storage — start with an empty bag.
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist after hydration so the initial empty state never overwrites storage.
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be full or disabled; the bag still works for this session.
    }
  }, [items, hydrated]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const notify = useCallback((message: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (product: CartProductInput, quantity = 1) => {
      if (product.stock <= 0) {
        notify(`${product.name} is out of stock right now.`);
        return;
      }

      setItems((current) => {
        const existing = current.find((item) => item.id === product.id);
        if (existing) {
          const nextQuantity = Math.min(existing.quantity + quantity, product.stock, 10);
          return current.map((item) => (item.id === product.id ? { ...item, quantity: nextQuantity, stock: product.stock } : item));
        }
        return [...current, { ...product, quantity: Math.min(quantity, product.stock, 10) }];
      });

      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      setToast({ id: Date.now(), message: `${product.name} added to your bag`, showCartAction: true });
      toastTimer.current = window.setTimeout(() => setToast(null), 3600);
    },
    [notify],
  );

  const removeItem = useCallback((productId: number) => {
    setItems((current) => current.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    setItems((current) =>
      current
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(0, Math.min(quantity, item.stock, 10)) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return {
      items,
      count,
      subtotal,
      isOpen,
      hydrated,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      notify,
    };
  }, [items, isOpen, hydrated, openCart, closeCart, addItem, removeItem, updateQuantity, clearCart, notify]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer branches={branches} />

      {/* Toast */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[120] flex justify-center px-4"
      >
        {toast ? (
          <div
            key={toast.id}
            className="pointer-events-auto flex max-w-[calc(100vw-2rem)] animate-toast-in items-center gap-3 rounded-full bg-forest py-2.5 pl-5 pr-2.5 text-sm font-semibold text-cream shadow-[0_24px_50px_-16px_rgba(11,42,33,0.65)]"
          >
            <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            <span className="truncate">{toast.message}</span>
            {toast.showCartAction ? (
              <button
                type="button"
                onClick={() => {
                  setToast(null);
                  setIsOpen(true);
                }}
                className="ml-1 shrink-0 rounded-full bg-cream px-3.5 py-1.5 text-xs font-bold text-forest transition hover:bg-white"
              >
                View bag
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>.");
  return context;
}

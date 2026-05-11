import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product } from "@/data/products";

export type CartItem = { product: Product; qty: number; color?: string };
type Ctx = {
  items: CartItem[];
  add: (p: Product, qty?: number, color?: string) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
};

const CartContext = createContext<Ctx | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem("us_cart") || "[]"); } catch { return []; }
  });
  useEffect(() => { localStorage.setItem("us_cart", JSON.stringify(items)); }, [items]);

  const add: Ctx["add"] = (p, qty = 1, color) =>
    setItems(prev => {
      const ex = prev.find(i => i.product.id === p.id);
      if (ex) return prev.map(i => i.product.id === p.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { product: p, qty, color }];
    });
  const remove = (id: string) => setItems(p => p.filter(i => i.product.id !== id));
  const setQty = (id: string, qty: number) =>
    setItems(p => p.map(i => i.product.id === id ? { ...i, qty: Math.max(1, qty) } : i));
  const clear = () => setItems([]);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.product.price, 0);

  return <CartContext.Provider value={{ items, add, remove, setQty, clear, count, total }}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be inside CartProvider");
  return c;
};

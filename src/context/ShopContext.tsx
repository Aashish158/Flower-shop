"use client";

import React, { createContext, useContext, useMemo, useRef, useState } from "react";

export interface CartEntry {
  name: string;
  price: number;
  unit?: string;
  qty: number;
}

export type DrawerMode = "cart" | "wishlist" | "store" | null;

interface ShopContextValue {
  // core state
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  cart: Record<string, CartEntry>;
  favourites: Record<string, number>;
  drawerMode: DrawerMode;
  setDrawerMode: (mode: DrawerMode) => void;
  toast: string | null;
  showToast: (message: string) => void;
  addToCart: (name: string, price: number, unit?: string) => void;
  updateCartQty: (name: string, delta: number) => void;
  toggleFavourite: (name: string, price: number) => void;
  totalCartItems: number;
  totalCartPrice: number;
  totalFavourites: number;
  // auth state
  isLoggedIn: boolean;
  login: (username: string, password: string) => void;
  logout: () => void;
  showLoginModal: boolean;
  setShowLoginModal: (show: boolean) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  // core state
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [favourites, setFavourites] = useState<Record<string, number>>({});
  const [drawerMode, setDrawerMode] = useState<DrawerMode>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2400);
  };

  const login = (username: string, password: string) => {
    // TODO: replace with real auth logic
    setIsLoggedIn(true);
    setShowLoginModal(false);
    showToast(`Welcome, ${username}`);
  };

  const logout = () => {
    setIsLoggedIn(false);
    showToast("Logged out");
  };

  const addToCart = (name: string, price: number, unit?: string) => {
    setCart(prev => {
      const existing = prev[name];
      return {
        ...prev,
        [name]: {
          name,
          price,
          unit,
          qty: existing ? existing.qty + 1 : 1,
        },
      };
    });
    showToast(`${name} added to cart`);
  };

  const updateCartQty = (name: string, delta: number) => {
    setCart(prev => {
      const existing = prev[name];
      if (!existing) return prev;
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      }
      return { ...prev, [name]: { ...existing, qty: nextQty } };
    });
  };

  const toggleFavourite = (name: string, price: number) => {
    const already = Object.prototype.hasOwnProperty.call(favourites, name);
    setFavourites(prev => {
      if (already) {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      }
      return { ...prev, [name]: price };
    });
    showToast(already ? `${name} removed from favourites` : `${name} saved to favourites`);
  };

  const totalCartItems = useMemo(() => Object.values(cart).reduce((s, i) => s + i.qty, 0), [cart]);
  const totalCartPrice = useMemo(() => Object.values(cart).reduce((s, i) => s + i.price * i.qty, 0), [cart]);
  const totalFavourites = useMemo(() => Object.keys(favourites).length, [favourites]);

  const value: ShopContextValue = {
    searchQuery,
    setSearchQuery,
    cart,
    favourites,
    drawerMode,
    setDrawerMode,
    toast,
    showToast,
    addToCart,
    updateCartQty,
    toggleFavourite,
    totalCartItems,
    totalCartPrice,
    totalFavourites,
    // auth
    isLoggedIn,
    login,
    logout,
    showLoginModal,
    setShowLoginModal,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within a ShopProvider");
  return ctx;
}

import { create } from 'zustand';
import type { Product } from './data';

interface CartItem {
  product: Product;
  quantity: number;
}

interface Store {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  toggleWishlist: (id: string) => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  cartTotal: () => number;
  cartCount: () => number;
}

// zustand not installed, use simple React context pattern instead
// We'll use a module-level store with listeners
type Listener = () => void;

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
}

const state: StoreState = {
  cart: [],
  wishlist: [],
  isCartOpen: false,
  isSearchOpen: false,
};

const listeners = new Set<Listener>();

function notify() {
  listeners.forEach(l => l());
}

export function getState() {
  return state;
}

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function addToCart(product: Product) {
  const existing = state.cart.find(i => i.product.id === product.id);
  if (existing) {
    state.cart = state.cart.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
  } else {
    state.cart = [...state.cart, { product, quantity: 1 }];
  }
  state.isCartOpen = true;
  notify();
}

export function removeFromCart(id: string) {
  state.cart = state.cart.filter(i => i.product.id !== id);
  notify();
}

export function updateQty(id: string, qty: number) {
  if (qty <= 0) {
    removeFromCart(id);
    return;
  }
  state.cart = state.cart.map(i => i.product.id === id ? { ...i, quantity: qty } : i);
  notify();
}

export function toggleWishlist(id: string) {
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter(w => w !== id);
  } else {
    state.wishlist = [...state.wishlist, id];
  }
  notify();
}

export function setCartOpen(open: boolean) {
  state.isCartOpen = open;
  notify();
}

export function setSearchOpen(open: boolean) {
  state.isSearchOpen = open;
  notify();
}

export function getCartTotal() {
  return state.cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
}

export function getCartCount() {
  return state.cart.reduce((sum, i) => sum + i.quantity, 0);
}

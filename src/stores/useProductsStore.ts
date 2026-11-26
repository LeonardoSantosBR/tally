import { create } from "zustand";
import type { ProductProps, ProductStoreProps } from "../types";
import { useMoneyEarnedStore } from "./useMoneyEarnedStore";

const totalOf = (product: ProductProps) => product.price * product.quantity;

const addMoney = (value: number) =>
  useMoneyEarnedStore.getState().addMoney(value);

export const useProductsStore = create<ProductStoreProps>((set, get) => ({
  products: [],

  addProduct: (product) => {
    set((state) => ({ products: [...state.products, product] }));
    addMoney(totalOf(product));
  },

  removeProduct: (name) => {
    const product = get().products.find((item) => item.name === name);

    if (!product) return;

    set((state) => ({
      products: state.products.filter((item) => item.name !== name),
    }));
    addMoney(-totalOf(product));
  },

  incrementProduct: (name, amount = 1) => {
    const product = get().products.find((item) => item.name === name);

    if (!product || amount <= 0) return;

    set((state) => ({
      products: state.products.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + amount }
          : item
      ),
    }));
    addMoney(product.price * amount);
  },

  decrementProduct: (name, amount = 1) => {
    const product = get().products.find((item) => item.name === name);

    if (!product) return;

    const removed = Math.min(product.quantity, amount);

    if (removed <= 0) return;

    set((state) => ({
      products: state.products.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity - removed }
          : item
      ),
    }));
    addMoney(-(product.price * removed));
  },

  editProduct: (name, updates) => {
    const product = get().products.find((item) => item.name === name);

    if (!product) return;

    const updated = { ...product, ...updates };

    set((state) => ({
      products: state.products.map((item) =>
        item.name === name ? updated : item
      ),
    }));
    addMoney(totalOf(updated) - totalOf(product));
  },

  clearProducts: () => set({ products: [] }),
}));

import { create } from 'zustand'

import type { ProductsStore } from '../types'

export const useProductsStore = create<ProductsStore>((set) => ({
  products: [],
  addProduct: (product) =>
    set((state) => ({ products: [...state.products, product] })),
  removeProduct: (name) =>
    set((state) => ({
      products: state.products.filter((product) => product.name !== name),
    })),
  updateProduct: (name, updates) =>
    set((state) => ({
      products: state.products.map((product) =>
        product.name === name ? { ...product, ...updates } : product,
      ),
    })),
  clearProducts: () => set({ products: [] }),
}))

import type { Products } from './products'

export type ProductsStore = {
  products: Products[]
  addProduct: (product: Products) => void
  removeProduct: (name: string) => void
  incrementProduct: (name: string, amount?: number) => void
  decrementProduct: (name: string, amount?: number) => void
  editProduct: (name: string, updates: Partial<Products>) => void
  clearProducts: () => void
}

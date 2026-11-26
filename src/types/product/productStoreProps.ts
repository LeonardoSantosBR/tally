import type { ProductProps } from "./productProps";

export type ProductStoreProps = {
  products: ProductProps[];
  addProduct: (product: ProductProps) => void;
  removeProduct: (name: string) => void;
  incrementProduct: (name: string, amount?: number) => void;
  decrementProduct: (name: string, amount?: number) => void;
  editProduct: (name: string, updates: Partial<ProductProps>) => void;
  clearProducts: () => void;
};

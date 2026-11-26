import type { ProductProps } from "./productProps";

export type editProductModalProps = {
  visible: boolean;
  onClose: () => void;
  product: ProductProps;
  onSave: (name: string, quantity: number, price: number) => void;
};

import type { ProductStoreProps } from "../product/productStoreProps";

export type ClosureProductProps = ProductStoreProps & {
  name: string;
  quantity: string;
  lineTotal: number;
};

export type ClosureSummaryProps = {
  id: string;
  date: string;
  closedAt: string;
  responsibles: string;
  total: number;
  totalItems: number;
};

export type ClosureProps = ClosureSummaryProps & {
  products: ClosureProductProps[];
};

export type ClosurePayloadProps = {
  responsibles: string;
  products: ProductStoreProps[];
  date?: string;
};

export type ClosureListResponseProps = {
  count: number;
  results: ClosureSummaryProps[];
};

export type ClosureFilterProps = {
  year?: number;
  month?: number;
};

export type addManyProductsModalProps = {
  bulkVisible: boolean;
  setBulkVisible: React.Dispatch<React.SetStateAction<boolean>>;
  productName: string;
  bulkQty: string;
  setBulkQty: React.Dispatch<React.SetStateAction<string>>;
  handleBulkAdd: () => void;
};

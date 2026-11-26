import type {
  ClosureProps,
  ClosureFilterProps,
  ClosurePayloadProps,
  ClosureSummaryProps,
} from "./closureProps";

export type RequestStatusProps = "idle" | "loading" | "success" | "error";

export type ClosureStoreProps = {
  closures: ClosureSummaryProps[];
  status: RequestStatusProps;
  error: string | null;
  saving: boolean;
  filter: ClosureFilterProps;
  fetchClosures: (filter?: ClosureFilterProps) => Promise<void>;
  saveClosure: (payload: ClosurePayloadProps) => Promise<ClosureProps | null>;
  clearError: () => void;
};

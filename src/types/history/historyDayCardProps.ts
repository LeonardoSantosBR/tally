import type {
  ClosureProps,
  ClosureSummaryProps,
} from "../closure/closureProps";

export type historyDayCardProps = {
  closure: ClosureSummaryProps;
  expanded: boolean;
  detail: ClosureProps | null;
  loadingDetail: boolean;
  onToggle: () => void;
};

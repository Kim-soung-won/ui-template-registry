import React from "react";
import "./module.css";
import { InfinitiScrollTable } from "./infinitiScrollTable";
import { SimpleTable } from "./simpleTable";

export type TableHeadCellType = {
  name: string;
  label: string;
  sortable?: boolean;
  className?: string;
  commonNamespace?: boolean;
  customStyle?: React.CSSProperties;
};

export interface EnhancedTableProps {
  scrollable?: boolean;
}
export interface ExternalTableProps<T> {
  tableHeadCells: TableHeadCellType[];
  renderCells: (row: T, cell: TableHeadCellType) => React.ReactNode;
  height?: number;
  isLoading: boolean;
  isSuccess: boolean;
  selectable?: boolean;
  onRowClick?: (row: T) => void;
  isRowSelected?: (row: T) => boolean;
  trClassName?: string;
  rows: Array<T>;
  sortHandler?: () => void;
  sequence?: boolean;
  EmptyComp?: React.ReactNode;
  endReached?: () => void;
}

export interface InternalTableProps {
  props?: any;
}

export type CombinedTableProps<T> = ExternalTableProps<T> &
  Partial<InternalTableProps> &
  EnhancedTableProps;

export function withEnhancedTable<T extends {}>(
  internalProps: InternalTableProps,
) {
  return function EnhancedTable(
    props: ExternalTableProps<T> & EnhancedTableProps,
  ) {
    const combinedProps: CombinedTableProps<T> = {
      ...props,
      ...internalProps,
    };

    if (props.scrollable) {
      return <InfinitiScrollTable {...combinedProps} />;
    }

    return <SimpleTable {...combinedProps} />;
  };
}

import { CSSProperties } from "react";
import { TableHeadCellType } from "./table";
import "./module.css";
import { Input } from "../Input";
import { ChevronDown } from "lucide-react";

/*
 * @tableHeadCells : column 목록
 * @onRequestSort : Header를 클릭했을 때, 실행되는 정렬 메서드
 */
export interface ExternalTableHeadProps<T> {
  tableHeadCells: TableHeadCellType[];
  onRequestSort?: (event: React.MouseEvent<unknown>, property: keyof T) => void;
  customStyle?: CSSProperties;
  rowCount?: number;
  numSelected?: number;
  onSelectAllClick?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  selectable?: boolean;
}

export type CombinedTableHeadProps<T> = ExternalTableHeadProps<T>;

export function withEnhancedTableHead<T>(Component: React.ComponentType<any>) {
  return function EnhancedTableHead(externalProps: ExternalTableHeadProps<T>) {
    const combinedProps: CombinedTableHeadProps<T> = {
      ...externalProps,
    };

    const {
      onSelectAllClick,
      onRequestSort,
      tableHeadCells,
      rowCount,
      numSelected,
      selectable = true,
    } = combinedProps;

    const createSortHandler =
      (property: keyof T) => (event: React.MouseEvent<unknown>) => {
        if (onRequestSort) {
          onRequestSort(event, property);
        }
      };

    return (
      <thead className="enhanced-table-head">
        <tr>
          {selectable && (
            <th className="enhanced-table-th">
              <Input
                name="table-head-checkbox"
                type="checkbox"
                value={rowCount! > 0 && numSelected === rowCount}
                onChange={(event) => onSelectAllClick(event)}
              />
            </th>
          )}
          {tableHeadCells!.map((tableHeadCell: TableHeadCellType) => {
            if (tableHeadCell.sortable) {
              return (
                <th
                  className={"enhanced-table-th " + tableHeadCell.className}
                  key={tableHeadCell.name}
                  onClick={createSortHandler(tableHeadCell.name as keyof T)}
                >
                  {tableHeadCell.label}
                  <ChevronDown size={16} style={{ marginLeft: "4px" }} />
                </th>
              );
            }
            return (
              <th
                key={tableHeadCell.name}
                className={"enhanced-table-th " + tableHeadCell.className}
              >
                {tableHeadCell.label}
              </th>
            );
          })}
        </tr>
      </thead>
    );
  };
}

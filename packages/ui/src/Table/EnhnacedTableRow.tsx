import { TableHeadCellType } from "./table";
import "./module.css";
import { Input } from "../Input";

interface EnhancedTableRowProps<T> {
  tableHeadCells: TableHeadCellType[]; // 테이블 헤더 셀 타입 배열
  row: T;
  isRowSelected?: (row: T) => boolean;
  renderCells: (row: T, cell: TableHeadCellType) => React.ReactNode; // 각 셀에 대한 렌더 함수
  handleClickEvent?: (row: T) => void;
  selectable?: boolean;
  style?: React.CSSProperties;
}

export function EnhancedTableRow<T>({
  tableHeadCells,
  row,
  isRowSelected,
  renderCells,
  handleClickEvent,
  selectable = true,
  style,
}: EnhancedTableRowProps<T>) {
  let isItemSelected = isRowSelected ? isRowSelected(row) : false;

  const handleClick = (_: React.MouseEvent<unknown>, row: T) => {
    if (handleClickEvent) {
      handleClickEvent(row);
    }
  };

  return (
    <>
      <tr
        key={`${(row as any).seq || (row as any).id}`}
        className={`enhanced-table-row ${isItemSelected ? "selected" : ""}`}
        style={{ ...style }}
      >
        {selectable && (
          <td
            className="table-cell-common checkbox-cell"
            onClick={(event) => handleClick(event, row)}
          >
            <Input
              name={""}
              type="checkbox"
              value={isItemSelected}
              onChange={(event) => handleClick(event, row)}
            />
          </td>
        )}
        {tableHeadCells.map((column) => {
          const clickable = column.name !== "work";
          return (
            <td
              key={`${row}-${column.name}`}
              className="table-cell-common"
              {...(clickable && {
                onClick: (event) => handleClick(event, row),
              })}
            >
              {renderCells(row, column)}
            </td>
          );
        })}
      </tr>
    </>
  );
}

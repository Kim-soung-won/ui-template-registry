import React, { HTMLAttributes } from "react";
import { TableVirtuoso, TableComponents, TableProps } from "react-virtuoso";
import "./module.css";
import { PageLoadingSpinner } from "../Suspense";
import { CombinedTableProps } from "./table";

export function InfinitiScrollTable<T extends {}>(
  props: CombinedTableProps<T>,
) {
  const {
    tableHeadCells,
    rows,
    isLoading,
    isSuccess,
    sortHandler,
    height = 700,
    selectable = false,
    onRowClick,
    isRowSelected,
    trClassName,
    renderCells,
    sequence = false,
    EmptyComp,
    endReached,
  } = props;

  /* * -----------------------------------------------------------------
   * 수정된 부분: className에 CSS 파일에 정의된 클래스 이름 사용
   * -----------------------------------------------------------------
   */
  const VirtuosoTableComponents: TableComponents<T> = {
    Table: React.forwardRef<HTMLTableElement, TableProps>(
      ({ style, ...props }, ref) => (
        <table
          {...props}
          ref={ref}
          style={style}
          className="enhanced-table" /* 수정 */
        />
      ),
    ),
    TableHead: React.forwardRef<
      HTMLTableSectionElement,
      HTMLAttributes<HTMLTableSectionElement>
    >(({ style, ...props }, ref) => (
      <thead
        {...props}
        ref={ref}
        style={style}
        className="enhanced-table-head" /* 수정 */
      />
    )),
    TableBody: React.forwardRef<
      HTMLTableSectionElement,
      HTMLAttributes<HTMLTableSectionElement>
    >(({ style, ...props }, ref) => (
      <tbody
        {...props}
        ref={ref}
        style={style}
        className="enhanced-table-body" /* 수정 */
      />
    )),
    TableRow: React.forwardRef<HTMLTableRowElement, any>(
      ({ item, style, ...props }, ref) => {
        const handleClick = () => {
          if (selectable && onRowClick) {
            onRowClick(item);
          }
        };
        return (
          <tr
            {...props}
            ref={ref}
            style={style}
            className={`enhanced-table-row ${
              trClassName ? trClassName : ""
            } ${selectable ? "selectable" : ""} ${
              isRowSelected && isRowSelected(item) ? "selected" : ""
            }`} /* 수정 */
            onClick={handleClick}
          />
        );
      },
    ),
  };

  const renderFixedHeaderContent = () => {
    return (
      <tr>
        {sequence && (
          <th
            key="sequence-header"
            className="enhanced-table-th"
            style={{ width: "60px" }}
          >
            No.
          </th>
        )}
        {tableHeadCells.map((thead) => (
          <th
            key={thead.name}
            className="enhanced-table-th"
            onClick={sortHandler}
          >
            {thead.label}
          </th>
        ))}
      </tr>
    );
  };

  const renderRowContent = (index: number, row: T) => {
    return (
      <>
        {sequence && (
          <td
            key="sequence-cell"
            className={`enhanced-table-td ${trClassName ? trClassName : ""}`}
            style={{ textAlign: "center" }}
          >
            {index + 1}
          </td>
        )}
        {tableHeadCells.map((thead) => (
          <td
            key={thead.name}
            className={`enhanced-table-td ${trClassName ? trClassName : ""}`}
          >
            {renderCells(row, thead)}
          </td>
        ))}
      </>
    );
  };

  return (
    <div className="enhanced-table-wrapper">
      <div className="enhanced-table-scroll-container">
        {isLoading && <PageLoadingSpinner />}
        {!isLoading && isSuccess && rows.length === 0 && (
          <div className="enhanced-table-placeholder">
            {EmptyComp ?? "No data available."}
          </div>
        )}
        {!isLoading && isSuccess && rows.length > 0 && (
          <TableVirtuoso
            style={{ height: height }}
            data={rows}
            components={VirtuosoTableComponents}
            fixedHeaderContent={renderFixedHeaderContent}
            itemContent={renderRowContent}
            // 스크롤이 끝에 닿았을때, 실행할 함수
            endReached={endReached ? endReached : undefined}
          />
        )}
      </div>
    </div>
  );
}

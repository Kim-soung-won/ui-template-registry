import { Pagination } from "../Pagination";
import { PaginationProps } from "../Pagination/pagination";
import { EnhancedTableRow } from "./EnhnacedTableRow";
import { ExternalTableProps } from "./table";
import "./module.css";

export interface ExtraTableProps {
  TopButtons?: React.ReactNode;
  TableToolbar?: React.ReactNode;
  TableHead?: React.ReactNode;
  isPagination?: boolean;
  paginate: PaginationProps;
}

export interface ExtraInternalTableProps {
  props?: any;
}

export type ExtraCombinedTableProps<T> = ExternalTableProps<T> &
  ExtraTableProps;

export function withExtraEnhancedTable<T extends {}>(
  internalProps: ExtraInternalTableProps,
) {
  return function EnhancedTable(
    props: ExternalTableProps<T> & ExtraTableProps,
  ) {
    const combinedProps: ExtraCombinedTableProps<T> = {
      ...props,
      ...internalProps,
    };
    const {
      paginate,
      isSuccess,
      isPagination,
      TableToolbar,
      TableHead,
      rows,
      tableHeadCells,
      EmptyComp,
      isLoading,
      renderCells,
      onRowClick,
      isRowSelected,
      selectable,
    } = combinedProps;
    return (
      <>
        <div className="d-flex justify-content-start w-100">{TableToolbar}</div>
        <table className="enhanced-table">
          {TableHead}
          <tbody>
            {isLoading && (
              <tr>
                <td>불러오는 중...</td>
              </tr>
            )}
            {isSuccess && rows?.length === 0 && (
              <tr>
                <td colSpan={tableHeadCells.length + 1} className="text-center">
                  {EmptyComp || "데이터가 존재하지 않습니다."}
                </td>
              </tr>
            )}
            {isSuccess &&
              rows?.map((row: T, index: number) => {
                return (
                  <EnhancedTableRow
                    key={index}
                    tableHeadCells={tableHeadCells}
                    row={row}
                    isRowSelected={isRowSelected}
                    renderCells={renderCells}
                    handleClickEvent={onRowClick}
                    selectable={selectable}
                  />
                );
              })}
          </tbody>
        </table>
        {isSuccess && isPagination && (
          <Pagination
            currentPage={paginate.currentPage}
            totalPages={paginate.totalPages}
            totalItems={paginate.totalItems}
            onPageChange={paginate.onPageChange}
          />
        )}
      </>
    );
  };
}

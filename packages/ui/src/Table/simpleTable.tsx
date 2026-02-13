import "./module.css";
import { PageLoadingSpinner } from "../Suspense";
import { CombinedTableProps } from "./table";

export function SimpleTable<T extends {}>(props: CombinedTableProps<T>) {
  const {
    tableHeadCells,
    rows,
    isLoading,
    isSuccess,
    sortHandler,
    selectable = false,
    onRowClick,
    isRowSelected,
    trClassName,
    renderCells,
    sequence = false,
    EmptyComp,
  } = props;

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
          <table className="enhanced-table">
            <thead className="enhanced-table-head">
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
            </thead>
            <tbody className="enhanced-table-body">
              {rows.map((row, index) => (
                <tr
                  key={index}
                  className={`enhanced-table-row ${
                    trClassName ? trClassName : ""
                  } ${selectable ? "selectable" : ""} ${
                    isRowSelected && isRowSelected(row) ? "selected" : ""
                  }`}
                  onClick={() => {
                    if (selectable && onRowClick) {
                      onRowClick(row);
                    }
                  }}
                >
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
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

import "./pagination.css";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}
const getPageNumbers = (
  currentPage: number,
  totalPages: number,
): (number | "...")[] => {
  const pagesToShow = 5;
  const pagesToShowBeforeAndAfter = Math.floor((pagesToShow - 1) / 2); // 2

  if (totalPages === 0) {
    return [];
  }

  // 전체 페이지 수가 설정된 최대 표시 개수보다 적으면 모든 페이지를 표시합니다.
  if (totalPages <= pagesToShow) {
    return Array.from({ length: totalPages }, (_, i) => i);
  }

  const pages: (number | "...")[] = [];
  let startPage = Math.max(0, currentPage - pagesToShowBeforeAndAfter);
  let endPage = Math.min(
    totalPages - 1,
    currentPage + pagesToShowBeforeAndAfter,
  );
  if (currentPage < pagesToShowBeforeAndAfter) {
    endPage = pagesToShow - 1;
  }

  if (currentPage > totalPages - 1 - pagesToShowBeforeAndAfter) {
    startPage = totalPages - pagesToShow;
  }
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }
  if (!pages.includes(0)) {
    pages.unshift(0);
    if (pages[1] !== 1) {
      pages.splice(1, 0, "...");
    }
  }

  const lastPageIndex = totalPages - 1;
  if (!pages.includes(lastPageIndex)) {
    pages.push(lastPageIndex);
    if (pages[pages.length - 2] !== lastPageIndex - 1) {
      pages.splice(pages.length - 1, 0, "...");
    }
  }
  const finalPages: (number | "...")[] = [];
  for (let i = 0; i < pages.length; i++) {
    if (pages[i] === "..." && pages[i - 1] === "...") {
      continue;
    }
    finalPages.push(pages[i]);
  }

  return finalPages;
};

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
}: PaginationProps) {
  const pageNumbers = getPageNumbers(currentPage, totalPages);
  return (
    <div className="__pagination-container">
      {/* 1. 현재 페이지 및 총 항목 수 정보 (Left Section) */}
      <div className="__pagination-info-area">
        <span className="__pagination-info-text">
          {totalPages === 0 ? 0 : currentPage + 1} / {totalPages} 페이지
        </span>
        <span className="__pagination-total-info">
          (총 {totalItems}개 항목)
        </span>
      </div>

      {/* 2. 페이지 번호 및 버튼 (Right Section) */}
      <div className="__pagination-navigation">
        <button
          className="__pagination-nav-button __pagination-prev-button"
          disabled={currentPage === 0}
          onClick={() => onPageChange(currentPage - 1)}
        >
          &lt; 이전
        </button>

        {/* 페이지 번호 목록 */}
        <div className="__pagination-page-list">
          {pageNumbers.map((page, index) => {
            if (page === "...") {
              return (
                <span key={index} className="__pagination-ellipsis">
                  ...
                </span>
              );
            }

            const pageIndex = page as number;
            const isCurrent = pageIndex === currentPage;

            return (
              <button
                key={pageIndex}
                className={`__pagination-page-number ${isCurrent ? "__active" : ""}`}
                onClick={() => onPageChange(pageIndex)}
                disabled={isCurrent}
              >
                {/* 0-based index를 1-based number로 표시 */}
                {pageIndex + 1}
              </button>
            );
          })}
        </div>

        <button
          className="__pagination-nav-button __pagination-next-button"
          disabled={currentPage + 1 === totalPages || totalPages === 0}
          onClick={() => onPageChange(currentPage + 1)}
        >
          다음 &gt;
        </button>
      </div>
    </div>
  );
}

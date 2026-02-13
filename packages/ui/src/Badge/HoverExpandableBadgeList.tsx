// width 기준으로 변경
import React, { useEffect, useRef, useState } from "react";

interface BadgeItem {
  name?: string;
  [key: string]: any;
}

export function HoverExpandableBadgeList({
  list,
  maxHeight = "max-h-12",
  badgeClassName = "px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded",
}: {
  list: (string | BadgeItem)[];
  maxHeight?: string;
  badgeClassName?: string;
}) {
  const [visibleBadges, setVisibleBadges] = useState<(string | BadgeItem)[]>(
    [],
  );
  const [hiddenBadges, setHiddenBadges] = useState<(string | BadgeItem)[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLSpanElement>(null);

  // 문자열을 표시 텍스트로 변환하는 함수
  const getDisplayText = (item: string | BadgeItem): string => {
    if (typeof item === "string") {
      return item.replace(" MCP", "");
    }
    return item.name || "";
  };

  useEffect(() => {
    const calculateVisibleBadges = () => {
      if (!containerRef.current || !list || list.length === 0) return;

      try {
        // 뱃지 컨테이너 너비
        const containerWidth =
          containerRef.current.parentElement?.offsetWidth || 300;
        let currentWidth = 0;

        const container = containerRef.current;
        const visibleTemp: (string | BadgeItem)[] = [];
        const hiddenTemp: (string | BadgeItem)[] = [];

        // 임시 뱃지 생성하여 너비 계산
        list.forEach((item) => {
          const badge = document.createElement("span");
          badge.className = badgeClassName;
          badge.textContent = getDisplayText(item);
          badge.setAttribute("data-temp", "true");

          container.appendChild(badge);
          const badgeWidth = badge.offsetWidth;

          if (currentWidth + badgeWidth + 52 <= containerWidth) {
            visibleTemp.push(item);
            // padding 0.6em 추가
            currentWidth += badgeWidth + 6;
          } else {
            hiddenTemp.push(item);
          }
        });

        // 임시 뱃지 삭제
        const tempBadges = container.querySelectorAll('span[data-temp="true"]');
        tempBadges.forEach((badge) => {
          if (badge.parentNode) {
            try {
              badge.parentNode.removeChild(badge);
            } catch (error) {
              // 이미 제거된 경우 무시
              console.warn("Badge already removed:", error);
            }
          }
        });

        setVisibleBadges(visibleTemp);
        setHiddenBadges(hiddenTemp);
      } catch (error) {
        console.error("Error calculating visible badges:", error);
      }
    };

    calculateVisibleBadges();
    window.addEventListener("resize", calculateVisibleBadges);

    return () => {
      window.removeEventListener("resize", calculateVisibleBadges);
    };
  }, [list, badgeClassName]);

  if (!list || list.length === 0) return null;

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div
        ref={containerRef}
        className={`flex flex-wrap gap-1 ${maxHeight} overflow-hidden`}
      >
        {visibleBadges.map((item, index) => (
          <span
            key={index}
            className={badgeClassName}
          >
            {getDisplayText(item)}
          </span>
        ))}

        {hiddenBadges.length > 0 && (
          <span
            ref={toggleRef}
            className={`${badgeClassName} cursor-pointer`}
          >
            +{hiddenBadges.length}
          </span>
        )}
      </div>

      {isOpen && hiddenBadges.length > 0 && (
        <div
          className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-10"
          style={{
            zIndex: 1000,
          }}
        >
          <div className="flex flex-wrap gap-1">
            {hiddenBadges.map((item, index) => (
              <span
                key={index}
                className={badgeClassName}
              >
                {getDisplayText(item)}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

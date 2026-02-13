import { useMemo, useState } from "react";

interface Base64ImageProps {
  base64String: string;
  alt?: string;
  className?: string;
}

export function Base64Image({
  base64String,
  alt = "",
  className = "",
}: Base64ImageProps) {
  const [hasError, setHasError] = useState<boolean>(false);

  const imageUrl = useMemo(() => {
    try {
      return `data:image/jpeg;base64,${base64String}`;
    } catch (error) {
      setHasError(true);
      return "";
    }
  }, [base64String]);

  if (hasError) {
    return null;
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      className={className}
      onError={(e) => {
        console.error("이미지 로딩 실패");
        e.currentTarget.style.display = "none";
      }}
    />
  );
}

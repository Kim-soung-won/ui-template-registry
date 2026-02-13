export const getFileExtension = (fileName: string): string => {
  if (!fileName || typeof fileName !== "string") return "";

  const parts = fileName.split(".");
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : "";
};

export const handleCopy = async (value: string) => {
  const textArea = document.createElement("textarea");
  textArea.value = value;

  // 화면에 보이지 않게 처리
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  textArea.style.top = "0";
  document.body.appendChild(textArea);

  textArea.focus();
  textArea.select();

  const successful =
    document.execCommand(
      "copy",
    ); /* 현재는 Deprecated되었으나 HTTP 환경의 유일한 대안 */
  document.body.removeChild(textArea);

  return successful;
};
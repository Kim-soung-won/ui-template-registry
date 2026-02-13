import { useState } from "react";
import Dropzone, { DropzoneProps } from "react-dropzone";
import { UploadCloud, FileText, X, CheckCircle2 } from "lucide-react";

import "./module.css";

export type CustomAccept = DropzoneProps["accept"];

export type FileType = File & {
  preview?: string;
  formattedSize?: string;
};

interface FileUploaderProps {
  onFileUpload?: (files: FileType[]) => void;
  showPreview?: boolean;
  accept?: CustomAccept;
}

export function FileUploader({
  onFileUpload,
  showPreview = true,
  accept,
}: FileUploaderProps) {
  const [selectedFiles, setSelectedFiles] = useState<FileType[]>([]);

  const handleAcceptedFiles = (files: FileType[]) => {
    let allFiles = files;

    if (showPreview) {
      (files || []).map((file) =>
        Object.assign(file, {
          preview:
            file.type.split("/")[0] === "image"
              ? URL.createObjectURL(file)
              : null,
          formattedSize: formatBytes(file.size),
        }),
      );
      allFiles = [...selectedFiles];
      allFiles.push(...files);
      setSelectedFiles(allFiles);
    }

    if (onFileUpload) onFileUpload(allFiles);
  };

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    /* [수정] V4에서 TB까지만 사용했으므로 V3의 YB까지의 목록을 축소 */
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];

    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / k ** i).toFixed(dm))} ${sizes[i]}`;
  };

  const removeFile = (fileIndex: number) => {
    const newFiles = [...selectedFiles];
    /* [추가] V4의 메모리 누수 방지 로직 적용 */
    const file = newFiles[fileIndex];
    if (file.preview) {
      URL.revokeObjectURL(file.preview);
    }
    /* */
    newFiles.splice(fileIndex, 1);
    setSelectedFiles(newFiles);
    if (onFileUpload) onFileUpload(newFiles);
  };

  return (
    /* [수정] V4의 최상위 컨테이너 클래스 적용 */
    <div className="file-uploader-container">
      <Dropzone
        accept={accept}
        onDrop={(acceptedFiles) => handleAcceptedFiles(acceptedFiles)}
      >
        {({ getRootProps, getInputProps, isDragActive }) => (
          <div
            {...getRootProps()}
            className={`file-uploader-dropzone ${
              isDragActive ? "is-active" : ""
            }`}
          >
            {/* [수정] V4의 숨겨진 input 스타일 적용 */}
            <input
              {...getInputProps()}
              id="file-input" /* V4의 ID 적용 */
              className="file-input-hidden"
            />

            {/* [수정] V4의 아이콘/텍스트 래퍼 구조로 변경 */}
            <div className="dropzone-content">
              <div
                className={`dropzone-icon-wrapper ${
                  isDragActive ? "is-active" : ""
                }`}
              >
                <UploadCloud size={48} strokeWidth={1.5} />
              </div>
              <div className="dropzone-text-wrapper">
                <p className="dropzone-text">
                  {isDragActive
                    ? "Drop files here"
                    : "Click to browse or drag and drop"}
                </p>
                <p className="dropzone-subtext">
                  Supports: PNG, JPG, GIF (Max 10MB)
                </p>
              </div>
            </div>
          </div>
        )}
      </Dropzone>

      {showPreview && selectedFiles.length > 0 && (
        <div className="file-preview-list">
          {/* [추가] V4의 파일 헤더 구조 적용 */}
          <div className="file-preview-header">
            <CheckCircle2 size={16} className="file-preview-header-icon" />
            <span>
              {selectedFiles.length} file
              {selectedFiles.length > 1 ? "s" : ""} uploaded
            </span>
          </div>
          <div className="upload-file-list">
            {(selectedFiles || []).map((f, i) => {
              return (
                /* [수정] V4의 클래스명 'file-item' 적용 (V3는 'file-uploader-item') */
                <div className="file-item" key={`${i}-file`}>
                  {/* 1. 파일 아이콘 */}
                  <div className="file-item-icon">
                    {f.preview ? (
                      <img
                        /* [수정] V4의 클래스명 'file-item-preview' 적용 */
                        className="file-item-preview"
                        alt={f.name}
                        src={f.preview}
                        onLoad={() => URL.revokeObjectURL(f.preview!)}
                      />
                    ) : (
                      /* [추가] V4의 non-image 아이콘 래퍼 적용 */
                      <div className="file-item-icon-placeholder">
                        <FileText size={24} />
                      </div>
                    )}
                  </div>

                  {/* 2. 파일 정보 (V4와 구조 동일) */}
                  <div className="file-item-details">
                    <span className="file-item-name">{f.name}</span>
                    <span className="file-item-size">{f.formattedSize}</span>
                  </div>

                  {/* 3. 삭제 버튼 (V4의 구조로 변경) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      /* [추가] V4의 이벤트 버블링 방지 로직 */
                      e.stopPropagation();
                      removeFile(i);
                    }}
                    /* [수정] V4의 단순화된 클래스명 및 구조 적용 */
                    className="file-item-remove"
                    aria-label="Remove file"
                  >
                    <X size={18} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

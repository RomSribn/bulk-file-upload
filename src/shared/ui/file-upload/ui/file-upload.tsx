import React, { useCallback, useRef } from 'react';
import cn from 'classnames';
import { Upload } from 'lucide-react';

import { useFileDrop } from '../model/use-file-drop';
import './file-upload.css';

interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  onFilesSelected?: (files: FileList) => void;
  className?: string;
  disabled?: boolean;
}

export function FileUpload({
  accept,
  multiple = true,
  onFilesSelected,
  className,
  disabled = false,
}: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  
  const { isDragging, handleDragOver, handleDragLeave, handleDrop } = useFileDrop({
    onFilesSelected,
    disabled,
  });
  
  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected?.(e.target.files);
    }
  }, [onFilesSelected]);
  
  const handleClick = useCallback(() => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  }, [disabled]);
  
  const uploadClasses = cn(
    'file-upload',
    {
      'file-upload--dragging': isDragging,
      'file-upload--disabled': disabled,
    },
    className
  );

  return (
    <div
      className={uploadClasses}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      role="button"
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        className="file-upload__input"
        accept={accept}
        multiple={multiple}
        onChange={handleFileChange}
        disabled={disabled}
        aria-hidden="true"
      />
      
      <Upload className="file-upload__icon" size={40} />
      
      <div className="file-upload__text">
        <span className="file-upload__title">File Upload</span>
        <span className="file-upload__subtitle">
          Drag & drop your file here or click to browse
        </span>
      </div>
    </div>
  );
}
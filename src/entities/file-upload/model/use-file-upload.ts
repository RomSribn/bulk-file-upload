import { useState, useCallback } from 'react';

import { fileUploadApi } from '../api/file-upload-api';
import type { FileUploadInput, FileUploadResult } from './types';

export function useFileUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<FileUploadResult | null>(null);

  const uploadFiles = useCallback(async (inputs: FileUploadInput[]): Promise<FileUploadResult> => {
    setIsUploading(true);
    setUploadResult(null);

    try {
      const result = await fileUploadApi.submit(inputs);
      setUploadResult(result);
      return result;
    } finally {
      setIsUploading(false);
    }
  }, []);

  const resetUpload = useCallback(() => {
    setUploadResult(null);
  }, []);

  return {
    uploadFiles,
    isUploading,
    uploadResult,
    resetUpload
  };
}
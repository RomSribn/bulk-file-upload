import type { Student } from '@/shared/data/students';

export type FileUploadInput = {
  studentID: Student['id'];
  fileName: string;
  fileContentType: string;
};

export type FileUploadResult = {
  success: boolean;
  error?: string;
  uploadedFiles?: number;
};
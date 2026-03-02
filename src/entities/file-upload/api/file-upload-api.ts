import type { FileUploadInput, FileUploadResult } from '../model/types';

class FileUploadApi {
  async submit(inputs: FileUploadInput[]): Promise<FileUploadResult> {
    try {
      for (let i = 0; i < inputs.length; i++) {
        const input = inputs[i];

        if (!(input.studentID && input.fileName && input.fileContentType)) {
          console.error('Validation failed for input', i, input);
          return {
            success: false,
            error: `Validation failed for file ${i + 1}: missing required fields`
          };
        }
      }

      await new Promise(resolve => setTimeout(resolve, 1000));

      return {
        success: true,
        uploadedFiles: inputs.length
      };
    } catch (error) {
      console.error('Upload failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }
}

export const fileUploadApi = new FileUploadApi();
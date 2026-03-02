import { useCallback } from 'react';

import { BulkUploadForm, useFileMatching } from '@/features/bulk-upload';
import { MappingReviewForm } from '@/features/mapping-review';

import { useFileUpload, type FileUploadInput } from '@/entities/file-upload';
import { students as  mockStudents} from '@/shared/data/students';

import { useBulkUploadFlow } from '../model/use-bulk-upload-flow';
import './bulk-upload-widget.css';

interface BulkUploadWidgetProps {
  onComplete?: () => void;
}

export function BulkUploadWidget({ onComplete }: BulkUploadWidgetProps) {
  const {
    currentStep,
    fileMappings,
    proceedToReview,
    backToUpload,
    complete,
    reset
  } = useBulkUploadFlow();
  
  const { updateMapping } = useFileMatching(mockStudents);
  const { uploadFiles, isUploading, uploadResult } = useFileUpload();
  
  const handleMappingChange = useCallback((fileName: string, studentId: string | null) => {
    const updatedMappings = updateMapping(fileMappings, fileName, studentId);
    proceedToReview(updatedMappings);
  }, [fileMappings, updateMapping, proceedToReview]);
  
  const handleConfirmUpload = useCallback(async () => {
    const fileInputs: FileUploadInput[] = fileMappings
      .filter(mapping => mapping.mappedStudentId)
      .map(mapping => ({
        studentID: mapping.mappedStudentId!,
        fileName: mapping.fileName,
        fileContentType: mapping.file.type || 'application/octet-stream'
      }));
    
    const result = await uploadFiles(fileInputs);
    
    if (result.success) {
      console.log(`Successfully uploaded ${result.uploadedFiles} files`);
      complete();
      onComplete?.();
    } else {
      console.error('Upload failed:', result.error);
    }
  }, [fileMappings, uploadFiles, complete, onComplete]);
  
  const handleCancel = useCallback(() => {
    reset();
  }, [reset]);
  
  if (currentStep === 'upload') {
    return (
      <BulkUploadForm
        students={mockStudents}
        onSubmit={proceedToReview}
        onCancel={handleCancel}
      />
    );
  }
  
  if (currentStep === 'mapping-review') {
    return (
      <MappingReviewForm
        mappings={fileMappings}
        students={mockStudents}
        onBack={backToUpload}
        onConfirm={handleConfirmUpload}
        onCancel={handleCancel}
        onMappingChange={handleMappingChange}
        isUploading={isUploading}
        uploadError={uploadResult?.error}
      />
    );
  }
  
  return (
    <div className="bulk-upload-widget__complete">
      <h2>Upload Complete!</h2>
      <p>Your files have been successfully uploaded and mapped to students.</p>
      <button onClick={reset}>Upload More Files</button>
    </div>
  );
}
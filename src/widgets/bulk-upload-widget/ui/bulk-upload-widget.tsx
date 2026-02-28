import { useCallback } from 'react';

import { BulkUploadForm } from '../../../features/bulk-upload';
import { MappingReviewForm } from '../../../features/mapping-review';
import { useFileMatching } from '../../../features/bulk-upload/model/use-file-matching';

import { useBulkUploadFlow } from '../model/use-bulk-upload-flow';
import { students as  mockStudents} from '../../../shared/data/students';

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
  
  const handleMappingChange = useCallback((fileName: string, studentId: string | null) => {
    const updatedMappings = updateMapping(fileMappings, fileName, studentId);
    proceedToReview(updatedMappings);
  }, [fileMappings, updateMapping, proceedToReview]);
  
  const handleConfirmUpload = useCallback(() => {
    // TODO: submit the mappings to the API
    console.log('Uploading files with mappings:', fileMappings);
    complete();
    onComplete?.();
  }, [fileMappings, complete, onComplete]);
  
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
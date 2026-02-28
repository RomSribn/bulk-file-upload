import { useState, useCallback } from 'react';

import type { FileMapping } from '../../../features/bulk-upload';

export type FlowStep = 'upload' | 'mapping-review' | 'complete';

export function useBulkUploadFlow() {
  const [currentStep, setCurrentStep] = useState<FlowStep>('upload');
  const [fileMappings, setFileMappings] = useState<FileMapping[]>([]);
  
  const proceedToReview = useCallback((mappings: FileMapping[]) => {
    setFileMappings(mappings);
    setCurrentStep('mapping-review');
  }, []);
  
  const backToUpload = useCallback(() => {
    setCurrentStep('upload');
  }, []);
  
  const complete = useCallback(() => {
    setCurrentStep('complete');
  }, []);
  
  const reset = useCallback(() => {
    setCurrentStep('upload');
    setFileMappings([]);
  }, []);
  
  return {
    currentStep,
    fileMappings,
    proceedToReview,
    backToUpload,
    complete,
    reset
  };
}
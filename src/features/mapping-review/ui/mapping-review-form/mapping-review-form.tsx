import { useMemo } from 'react';

import { Card, CardHeader, StepFooter } from '@/shared/ui';
import type { FileMapping, Student } from '@/features/bulk-upload';

import { MappingTable } from '../mapping-table/mapping-table';
import './mapping-review-form.css';

interface MappingReviewFormProps {
  mappings: FileMapping[];
  students: Student[];
  onBack: () => void;
  onConfirm: () => void;
  onCancel?: () => void;
  onMappingChange: (fileName: string, studentId: string | null) => void;
  isUploading?: boolean;
  uploadError?: string;
}

export function MappingReviewForm({
  mappings,
  students,
  onBack,
  onConfirm,
  onCancel,
  onMappingChange,
  isUploading = false,
  uploadError
}: MappingReviewFormProps) {
  const hasValidMappings = useMemo(() => mappings.some(m => m.mappedStudentId), [mappings]);
  
  return (
    <Card className="mapping-review-form" variant="bordered">
      <CardHeader
        title="Mapping"
        subtitle="Review file to student mapping before upload"
        onClose={onCancel}
      />
      
      <div className="mapping-review-form__body">
        {uploadError && (
          <div className="mapping-review-form__error">
            {uploadError}
          </div>
        )}
        
        <MappingTable
          mappings={mappings}
          students={students}
          onMappingChange={onMappingChange}
        />
      </div>
      
      <StepFooter
        variant="final"
        onCancel={onCancel || (() => {})}
        onBack={onBack}
        onConfirm={onConfirm}
        confirmLabel={isUploading ? 'Uploading...' : 'Confirm & Upload'}
        canProceed={hasValidMappings && !isUploading}
      />
    </Card>
  );
}
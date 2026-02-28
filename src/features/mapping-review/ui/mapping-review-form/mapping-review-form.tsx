import { Card, CardHeader, StepFooter } from '../../../../shared/ui';
import type { FileMapping, Student } from '../../../bulk-upload/model/types';
import { MappingTable } from '../mapping-table/mapping-table';

import './mapping-review-form.css';

interface MappingReviewFormProps {
  mappings: FileMapping[];
  students: Student[];
  onBack: () => void;
  onConfirm: () => void;
  onCancel?: () => void;
  onMappingChange: (fileName: string, studentId: string | null) => void;
}

export function MappingReviewForm({
  mappings,
  students,
  onBack,
  onConfirm,
  onCancel,
  onMappingChange
}: MappingReviewFormProps) {
  return (
    <Card className="mapping-review-form" variant="bordered">
      <CardHeader
        title="Mapping"
        subtitle="Review file to student mapping before upload"
        onClose={onCancel}
      />
      
      <div className="mapping-review-form__body">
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
        confirmLabel="Confirm & Upload"
        canProceed={true}
      />
    </Card>
  );
}
import { FileUpload, Button } from '../../../../shared/ui';
import type { MappingField } from '../../model/types';

import './file-uploader.css';

interface FileUploaderProps {
  mappingField: MappingField;
  onFilesSelected: (files: FileList) => void;
  onChangeField: () => void;
}

const FIELD_LABELS: Record<MappingField, string> = {
  id: 'Portal ID',
  name: 'Name',
  studentID: 'Student ID',
};

export function FileUploader({ 
  mappingField, 
  onFilesSelected,
  onChangeField 
}: FileUploaderProps) {
  return (
    <div className="file-uploader">
      <div className="file-uploader__field-info">
        <span className="file-uploader__field-label">
          Mapping by: <strong>{FIELD_LABELS[mappingField]}</strong>
        </span>
        <Button
          variant="tertiary"
          size="small"
          onClick={onChangeField}
        >
          Change
        </Button>
      </div>
      <FileUpload
        multiple
        accept=".pdf,.doc,.docx"
        onFilesSelected={onFilesSelected}
      />
    </div>
  );
}
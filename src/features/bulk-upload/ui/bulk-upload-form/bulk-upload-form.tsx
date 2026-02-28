import { useState, useCallback } from 'react';
import { Search } from 'lucide-react';

import { Select, Input, Card, CardHeader, StepFooter, FileUpload } from '../../../../shared/ui';
import { useFileMatching } from '../../model/use-file-matching';
import { FileMappingList } from '../file-mapping-list/file-mapping-list';
import { MappingStats } from '../mapping-stats/mapping-stats';
import type { FileMapping, MappingField, Student } from '../../model/types';

import './bulk-upload-form.css';

interface BulkUploadFormProps {
  students: Student[];
  onSubmit: (mappings: FileMapping[]) => void;
  onCancel?: () => void;
}

const MAPPING_FIELD_OPTIONS = [
  { value: 'id', label: 'Portal ID' },
  { value: 'name', label: 'Name' },
  { value: 'studentID', label: 'Student ID' },
];

export function BulkUploadForm({ 
  students, 
  onSubmit,
  onCancel 
}: BulkUploadFormProps) {
  const [mappingField, setMappingField] = useState<MappingField>('id');
  const [fileMappings, setFileMappings] = useState<FileMapping[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { matchFiles, updateMapping, getMappingStats, isAllMapped } = useFileMatching(students);
  
  const handleFilesSelected = useCallback((files: FileList) => {
    const mappings = matchFiles(files, mappingField);
    setFileMappings(mappings);
  }, [matchFiles, mappingField]);
  
  const handleMappingChange = useCallback((fileName: string, studentId: string | null) => {
    setFileMappings(prev => updateMapping(prev, fileName, studentId));
  }, [updateMapping]);
  
  const handleSubmit = useCallback(() => {
    onSubmit(fileMappings);
  }, [fileMappings, onSubmit]);
  
  const handleCancel = useCallback(() => {
    setFileMappings([]);
    setSearchQuery('');
    onCancel?.();
  }, [onCancel]);
  
  const stats = getMappingStats(fileMappings);
  const hasFiles = fileMappings.length > 0;
  const canSubmit = hasFiles && isAllMapped(fileMappings);
  
  return (
    <Card className="bulk-upload-form" variant="bordered">
      <CardHeader 
        title="Bulk File Upload"
        subtitle="Upload and map files to student records"
        onClose={onCancel}
      />
      
      <div className="bulk-upload-form__body">
        <div className="bulk-upload-form__section">
          <Select
            label="Map files based on"
            selectSize="medium"
            options={MAPPING_FIELD_OPTIONS}
            value={mappingField}
            onChange={(e) => setMappingField(e.target.value as MappingField)}
          />
        </div>
        
        <div className="bulk-upload-form__section">
          <FileUpload
            multiple
            accept=".pdf,.doc,.docx"
            onFilesSelected={handleFilesSelected}
          />
        </div>
        
        {hasFiles && (
          <div className="bulk-upload-form__section bulk-upload-form__results">
            <div className="bulk-upload-form__results-header">
              <h3 className="bulk-upload-form__section-title">Files</h3>
              <Input
                inputSize="medium"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leadingIcon={Search}
              />
            </div>
            
            <MappingStats {...stats} />
            
            <FileMappingList
              mappings={fileMappings}
              students={students}
              searchQuery={searchQuery}
              onMappingChange={handleMappingChange}
            />
          </div>
        )}
      </div>
      
      <StepFooter
        variant={hasFiles ? 'intermediate' : 'initial'}
        onCancel={handleCancel}
        onBack={hasFiles ? () => setFileMappings([]) : undefined}
        onNext={hasFiles ? handleSubmit : undefined}
        canProceed={canSubmit || !hasFiles}
      />
    </Card>
  );
}
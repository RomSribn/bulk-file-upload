import { FileText, ArrowRight } from 'lucide-react';

import { MappedControl } from '../mapped-control/mapped-control';
import type { FileMapping, Student } from '../../../bulk-upload/model/types';
import { getFileSize } from '../../lib/get-file-size';

import './mapping-table.css';

interface MappingTableProps {
  mappings: FileMapping[];
  students: Student[];
  onMappingChange: (fileName: string, studentId: string | null) => void;
}

export function MappingTable({ mappings, students, onMappingChange }: MappingTableProps) {
  const handleMappingChange = (fileName: string, studentId: string | null) => {
    onMappingChange(fileName, studentId);
  };
  
  return (
    <div className="mapping-table">
      <div className="mapping-table__header">
        <div className="mapping-table__column">File Name</div>
        <div className="mapping-table__column mapping-table__column--center"></div>
        <div className="mapping-table__column">Mapped to</div>
      </div>
      
      <div className="mapping-table__body">
        {mappings.map(mapping => (
          <div key={mapping.fileName} className="mapping-table__row">
            <div className="mapping-table__cell">
              <div className="mapping-table__file-info">
                <div className="mapping-table__file-icon">
                  <FileText size={20} />
                </div>
                <div className="mapping-table__file-details">
                  <div className="mapping-table__file-name">{mapping.fileName}</div>
                  <div className="mapping-table__file-size">{getFileSize(mapping.fileName)}</div>
                </div>
              </div>
            </div>
            <div className="mapping-table__cell mapping-table__cell--center">
              <ArrowRight className="mapping-table__arrow" size={20} />
            </div>
            <div className="mapping-table__cell mapping-table__cell--right">
              <MappedControl
                mappedStudentId={mapping.mappedStudentId}
                students={students}
                hasError={mapping.matchStatus === 'no-match'}
                onChange={(studentId) => handleMappingChange(mapping.fileName, studentId)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
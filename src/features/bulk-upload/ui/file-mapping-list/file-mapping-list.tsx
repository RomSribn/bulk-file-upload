import { useMemo } from 'react';

import { FileMappingItem } from '../file-mapping-item/file-mapping-item';
import type { FileMapping, Student } from '../../model/types';

import './file-mapping-list.css';

interface FileMappingListProps {
  mappings: FileMapping[];
  students: Student[];
  searchQuery?: string;
  onMappingChange: (fileName: string, studentId: string | null) => void;
}

export function FileMappingList({ 
  mappings,
  students,
  searchQuery = '',
  onMappingChange
}: FileMappingListProps) {
  const filteredMappings = useMemo(() => {
    if (!searchQuery) return mappings;
    
    const query = searchQuery.toLowerCase();
    return mappings.filter(mapping => 
      mapping.fileName.toLowerCase().includes(query)
    );
  }, [mappings, searchQuery]);
  
  if (filteredMappings.length === 0) {
    return (
      <div className="file-mapping-list__empty">
        {searchQuery ? 'No files match your search' : 'No files uploaded'}
      </div>
    );
  }
  
  return (
    <div className="file-mapping-list">
      <div className="file-mapping-list__header">
        <span className="file-mapping-list__header-item">File Name</span>
        <span className="file-mapping-list__header-item">Match</span>
        <span className="file-mapping-list__header-item">Mapped To</span>
      </div>
      
      <div className="file-mapping-list__items">
        {filteredMappings.map(mapping => (
          <FileMappingItem
            key={mapping.fileName}
            mapping={mapping}
            students={students}
            onChange={(studentId) => onMappingChange(mapping.fileName, studentId)}
          />
        ))}
      </div>
    </div>
  );
}
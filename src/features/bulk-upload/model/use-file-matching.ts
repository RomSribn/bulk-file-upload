import { useCallback } from 'react';

import { createFileMappings } from '../lib/create-file-mapping';
import type { FileMapping, MappingField, Student } from './types';

export function useFileMatching(students: Student[]) {
  const matchFiles = useCallback((
    files: FileList,
    mappingField: MappingField
  ): FileMapping[] => {
    return createFileMappings(files, students, mappingField);
  }, [students]);
  
  const updateMapping = useCallback((
    mappings: FileMapping[],
    fileName: string,
    newStudentId: string | null
  ): FileMapping[] => {
    return mappings.map(mapping => 
      mapping.fileName === fileName
        ? {
            ...mapping,
            mappedStudentId: newStudentId,
            matchStatus: newStudentId ? 'matched' : 'no-match',
          }
        : mapping
    );
  }, []);
  
  const getStudentById = useCallback((id: string): Student | undefined => {
    return students.find(student => student.id === id);
  }, [students]);
  
  const getMappingStats = useCallback((mappings: FileMapping[]) => {
    const stats = {
      total: mappings.length,
      matched: 0,
      noMatch: 0,
      multipleMatches: 0,
    };
    
    mappings.forEach(mapping => {
      switch (mapping.matchStatus) {
        case 'matched':
          stats.matched++;
          break;
        case 'no-match':
          stats.noMatch++;
          break;
        case 'multiple-matches':
          stats.multipleMatches++;
          break;
      }
    });
    
    return stats;
  }, []);
  
  const isAllMapped = useCallback((mappings: FileMapping[]): boolean => {
    return mappings.every(mapping => mapping.mappedStudentId !== null);
  }, []);
  
  return {
    matchFiles,
    updateMapping,
    getStudentById,
    getMappingStats,
    isAllMapped,
  };
}
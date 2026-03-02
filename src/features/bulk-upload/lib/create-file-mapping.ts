import type { FileMapping, MappingField, Student, MatchStatus } from '../model/types';
import { extractIdentifier } from './extract-identifier';
import { matchStudents } from './match-students';

/**
 * Determine match status based on number of matches
 */
function determineMatchStatus(matchesCount: number): MatchStatus {
  if (matchesCount === 0) return 'no-match';
  if (matchesCount === 1) return 'matched';
  return 'multiple-matches';
}

/**
 * Create FileMapping object for a single file
 * 
 * @example
 * createFileMapping(file, students, 'name')
 * // Returns: { file, fileName, matchStatus, mappedStudentId, potentialMatches }
 */
export function createFileMapping(
  file: File,
  students: Student[],
  mappingField: MappingField
): FileMapping {
  const identifier = extractIdentifier(file.name, mappingField);
  const matches = matchStudents(identifier, students, mappingField);
  
  const matchStatus = determineMatchStatus(matches.length);
  const mappedStudentId = matchStatus === 'matched' ? matches[0].id : null;
  const potentialMatches = matches.map(s => s.id);
  
  return {
    file,
    fileName: file.name,
    matchStatus,
    mappedStudentId,
    potentialMatches,
  };
}

/**
 * Process multiple files and create mappings
 */
export function createFileMappings(
  files: FileList,
  students: Student[],
  mappingField: MappingField
): FileMapping[] {
  return Array.from(files).map(file => 
    createFileMapping(file, students, mappingField)
  );
}
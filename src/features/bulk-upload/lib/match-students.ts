import type { Student, MappingField } from '../model/types';

/**
 * Match identifier against student field
 * 
 * @example
 * matchStudents("John Smith", students, "name") // returns students with matching name
 * matchStudents("12345", students, "id") // returns student with exact id
 * matchStudents("S12345", students, "studentID") // returns student with exact studentID
 */
export function matchStudents(
  identifier: string,
  students: Student[],
  mappingField: MappingField
): Student[] {
  const identifierLower = identifier.toLowerCase();
  
  return students.filter(student => {
    const fieldValue = student[mappingField].toLowerCase();
    
    if (fieldValue === identifierLower) {
      return true;
    }
    
    if (mappingField === 'name') {
      if (fieldValue.includes(identifierLower) || identifierLower.includes(fieldValue)) {
        return true;
      }
      
      const identifierParts = identifierLower.split(/\s+/);
      const allPartsMatch = identifierParts.every(part => fieldValue.includes(part));

      if (allPartsMatch) {
        return true;
      }
    }
    
    return false;
  });
}
import type { MappingField } from '../model/types';

// Common file suffixes to remove for name matching
const FILE_SUFFIXES = /\b(?:report|transcript|document|file|assignment|homework|exam|test|quiz|project|paper|essay|submission|grade|grades)\b/gi;

const extractionStrategies: Record<MappingField, (fileName: string) => string | null> = {
  id: (fileName: string) => {
    const match = fileName.match(/(\d{4,})/);
    return match ? match[1] : null;
  },
  
  studentID: (fileName: string) => {
    const match = fileName.match(/([A-Z]+\d+)/i);
    return match ? match[1].toUpperCase() : null;
  },
  
  name: (fileName: string) => {
    const cleaned = fileName
      .replace(/[-_]/g, ' ')
      .replace(FILE_SUFFIXES, '')
      .replace(/\s+/g, ' ')
      .trim();
    
    const nameMatch = cleaned.match(/^([A-Za-z\s]+?)(?:\s*\d+)?$/);
    return nameMatch ? nameMatch[1].trim() : cleaned;
  }
};

/**
 * Extract potential identifier from filename based on mapping field
 * 
 * @example
 * extractIdentifier("12345.pdf", "id") // "12345"
 * extractIdentifier("12345 transcript.pdf", "id") // "12345"
 * extractIdentifier("John Smith report.pdf", "name") // "John Smith"
 * extractIdentifier("Jane_Doe_assignment.docx", "name") // "Jane Doe"
 * extractIdentifier("S12346-homework.pdf", "studentID") // "S12346"
 */
export function extractIdentifier(fileName: string, mappingField: MappingField): string {
  const nameWithoutExt = fileName.replace(/\.[^/.]+$/, '');
  
  const strategy = extractionStrategies[mappingField];
  const result = strategy(nameWithoutExt);
  
  return result || nameWithoutExt.trim();
}
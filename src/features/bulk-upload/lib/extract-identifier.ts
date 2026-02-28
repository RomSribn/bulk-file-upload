/**
 * Extract potential identifier from filename
 * Handles cases like "12345.pdf", "12345 transcript.pdf", "John Smith report.pdf"
 * 
 * @example
 * extractIdentifier("12345.pdf") // "12345"
 * extractIdentifier("12345 transcript.pdf") // "12345"
 * extractIdentifier("John Smith report.pdf") // "John Smith"
 * extractIdentifier("Jane_Doe_assignment.docx") // "Jane Doe assignment"
 * extractIdentifier("S12346-homework.pdf") // "S12346"
 */
export function extractIdentifier(fileName: string): string {
  const nameWithoutExt = fileName.replace(/\.[^/.]+$/, '');
  
  // For ID matching, try to extract numbers at the beginning
  const idMatch = nameWithoutExt.match(/^(\d+)/);
  if (idMatch) {
    return idMatch[1];
  }
  
  // For studentID matching (e.g., "S12345")
  const studentIdMatch = nameWithoutExt.match(/^([A-Z]\d+)/i);
  if (studentIdMatch) {
    return studentIdMatch[1].toUpperCase();
  }
  
  // For name matching, try to extract text before common keywords
  const nameMatch = nameWithoutExt.match(/^([^-_]+?)(?:\s+(?:report|transcript|document|file|assignment|homework|exam|test|quiz|project|paper|essay|submission))?$/i);
  if (nameMatch) {
    return nameMatch[1].trim();
  }
  
  return nameWithoutExt.trim();
}
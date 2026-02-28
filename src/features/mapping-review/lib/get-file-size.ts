/**
 * Get formatted file size string
 * @param fileName - Name of the file
 * @returns Formatted size string (e.g., "150 KB", "2.5 MB")
 * @example
 * getFileSize("document.pdf") // "250 KB"
 */
export function getFileSize(fileName: string): string {
  console.log(`Getting size for file: ${fileName}`);
  
  // TODO: Mock file size - in real app this would come from the file object
  const size = Math.floor(Math.random() * 5000) + 100;
  if (size < 1024) return `${size} KB`;
  return `${(size / 1024).toFixed(1)} MB`;
}
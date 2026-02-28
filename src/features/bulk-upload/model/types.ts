export type MappingField = 'id' | 'name' | 'studentID';

export type MatchStatus = 'matched' | 'no-match' | 'multiple-matches';

export interface FileMapping {
  file: File;
  fileName: string;
  matchStatus: MatchStatus;
  mappedStudentId: string | null;
  potentialMatches: string[];
}

export interface Student {
  id: string;
  name: string;
  studentID: string;
}
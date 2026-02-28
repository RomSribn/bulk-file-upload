import  { useMemo } from 'react';
import { FileText } from 'lucide-react';

import { Select, Badge } from '../../../../shared/ui';
import type { SelectOption, BadgeVariant } from '../../../../shared/ui';

import type { FileMapping, Student, MatchStatus } from '../../model/types';

import './file-mapping-item.css';

interface FileMappingItemProps {
  mapping: FileMapping;
  students: Student[];
  onChange: (studentId: string | null) => void;
}

const STATUS_BADGE_CONFIG: Record<MatchStatus, { variant: BadgeVariant; label: string }> = {
  'matched': { variant: 'success', label: 'Matched' },
  'no-match': { variant: 'error', label: 'No Match' },
  'multiple-matches': { variant: 'warning', label: 'Multiple Matches' },
};

export function FileMappingItem({ 
  mapping, 
  students,
  onChange 
}: FileMappingItemProps) {
  const studentOptions: SelectOption[] = useMemo(() => 
    students.map(student => ({
      value: student.id,
      label: `${student.name} (${student.studentID})`,
    })),
    [students]
  );

  const badgeConfig = STATUS_BADGE_CONFIG[mapping.matchStatus];
  
  return (
    <div className="file-mapping-item">
      <div className="file-mapping-item__file">
        <FileText size={20} className="file-mapping-item__icon" />
        <span className="file-mapping-item__name">{mapping.fileName}</span>
      </div>
      
      <div className="file-mapping-item__status">
        <Badge variant={badgeConfig.variant} size="small">
          {badgeConfig.label}
        </Badge>
      </div>
      
      <div className="file-mapping-item__select">
        <Select
          selectSize="medium"
          options={studentOptions}
          value={mapping.mappedStudentId || ''}
          onChange={(e) => onChange(e.target.value || null)}
          placeholder="Select student..."
        />
      </div>
    </div>
  );
}
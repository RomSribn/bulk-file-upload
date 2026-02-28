import { useState, useMemo } from 'react';
import { Edit2, User } from 'lucide-react';

import { Select } from '../../../../shared/ui';
import type { Student } from '../../../bulk-upload/model/types';

import './mapped-control.css';

interface MappedControlProps {
  mappedStudentId: string | null;
  students: Student[];
  hasError: boolean;
  onChange: (studentId: string | null) => void;
}

export function MappedControl({ 
  mappedStudentId, 
  students, 
  hasError,
  onChange 
}: MappedControlProps) {
  const [isEditing, setIsEditing] = useState(false);
  
  const studentOptions = useMemo(() => students.map(s => ({
    value: s.id,
    label: `${s.name} (${s.studentID})`
  })), [students]);
  
  const student = mappedStudentId 
    ? students.find(s => s.id === mappedStudentId) 
    : null;
  
  const handleChange = (value: string) => {
    onChange(value || null);
    setIsEditing(false);
  };
  
  const handleEditClick = () => {
    setIsEditing(true);
  };
  
  if (!student || isEditing) {
    return (
      <Select
        selectSize="medium"
        options={studentOptions}
        value={mappedStudentId || ''}
        onChange={(e) => handleChange(e.target.value)}
        error={hasError ? 'No match found' : undefined}
        placeholder="No Match Found"
      />
    );
  }
  
  return (
    <div className="mapped-control">
      <div className="mapped-control__avatar">
        <User size={20} />
      </div>
      <div className="mapped-control__info">
        <div className="mapped-control__name">{student.name}</div>
        <div className="mapped-control__id">ID: {student.studentID}</div>
      </div>
      <Edit2 
        className="mapped-control__edit" 
        size={16} 
        onClick={handleEditClick}
      />
    </div>
  );
}
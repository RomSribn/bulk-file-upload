import { Select, Button } from '../../../../shared/ui';
import type { SelectOption } from '../../../../shared/ui';
import type { MappingField } from '../../model/types';

import './field-selector.css';

interface FieldSelectorProps {
  value: MappingField;
  onChange: (field: MappingField) => void;
  onContinue: () => void;
}

const MAPPING_FIELD_OPTIONS: SelectOption[] = [
  { value: 'id', label: 'Portal ID' },
  { value: 'name', label: 'Name' },
  { value: 'studentID', label: 'Student ID' },
];

export function FieldSelector({ 
  value, 
  onChange, 
  onContinue 
}: FieldSelectorProps) {
  return (
    <div className="field-selector">
      <Select
        label="Map files based on"
        selectSize="medium"
        options={MAPPING_FIELD_OPTIONS}
        value={value}
        onChange={(e) => onChange(e.target.value as MappingField)}
        placeholder="Select mapping field"
      />
      <Button
        variant="primary"
        size="large"
        onClick={onContinue}
      >
        Continue
      </Button>
    </div>
  );
}
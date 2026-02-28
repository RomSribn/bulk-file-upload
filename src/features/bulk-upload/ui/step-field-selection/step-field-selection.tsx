import { FieldSelector } from '../field-selector/field-selector';
import type { MappingField } from '../../model/types';

import './step-field-selection.css';

interface StepFieldSelectionProps {
  value: MappingField;
  onChange: (field: MappingField) => void;
  onNext: () => void;
}

export function StepFieldSelection({ 
  value, 
  onChange, 
  onNext 
}: StepFieldSelectionProps) {
  return (
    <div className="step-field-selection">
      <div className="step-field-selection__content">
        <h3 className="step-field-selection__title">
          Choose Mapping Field
        </h3>
        <p className="step-field-selection__description">
          Select which student field should be used to match uploaded files
        </p>
        <FieldSelector
          value={value}
          onChange={onChange}
          onContinue={onNext}
        />
      </div>
    </div>
  );
}
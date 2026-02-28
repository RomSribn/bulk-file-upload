import { ArrowRight } from 'lucide-react';

import { Button } from '../button';
import './step-footer.css';

type FooterVariant = 'initial' | 'intermediate' | 'final';

interface StepFooterProps {
  variant: FooterVariant;
  onCancel: () => void;
  onBack?: () => void;
  onNext?: () => void;
  onConfirm?: () => void;
  canProceed?: boolean;
  confirmLabel?: string;
}

export function StepFooter({ 
  variant,
  onCancel,
  onBack,
  onNext,
  onConfirm,
  canProceed = true,
  confirmLabel = 'Confirm'
}: StepFooterProps) {
  return (
    <div className="step-footer">
      <div className="step-footer__left">
        <Button
          variant="secondary"
          size="large"
          onClick={onCancel}
        >
          Cancel
        </Button>
      </div>
      
      <div className="step-footer__right">
        {variant !== 'initial' && onBack && (
          <Button
            variant="secondary"
            size="large"
            onClick={onBack}
          >
            Back
          </Button>
        )}
        
        {variant === 'final' && onConfirm ? (
          <Button
            variant="primary"
            size="large"
            onClick={onConfirm}
            disabled={!canProceed}
          >
            {confirmLabel}
          </Button>
        ) : onNext && (
          <Button
            variant="primary"
            size="large"
            onClick={onNext}
            disabled={!canProceed}
            icon={ArrowRight}
            iconPosition="right"
          >
            Next
          </Button>
        )}
      </div>
    </div>
  );
}
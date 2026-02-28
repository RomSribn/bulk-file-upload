import { X } from 'lucide-react';

import { Button } from '../button';
import './card-header.css';

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  onClose?: () => void;
}

export function CardHeader({ title, subtitle, onClose }: CardHeaderProps) {
  return (
    <div className="card-header">
      <div className="card-header__text">
        <h2 className="card-header__title">{title}</h2>
        {subtitle && (
          <p className="card-header__subtitle">{subtitle}</p>
        )}
      </div>
      {onClose && (
        <Button
          variant="tertiary"
          size="large"
          isIconOnly
          icon={X}
          onClick={onClose}
          aria-label="Close"
        />
      )}
    </div>
  );
}
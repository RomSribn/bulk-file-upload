import './mapping-stats.css';

interface MappingStatsProps {
  total: number;
  matched: number;
  noMatch: number;
  multipleMatches: number;
}

export function MappingStats({ 
  total, 
  matched, 
  noMatch, 
  multipleMatches 
}: MappingStatsProps) {
  if (total === 0) return null;
  
  return (
    <div className="mapping-stats">
      <span className="mapping-stats__item">
        Total: <strong>{total}</strong>
      </span>
      <span className="mapping-stats__item mapping-stats__item--matched">
        Matched: <strong>{matched}</strong>
      </span>
      <span className="mapping-stats__item mapping-stats__item--no-match">
        No Match: <strong>{noMatch}</strong>
      </span>
      {multipleMatches > 0 && (
        <span className="mapping-stats__item mapping-stats__item--multiple">
          Multiple: <strong>{multipleMatches}</strong>
        </span>
      )}
    </div>
  );
}
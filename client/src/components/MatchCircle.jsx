import { useEffect, useState } from 'react';

const MatchCircle = ({ percentage, size = 160, strokeWidth = 8 }) => {
  const [offset, setOffset] = useState(0);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  useEffect(() => {
    const timer = setTimeout(() => {
      const dashOffset = circumference - (percentage / 100) * circumference;
      setOffset(dashOffset);
    }, 200);
    return () => clearTimeout(timer);
  }, [percentage, circumference]);

  const getColor = () => {
    if (percentage >= 75) return '#10b981';
    if (percentage >= 50) return '#f59e0b';
    if (percentage >= 25) return '#f97316';
    return '#ef4444';
  };

  return (
    <div className="match-circle" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle
          className="match-circle-bg"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="match-circle-fill"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={getColor()}
          strokeDasharray={circumference}
          strokeDashoffset={offset || circumference}
          style={{
            filter: `drop-shadow(0 0 8px ${getColor()}40)`,
          }}
        />
      </svg>
      <div className="match-circle-text">
        <div className="match-percentage" style={{ color: getColor() }}>
          {percentage}%
        </div>
        <div className="match-label">Match</div>
      </div>
    </div>
  );
};

export default MatchCircle;

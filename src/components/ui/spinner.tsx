import { cn } from '@/lib/utils';

interface SpinnerProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

export function Spinner({
  size = 22,
  color = 'currentColor',
  strokeWidth = 3,
  className,
}: SpinnerProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * 0.25;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={cn('animate-spin', className)}
      style={{
        animationDuration: '900ms',
      }}
      aria-hidden='true'
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeOpacity={0.5}
        strokeWidth={strokeWidth}
        fill='none'
      />

      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeDasharray={`${dash} ${circumference}`}
        fill='none'
      />
    </svg>
  );
}

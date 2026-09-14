import { cn } from '@/lib/utils';
import Image from 'next/image';

interface TablePaginationButtonProps {
  icon: string;
  alt: string;
  onClick: () => void;
  disabled?: boolean;
}

export default function TablePaginationButton({
  icon,
  alt,
  onClick,
  disabled,
}: TablePaginationButtonProps) {
  return (
    <button
      type='button'
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'relative flex size-8 items-center justify-center rounded-full border border-border bg-input text-[#C5C6FF] transition-colors hover:bg-white hover:text-primary',
        'disabled:opacity-40 disabled:pointer-events-none'
      )}
    >
      <Image width={20} height={20} src={icon} alt={alt} />
    </button>
  );
}

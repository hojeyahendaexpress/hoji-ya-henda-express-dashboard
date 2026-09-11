interface ModalHeaderProps {
  title: string;
  description?: string;
}

export function ModalHeader({
  title = 'Sem titulo',
  description = 'sem description',
}: ModalHeaderProps) {
  return (
    <div>
      <span className='font-semibold text-text-primary mb-3'>{title}</span>
      <p className='text-text-secondary leading-6 text-sm max-w-110.25 mb-10'>
        {description}
      </p>
    </div>
  );
}

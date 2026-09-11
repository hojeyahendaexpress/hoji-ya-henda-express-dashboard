type TableCountLabelProps = {
  label: string;
};

export default function TableCountLabel({ label }: TableCountLabelProps) {
  return (
    <div className='bg-[#F0F3F9] rounded-[6px] px-2 '>
      <span className='text-xs font-medium text-text-primary'>{label}</span>
    </div>
  );
}

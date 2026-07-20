type TableTitleProps = {
  title: string;
};

export default function TableTitle({ title }: TableTitleProps) {
  return <h1 className='text-[#455468] text-[22px] font-semibold'>{title}</h1>;
}

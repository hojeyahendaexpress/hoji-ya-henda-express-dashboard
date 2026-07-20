import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type Item = {
  label: string;
  value: string;
};

type TableStatusSelectProps = {
  items: Item[];
};

export default function TableStatusSelect({ items }: TableStatusSelectProps) {
  return (
    <Select items={items}>
      <SelectTrigger className='w-45'>
        <SelectValue placeholder='Estado' />
      </SelectTrigger>

      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

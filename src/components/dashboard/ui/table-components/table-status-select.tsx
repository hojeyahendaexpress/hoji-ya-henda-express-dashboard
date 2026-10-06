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
  placeholder?: string;
  onValueChange?: (value: string) => void;
};

export function TableFilterSelect({
  items,
  placeholder = 'Sem placeholder',
  onValueChange,
}: TableStatusSelectProps) {
  return (
    <Select items={items} onValueChange={(value) => onValueChange?.(String(value ?? 'all'))}>
      <SelectTrigger className='w-45'>
        <SelectValue placeholder={placeholder} />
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

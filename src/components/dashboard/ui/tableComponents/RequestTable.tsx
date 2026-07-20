'use client';

import { useState } from 'react';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { orders } from '@/data/orders';
import {
  TableCheckbox,
  TableDateTime,
  TableProductsImages,
  TableStatus,
  TableText,
} from '.';
import TableActions from './table-actions';
import TableAdvancedFilterButton from './table-advanced-filter-button';
import TableCountLabel from './table-count-label';
import TableDownloadButton from './table-download-button';
import DashboardTableHeader from './table-header';
import TableStatusSelect from './table-status-select';
import TableTitle from './table-title';

const items = [
  { label: 'All Statuses', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Processing', value: 'processing' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
];
export default function RequestTable() {
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const allSelected =
    orders.length > 0 && orders.every((order) => selected[order.id]);

  function toggleAll(checked: boolean) {
    const next: Record<string, boolean> = {};

    orders.forEach((order) => {
      next[order.id] = checked;
    });

    setSelected(next);
  }

  function toggleRow(id: string, checked: boolean) {
    setSelected((prev) => ({
      ...prev,
      [id]: checked,
    }));
  }

  return (
    <div className='overflow-x-auto rounded-[12px] bg-background'>
      <DashboardTableHeader
        title={
          <div className='flex items-center gap-2'>
            <TableTitle title='Pedidos' />
            <TableCountLabel label='100 pendentes' />
          </div>
        }
        actions={
          <TableActions>
            <TableStatusSelect items={items} />
            <TableAdvancedFilterButton />
            <TableDownloadButton />
          </TableActions>
        }
      />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className='w-12'>
              <TableCheckbox
                checked={allSelected}
                onCheckedChange={toggleAll}
              />
            </TableHead>

            <TableHead>ID</TableHead>
            <TableHead>Products</TableHead>
            <TableHead>Product Price</TableHead>
            <TableHead>Delivery Fee</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Courier</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>
                <TableCheckbox
                  checked={selected[order.id] ?? false}
                  onCheckedChange={(checked) => toggleRow(order.id, checked)}
                />
              </TableCell>

              <TableCell>
                <TableText value={order.id} bold />
              </TableCell>

              <TableCell>
                <TableProductsImages images={order.productImages} />
              </TableCell>

              <TableCell>
                <TableText value={order.productPrice} />
              </TableCell>

              <TableCell>
                <TableText value={order.deliveryPrice} />
              </TableCell>

              <TableCell>
                <TableText
                  value={order.customerName}
                  secondaryValue={order.customerPhone}
                  bold
                />
              </TableCell>

              <TableCell>
                <TableText value={order.location} />
              </TableCell>

              <TableCell>
                <TableText
                  value={order.courierName}
                  secondaryValue={order.courierPhone}
                  bold
                />
              </TableCell>

              <TableCell>
                <TableDateTime date={order.createdAt} />
              </TableCell>

              <TableCell>
                <TableStatus status={order.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

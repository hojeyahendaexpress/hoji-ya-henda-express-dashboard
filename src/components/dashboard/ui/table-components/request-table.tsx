'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import {
  TableCheckbox,
  TableDateTime,
  TableProductsImages,
  TableStatus,
  TableText,
} from '@/components/dashboard/ui/table-components';
import TableActions from '@/components/dashboard/ui/table-components/table-actions';
import TableAdvancedFilterButton from '@/components/dashboard/ui/table-components/table-advanced-filter-button';
import TableContainer from '@/components/dashboard/ui/table-components/table-container';
import TableCountLabel from '@/components/dashboard/ui/table-components/table-count-label';
import TableDownloadButton from '@/components/dashboard/ui/table-components/table-download-button';
import DashboardTableHeader from '@/components/dashboard/ui/table-components/table-header';
import { TableFilterSelect } from '@/components/dashboard/ui/table-components/table-status-select';
import TableTitle from '@/components/dashboard/ui/table-components/table-title';
import { fakeTableItems } from '@/data/fake-table-items';
import { orders } from '@/data/orders';
import useTableSelect from '@/hooks/table/use-table-select';

export default function RequestTable() {
  const { allSelected, toggleAll, toggleRow, selected } = useTableSelect(
    orders.map((order) => order.id)
  );

  return (
    <TableContainer>
      <DashboardTableHeader
        title={
          <div className='flex items-center gap-2'>
            <TableTitle title='Pedidos' />
            <TableCountLabel label='100 pendentes' />
          </div>
        }
        actions={
          <TableActions>
            <TableFilterSelect
              placeholder='Filtrar por usuários'
              items={fakeTableItems}
            />
            <TableFilterSelect
              placeholder='Filtrar por estado'
              items={fakeTableItems}
            />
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
              <TableCell className='p-0!'>
                <div className='p-2'>
                  <TableCheckbox
                    checked={selected[order.id] ?? false}
                    onCheckedChange={(checked) => toggleRow(order.id, checked)}
                  />
                </div>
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
    </TableContainer>
  );
}

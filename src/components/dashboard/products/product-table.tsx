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
  TableStatus,
  TableText,
} from '@/components/dashboard/ui/table-components';
import TableActions from '@/components/dashboard/ui/table-components/table-actions';
import TableAdvancedFilterButton from '@/components/dashboard/ui/table-components/table-advanced-filter-button';

import TableContainer from '@/components/dashboard/ui/table-components/table-container';
import TableCountLabel from '@/components/dashboard/ui/table-components/table-count-label';
import DashboardTableHeader from '@/components/dashboard/ui/table-components/table-header';
import { TableFilterSelect } from '@/components/dashboard/ui/table-components/table-status-select';
import TableTitle from '@/components/dashboard/ui/table-components/table-title';
import { fakeTableItems } from '@/data/fake-table-items';
import { products } from '@/data/products';
import useTableSelect from '@/hooks/table/use-table-select';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import { TableProduct } from '../ui/table-components/table-product';
import { TableProductStore } from '../ui/table-components/table-product-store';

export default function ProductsTable() {
  const { allSelected, toggleAll, toggleRow, selected } = useTableSelect();

  return (
    <TableContainer>
      <DashboardTableHeader
        title={
          <div className='flex items-center gap-2'>
            <TableTitle title='Produtos' />
            <TableCountLabel label='1000 produtos' />
          </div>
        }
        actions={
          <TableActions>
            <TableFilterSelect
              placeholder='Filtrar por estado'
              items={fakeTableItems}
            />
            <TableFilterSelect
              placeholder='Filtrar por loja'
              items={fakeTableItems}
            />
            <TableAdvancedFilterButton />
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
            <TableHead>Produtos</TableHead>
            <TableHead>Preço Loja</TableHead>
            <TableHead>Preço App</TableHead>
            <TableHead>Comissão</TableHead>
            <TableHead>Lojas</TableHead>
            <TableHead>Nº da Loja</TableHead>
            <TableHead>Localização</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Qtd. Vendida</TableHead>
            <TableHead>Nº de visualização</TableHead>
            <TableHead>Cor</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Ações</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className='p-0!'>
                <div className='p-2'>
                  <TableCheckbox
                    checked={selected[product.id] ?? false}
                    onCheckedChange={(checked) =>
                      toggleRow(product.id, checked)
                    }
                  />
                </div>
              </TableCell>

              <TableCell>
                <TableText value={product.id} bold />
              </TableCell>

              <TableCell>
                <TableProduct image={product.image} name={product.name} />
              </TableCell>

              <TableCell>
                <TableText value={product.storePrice} />
              </TableCell>

              <TableCell>
                <TableText value={product.appPrice} />
              </TableCell>

              <TableCell>
                <TableText value={product.commotions} />
              </TableCell>

              <TableCell>
                <TableProductStore value={product.stores} />
              </TableCell>

              <TableCell>
                <TableText
                  primaryTextClassName='font-normal'
                  value={product.storePhone}
                />
              </TableCell>
              <TableCell>
                <TableText value={product.location} />
              </TableCell>
              <TableCell>
                <TableText value={product.categories} />
              </TableCell>
              <TableCell>
                <TableText value={product.quantities} />
              </TableCell>
              <TableCell>
                <TableText value={product.views} />
              </TableCell>
              <TableCell>
                <TableText value={product.color} />
              </TableCell>
              <TableCell>
                <TableStatus status={product.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className=' w-full p-3'>
        <div className='m-auto w-fit flex items-center gap-4'>
          <button
            type='button'
            className={cn(
              'relative flex size-8 items-center justify-center rounded-full border border-border bg-input text-[#C5C6FF] transition-colors hover:bg-white hover:text-primary'
            )}
          >
            <Image
              width={20}
              height={20}
              src='/dashboard/right-icon.svg'
              alt='right-icon'
            />
          </button>
          <div className='flex items-center gap-2'>
            <div className='w-5.5 h-5.5 rounded-full bg-[#7476ED66] flex items-center justify-center'>
              <span className='leading-0 text-white text-sm'>1</span>
            </div>
            <div className='w-5.5 h-5.5 rounded-full  flex items-center justify-center'>
              <span className='leading-0 text-state-500 font-medium text-sm'>
                2
              </span>
            </div>
            <div className='w-5.5 h-5.5 rounded-full  flex items-center justify-center'>
              <span className='leading-0 text-state-500 font-medium text-sm'>
                3
              </span>
            </div>
            <div className='w-5.5 h-5.5 rounded-full  flex items-center justify-center'>
              <span className='leading-0 text-state-500 font-medium t text-sm'>
                ...
              </span>
            </div>
            <div className='w-5.5 h-5.5 rounded-full  flex items-center justify-center'>
              <span className='leading-0 text-state-500 font-medium t text-sm'>
                52
              </span>
            </div>
          </div>
          <button
            type='button'
            className={cn(
              'relative flex size-8 items-center justify-center rounded-full border border-border bg-input text-[#C5C6FF] transition-colors hover:bg-white hover:text-primary'
            )}
          >
            <Image
              width={20}
              height={20}
              src='/dashboard/left-icon.svg'
              alt='right-icon'
            />
          </button>
        </div>
      </div>
    </TableContainer>
  );
}

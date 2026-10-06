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
import type { Product } from '@/data/products';
import useTableSelect from '@/hooks/table/use-table-select';
import { useAlert } from '@/hooks/alert/use-alert';

import usePagination from '@/hooks/table/use-pagination';
import TablePagination from '../ui/table-components/table-pagination';
import { TableProduct } from '../ui/table-components/table-product';
import { TableProductStore } from '../ui/table-components/table-product-store';
import TableScrollbar from '../ui/table-components/table-scrollbar';
import {
  TableRowActionItem,
  TableRowActionSeparator,
  TableRowActionSwitch,
  TableRowActions,
} from '../ui/table-components/table-row-actions';
import {
  Chart02Icon,
  CustomizeIcon,
  Delete03Icon,
  Edit01Icon,
  InformationCircleIcon,
} from '@hugeicons-pro/core-solid-rounded';
import { useState } from 'react';

export default function ProductsTable() {
  const [productRows, setProductRows] = useState<Product[]>(products);
  const { alert } = useAlert();
  const { allSelected, toggleAll, toggleRow, selected } = useTableSelect(
    productRows.map((product) => product.id)
  );
  const {
    currentPage,
    pages,
    canGoPrev,
    canGoNext,
    goToPage,
    goToPrev,
    goToNext,
  } = usePagination({ totalPages: 52 });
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
      <TableScrollbar>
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
            {productRows.map((product) => (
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
                <TableCell>
                  <TableRowActions>
                    <TableRowActionItem
                      icon={InformationCircleIcon}
                      label='Detalhes do produto'
                      onClick={() => {}}
                    />
                    <TableRowActionItem
                      icon={Chart02Icon}
                      label='Histórico do produto'
                      onClick={() => {}}
                    />
                    <TableRowActionSwitch
                      icon={CustomizeIcon}
                      label='Estado'
                      checked={product.status === 'active'}
                      onChange={(active) =>
                        console.info(
                          `Ação de ${active ? 'ativar' : 'desativar'} produto ainda não implementada`,
                          product.id
                        )
                      }
                    />
                    <TableRowActionItem
                      icon={Edit01Icon}
                      label='Editar produto'
                      onClick={() => {}}
                    />
                    <TableRowActionSeparator />
                    <TableRowActionItem
                      icon={Delete03Icon}
                      label='Remover produto'
                      variant='destructive'
                      onClick={() => alert({ title: 'Remover produto?', description: `O produto ${product.name} será removido. Esta ação não pode ser desfeita.`, primaryAction: { label: 'Remover produto', onClick: () => setProductRows((current) => current.filter((item) => item.id !== product.id)) }, cancelAction: { label: 'Cancelar' } })}
                    />
                  </TableRowActions>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableScrollbar>

      <TablePagination
        pages={pages}
        currentPage={currentPage}
        canGoPrev={canGoPrev}
        canGoNext={canGoNext}
        onPageChange={goToPage}
        onPrev={goToPrev}
        onNext={goToNext}
      />
    </TableContainer>
  );
}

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
import TablePagination from '../ui/table-components/table-pagination';
import TableScrollbar from '../ui/table-components/table-scrollbar';

import type { Store } from '@/data/stores';
import { stores } from '@/data/stores';
import { useAlert } from '@/hooks/alert/use-alert';
import usePagination from '@/hooks/table/use-pagination';
import useTableSelect from '@/hooks/table/use-table-select';
import {
  Chart02Icon,
  CustomizeIcon,
  Delete03Icon,
  Edit01Icon,
  InformationCircleIcon,
} from '@hugeicons-pro/core-solid-rounded';
import { useState } from 'react';
import TableDownloadButton from '../ui/table-components/table-download-button';
import {
  TableRowActionItem,
  TableRowActionSeparator,
  TableRowActionSwitch,
  TableRowActions,
} from '../ui/table-components/table-row-actions';

export default function StoresTable() {
  const [storeRows, setStoreRows] = useState<Store[]>(stores);
  const { alert } = useAlert();
  const { allSelected, toggleAll, toggleRow, selected } = useTableSelect(
    storeRows.map((store) => store.id)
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
            <TableTitle title='Lojas' />
            <TableCountLabel label='1000 lojas' />
          </div>
        }
        actions={
          <TableActions>
            <TableFilterSelect placeholder='Filtrar por estado' items={[]} />

            <TableFilterSelect
              placeholder='Filtrar por localização'
              items={[]}
            />

            <TableAdvancedFilterButton />
            <TableDownloadButton />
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
              <TableHead>Loja</TableHead>
              <TableHead>NIF</TableHead>
              <TableHead>Telefone responsável</TableHead>
              <TableHead>Localização</TableHead>
              <TableHead>Nº produtos</TableHead>
              <TableHead>Total vendido</TableHead>
              <TableHead>Categorias</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {storeRows.map((store) => (
              <TableRow key={store.id}>
                <TableCell className='p-0!'>
                  <div className='p-2'>
                    <TableCheckbox
                      checked={selected[store.id] ?? false}
                      onCheckedChange={(checked) =>
                        toggleRow(store.id, checked)
                      }
                    />
                  </div>
                </TableCell>

                <TableCell>
                  <TableText value={store.id} bold />
                </TableCell>

                <TableCell>
                  <TableText value={store.name} bold />
                </TableCell>

                <TableCell>
                  <TableText value={store.nif} />
                </TableCell>

                <TableCell>
                  <TableText
                    primaryTextClassName='font-normal'
                    value={`${store.responsible} · ${store.phone}`}
                  />
                </TableCell>

                <TableCell>
                  <TableText value={store.location} />
                </TableCell>

                <TableCell>
                  <TableText value={store.productsCount} />
                </TableCell>

                <TableCell>
                  <TableText value={store.totalSold} />
                </TableCell>

                <TableCell>
                  <TableText value={store.categories} />
                </TableCell>

                <TableCell>
                  <TableStatus status={store.status} />
                </TableCell>
                <TableCell>
                  <TableRowActions>
                    <TableRowActionItem
                      icon={InformationCircleIcon}
                      label='Detalhes da loja'
                      onClick={() => {}}
                    />
                    <TableRowActionItem
                      icon={Chart02Icon}
                      label='Histórico da loja'
                      onClick={() => {}}
                    />
                    <TableRowActionSwitch
                      icon={CustomizeIcon}
                      label='Estado'
                      checked={store.status === 'active'}
                      onChange={(active) =>
                        console.info(
                          `Ação de ${active ? 'ativar' : 'desativar'} loja ainda não implementada`,
                          store.id
                        )
                      }
                    />
                    <TableRowActionItem
                      icon={Edit01Icon}
                      label='Editar loja'
                      onClick={() => {}}
                    />
                    <TableRowActionSeparator />
                    <TableRowActionItem
                      icon={Delete03Icon}
                      label='Remover loja'
                      variant='destructive'
                      onClick={() =>
                        alert({
                          title: 'Remover loja?',
                          description: `A loja ${store.name} será removida. Esta ação não pode ser desfeita.`,
                          primaryAction: {
                            label: 'Remover loja',
                            onClick: () =>
                              setStoreRows((current) =>
                                current.filter((item) => item.id !== store.id)
                              ),
                          },
                          cancelAction: { label: 'Cancelar' },
                        })
                      }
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

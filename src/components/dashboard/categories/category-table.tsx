'use client';

import {
  TableCheckbox,
  TableStatus,
  TableText,
} from '@/components/dashboard/ui/table-components';
import TableActions from '@/components/dashboard/ui/table-components/table-actions';
import TableAdvancedFilterButton from '@/components/dashboard/ui/table-components/table-advanced-filter-button';
import { TableCategoryIcon } from '@/components/dashboard/ui/table-components/table-category-icon';
import TableContainer from '@/components/dashboard/ui/table-components/table-container';
import TableCountLabel from '@/components/dashboard/ui/table-components/table-count-label';
import DashboardTableHeader from '@/components/dashboard/ui/table-components/table-header';
import TablePagination from '@/components/dashboard/ui/table-components/table-pagination';
import {
  TableRowActionGroup,
  TableRowActionItem,
  TableRowActions,
  TableRowActionSeparator,
} from '@/components/dashboard/ui/table-components/table-row-actions';
import TableScrollbar from '@/components/dashboard/ui/table-components/table-scrollbar';
import { TableFilterSelect } from '@/components/dashboard/ui/table-components/table-status-select';
import TableTitle from '@/components/dashboard/ui/table-components/table-title';
import { Button } from '@/components/ui/Button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useCategoriesTable } from '@/hooks/categories/use-categories-table';
import { toStringOrNull } from '@/lib/utils/to-string-or-null';
import {
  CustomizeIcon,
  Delete03Icon,
  Edit01Icon,
  Plus,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import TableLoadingData from '../ui/table-components/table-loading-data';

export default function CategoryTable({ onCreate }: { onCreate: () => void }) {
  const {
    rows,
    total,
    isLoading,
    page,
    totalPages,
    pages,
    changePage,
    allSelected,
    toggleAll,
    toggleRow,
    selected,
  } = useCategoriesTable();

  return (
    <>
      <div className='flex justify-end my-6'>
        <Button size='sm' onClick={onCreate}>
          Cadastrar Categoria{' '}
          <HugeiconsIcon icon={Plus} size={16} color='currentColor' />
        </Button>
      </div>

      <TableContainer>
        <DashboardTableHeader
          title={
            <div className='flex items-center gap-2'>
              <TableTitle title='Categorias' />
              <TableCountLabel label={`${total} categorias`} />
            </div>
          }
          actions={
            <TableActions>
              <TableFilterSelect
                placeholder='Filtrar por estado'
                items={[
                  { label: 'Ativo', value: 'active' },
                  { label: 'Inativo', value: 'inactive' },
                ]}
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
                <TableHead>Categoria</TableHead>
                <TableHead>Ícone</TableHead>
                <TableHead>Nº subcategorias</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableLoadingData colSpan={6} />
              ) : (
                rows.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell className='p-0!'>
                      <div className='p-2'>
                        <TableCheckbox
                          checked={selected[category.id] ?? false}
                          onCheckedChange={(checked) =>
                            toggleRow(category.id, checked)
                          }
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <TableText value={category.name} bold />
                    </TableCell>
                    <TableCell>
                      <TableCategoryIcon
                        value={toStringOrNull(category.icon)}
                      />
                    </TableCell>
                    <TableCell>
                      <TableText value='0' />
                    </TableCell>
                    <TableCell>
                      <TableStatus status='active' />
                    </TableCell>
                    <TableCell>
                      <TableRowActions>
                        <TableRowActionGroup>
                          <TableRowActionItem
                            icon={CustomizeIcon}
                            label='Estado'
                            onClick={() => {}}
                          />
                          <TableRowActionItem
                            icon={Edit01Icon}
                            label='Editar Categoria'
                            onClick={() => {}}
                          />
                        </TableRowActionGroup>
                        <TableRowActionSeparator />
                        <TableRowActionItem
                          icon={Delete03Icon}
                          label='Remover Categoria'
                          variant='destructive'
                          onClick={() => {}}
                        />
                      </TableRowActions>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableScrollbar>

        <TablePagination
          pages={pages}
          currentPage={page}
          canGoPrev={page > 1}
          canGoNext={page < totalPages}
          onPageChange={changePage}
          onPrev={() => changePage(Math.max(1, page - 1))}
          onNext={() => changePage(Math.min(totalPages, page + 1))}
        />
      </TableContainer>
    </>
  );
}

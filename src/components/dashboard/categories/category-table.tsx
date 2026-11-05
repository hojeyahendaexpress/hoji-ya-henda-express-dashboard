'use client';

import {
  TableCheckbox,
  TableEmptyState,
  TableStatus,
  TableText,
} from '@/components/dashboard/ui/table-components';
import TableActions from '@/components/dashboard/ui/table-components/table-actions';
import TableAdvancedFilterButton from '@/components/dashboard/ui/table-components/table-advanced-filter-button';
import { TableCategoryIcon } from '@/components/dashboard/ui/table-components/table-category-icon';
import TableContainer from '@/components/dashboard/ui/table-components/table-container';
import DashboardTableHeader from '@/components/dashboard/ui/table-components/table-header';
import TablePagination from '@/components/dashboard/ui/table-components/table-pagination';
import {
  TableRowActionGroup,
  TableRowActionItem,
  TableRowActions,
  TableRowActionSeparator,
  TableRowActionSwitch,
} from '@/components/dashboard/ui/table-components/table-row-actions';
import TableScrollbar from '@/components/dashboard/ui/table-components/table-scrollbar';
import TableSearchInput from '@/components/dashboard/ui/table-components/table-search-input';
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
import { useState } from 'react';
import TableLoadingData from '../ui/table-components/table-loading-data';

export default function CategoryTable({
  onCreate,
}: {
  onCreate: () => void;
}) {
  const {
    rows,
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
  const [query, setQuery] = useState('');
  const [activeById] = useState<Record<string, boolean>>({});
  const visibleRows = rows.filter((category) =>
    category.name.toLowerCase().includes(query.toLowerCase())
  );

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
            <div className='flex items-center gap-4'>
              <TableTitle title='Categorias' />
              <TableSearchInput
                value={query}
                onChange={setQuery}
                placeholder='Pesquisar categorias'
              />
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
              ) : visibleRows.length === 0 ? (
                <TableEmptyState colSpan={6} title='Nenhuma categoria encontrada' />
              ) : (
                visibleRows.map((category) => (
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
                      <TableText
                        value={String(
                          category.totalSubcategories ?? ' '
                        )}
                      />
                    </TableCell>
                    <TableCell>
                      <TableStatus
                        status={
                          activeById[category.id] === false
                            ? 'inactive'
                            : 'active'
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <TableRowActions>
                        <TableRowActionGroup>
                          <TableRowActionSwitch
                            icon={CustomizeIcon}
                            label='Estado'
                            checked={
                              activeById[category.id] !== false
                            }
                            onChange={(active) =>
                              console.info(
                                `Ação de ${active ? 'ativar' : 'desativar'} categoria ainda não implementada`,
                                category.id
                              )
                            }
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

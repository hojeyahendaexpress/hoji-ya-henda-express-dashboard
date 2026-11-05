'use client';

import {
  TableCheckbox,
  TableCircleImage,
  TableEmptyState,
  TableStatus,
  TableText,
} from '@/components/dashboard/ui/table-components';
import TableActions from '@/components/dashboard/ui/table-components/table-actions';
import TableAdvancedFilterButton from '@/components/dashboard/ui/table-components/table-advanced-filter-button';
import TableContainer from '@/components/dashboard/ui/table-components/table-container';
import DashboardTableHeader from '@/components/dashboard/ui/table-components/table-header';
import TablePagination from '@/components/dashboard/ui/table-components/table-pagination';
import {
  TableRowActionGroup,
  TableRowActionItem,
  TableRowActionSeparator,
  TableRowActionSwitch,
  TableRowActions,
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
import { useSubcategoriesTable } from '@/hooks/categories/use-subcategories-table';
import { useToast } from '@/hooks/ui/use-toast';
import { toStringOrNull } from '@/lib/utils/to-string-or-null';
import { useProductCategoryControllerDelete } from '@/services/generated/api';
import {
  CustomizeIcon,
  Delete03Icon,
  Edit01Icon,
  Plus,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { useState } from 'react';
import TableLoadingData from '../ui/table-components/table-loading-data';
import ProductCount from './product-count';

export default function SubcategoriesTable({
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
  } = useSubcategoriesTable();
  const toast = useToast();

  const {
    mutate: deleteSubcategory,
    isPending: isPendingDeleteSubcategory,
  } = useProductCategoryControllerDelete({
    mutation: {
      onSuccess() {
        toast.show({
          title: 'Subcategoria removida com sucesso',
          type: 'success',
        });
      },

      onError() {
        toast.show({
          title:
            'Não foi possível remover a subcategoria. Tente novamente.',
          type: 'error',
        });
      },
    },
  });

  const [activeById] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState('');
  const visibleRows = rows.filter((subcategory) =>
    subcategory.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <div className='my-6 flex justify-end'>
        <Button size='sm' onClick={onCreate}>
          Cadastrar Subcategoria{' '}
          <HugeiconsIcon icon={Plus} size={16} color='currentColor' />
        </Button>
      </div>

      <TableContainer>
        <DashboardTableHeader
          title={
            <div className='flex items-center gap-4'>
              <TableTitle title='Subcategorias' />
              <TableSearchInput
                value={query}
                onChange={setQuery}
                placeholder='Pesquisar subcategorias'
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
                <TableHead>Imagem</TableHead>
                <TableHead>Subcategoria</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Nº de produtos</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableLoadingData colSpan={7} />
              ) : visibleRows.length === 0 ? (
                <TableEmptyState colSpan={7} title='Nenhuma subcategoria encontrada' />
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
                      <TableCircleImage
                        src={toStringOrNull(category.imageUrl)}
                        alt={category.name}
                      />
                    </TableCell>
                    <TableCell>
                      <TableText value={category.name} bold />
                    </TableCell>
                    <TableCell>
                      <TableText
                        value={category.parent?.name ?? ' '}
                      />
                    </TableCell>
                    <TableCell>
                      <ProductCount
                        count={category.totalProducts ?? 0}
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
                            onChange={() => {}}
                          />
                          <TableRowActionItem
                            icon={Edit01Icon}
                            label='Editar Subcategoria'
                            onClick={() => {}}
                          />
                        </TableRowActionGroup>
                        <TableRowActionSeparator />
                        <TableRowActionItem
                          icon={Delete03Icon}
                          label='Remover Subcategoria'
                          variant='destructive'
                          disabled={isPendingDeleteSubcategory}
                          onClick={() => {
                            deleteSubcategory({ id: category.id });
                          }}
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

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
import { useAlert } from '@/hooks/alert/use-alert';
import { invalidateCategoryQueries } from '@/hooks/categories/invalidate-category-queries';
import { useSubcategoriesTable } from '@/hooks/categories/use-subcategories-table';
import { useDebouncedSearch } from '@/hooks/table/use-debounced-search';
import { useToast } from '@/hooks/ui/use-toast';
import { getErrorMessage } from '@/lib/error-handler';
import { toStringOrNull } from '@/lib/utils/to-string-or-null';
import { useProductCategoryControllerDelete } from '@/services/generated/api';
import type { ProductCategoryResponseDTO } from '@/services/generated/model/productCategoryResponseDTO';
import type { ApiError } from '@/types/api-error';
import {
  CustomizeIcon,
  Delete03Icon,
  Edit01Icon,
  Plus,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import TableLoadingData from '../ui/table-components/table-loading-data';
import ProductCount from './product-count';

export default function SubcategoriesTable({
  onCreate,
  onEdit,
}: {
  onCreate: () => void;
  onEdit: (subcategory: ProductCategoryResponseDTO) => void;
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
  const { alert } = useAlert();
  const queryClient = useQueryClient();

  const {
    mutate: deleteSubcategory,
    isPending: isPendingDeleteSubcategory,
  } = useProductCategoryControllerDelete({
    mutation: {
      async onSuccess() {
        await invalidateCategoryQueries(queryClient);
        toast.show({
          title: 'Subcategoria removida com sucesso',
          type: 'success',
        });
      },

      onError(error) {
        toast.show({
          title: getErrorMessage(error as ApiError),
          type: 'error',
        });
      },
    },
  });

  const confirmDelete = (id: string, name: string) =>
    alert({
      title: 'Remover subcategoria?',
      description: `A subcategoria ${name} será removida. Esta ação não pode ser desfeita.`,
      primaryAction: {
        label: 'Remover subcategoria',
        variant: 'tertiary',
        onClick: () => deleteSubcategory({ id }),
      },
      cancelAction: { label: 'Cancelar' },
    });

  const [activeById] = useState<Record<string, boolean>>({});
  const {
    value: query,
    setValue: setQuery,
    debouncedValue: searchQuery,
  } = useDebouncedSearch();
  const visibleRows = rows.filter((subcategory) =>
    subcategory.name.toLowerCase().includes(searchQuery.toLowerCase())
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
                <TableEmptyState
                  colSpan={7}
                  title='Nenhuma subcategoria encontrada'
                />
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
                            label='Ativo'
                            checked={
                              activeById[category.id] !== false
                            }
                            onChange={() => {}}
                          />
                          <TableRowActionItem
                            icon={Edit01Icon}
                            label='Editar Subcategoria'
                            onClick={() => onEdit(category)}
                          />
                        </TableRowActionGroup>
                        <TableRowActionSeparator />
                        <TableRowActionItem
                          icon={Delete03Icon}
                          label='Remover Subcategoria'
                          variant='destructive'
                          disabled={isPendingDeleteSubcategory}
                          onClick={() =>
                            confirmDelete(category.id, category.name)
                          }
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

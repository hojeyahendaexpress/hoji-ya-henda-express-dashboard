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
import { useAlert } from '@/hooks/alert/use-alert';
import { invalidateCategoryQueries } from '@/hooks/categories/invalidate-category-queries';
import { useCategoriesTable } from '@/hooks/categories/use-categories-table';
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

export default function CategoryTable({
  onCreate,
  onEdit,
}: {
  onCreate: () => void;
  onEdit: (category: ProductCategoryResponseDTO) => void;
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
  const {
    value: query,
    setValue: setQuery,
    debouncedValue: searchQuery,
  } = useDebouncedSearch();
  const toast = useToast();
  const { alert } = useAlert();
  const queryClient = useQueryClient();
  const { mutate: deleteCategory, isPending: isDeleting } =
    useProductCategoryControllerDelete({
      mutation: {
        onSuccess: async () => {
          await invalidateCategoryQueries(queryClient);
          toast.show({
            title: 'Categoria removida com sucesso',
            type: 'success',
          });
        },
        onError: (error) =>
          toast.show({
            title: getErrorMessage(error as ApiError),
            type: 'error',
          }),
      },
    });
  const [activeById] = useState<Record<string, boolean>>({});
  const confirmDelete = (id: string, name: string) =>
    alert({
      title: 'Remover categoria?',
      description: `A categoria ${name} será removida. Esta ação não pode ser desfeita.`,
      primaryAction: {
        label: 'Remover categoria',
        variant: 'tertiary',
        onClick: () => deleteCategory({ id }),
      },
      cancelAction: { label: 'Cancelar' },
    });
  const visibleRows = rows.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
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
                <TableEmptyState
                  colSpan={6}
                  title='Nenhuma categoria encontrada'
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
                            label='Ativo'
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
                            onClick={() => onEdit(category)}
                          />
                        </TableRowActionGroup>
                        <TableRowActionSeparator />
                        <TableRowActionItem
                          icon={Delete03Icon}
                          label='Remover Categoria'
                          variant='destructive'
                          disabled={isDeleting}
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

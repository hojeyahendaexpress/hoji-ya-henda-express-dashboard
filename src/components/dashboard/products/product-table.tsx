'use client';

import ProductDetailsModal from '@/components/dashboard/products/product-details-modal';
import {
  TableCheckbox,
  TableEmptyState,
  TableStatus,
  TableText,
} from '@/components/dashboard/ui/table-components';
import TableActions from '@/components/dashboard/ui/table-components/table-actions';
import TableContainer from '@/components/dashboard/ui/table-components/table-container';
import TableCountLabel from '@/components/dashboard/ui/table-components/table-count-label';
import TableDownloadButton from '@/components/dashboard/ui/table-components/table-download-button';
import DashboardTableHeader from '@/components/dashboard/ui/table-components/table-header';
import TableLoadingData from '@/components/dashboard/ui/table-components/table-loading-data';
import TablePagination from '@/components/dashboard/ui/table-components/table-pagination';
import { TableProduct } from '@/components/dashboard/ui/table-components/table-product';
import { TableProductStore } from '@/components/dashboard/ui/table-components/table-product-store';
import {
  TableRowActionItem,
  TableRowActionSeparator,
  TableRowActionSwitch,
  TableRowActions,
} from '@/components/dashboard/ui/table-components/table-row-actions';
import TableScrollbar from '@/components/dashboard/ui/table-components/table-scrollbar';
import TableSearchInput from '@/components/dashboard/ui/table-components/table-search-input';
import { TableFilterSelect } from '@/components/dashboard/ui/table-components/table-status-select';
import TableTitle from '@/components/dashboard/ui/table-components/table-title';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { NOT_PROVIDED } from '@/constants';
import { useAlert } from '@/hooks/alert/use-alert';
import { useProductsTable } from '@/hooks/products/use-products-table';
import { useToast } from '@/hooks/ui/use-toast';
import { getErrorMessage } from '@/lib/error-handler';
import { formatTableLocation } from '@/lib/utils/format-table-location';
import {
  useProductControllerDelete,
  useProductControllerUpdate,
} from '@/services/generated/api';
import type { ApiError } from '@/types/api-error';
import {
  Chart02Icon,
  CustomizeIcon,
  Delete03Icon,
  Edit01Icon,
  InformationCircleIcon,
} from '@hugeicons-pro/core-solid-rounded';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { TableColors } from '../ui/table-components/table-colors';

function formatPrice(price: string) {
  const amount = Number(price);
  return Number.isFinite(amount)
    ? `${new Intl.NumberFormat('pt-AO').format(amount)} Kz`
    : price;
}

export default function ProductsTable() {
  const [detailsProductId, setDetailsProductId] = useState<
    string | null
  >(null);

  const table = useProductsTable();
  const { alert } = useAlert();
  const toast = useToast();
  const queryClient = useQueryClient();
  const refreshProducts = () =>
    queryClient.invalidateQueries({
      queryKey: ['/product/dashboard/list'],
    });

  const updateProduct = useProductControllerUpdate({
    mutation: {
      onSuccess: () => {
        toast.show({
          title: 'Estado do produto atualizado com sucesso',
          type: 'success',
        });
        void refreshProducts();
      },
      onError: (error) =>
        toast.show({
          title: getErrorMessage(error as ApiError),
          type: 'error',
        }),
    },
  });
  const deleteProduct = useProductControllerDelete({
    mutation: {
      onSuccess: () => {
        toast.show({
          title: 'Produto removido com sucesso',
          type: 'success',
        });
        void refreshProducts();
      },
      onError: (error) =>
        toast.show({
          title: getErrorMessage(error as ApiError),
          type: 'error',
        }),
    },
  });
  const isActionPending =
    updateProduct.isPending || deleteProduct.isPending;

  const confirmDelete = (id: string, name: string) =>
    alert({
      title: 'Remover produto?',
      description: `O produto ${name} será removido. Esta ação não pode ser desfeita.`,
      primaryAction: {
        label: 'Remover produto',
        onClick: () => deleteProduct.mutate({ id }),
      },
      cancelAction: { label: 'Cancelar' },
    });

  return (
    <TableContainer>
      <DashboardTableHeader
        title={
          <div className='flex items-center gap-2'>
            <TableTitle title='Produtos' />
            <TableCountLabel label={`${table.total} produtos`} />
            <TableSearchInput
              value={table.query}
              onChange={table.setQuery}
              placeholder='Pesquisar produtos'
            />
          </div>
        }
        actions={
          <TableActions>
            <TableFilterSelect
              placeholder='Filtrar por estado'
              items={[
                { label: 'Todos os estados', value: 'all' },
                { label: 'Ativo', value: 'active' },
                { label: 'Inativo', value: 'inactive' },
              ]}
              onValueChange={table.setStatus}
            />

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
                  checked={table.allSelected}
                  onCheckedChange={table.toggleAll}
                  aria-label='Selecionar todos os produtos'
                />
              </TableHead>

              <TableHead>Produtos</TableHead>
              <TableHead>Preço Loja</TableHead>
              <TableHead>Preço App</TableHead>
              <TableHead>Comissão</TableHead>
              <TableHead>Lojas</TableHead>
              <TableHead>Nº da Loja</TableHead>
              <TableHead>Localização</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Qtd. Vendida</TableHead>
              <TableHead>Nº de visualizações</TableHead>
              <TableHead>Cor</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.isLoading ? (
              <TableLoadingData colSpan={15} />
            ) : table.rows.length === 0 ? (
              <TableEmptyState
                colSpan={15}
                title='Nenhum produto encontrado'
              />
            ) : (
              table.rows.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className='p-0!'>
                    <div className='p-2'>
                      <TableCheckbox
                        checked={table.selected[product.id] ?? false}
                        onCheckedChange={(checked) =>
                          table.toggleRow(product.id, checked)
                        }
                      />
                    </div>
                  </TableCell>

                  <TableCell>
                    <TableProduct
                      image={
                        product.files.find(
                          (file) => file.type === 'IMAGE'
                        )?.url
                      }
                      name={product.name}
                    />
                  </TableCell>
                  <TableCell>
                    <TableText value={NOT_PROVIDED} />
                  </TableCell>
                  <TableCell>
                    <TableText
                      value={formatPrice(product.basePrice)}
                    />
                  </TableCell>
                  <TableCell>
                    <TableText value={NOT_PROVIDED} />
                  </TableCell>
                  <TableCell>
                    <TableProductStore value={product.store.name} />
                  </TableCell>
                  <TableCell>
                    <TableText
                      value={String(
                        product?.store?.phoneNumber ?? NOT_PROVIDED
                      )}
                    />
                  </TableCell>
                  <TableCell>
                    <TableText
                      value={
                        formatTableLocation(
                          product.store?.addresses?.[0]
                        ) ?? NOT_PROVIDED
                      }
                      secondaryValue={
                        product.store?.addresses?.[0]?.complement?.trim() ||
                        NOT_PROVIDED
                      }
                    />
                  </TableCell>
                  <TableCell>
                    <TableText value={product.category.name} />
                  </TableCell>
                  <TableCell>
                    <TableText
                      value={String(
                        product?.salesQuantity ?? NOT_PROVIDED
                      )}
                    />
                  </TableCell>
                  <TableCell>
                    <TableText
                      value={String(product?.views ?? NOT_PROVIDED)}
                    />
                  </TableCell>
                  <TableCell>
                    <TableColors colors={product.colors} />
                  </TableCell>
                  <TableCell>
                    <TableStatus
                      status={
                        product.isActive ? 'active' : 'inactive'
                      }
                    />
                  </TableCell>
                  <TableCell>
                    <TableRowActions>
                      <TableRowActionItem
                        icon={InformationCircleIcon}
                        label='Detalhes do produto'
                        onClick={() =>
                          setDetailsProductId(product.id)
                        }
                      />
                      <TableRowActionItem
                        icon={Chart02Icon}
                        label='Histórico do produto'
                        disabled
                      />
                      <TableRowActionSwitch
                        icon={CustomizeIcon}
                        label='Ativo'
                        checked={product.isActive}
                        disabled={isActionPending}
                        onChange={(active) =>
                          updateProduct.mutate({
                            id: product.id,
                            data: {
                              categoryId: null,
                              name: null,
                              basePrice: null,
                              isActive: active,
                              storeId: null,
                              files: null,
                            },
                          })
                        }
                      />
                      <TableRowActionItem
                        icon={Edit01Icon}
                        label='Editar produto'
                        disabled
                      />
                      <TableRowActionSeparator />
                      <TableRowActionItem
                        icon={Delete03Icon}
                        label='Remover produto'
                        variant='destructive'
                        disabled={isActionPending}
                        onClick={() =>
                          confirmDelete(product.id, product.name)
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
        pages={table.pages}
        currentPage={table.page}
        canGoPrev={table.page > 1}
        canGoNext={table.page < table.totalPages}
        onPageChange={table.changePage}
        onPrev={() => table.changePage(Math.max(1, table.page - 1))}
        onNext={() =>
          table.changePage(Math.min(table.totalPages, table.page + 1))
        }
      />
      <ProductDetailsModal
        isOpen={!!detailsProductId}
        onClose={() => setDetailsProductId(null)}
        productId={detailsProductId}
        description='Consulte as informações e o desempenho do produto'
      />
    </TableContainer>
  );
}


'use client';

import {
  TableCheckbox,
  TableEmptyState,
  TableStatus,
  TableText,
} from '@/components/dashboard/ui/table-components';
import TableActions from '@/components/dashboard/ui/table-components/table-actions';
import TableAdvancedFilterButton from '@/components/dashboard/ui/table-components/table-advanced-filter-button';
import TableContainer from '@/components/dashboard/ui/table-components/table-container';
import TableCountLabel from '@/components/dashboard/ui/table-components/table-count-label';
import DashboardTableHeader from '@/components/dashboard/ui/table-components/table-header';
import TableLoadingData from '@/components/dashboard/ui/table-components/table-loading-data';
import TablePagination from '@/components/dashboard/ui/table-components/table-pagination';
import TableScrollbar from '@/components/dashboard/ui/table-components/table-scrollbar';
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
import { TableRowActionItem, TableRowActionSeparator, TableRowActionSwitch, TableRowActions } from '@/components/dashboard/ui/table-components/table-row-actions';
import { useAlert } from '@/hooks/alert/use-alert';
import { useStoresTable } from '@/hooks/dashboard/stores/use-stores-table';
import { useToast } from '@/hooks/ui/use-toast';
import { useQueryClient } from '@tanstack/react-query';
import { storeControllerGetBySlug, useStoreControllerDelete, useStoreControllerUpdate } from '@/services/generated/api';
import { Chart02Icon, CustomizeIcon, Delete03Icon, InformationCircleIcon } from '@hugeicons-pro/core-solid-rounded';

const toTableStatus = (status: string) => {
  if (status === 'ACTIVE') return 'active';
  if (status === 'BLOCKED') return 'blocked';
  if (status === 'PENDING') return 'pending';
  return 'inactive';
};

export default function StoresTable() {
  const table = useStoresTable();
  const { alert } = useAlert();
  const toast = useToast();
  const queryClient = useQueryClient();
  const refreshStores = () => queryClient.invalidateQueries({ queryKey: ['/stores'] });

  const updateStore = useStoreControllerUpdate({ mutation: {
    onSuccess: () => { toast.show({ title: 'Estado da loja atualizado com sucesso', type: 'success' }); void refreshStores(); },
    onError: () => toast.show({ title: 'Não foi possível atualizar o estado da loja.', type: 'error' }),
  } });
  const deleteStore = useStoreControllerDelete({ mutation: {
    onSuccess: () => { toast.show({ title: 'Loja removida com sucesso', type: 'success' }); void refreshStores(); },
    onError: () => toast.show({ title: 'Não foi possível remover a loja.', type: 'error' }),
  } });
  const isActionPending = updateStore.isPending || deleteStore.isPending;

  const changeStoreStatus = async (slug: string, active: boolean) => {
    try {
      const store = await storeControllerGetBySlug(slug);
      updateStore.mutate({ id: store.id, data: { status: active ? 'ACTIVE' : 'SUSPENDED' } });
    } catch {
      toast.show({ title: 'Não foi possível localizar a loja para atualizar.', type: 'error' });
    }
  };

  const confirmDelete = (slug: string, name: string) => {
    alert({
      title: 'Remover loja?',
      description: `A loja ${name} será removida. Esta ação não pode ser desfeita.`,
      primaryAction: {
        label: 'Remover loja',
        onClick: async () => {
          try {
            const store = await storeControllerGetBySlug(slug);
            deleteStore.mutate({ id: store.id });
          } catch {
            toast.show({ title: 'Não foi possível localizar a loja para remover.', type: 'error' });
          }
        },
      },
      cancelAction: { label: 'Cancelar' },
    });
  };

  return (
    <TableContainer>
      <DashboardTableHeader
        title={<div className='flex items-center gap-2'><TableTitle title='Lojas' /><TableCountLabel label={`${table.total} lojas`} /></div>}
        actions={<TableActions>
          <TableFilterSelect placeholder='Filtrar por estado' items={[
            { label: 'Todos os estados', value: 'all' },
            { label: 'Ativa', value: 'ACTIVE' },
            { label: 'Pendente', value: 'PENDING' },
            { label: 'Bloqueada', value: 'BLOCKED' },
            { label: 'Suspensa', value: 'SUSPENDED' },
          ]} onValueChange={table.setStatus} />
          <TableFilterSelect placeholder='Filtrar por verificação' items={[
            { label: 'Todas as lojas', value: 'all' },
            { label: 'Verificadas', value: 'verified' },
            { label: 'Não verificadas', value: 'unverified' },
          ]} onValueChange={table.setVerification} />
          <TableAdvancedFilterButton />
        </TableActions>}
      />
      <TableScrollbar>
        <Table>
          <TableHeader><TableRow>
            <TableHead className='w-12'><TableCheckbox checked={table.allSelected} onCheckedChange={table.toggleAll} aria-label='Selecionar todas as lojas' /></TableHead>
            <TableHead>ID</TableHead><TableHead>Loja</TableHead><TableHead>NIF</TableHead><TableHead>Telefone responsável</TableHead><TableHead>Localização</TableHead><TableHead>Nº produtos</TableHead><TableHead>Total vendido</TableHead><TableHead>Categorias</TableHead><TableHead>Estado</TableHead><TableHead>Ações</TableHead>
          </TableRow></TableHeader>
          <TableBody>
            {table.isLoading ? <TableLoadingData colSpan={11} /> : table.rows.length === 0 ? (
              <TableEmptyState colSpan={11} title='Nenhuma loja encontrada' />
            ) : table.rows.map((store) => (
              <TableRow key={store.slug}>
                <TableCell className='p-0!'><div className='p-2'><TableCheckbox checked={table.selected[store.slug] ?? false} onCheckedChange={(checked) => table.toggleRow(store.slug, checked)} /></div></TableCell>
                <TableCell><TableText value={store.slug} bold /></TableCell>
                <TableCell><TableText value={store.name} bold /></TableCell>
                <TableCell><TableText value='Não informado' /></TableCell>
                <TableCell><TableText value='Não informado' /></TableCell>
                <TableCell><TableText value='Não informado' /></TableCell>
                <TableCell><TableText value='Não informado' /></TableCell>
                <TableCell><TableText value='Não informado' /></TableCell>
                <TableCell><TableText value='Não informado' /></TableCell>
                <TableCell><TableStatus status={toTableStatus(store.status)} /></TableCell>
                <TableCell><TableRowActions>
                  <TableRowActionItem icon={InformationCircleIcon} label='Detalhes da loja' onClick={async () => {
                    try {
                      const details = await storeControllerGetBySlug(store.slug);
                      toast.show({ title: details.name, description: `Estado: ${details.status} · ${details.isVerified ? 'Verificada' : 'Não verificada'}`, type: 'success' });
                    } catch {
                      toast.show({ title: 'Não foi possível carregar os detalhes da loja.', type: 'error' });
                    }
                  }} />
                  <TableRowActionItem icon={Chart02Icon} label='Histórico da loja' disabled />
                  <TableRowActionSeparator />
                  <TableRowActionSwitch icon={CustomizeIcon} label='Ativa' checked={store.status === 'ACTIVE'} disabled={isActionPending} onChange={(active) => void changeStoreStatus(store.slug, active)} />
                  <TableRowActionSeparator />
                  <TableRowActionItem icon={Delete03Icon} label='Remover loja' variant='destructive' disabled={isActionPending} onClick={() => confirmDelete(store.slug, store.name)} />
                </TableRowActions></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableScrollbar>
      <TablePagination pages={table.pages} currentPage={table.page} canGoPrev={table.page > 1} canGoNext={table.page < table.totalPages} onPageChange={table.changePage} onPrev={() => table.changePage(Math.max(1, table.page - 1))} onNext={() => table.changePage(Math.min(table.totalPages, table.page + 1))} />
    </TableContainer>
  );
}

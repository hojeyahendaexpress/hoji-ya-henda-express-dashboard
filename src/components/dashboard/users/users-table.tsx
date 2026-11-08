'use client';

import {
  TableCheckbox,
  TableDateTime,
  TableEmptyState,
  TablePerson,
  TableStatus,
  TableText,
} from '@/components/dashboard/ui/table-components';
import TableActions from '@/components/dashboard/ui/table-components/table-actions';
import TableAdvancedFilterButton from '@/components/dashboard/ui/table-components/table-advanced-filter-button';
import TableContainer from '@/components/dashboard/ui/table-components/table-container';
import TableDownloadButton from '@/components/dashboard/ui/table-components/table-download-button';
import DashboardTableHeader from '@/components/dashboard/ui/table-components/table-header';
import TableLoadingData from '@/components/dashboard/ui/table-components/table-loading-data';
import TablePagination from '@/components/dashboard/ui/table-components/table-pagination';
import {
  TableRowActionItem,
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
import { useAlert } from '@/hooks/alert/use-alert';
import { useToast } from '@/hooks/ui/use-toast';
import { useUsersTable } from '@/hooks/users/use-users-table';
import { getErrorMessage } from '@/lib/error-handler';
import {
  useUserControllerBulkDelete,
  useUserControllerBulkUpdate,
} from '@/services/generated/api';
import type { ApiError } from '@/types/api-error';
import {
  Delete03Icon,
  UserBlock02Icon,
} from '@hugeicons-pro/core-solid-rounded';
import { useQueryClient } from '@tanstack/react-query';
import { usersTableStatusLabel } from './users-table-status-label';

export default function UsersTable() {
  const table = useUsersTable();
  const toast = useToast();
  const { alert } = useAlert();
  const queryClient = useQueryClient();
  const invalidateUsers = () =>
    queryClient.invalidateQueries({ queryKey: ['/users'] });

  const updateStatus = useUserControllerBulkUpdate({
    mutation: {
      onSuccess: () => {
        toast.show({
          title: 'Estado do usuário atualizado com sucesso',
          type: 'success',
        });
        void invalidateUsers();
      },
      onError: (error) =>
        toast.show({
          title: getErrorMessage(error as ApiError),
          type: 'error',
        }),
    },
  });
  const deleteUser = useUserControllerBulkDelete({
    mutation: {
      onSuccess: () => {
        toast.show({
          title: 'Usuário removido com sucesso',
          type: 'success',
        });
        void invalidateUsers();
      },
      onError: (error) =>
        toast.show({
          title: getErrorMessage(error as ApiError),
          type: 'error',
        }),
    },
  });
  const actionPending =
    updateStatus.isPending || deleteUser.isPending;

  const confirmDelete = (userId: string, name: string) =>
    alert({
      title: 'Eliminar usuário?',
      description: `O usuário ${name} será removido. Esta ação não pode ser desfeita.`,
      primaryAction: {
        label: 'Eliminar usuário',
        variant: 'tertiary',
        onClick: () =>
          deleteUser.mutate({ data: { usersId: [userId] } }),
      },
      cancelAction: { label: 'Cancelar' },
    });

  return (
    <TableContainer>
      <DashboardTableHeader
        title={
          <div className='flex items-center gap-4'>
            <TableTitle title='Usuários' />
            <TableSearchInput
              value={table.query}
              onChange={(value) => {
                table.setQuery(value);
                table.changePage(1);
              }}
              placeholder='Pesquisar Usuário'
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
                { label: 'Bloqueado', value: 'blocked' },
                { label: 'Pendente', value: 'pending' },
              ]}
              onValueChange={(value) => {
                table.setStatusFilter(value);
                table.changePage(1);
              }}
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
                  checked={table.allSelected}
                  onCheckedChange={table.toggleAll}
                  aria-label='Selecionar todos os usuários'
                />
              </TableHead>
              <TableHead>Usuário</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead>Nº de pedidos</TableHead>
              <TableHead>Data de cadastro</TableHead>
              <TableHead>Último acesso</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.isLoading ? (
              <TableLoadingData colSpan={8} />
            ) : table.rows.length === 0 ? (
              <TableEmptyState
                colSpan={8}
                title='Nenhum usuário encontrado'
              />
            ) : (
              table.rows.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className='p-0!'>
                    <div className='p-2'>
                      <TableCheckbox
                        checked={table.selected[user.id] ?? false}
                        onCheckedChange={(checked) =>
                          table.toggleRow(user.id, checked)
                        }
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <TablePerson name={user.name} />
                  </TableCell>
                  <TableCell>
                    <TableText
                      value={`${user.countryCode ?? ''}${user.phoneNumber ?? ''}`}
                    />
                  </TableCell>
                  <TableCell>
                    <TableText value={String(user.deliveries ?? 0)} />
                  </TableCell>
                  <TableCell>
                    <TableDateTime date={user.createdAt} />
                  </TableCell>
                  <TableCell>
                    <TableText value='Não informado' />
                  </TableCell>
                  <TableCell>
                    <TableStatus
                      status={usersTableStatusLabel(user.status)}
                    />
                  </TableCell>
                  <TableCell>
                    <TableRowActions>
                      <TableRowActionItem
                        icon={UserBlock02Icon}
                        disabled={actionPending}
                        label={
                          user.status === 'BLOCKED'
                            ? 'Desbloquear usuário'
                            : 'Bloquear usuário'
                        }
                        onClick={() =>
                          updateStatus.mutate({
                            data: {
                              usersId: [user.id],
                              status:
                                user.status === 'BLOCKED'
                                  ? 'ACTIVE'
                                  : 'BLOCKED',
                            },
                          })
                        }
                      />
                      <TableRowActionItem
                        icon={Delete03Icon}
                        disabled={actionPending}
                        label='Eliminar usuário'
                        variant='destructive'
                        onClick={() =>
                          confirmDelete(user.id, user.name)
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
    </TableContainer>
  );
}

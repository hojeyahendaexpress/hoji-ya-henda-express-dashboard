'use client';

import {
  TableCheckbox,
  TableDateTime,
  TablePerson,
  TableStatus,
  TableText,
} from '@/components/dashboard/ui/table-components';
import TableActions from '@/components/dashboard/ui/table-components/table-actions';
import TableAdvancedFilterButton from '@/components/dashboard/ui/table-components/table-advanced-filter-button';
import TableContainer from '@/components/dashboard/ui/table-components/table-container';
import TableDownloadButton from '@/components/dashboard/ui/table-components/table-download-button';
import DashboardTableHeader from '@/components/dashboard/ui/table-components/table-header';
import TablePagination from '@/components/dashboard/ui/table-components/table-pagination';
import {
  TableRowActionItem,
  TableRowActions,
  TableRowActionSeparator,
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
import usePagination from '@/hooks/table/use-pagination';
import useTableSelect from '@/hooks/table/use-table-select';
import {
  Delete03Icon,
  UserBlock02Icon,
} from '@hugeicons-pro/core-solid-rounded';
import { useMemo, useState } from 'react';

import { users as initialUsers } from '@/data/users';

export default function UsersTable() {
  const [users, setUsers] = useState(initialUsers);
  const [query, setQuery] = useState('');
  const [phoneFilter, setPhoneFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredUsers = useMemo(
    () =>
      users.filter((user) => {
        const searchMatch = `${user.name} ${user.phone}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const phoneMatch =
          phoneFilter === 'all' || user.phone.startsWith(phoneFilter);
        const statusMatch =
          statusFilter === 'all' || user.status === statusFilter;
        return searchMatch && phoneMatch && statusMatch;
      }),
    [users, query, phoneFilter, statusFilter]
  );

  const selection = useTableSelect(filteredUsers.map((user) => user.id));
  const pagination = usePagination({
    totalPages: Math.max(1, Math.ceil(filteredUsers.length / 10)),
  });
  const pageUsers = filteredUsers.slice(
    (pagination.currentPage - 1) * 10,
    pagination.currentPage * 10
  );

  const changeStatus = (id: string, blocked: boolean) =>
    console.info(
      `Ação de ${blocked ? 'bloquear' : 'desbloquear'} usuário ainda não implementada`,
      id
    );
  const removeUser = (id: string) => {
    setUsers((current) => current.filter((user) => user.id !== id));
  };

  return (
    <TableContainer>
      <DashboardTableHeader
        title={
          <div className='flex items-center gap-4'>
            <TableTitle title='Usuário' />
            <TableSearchInput
              value={query}
              onChange={setQuery}
              placeholder='Pesquisar Usuário'
            />
          </div>
        }
        actions={
          <TableActions>
            <TableFilterSelect
              placeholder='Filtrar por telefone'
              items={[
                { label: 'Todos os telefones', value: 'all' },
                { label: '+244', value: '+244' },
              ]}
              onValueChange={setPhoneFilter}
            />
            <TableFilterSelect
              placeholder='Filtrar por estado'
              items={[
                { label: 'Todos os estados', value: 'all' },
                { label: 'Ativo', value: 'active' },
                { label: 'Bloqueado', value: 'blocked' },
              ]}
              onValueChange={setStatusFilter}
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
                  checked={selection.allSelected}
                  onCheckedChange={selection.toggleAll}
                  aria-label='Selecionar todos os usuÃ¡rios'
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
            {pageUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell className='p-0!'>
                  <div className='p-2'>
                    <TableCheckbox
                      checked={selection.selected[user.id] ?? false}
                      onCheckedChange={(checked) =>
                        selection.toggleRow(user.id, checked)
                      }
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <TablePerson avatar={user.avatar} name={user.name} />
                </TableCell>
                <TableCell>
                  <TableText value={user.phone} />
                </TableCell>
                <TableCell>
                  <TableText value={String(user.orders)} />
                </TableCell>
                <TableCell>
                  <TableDateTime date={user.createdAt} />
                </TableCell>
                <TableCell>
                  <TableDateTime date={user.lastAccess} />
                </TableCell>
                <TableCell>
                  <TableStatus status={user.status} />
                </TableCell>
                <TableCell>
                  <TableRowActions>
                    <TableRowActionItem
                      icon={UserBlock02Icon}
                      label={
                        user.status === 'blocked'
                          ? 'Desbloquear usuário'
                          : 'Bloquear usuário'
                      }
                      onClick={() =>
                        changeStatus(user.id, user.status !== 'blocked')
                      }
                    />

                    <TableRowActionSeparator />

                    <TableRowActionItem
                      icon={Delete03Icon}
                      label='Eliminar usuário'
                      variant='destructive'
                      onClick={() => removeUser(user.id)}
                    />
                  </TableRowActions>
                </TableCell>
              </TableRow>
            ))}
            {pageUsers.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className='py-8 text-center text-text-secondary'
                >
                  Nenhum usuÃ¡rio encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableScrollbar>
      <TablePagination
        pages={pagination.pages}
        currentPage={pagination.currentPage}
        canGoPrev={pagination.canGoPrev}
        canGoNext={pagination.canGoNext}
        onPageChange={pagination.goToPage}
        onPrev={pagination.goToPrev}
        onNext={pagination.goToNext}
      />
    </TableContainer>
  );
}

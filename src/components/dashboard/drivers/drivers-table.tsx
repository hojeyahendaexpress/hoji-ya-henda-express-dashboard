'use client';

import {
  TableCheckbox,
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
import { drivers as initialDrivers } from '@/data/drivers';
import { useAlert } from '@/hooks/alert/use-alert';
import usePagination from '@/hooks/table/use-pagination';
import useTableSelect from '@/hooks/table/use-table-select';
import {
  CustomizeIcon,
  Delete03Icon,
  Edit01Icon,
  InformationCircleIcon,
  UserBlock02Icon,
} from '@hugeicons-pro/core-solid-rounded';
import { useMemo, useState } from 'react';

export default function DriversTable() {
  const [drivers, setDrivers] = useState(initialDrivers);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredDrivers = useMemo(
    () =>
      drivers.filter((driver) => {
        const matchesQuery =
          `${driver.name} ${driver.identityNumber} ${driver.phone} ${driver.registration} ${driver.location}`
            .toLowerCase()
            .includes(query.toLowerCase());
        return (
          matchesQuery &&
          (statusFilter === 'all' || driver.status === statusFilter)
        );
      }),
    [drivers, query, statusFilter]
  );

  const selection = useTableSelect(filteredDrivers.map((driver) => driver.id));
  const pagination = usePagination({
    totalPages: Math.max(1, Math.ceil(filteredDrivers.length / 10)),
  });

  const pageDrivers = filteredDrivers.slice(
    (pagination.currentPage - 1) * 10,
    pagination.currentPage * 10
  );

  const { alert } = useAlert();

  const blockDriver = (id: string, blocked: boolean) =>
    console.info(
      `Ação de ${blocked ? 'bloquear' : 'desbloquear'} motorista ainda não implementada`,
      id
    );
  const removeDriver = (id: string) => {
    const driver = drivers.find((item) => item.id === id);
    if (!driver) return;
    alert({
      illustration: 'alert',
      title: 'Remover motorista?',
      description: `O motorista ${driver.name} será removido da lista. Esta ação não pode ser desfeita.`,
      primaryAction: {
        label: 'Remover motorista',
        variant: 'primary',
        onClick: () =>
          setDrivers((current) => current.filter((item) => item.id !== id)),
      },
      cancelAction: { label: 'Cancelar' },
    });
  };

  return (
    <TableContainer>
      <DashboardTableHeader
        title={
          <div className='flex items-center gap-4'>
            <TableTitle title='Motoristas' />
            <TableSearchInput
              value={query}
              onChange={setQuery}
              placeholder='Pesquisar motoristas'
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
                  aria-label='Selecionar todos os motoristas'
                />
              </TableHead>
              <TableHead>Motorista</TableHead>
              <TableHead>Nº do BI</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead>Localização</TableHead>
              <TableHead>Matrícula</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageDrivers.map((driver) => (
              <TableRow key={driver.id}>
                <TableCell className='p-0!'>
                  <div className='p-2'>
                    <TableCheckbox
                      checked={selection.selected[driver.id] ?? false}
                      onCheckedChange={(checked) =>
                        selection.toggleRow(driver.id, checked)
                      }
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <TablePerson name={driver.name} avatar={driver.avatar} />
                </TableCell>
                <TableCell>
                  <TableText value={driver.identityNumber} />
                </TableCell>
                <TableCell>
                  <TableText value={driver.phone} />
                </TableCell>
                <TableCell>
                  <TableText
                    value={driver.location}
                    primaryTextClassName='max-w-64 whitespace-normal font-normal'
                  />
                </TableCell>
                <TableCell>
                  <TableText value={driver.registration} />
                </TableCell>
                <TableCell>
                  <TableStatus status={driver.status} />
                </TableCell>
                <TableCell>
                  <TableRowActions>
                    <TableRowActionItem
                      icon={InformationCircleIcon}
                      label='Detalhes do motorista'
                      onClick={() => {}}
                    />
                    <TableRowActionSwitch
                      icon={CustomizeIcon}
                      label='Estado'
                      checked={driver.status === 'active'}
                      onChange={(active) =>
                        console.info(
                          `Ação de ${active ? 'ativar' : 'desativar'} motorista ainda não implementada`,
                          driver.id
                        )
                      }
                    />
                    <TableRowActionItem
                      icon={UserBlock02Icon}
                      label={
                        driver.status === 'blocked'
                          ? 'Desbloquear motorista'
                          : 'Bloquear motorista'
                      }
                      onClick={() =>
                        blockDriver(driver.id, driver.status !== 'blocked')
                      }
                    />
                    <TableRowActionItem
                      icon={Edit01Icon}
                      label='Editar dados'
                      onClick={() => {}}
                    />
                    <TableRowActionSeparator />
                    <TableRowActionItem
                      icon={Delete03Icon}
                      label='Remover motorista'
                      variant='destructive'
                      onClick={() => removeDriver(driver.id)}
                    />
                  </TableRowActions>
                </TableCell>
              </TableRow>
            ))}
            {pageDrivers.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className='py-8 text-center text-text-secondary'
                >
                  Nenhum motorista encontrado.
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

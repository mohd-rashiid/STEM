import { useTheme } from '@emotion/react';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import { Tab, Tabs, Paper, alpha, TableRow, TableCell, CircularProgress } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { usePermission } from 'src/hooks/useHandlePermission';

import { getAllBulkCertificates } from 'src/server/api/bulkCertificate';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import BulkCertificateToolbar from 'src/sections/common/BulkCertificate/bulkCertificateToolbar';
import BulkCertificateTableRow from 'src/sections/common/BulkCertificate/bulkCertificateTableRow';
import CreateBulkCertificateDialog from 'src/sections/common/BulkCertificate/CreateBulkCertificateDialog';

export default function BulkCertificates() {
  const dispatch = useDispatch();
  const theme = useTheme();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });

  const { bulkCertificates, loading } = useSelector((state) => ({
    loading: state.bulkCertificate.loading,
    bulkCertificates: state.bulkCertificate.bulkCertificates,
  }));

  const identifier = 'bulk-certificate';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  const totalPage = bulkCertificates?.total;
  const sortCounts = bulkCertificates?.bulkCertificatesCounts;

  const [tableData, setTableData] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [type, setType] = useState('');
  const [sort, setSort] = useState('');
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const { isCreateAllowed } = usePermission('BULK_CERTIFICATE');

  const TABLE_HEAD = [
    { id: 'title', label: 'Title' },
    { id: 'type', label: 'Type' },
    { id: 'generated_count', label: 'Generated Count' },
    { id: 'status', label: 'Status' },
    { id: 'action', label: 'Action' },
  ];

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      type,
      status: sort,
      dispatch,
    };
    dispatch(getAllBulkCertificates(credentials));
  }, [dispatch, table.page, table.rowsPerPage, storedRowsPerPage, searchText, type, sort]);

  useEffect(() => {
    if (bulkCertificates && bulkCertificates?.bulkcertificates) {
      setTableData(bulkCertificates?.bulkcertificates);
    }
  }, [bulkCertificates]);

  const notFound = !tableData?.length;

  const TABS = [
    { value: '', label: 'All', color: 'default', count: sortCounts?.AllBulkCertificateCount || 0 },
    {
      value: 'PROCESSING',
      label: 'Processing',
      color: 'info',
      count: sortCounts?.processingBulkCertificateCount || 0,
    },
    {
      value: 'SUCCESS',
      label: 'Success',
      color: 'success',
      count: sortCounts?.successBulkCertificateCount || 0,
    },
    {
      value: 'ERRORED',
      label: 'Errored',
      color: 'error',
      count: sortCounts?.erroredBulkCertificateCount || 0,
    },
  ];

  const handleTabChange = (e, newValue) => {
    setSort(newValue);
    table.setPage(0);
  };

  const handleCreate = () => {
    setOpenCreateDialog(true);
  };

  const onSearch = (value) => {
    setSearchText(value);
    table.setPage(0);
  };

  const onChangeType = (value) => {
    setType(value);
    table.setPage(0);
  };

  return (
    <>
      <CreateBulkCertificateDialog open={openCreateDialog} setOpen={setOpenCreateDialog} />
      <CustomBreadcrumbs
        heading="Bulk Certificate"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Bulk Certificate' }]}
        action={
          <Stack spacing={2} flexDirection="row" alignItems="center">
            {isCreateAllowed && (
              <Button
                onClick={handleCreate}
                variant="contained"
                startIcon={<Iconify icon="mingcute:add-line" />}
              >
                Create Bulk Certificate
              </Button>
            )}
          </Stack>
        }
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <Card>
        <Stack flexDirection="row" justifyContent="space-between" alignItems="center">
          <Tabs
            value={sort}
            onChange={handleTabChange}
            sx={{
              px: 2.5,
              boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
            }}
          >
            {TABS?.map((tab) => (
              <Tab
                key={tab.value}
                value={tab.value}
                label={tab.label}
                iconPosition="end"
                icon={
                  <Label
                    variant={((tab.value === 'all' || tab.value === sort) && 'filled') || 'soft'}
                    color={tab.color}
                  >
                    {tab.count}
                  </Label>
                }
              />
            ))}
          </Tabs>
        </Stack>

        <BulkCertificateToolbar onSearch={onSearch} onChangeType={onChangeType} />

        <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
          <Scrollbar>
            <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
              <TableHeadCustom
                order={table.order}
                orderBy={table.orderBy}
                headLabel={TABLE_HEAD}
                numSelected={table.selected.length}
                onSort={table.onSort}
              />
              {loading ? (
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                      <Paper
                        sx={{
                          textAlign: 'center',
                        }}
                      >
                        <CircularProgress color="warning" />
                      </Paper>
                    </TableCell>
                  </TableRow>
                </TableBody>
              ) : (
                <TableBody>
                  {tableData.map((row) => (
                    <BulkCertificateTableRow
                      key={row._id}
                      row={row}
                      selected={table.selected.includes(row._id)}
                    />
                  ))}
                </TableBody>
              )}
              <TableNoData notFound={notFound} />
            </Table>
          </Scrollbar>
        </TableContainer>

        <TablePaginationCustom
          count={totalPage || 0}
          page={table.page}
          rowsPerPage={table.rowsPerPage}
          onPageChange={table.onChangePage}
          onRowsPerPageChange={table.onChangeRowsPerPage}
          dense={table.dense}
          onChangeDense={table.onChangeDense}
          identifier={identifier}
        />
      </Card>
    </>
  );
}

import PropType from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import { Chip } from '@mui/material';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import { alpha, useTheme } from '@mui/material/styles';
import TableContainer from '@mui/material/TableContainer';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { isAfter } from 'src/utils/format-time';

import { getAllEarning, getSinglePartnerEarning } from 'src/server/api/earning';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSnackbar } from 'src/components/snackbar';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import EarningTableRow from 'src/sections/earning/earning-table-row';
import EarningsTableToolbar from 'src/sections/earning/earning-table-toolbar';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: '', label: 'No.' },
  { id: 'createDate', label: 'Date' },
  { id: 'sale_type', label: 'Sale Value' },
  { id: 'commission', label: 'Commission ' },
  { id: 'partner', label: 'Partner' },
  { id: 'partner_type', label: 'Partner Type' },
  // { id: 'total_price', label: 'Total price', align: 'center' },
  { id: 'status', label: 'Status' },
];

// ----------------------------------------------------------------------

export default function EarningListView({ minimal, partnerId }) {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const { data: partnerType } = useGetEncryptLocalData('partnerType');

  const confirm = useBoolean();

  const { loading, earningList } = useSelector((state) => ({
    loading: state.earning.loading,
    earningList: state.earning.earning,
  }));
  const identifier = 'admin-earning';

  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [selectedPartner, setSelectedPartner] = useState();
  const [selectedPartnerType, setSelectedPartnerType] = useState('');
  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  const [sort, setSort] = useState('all');

  const [tableData, setTableData] = useState([]);
  const totalPage = earningList?.total;

  console.log(sortDate);

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      sort,
      date: sortDate,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      partner: selectedPartner?.value || partnerId,
      partnerType: selectedPartnerType?.value,
      dispatch,
    };
    if (partnerType === 'country_head' && partnerId) {
      dispatch(getSinglePartnerEarning(credentials));
    } else {
      dispatch(getAllEarning(credentials));
    }
  }, [dispatch, partnerId, partnerType, searchText, selectedPartner?.value, selectedPartnerType?.value, sort, sortDate, storedRowsPerPage, table.page, table.rowsPerPage]);

  useEffect(() => {
    setTableData(earningList?.earnings);
  }, [earningList]);

  const dateError = isAfter(sortDate.from, sortDate.to);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  const TABS = [
    { value: 'all', label: 'All', color: 'default', count: earningList?.total },
    {
      value: 'pending',
      label: 'Pending',
      color: 'info',
      count: earningList?.count?.pending,
    },
    {
      value: 'approved',
      label: 'Approved',
      color: 'success',
      count: earningList?.count?.approved,
    },
    {
      value: 'rejected',
      label: 'Rejected',
      color: 'error',
      count: earningList?.count?.rejected,
    },
  ];

  const handleDeleteRow = useCallback(
    (id) => {
      const deleteRow = tableData?.filter((row) => row.id !== id);

      enqueueSnackbar('Delete success!');

      setTableData(deleteRow);

      table.onUpdatePageDeleteRow(dataInPage?.length);
    },
    [dataInPage?.length, enqueueSnackbar, table, tableData]
  );

  const handleEditRow = useCallback(
    (id) => {
      router.push(paths.dashboard.invoice.edit(id));
    },
    [router]
  );

  const handleViewRow = useCallback(
    (id) => {
      router.push(paths.dashboard.invoice.details(id));
    },
    [router]
  );
  // console.log(table.rowsPerPage);
  // console.log(table.page);
  // const handleFilters = (type) => {
  //   switch (type) {
  //     case 'Status':
  //       setSort('all');
  //       break;
  //     case 'Date':
  //       setSortDate({
  //         from: '',
  //         to: '',
  //       });
  //       break;
  //     case 'Search':
  //       setSearchText();
  //       break;
  //     case 'Reset':
  //       setSearchText();
  //       setSortDate({
  //         from: '',
  //         to: '',
  //       });
  //       setSort('all');

  //       break;

  //     default:
  //       break;
  //   }
  // };

  return (
    <>
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        {!minimal && (
          <CustomBreadcrumbs
            heading="Earnings"
            links={[
              {
                name: 'Dashboard',
                href: paths.dashboard.root,
              },
              {
                name: 'Earnings',
              },
            ]}
            action=""
            sx={{
              mb: { xs: 3, md: 5 },
            }}
          />
        )}

        <Card>
          <Stack flexDirection="row" justifyContent="space-between" alignItems="center">
            <Tabs
              value={sort}
              onChange={(e, newValue) => setSort(newValue)}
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

            <Chip
              color="success"
              variant="filled"
              size="small"
              sx={{ mr: 2, textTransform: 'capitalize', backgroundColor: '#00A76F' }}
              label={`Total Amount of ${sort} earnings : ₹ ${earningList?.totalEarningsAmount} `}
            />
          </Stack>

          <EarningsTableToolbar
            filters={sort}
            isSearchAvailable
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            dateError={dateError}
            dateFilter={{ state: sortDate, setState: setSortDate }}
            setSelectedPartnerType={setSelectedPartnerType}
            setSelectedPartner={setSelectedPartner}
          // add other filters dropdown
          />
          {/* {!table?.dense && (
            <EarningTableFiltersResult
              filters={[
                {
                  title: 'Status',
                  value: sort,
                },
                {
                  title: 'Date',
                  value: sortDate,
                },
                {
                  title: 'Search',
                  value: searchText,
                },
              ]}
              onFilters={handleFilters}
              onResetFilters={handleFilters}
              results={tableData?.length}
              sx={{ p: 2.5, pt: 0 }}
            />
          )} */}
          <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
            <TableSelectedAction
              dense={table.dense}
              numSelected={table.selected?.length}
              rowCount={tableData?.length}
              onSelectAllRows={(checked) => {
                table.onSelectAllRows(
                  checked,
                  tableData.map((row) => row.id)
                );
              }}
              action={
                <Stack direction="row">
                  <Tooltip title="Sent">
                    <IconButton color="primary">
                      <Iconify icon="iconamoon:send-fill" />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Download">
                    <IconButton color="primary">
                      <Iconify icon="eva:download-outline" />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Print">
                    <IconButton color="primary">
                      <Iconify icon="solar:printer-minimalistic-bold" />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Delete">
                    <IconButton color="primary" onClick={confirm.onTrue}>
                      <Iconify icon="solar:trash-bin-trash-bold" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              }
            />

            <Scrollbar>
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={tableData?.length}
                  numSelected={table.selected?.length}
                  onSort={table.onSort}
                // onSelectAllRows={(checked) =>
                //   table.onSelectAllRows(
                //     checked,
                //     tableData.map((row) => row.id)
                //   )
                // }
                />

                <TableBody>
                  {(tableData || []).map((row, index) => (
                    <EarningTableRow
                      key={row.id}
                      row={row}
                      index={index}
                      page={table.page + 1}
                      rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                      selected={table?.selected?.includes(row.id)}
                      onSelectRow={() => table.onSelectRow(row.id)}
                      onViewRow={() => handleViewRow(row.id)}
                      onEditRow={() => handleEditRow(row.id)}
                      onDeleteRow={() => handleDeleteRow(row.id)}
                      loading={loading}
                      colSpan={TABLE_HEAD?.length}
                    />
                  ))}
                </TableBody>

                {/* <TableEmptyRows
                  height={denseHeight}
                  emptyRows={emptyRows(table.page, table.rowsPerPage, tableData?.length)}
                /> */}

                <TableNoData title="Earnings" notFound={notFound} />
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
      </Container>

      {/* <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={
          <>
            Are you sure want to delete <strong> {table.selected.length} </strong> items?
          </>
        }
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              handleDeleteRows();
              confirm.onFalse();
            }}
          >
            Delete
          </Button>
        }
      /> */}
    </>
  );
}

EarningListView.propTypes = {
  minimal: PropType.bool,
  partnerId: PropType.string,
};

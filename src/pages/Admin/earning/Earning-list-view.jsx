import { map } from 'lodash';
import PropType from 'prop-types';
import { CSVLink } from 'react-csv';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

// import Tab from '@mui/material/Tab';
// import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
// import {  useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import { Chip, Paper, Button, TableRow, TableCell, CircularProgress } from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { isAfter } from 'src/utils/format-time';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetailsV3 } from 'src/server/api/excelDownload';
import { getAllEarningV3, getSinglePartnerEarning } from 'src/server/api/earning';

// import Label from 'src/components/label';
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
import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';
import EarningsTableToolbar from 'src/sections/earning/earning-table-toolbar';
import PartnerFilterToolbar from 'src/sections/admin/partner/parner-filter-Toolbar';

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
  // const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const { isMobile } = useDevice();

  const table = useTable({ defaultOrderBy: 'createdAt' });
  const { data: partnerTypes } = useGetEncryptLocalData('partnerType');

  const confirm = useBoolean();

  const { loading, earningList, ExcelData } = useSelector((state) => ({
    loading: state.earning.loading,
    earningList: state.earning.earningV3,
    ExcelData: state.excel.ExcelData,
  }));
  const identifier = 'admin-earning';

  console.log('earnings v3 list', earningList);

  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [selectedPartner, setSelectedPartner] = useState();
  const [selectedPartnerType, setSelectedPartnerType] = useState('');
  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  // const [sort, setSort] = useState('all');

  const [partnerSerach, setPartnerSearchText] = useState();
  const [type, setType] = useState();
  const [partnerType, setPartnerType] = useState();
  const [parnterCountry, setPartnerCountry] = useState();
  const [partnerState, setPartnerState] = useState();
  const [partnerDistrict, setPartnerDistrict] = useState();
  const [partnerTaluk, setPartnerTaluk] = useState();

  const [tableData, setTableData] = useState([]);
  const totalPage = earningList?.total;

  console.log(selectedPartnerType?.value);
  console.log(partnerId);

  const filterValue = {
    partnerSerach,
    type,
    partnerType,
    parnterCountry,
    partnerState,
    partnerDistrict,
    partnerTaluk,
  };

  useEffect(() => {
    const partnerFilterValue = {
      partnerFilterValue: {
        search: partnerSerach,
        partnerType,
        type,
        country: parnterCountry,
        state: partnerState,
        district: partnerDistrict,
        taluk: partnerTaluk,
      },
    };

    const credentials = {
      page: table.page + 1,
      // sort,
      date: sortDate,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      partner_type: selectedPartnerType?.value,
      partner: selectedPartner?.value || partnerId,
      state: partnerFilterValue || {},

      dispatch,
    };
    if (partnerTypes === 'country_head' && partnerId) {
      dispatch(getSinglePartnerEarning(credentials));
    } else {
      dispatch(getAllEarningV3(credentials));
    }
  }, [
    dispatch,
    parnterCountry,
    partnerDistrict,
    partnerId,
    partnerSerach,
    partnerState,
    partnerTaluk,
    partnerType,
    partnerTypes,
    searchText,
    selectedPartner?.value,
    selectedPartnerType?.value,
    sortDate,
    storedRowsPerPage,
    table.page,
    table.rowsPerPage,
    type,
  ]);

  useEffect(() => {
    setTableData(earningList?.earnings);
  }, [earningList]);

  const dateError = isAfter(sortDate.from, sortDate.to);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  // const TABS = [
  //   { value: 'all', label: 'All', color: 'default', count: earningList?.count?.allCount ?? 0 },
  //   {
  //     value: 'pending',
  //     label: 'Pending',
  //     color: 'info',
  //     count: earningList?.count?.pending ?? 0,
  //   },
  //   {
  //     value: 'approved',
  //     label: 'Approved',
  //     color: 'success',
  //     count: earningList?.count?.approved ?? 0,
  //   },
  //   {
  //     value: 'rejected',
  //     label: 'Rejected',
  //     color: 'error',
  //     count: earningList?.count?.rejected ?? 0,
  //   },
  // ];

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
  useEffect(() => {
    const partnerFilterValue = {
      partnerFilterValue: {
        search: partnerSerach,
        partnerType,
        type,
        country: parnterCountry,
        state: partnerState,
        district: partnerDistrict,
        taluk: partnerTaluk,
      },
    };
    const credentials = {
      module_type: 'earning',
      // sort,
      date: sortDate,
      search: '',
      partner: selectedPartner?.value || partnerId,
      partner_type: selectedPartnerType?.value,
      lab_model: '',
      status: '',
      type: '',
      country: '',
      state: partnerFilterValue || {},

      dispatch,
    };
    dispatch(getExcelDetailsV3(credentials));
  }, [
    dispatch,
    parnterCountry,
    partnerDistrict,
    partnerId,
    partnerSerach,
    partnerState,
    partnerTaluk,
    partnerType,
    selectedPartner?.value,
    selectedPartnerType?.value,
    sortDate,
    type,
  ]);

  const headers = [
    { label: 'sl', key: 'sl' },

    { label: 'Commission Amount', key: 'commission_amount' },
    { label: 'Commission Percentage', key: 'commission_percentage' },
    { label: 'Status', key: 'status' },
    { label: 'Total Price', key: 'total_price' },
    { label: 'Sale Type', key: 'type' },
    { label: 'Partner', key: 'partner' },
  ];

  const excelDownloadData = map(ExcelData?.earnings, (item, key) => ({
    ...item,
    sl: key + 1,
    commission_amount: item.commission_amount,
    commission_percentage: item?.commission_percentage,
    status: item.status,
    total_price: item.total_price,
    type: item?.sale?.type,
    partner: item?.partner?.name,
  }));
  return (
    <>
      <MetaHelmet title="Earning" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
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
            action={
              <Stack spacing={2} flexDirection="row" alignItems="center">
                {ExcelData && ExcelData?.earnings && ExcelData?.earnings?.length > 0 && (
                  <Button
                    sx={{
                      borderRadius: '8px',
                      padding: '6px 16px',
                      fontSize: '14px',

                      backgroundColor: '#fda92d',
                      ':hover': { backgroundColor: '#B66816' },
                    }}
                  >
                    <CSVLink
                      data={excelDownloadData}
                      headers={headers}
                      filename="Earning-List.csv"
                      style={{
                        textDecoration: 'none',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                      {ExcelData?.earnings.length})
                    </CSVLink>
                  </Button>
                )}
              </Stack>
            }
            sx={{
              mb: { xs: 3, md: 5 },
            }}
          />
        )}

        <Card>
          {/* <Stack flexDirection="row" justifyContent="space-between" alignItems="center">
            <Tabs
              value={sort}
              onChange={(e, newValue) => {
                setSort(newValue);
                table.setPage(0);
              }}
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

           
          </Stack> */}
          <PartnerFilterToolbar
            filterValue={filterValue}
            setPartnerSearchText={setPartnerSearchText}
            setType={setType}
            setPartnerType={setPartnerType}
            setPartnerCountry={setPartnerCountry}
            setPartnerState={setPartnerState}
            setPartnerDistrict={setPartnerDistrict}
            setPartnerTaluk={setPartnerTaluk}
          />

          <Stack direction={isMobile ? ' column' : 'row'} justifyContent="space-between" pr={2}>
            <EarningsTableToolbar
              // filters={sort}
              isSearchAvailable
              onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
              dateError={dateError}
              dateFilter={{ state: sortDate, setState: setSortDate }}
              setSelectedPartnerType={setSelectedPartnerType}
              setSelectedPartner={setSelectedPartner}
              // add other filters dropdown
            />
            <Chip
              color="success"
              variant="filled"
              size="small"
              sx={{
                mr: 5,
                mb: 1,
                mt: 3,
                mx: isMobile ? 'auto' : 'unset',
                textTransform: 'capitalize',
                backgroundColor: '#00A76F',
              }}
              label={`Total Amount of earnings : ₹ ${earningList?.totalEarningsAmount} `}
            />
          </Stack>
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

                {loading && (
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
                )}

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

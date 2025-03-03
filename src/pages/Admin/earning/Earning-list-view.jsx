import { map } from 'lodash';
import PropType from 'prop-types';
import { CSVLink } from 'react-csv';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import { Paper, Button, TableRow, TableCell, CircularProgress } from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetailsV3 } from 'src/server/api/excelDownload';
import { getAllEarningV3, getSinglePartnerEarning } from 'src/server/api/earning';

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
import EarningsTableToolbar from 'src/sections/earning/earnings-table-toolbar';
import PartnerFilterToolbar from 'src/sections/admin/partner/parner-filter-Toolbar';

// ----------------------------------------------------------------------

export default function EarningListView({ minimal, partnerId }) {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const settings = useSettingsContext();
  const router = useRouter();
  const confirm = useBoolean();

  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const { data: partnerTypes } = useGetEncryptLocalData('partnerType');

  const { loading, earningList, ExcelData } = useSelector((state) => ({
    loading: state.earning.loading,
    earningList: state.earning.earningV3,
    ExcelData: state.excel.ExcelData,
  }));

  const identifier = 'admin-earning';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  const [partnerSerach, setPartnerSearchText] = useState();
  const [type, setType] = useState();
  const [partnerType, setPartnerType] = useState();
  const [parnterCountry, setPartnerCountry] = useState();
  const [partnerState, setPartnerState] = useState();
  const [partnerDistrict, setPartnerDistrict] = useState();
  const [partnerTaluk, setPartnerTaluk] = useState();
  const [tableData, setTableData] = useState([]);
  const totalPage = earningList?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Date' },
    { id: 'sale_item', label: 'Sale Item' },

    { id: 'sale_type', label: 'Sale Value (Excl.Tax)' },
    { id: 'commission', label: 'Commission ' },
    { id: 'partner', label: 'Partner' },
    // { id: 'partner_type', label: 'Partner Type' },
    { id: 'status', label: 'Status' },
  ];

  useEffect(() => {
    const partnerFilterValue = {
      partnerFilterValue: {
        search: partnerSerach,
        partnerType: partnerType?.value,
        type,
        country: parnterCountry?.value,
        state: partnerState?.value,
        district: partnerDistrict?.value,
        taluk: partnerTaluk?.value,
      },
    };

    const credentials = {
      page: table.page + 1,
      date: sortDate,
      limit: storedRowsPerPage || table.rowsPerPage,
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
    sortDate,
    storedRowsPerPage,
    table.page,
    table.rowsPerPage,
    type,
  ]);

  useEffect(() => {
    setTableData(earningList?.earnings);
  }, [earningList]);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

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
        partnerType: partnerType?.value,
        type,
        country: parnterCountry?.value,
        state: partnerState?.value,
        district: partnerDistrict?.value,
        taluk: partnerTaluk?.value,
      },
    };
    const credentials = {
      module_type: 'earning',
      date: sortDate,
      state: partnerFilterValue || {},

      dispatch,
    };
    dispatch(getExcelDetailsV3(credentials));
  }, [
    dispatch,
    parnterCountry?.value,
    partnerDistrict?.value,
    partnerSerach,
    partnerState?.value,
    partnerTaluk?.value,
    partnerType?.value,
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

  const handleSetPage = () => {
    table.setPage(0);
  };

  const partnerFilters = {
    setPartnerSearchText,
    setType,
    setPartnerType,
    setPartnerCountry,
    setPartnerState,
    setPartnerDistrict,
    setPartnerTaluk,
    type,
    parnterCountry,
    partnerState,
    partnerDistrict,
    handleSetPage,
  };

  const earningFilters = {
    earningList,
    sortDate,
    setSortDate,
    handleSetPage,
  };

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
          <PartnerFilterToolbar partnerFilters={partnerFilters} />
          <EarningsTableToolbar earningFilters={earningFilters} />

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
    </>
  );
}

EarningListView.propTypes = {
  minimal: PropType.bool,
  partnerId: PropType.string,
};

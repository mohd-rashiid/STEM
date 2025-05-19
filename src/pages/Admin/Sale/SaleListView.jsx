import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';
import { usePermission } from 'src/hooks/useHandlePermission';

import { fDate } from 'src/utils/format-time';

import { getAllSaleV3 } from 'src/server/api/sale';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetailsV3 } from 'src/server/api/excelDownload';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import {
  useTable,
  emptyRows,
  TableNoData,
  TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import SaleTableRow from 'src/sections/sale/sale-table-row';
import SalesTableToolbar from 'src/sections/sale/sales-table-toolbar';
import SaleSingleViewDialogDialog from 'src/sections/sale/sale-single-view';
import PartnerFilterToolbar from 'src/sections/admin/partner/parner-filter-Toolbar';

// ----------------------------------------------------------------------

export default function SaleListView() {
  const dispatch = useDispatch();
  const settings = useSettingsContext();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const confirm = useBoolean();
  const { isDetailsReadAllowed } = usePermission('SALE');

  const { role } = useGetRoles();

  const { loading, saleList, excelData } = useSelector((state) => ({
    loading: state.sale.loading,
    saleList: state.sale.saleV3,
    excelData: state.excel.ExcelData,
  }));

  const [saleSingleViewDialog, setSaleSingleViewDialog] = useState(false);
  const [saleId, setSaleId] = useState({});
  const [partnerSerach, setPartnerSearchText] = useState();
  const [type, setType] = useState();
  const [partnerType, setPartnerType] = useState();
  const [parnterCountry, setPartnerCountry] = useState();
  const [partnerState, setPartnerState] = useState();
  const [partnerDistrict, setPartnerDistrict] = useState();
  const [partnerTaluk, setPartnerTaluk] = useState();
  const [sort, setSort] = useState('');
  const [tableData, setTableData] = useState([]);
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });

  const identifier = 'admin-sale';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  const totalPage = saleList?.total;

  console.log('storedRowsPerPage sales>>>', storedRowsPerPage);
  console.log('table.rowsPerPage sales>>>', table.rowsPerPage);

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Date' },
    { id: 'sale_item', label: 'Sale Item' },
  ];

  if ((role === 'member' || role === 'super_admin')) {
    TABLE_HEAD.push({ id: 'partner', label: 'Partner' });
  }

  TABLE_HEAD.push(
    { id: 'amount', label: 'Amount (Excl.Tax)' },
    { id: 'tax', label: 'Tax' },
    { id: 'total_price', label: 'Total' },
    { id: 'commission', label: 'Commission' },
    // { id: 'sale_status', label: 'Status' },
    { id: '', label: '' }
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
      page: table.page + 1,
      limit: storedRowsPerPage || table.rowsPerPage,
      type: sort,
      date: sortDate,
      state: partnerFilterValue || {},
      dispatch,
    };
    dispatch(getAllSaleV3(credentials));
  }, [
    dispatch,
    sort,
    sortDate,
    table.page,
    table.rowsPerPage,
    storedRowsPerPage,
    partnerSerach,
    partnerType,
    type,
    parnterCountry,
    partnerState,
    partnerDistrict,
    partnerTaluk,
  ]);

  useEffect(() => {
    setTableData(saleList?.sales);
  }, [saleList]);

  const handleEditClick = (row) => {
    if (row) {
      setSaleId(row);
    }
    setSaleSingleViewDialog(true);
  };

  const denseHeight = table.dense ? 56 : 56 + 20;

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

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
      module_type: 'sale',
      date: sortDate,
      type: sort,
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
    sort,
    sortDate,
    type,
  ]);

  const getSaleItemDetails = (item) => {
    switch (item?.type) {
      case 'other':
        return {
          title: item?.other_product?.title,
          subtitle: 'Other Product',
        };

      case 'course':
        return {
          title: item?.course?.title,
          subtitle: 'Course',
        };

      case 'school':
        return {
          title: item?.school?.name,
          subtitle: 'School',
        };

      default:
        return '';
    }
  };

  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Date', key: 'date' },
    { label: 'Item', key: 'item' },
    { label: 'Type', key: 'type' },
    { label: 'Amount', key: 'amount' },
    { label: 'Partner', key: 'partner' },
    { label: 'Status', key: 'status' },
  ];

  const excelDownloadData = map(excelData?.sales, (item, key) => ({
    // ...item,
    sl: key,
    date: fDate(item?.createdAt),
    item: getSaleItemDetails(item)?.title ?? '',
    type: item?.type ?? 'Other',
    amount: item?.amount ?? 0,
    partner: item?.partner?.name ?? '',
    status: item?.status,
  }));

  const handleSetPage = () => {
    table.setPage(0);
  };

  const handleChangeTab = (value) => {
    setSort(value);
    handleSetPage();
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

  const saleFilters = {
    saleList,
    sort,
    handleChangeTab,
    sortDate,
    setSortDate,
    handleSetPage,
  };

  return (
    <>
      <MetaHelmet title="Sale" />
      {saleSingleViewDialog && (
        <SaleSingleViewDialogDialog
          saleData={saleId}
          setSaleId={setSaleId}
          setOpen={setSaleSingleViewDialog}
          open={saleSingleViewDialog}
        />
      )}
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Sales"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Sale',
            },
          ]}
          action={
            <Stack spacing={2} flexDirection="row" alignItems="center">
              {excelData && excelData?.sales && excelData?.sales?.length > 0 && (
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
                    filename="Sale-List.csv"
                    style={{
                      textDecoration: 'none',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                    {excelData?.sales.length})
                  </CSVLink>
                </Button>
              )}
            </Stack>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card>
          <PartnerFilterToolbar partnerFilters={partnerFilters} />
          <SalesTableToolbar saleFilters={saleFilters} />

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
                    <SaleTableRow
                      index={index}
                      page={table.page + 1}
                      rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                      handleEditClick={handleEditClick}
                      key={row.id}
                      row={row}
                      selected={table?.selected?.includes(row.id)}
                      onSelectRow={() => table.onSelectRow(row.id)}
                      loading={loading}
                      colSpan={TABLE_HEAD?.length}
                      isDetailsReadAllowed={isDetailsReadAllowed}
                    />
                  ))}
                </TableBody>
                <TableEmptyRows
                  height={denseHeight}
                  emptyRows={emptyRows(table.page, table.rowsPerPage, tableData?.length)}
                />

                <TableNoData notFound={notFound} />
              </Table>
            </Scrollbar>
          </TableContainer>

          <TablePaginationCustom
            count={totalPage || 0}
            page={table.page}
            rowsPerPage={table.rowsPerPage}
            onPageChange={table.onChangePage}
            identifier={identifier}
            onRowsPerPageChange={table.onChangeRowsPerPage}
            dense={table.dense}
            onChangeDense={table.onChangeDense}
          />
        </Card>
      </Container>
    </>
  );
}

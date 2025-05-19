import { map } from 'lodash';
import PropType from 'prop-types';
import { CSVLink } from 'react-csv';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import { Chip } from '@mui/material';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import { alpha, useTheme } from '@mui/material/styles';
import TableContainer from '@mui/material/TableContainer';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { fDate, isAfter } from 'src/utils/format-time';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetailsV3 } from 'src/server/api/excelDownload';
import { getAllSale, getSinglePartnerSale } from 'src/server/api/sale';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSnackbar } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import SaleTableRow from 'src/sections/sale/sale-table-row';
import SaleTableToolbar from 'src/sections/sale/sale-table-toolbar';
import SaleSingleViewDialogDialog from 'src/sections/sale/sale-single-view';
// import SaleTableFiltersResult from 'src/sections/sale/sale-table-filters-result';
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function PartnerSaleListView({ minimal, partnerId }) {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();
  const { data: partnerType } = useGetEncryptLocalData('partnerType');

  const { loading, saleList, excelData, partnerProfile } = useSelector((state) => ({
    loading: state.sale.loading,
    saleList: state.sale.sale,
    excelData: state.excel.ExcelData,
    partnerProfile: state.partner.profile?.findPartner,
  }));

  const [saleType, setSaleType] = useState('');
  // const [saleTypeLabel, setSaleTypeLabel] = useState('');
  const [selectedPartnerType, setSelectedPartnerType] = useState('');
  const [selectedPartner, setSelectedPartner] = useState('');
  const [searchText, setSearchText] = useState('');
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  const [sort, setSort] = useState('');
  const [saleSingleViewDialog, setSaleSingleViewDialog] = useState(false);
  const [saleId, setSaleId] = useState({});
  const [tableData, setTableData] = useState([]);
  const totalPage = saleList?.total;
  const identifier = 'sale';
  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Date' },
    { id: 'sale_item', label: 'Sale Item' },
    { id: 'amount', label: 'Amount(Excl.Tax)' },
    { id: 'saleType', label: 'Sale Type' },
    { id: 'total_price', label: 'Total Price ' },
    { id: 'status', label: 'Status' },
    { id: '' },
  ];

  const TABLE_HEAD_COUNTRY = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Date' },
    { id: 'partner', label: 'Partner' },
    { id: 'partner_type', label: 'Partner Type' },
    { id: 'sale_item', label: 'Sale Item' },
    { id: 'saleType', label: 'Sale Type' },
    { id: 'total_price', label: 'Total Price ' },
    { id: 'status', label: 'Status' },
    { id: '' },
  ];

  const handleEditClick = (row) => {
    // console.log(row);
    if (row) {
      setSaleId(row);
    }
    setSaleSingleViewDialog(true);
  };
  console.log(sortDate);
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      // search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      partner: selectedPartner?.value || partnerId,
      status: sort,
      type: saleType,

      dispatch,
      partnerType: selectedPartnerType?.value,
      date: sortDate,
    };
    if (partnerType === 'country_head' && (partnerId || selectedPartner?.value)) {
      dispatch(getSinglePartnerSale(credentials));
    } else {
      dispatch(getAllSale(credentials));
    }
  }, [
    dispatch,
    saleType,
    searchText,
    sort,
    sortDate,
    table.page,
    table.rowsPerPage,
    partnerId,
    selectedPartnerType,
    partnerType,
    selectedPartner?.value,
    storedRowsPerPage,
  ]);

  useEffect(() => {
    setTableData(saleList?.sales);
  }, [saleList]);

  const dateError = isAfter(sortDate?.from, sortDate?.to);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  const TABS = [
    { value: '', label: 'All', color: 'default', count: saleList?.count?.allCount ?? 0 },
    {
      value: 'processing',
      label: 'Processing',
      color: 'info',
      count: saleList?.count?.processing ?? 0,
    },
    {
      value: 'approved',
      label: 'Approved',
      color: 'success',
      count: saleList?.count?.approved ?? 0,
    },
    {
      value: 'rejected',
      label: 'Rejected',
      color: 'error',
      count: saleList?.count?.rejected ?? 0,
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

  const handleDeleteRows = () => {};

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

  // const handleFilters = (type) => {
  //   switch (type) {
  //     case 'Date':
  //       setSortDate();
  //       break;
  //     case 'Search':
  //       setSearchText();
  //       break;
  //     case 'Sale Type':
  //       setSaleType();
  //       setSaleTypeLabel();
  //       break;
  //     case 'Sort':
  //       setSort();
  //       break;

  //     case 'Reset':
  //       setSaleTypeLabel();
  //       setSaleType();
  //       setSearchText();
  //       setSortDate();
  //       setSelectedPartner();

  //       break;

  //     default:
  //       break;
  //   }
  // };

  console.log('dfdfdfdf dsfdfgdhsf dshfjf d');
  
  useEffect(() => {
    if (partnerProfile?.type !== 'affiliate') {
      const credentials = {
        module_type: 'sale',
        listType: 'SUB_PARTNER',
        sort: '',
        date: sortDate,
        search: '',
        partner: selectedPartner?.value || partnerId,
        partner_type: selectedPartnerType?.value,
        lab_model: '',
        status: sort,
        type: saleType,
        country: '',
        dispatch,
      };
      dispatch(getExcelDetailsV3(credentials));
    }
  }, [
    dispatch,
    partnerId,
    partnerProfile?.type,
    saleType,
    selectedPartner?.value,
    selectedPartnerType?.value,
    sort,
    sortDate,
  ]);

  // const denseHeight = table.dense ? 56 : 56 + 20;
  // const headers = [
  //   { label: 'sl', key: 'sl' },

  //   { label: 'Commission Amount', key: 'commission_amount' },
  //   { label: 'Discount', key: 'discount' },
  //   { label: 'Item Price', key: 'item_price' },
  //   { label: 'Status', key: 'status' },
  //   { label: 'Total Commission', key: 'total_commission' },
  //   { label: 'Total Price', key: 'total_price' },
  //   { label: 'Type', key: 'type' },
  // ];

  // const excelDownloadData = map(excelData?.sales, (item, key) => ({
  //   ...item,
  //   sl: key,
  //   commission_amount: item.commission_amount,
  //   discount: item?.discount,
  //   item_price: item.item_price,
  //   status: item.status,
  //   total_commission: item?.total_commission,
  //   total_price: item?.total_price,
  //   type: item?.type,
  // }));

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
        {!minimal && (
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
            {partnerProfile?.type !== 'affiliate' &&
              excelData &&
              excelData?.sales &&
              excelData?.sales?.length > 0 && (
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
                    filename="Sale List.csv"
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
            <Chip
              color="success"
              variant="filled"
              size="small"
              sx={{ mr: 2, textTransform: 'capitalize', backgroundColor: '#00A76F' }}
              label={`Total Amount of ${sort} sales : ₹ ${saleList?.totalSalesAmount || 0} `}
            />
          </Stack>
          <SaleTableToolbar
            filters={sort}
            isSearchAvailable
            type={saleType}
            setType={setSaleType}
            // setSaleTypeLabel={setSaleTypeLabel}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            dateError={dateError}
            dateFilter={{ state: sortDate, setSate: setSortDate }}
            setSelectedPartnerType={setSelectedPartnerType}
            setSelectedPartner={setSelectedPartner}
          />

          {/* {!table?.dense &&
            (saleTypeLabel || sort || sortDate || searchText) && (
              <SaleTableFiltersResult
                filters={[
                  {
                    title: 'Sale Type',
                    value: saleTypeLabel,
                  },
                  {
                    title: 'Sort',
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
                onResetFilters={()=>handleFilters('Reset')}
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
                  headLabel={partnerType === 'country_head' ? TABLE_HEAD_COUNTRY : TABLE_HEAD}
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

                <TableBody sx={{ minHeight: '500px' }}>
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
                      onViewRow={() => handleViewRow(row.id)}
                      onEditRow={() => handleEditRow(row.id)}
                      onDeleteRow={() => handleDeleteRow(row.id)}
                      loading={loading}
                      colSpan={TABLE_HEAD?.length}
                      minimal={minimal}
                    />
                  ))}
                </TableBody>
                {/* <TableEmptyRows
                  height={denseHeight}
                  emptyRows={emptyRows(table.page, table.rowsPerPage, tableData?.length)}
                /> */}

                <TableNoData title="Sales" notFound={notFound} />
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

      <ConfirmDialog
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
      />
    </>
  );
}

PartnerSaleListView.propTypes = {
  minimal: PropType.bool,
  partnerId: PropType.string,
};

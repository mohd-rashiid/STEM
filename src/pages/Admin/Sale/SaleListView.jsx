import { map } from 'lodash';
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
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { fDate, isAfter } from 'src/utils/format-time';

import { getAllSaleV3 } from 'src/server/api/sale';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetailsV3 } from 'src/server/api/excelDownload';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSnackbar } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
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
import SaleTableToolbar from 'src/sections/sale/sale-table-toolbar';
import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';
import SaleSingleViewDialogDialog from 'src/sections/sale/sale-single-view';
import PartnerFilterToolbar from 'src/sections/admin/partner/parner-filter-Toolbar';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function SaleListView() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();
  const { role } = useGetRoles();
  const { isMobile } = useDevice();

  const { loading, saleList, excelData } = useSelector((state) => ({
    loading: state.sale.loading,
    saleList: state.sale.saleV3,
    excelData: state.excel.ExcelData,
  }));

  console.log('saleList', saleList);

  const [saleType, setSaleType] = useState('');
  const [saleTypeLabel, setSaleTypeLabel] = useState();
  console.log(saleTypeLabel);

  const [selectedPartner, setSelectedPartner] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');

  const [saleSingleViewDialog, setSaleSingleViewDialog] = useState(false);
  const [saleId, setSaleId] = useState({});

  const [partnerSerach, setPartnerSearchText] = useState();
  const [type, setType] = useState();
  const [partnerType, setPartnerType] = useState();
  const [parnterCountry, setPartnerCountry] = useState();
  const [partnerState, setPartnerState] = useState();
  const [partnerDistrict, setPartnerDistrict] = useState();
  const [partnerTaluk, setPartnerTaluk] = useState();

  const identifier = 'admin-sale';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  // const [selectedServices, setSelectedServices] = useState([]);

  // console.log(type);
  // const handleServiceChange = (selected) => {
  //   setSelectedServices(selected);
  // };

  // Pass the selected values to the SecondModel as a prop
  // const propsForSecondModel = {
  //   type,
  //   selectedServices,
  // };

  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  const [sort, setSort] = useState('');

  const [tableData, setTableData] = useState([]);
  const totalPage = saleList?.total;
  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Date' },
    { id: 'sale_item', label: 'Sale Item ' },
    { id: 'saleType', label: 'Sale Type', align: 'center' },
    { id: 'total_price', label: 'Amount' },
    { id: 'sale_status', label: 'Status' },
  ];
  if (role === 'super_admin') {
    TABLE_HEAD.push({ id: 'partner', label: 'Partner' }, { id: '' });
  }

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
      search: partnerSerach,
      partnerType,
      type,
      country: parnterCountry,
      state: partnerState,
      district: partnerDistrict,
      taluk: partnerTaluk,
    };

    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      // date: sortDate,
      limit: storedRowsPerPage || table.rowsPerPage,
      partner: selectedPartner?.value,
      status: saleType,

      type: sort,
      date: sortDate,
      // sort,.
      dispatch,
      country: selectedCountry?.value,
      state: partnerFilterValue || {},
    };
    dispatch(getAllSaleV3(credentials));
  }, [
    dispatch,
    searchText,
    sort,
    sortDate,
    table.page,
    table.rowsPerPage,
    storedRowsPerPage,
    saleType,
    selectedPartner?.value,
    selectedCountry?.value,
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

  // useEffect(() => {
  //   if (saleType || selectedCountry?.value || selectedPartner?.value) {
  //     table.setPage(0);
  //   }
  // }, [saleType, selectedCountry, selectedPartner, table]);

  const handleEditClick = (row) => {
    // console.log(row);
    if (row) {
      setSaleId(row);
    }
    setSaleSingleViewDialog(true);
  };
  const dateError = isAfter(sortDate.from, sortDate.to);

  // console.log(dateError);

  const dataInPage = [];

  const denseHeight = table.dense ? 56 : 56 + 20;

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  const TABS = [
    // { value: '', label: 'All', color: 'default', count: saleList?.count?.allCount ?? 0 },
    // {
    //   value: 'processing',
    //   label: 'Processing',
    //   color: 'info',
    //   count: saleList?.count?.processing ?? 0,
    // },
    // {
    //   value: 'approved',
    //   label: 'Approved',
    //   color: 'success',
    //   count: saleList?.count?.approved ?? 0,
    // },
    // {
    //   value: 'rejected',
    //   label: 'Rejected',
    //   color: 'error',
    //   count: saleList?.count?.rejected ?? 0,
    // },

    { label: 'All', value: '', color: 'default', count: saleList?.saleCounts?.AllSalesCount ?? 0 },
    {
      label: 'School',
      value: 'school',
      color: 'info',
      count: saleList?.saleCounts?.schoolSalesCount ?? 0,
    },
    {
      label: 'Course',
      value: 'course',
      color: 'error',
      count: saleList?.saleCounts?.courseSalesCount ?? 0,
    },
    {
      label: 'Product',
      value: 'product',
      color: 'error',
      count: saleList?.saleCounts?.productHeadSalesCount ?? 0,
    },
    // { label: 'Other', value: 'other' },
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
  //    setSaleType();
  // setSaleTypeLabel();
  //       break;
  //     case 'Status':
  //       setSort();
  //       break;

  //     case 'Reset':
  // setSaleTypeLabel();
  //       setSaleType();
  //       setSearchText();
  //       setSortDate();

  //       break;

  //     default:
  //       break;
  //   }
  // };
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
      module_type: 'sale',
      sort: '',
      date: sortDate,
      search: '',
      partner: '',
      partner_type: '',
      lab_model: '',
      status: sort,
      type: saleType,
      country: '',
      state: partnerFilterValue || {},

      dispatch,
    };
    dispatch(getExcelDetailsV3(credentials));
  }, [
    dispatch,
    parnterCountry,
    partnerDistrict,
    partnerSerach,
    partnerState,
    partnerTaluk,
    partnerType,
    saleType,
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
          <Stack
            direction={isMobile ? 'column' : 'row'}
            alignItems={isMobile ? 'start' : 'center'}
            spacing={isMobile ? 2 : 0}
          >
            <Tabs
              value={sort}
              onChange={(e, newValue) => {
                setSort(newValue);
                table.setPage(0);
              }}
              sx={{
                px: 2.5,
                boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
                width: isMobile ? '100%' : '85%',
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
              sx={{
                mr: 2,
                textTransform: 'capitalize',
                backgroundColor: '#00A76F',
                mx: isMobile ? 'auto' : 'unset',
              }}
              label={`Total ${sort} Sale Value: ₹ ${saleList?.totalSalesAmount}`}
            />
          </Stack>
          <SaleTableToolbar
            filters={sort}
            isSearchAvailable
            type={saleType}
            setType={setSaleType}
            setSaleTypeLabel={setSaleTypeLabel}
            setSelectedPartner={setSelectedPartner}
            setSelectedCountry={setSelectedCountry}
            setPage={table?.setPage}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            dateError={dateError}
            dateFilter={{ state: sortDate, setState: setSortDate }}
            // add other filters dropdown
          />
          {/* {!table?.dense && (saleTypeLabel || sortDate || searchText) && (
            <SaleTableFiltersResult
              filters={[
                {
                  title: 'Sale Type',
                  value: saleTypeLabel,
                },
                {
                  title: 'Partner Type',
                  value: selectedPartnerType?.label,
                },
                {
                  title: 'Partner',
                  value: selectedPartner?.label,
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

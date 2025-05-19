import { useTheme } from '@emotion/react';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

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
import { Tab, Tabs, Paper, alpha, TableRow, TableCell, CircularProgress } from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
// import { useGetRoles } from 'src/hooks/useHandleSessions';

import { map } from 'lodash';
import { CSVLink } from 'react-csv';

import { usePermission } from 'src/hooks/useHandlePermission';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetails } from 'src/server/api/excelDownload';
import { getAllPartnerCommission } from 'src/server/api/partnerCommission';
import { clearPartnerCommissionByPartnerType } from 'src/server/store/partnerCommission';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSnackbar } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import {
  useTable,
  // emptyRows,
  TableNoData,
  // TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

//  ,,,
import PartnerCommissionTableRow from 'src/sections/partnerCommission/partnerCommissiom-table-row';
import CreatePartnerCommissionDialog from 'src/sections/partnerCommission/PartnerCommissionCreate';
import PartnerCommissionTableToolbar from 'src/sections/partnerCommission/partnerCommission-table-toolbar';

// ----------------------------------------------------------------------

export default function PartneredCommission() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const confirm = useBoolean();
  const [selectedPartnerType, setSelectedPartnerType] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');

  // const { role } = useGetRoles();
  const { loading, partnerCommissionList, ExcelData } = useSelector((state) => ({
    loading: state.partnerCommission.loading,
    partnerCommissionList: state.partnerCommission.partnerCommission,
    ExcelData: state.excel.ExcelData,
  }));
  const identifier = 'admin-partnerCommission';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  const { isCreateAllowed, isDeleteAllowed, isUpdateAllowed } =
    usePermission('PARTNER_INCOME');

  // const [saleStatus, setSaleStatus] = useState('');
  // const [selectedServices, setSelectedServices] = useState([]);

  // console.log(saleStatus);
  // const handleServiceChange = (selected) => {
  //   setSelectedServices(selected);
  // };

  // Pass the selected values to the SecondModel as a prop
  // const propsForSecondModel = {
  //   saleStatus,
  //   selectedServices,
  // };
  const [openCreatePartnerCommissionDialog, setOpenCreatePartnerCommissionDialog] = useState(false);
  const [openCountryId, setOpenCountryId] = useState({});
  const [searchText, setSearchText] = useState();
  const [type, setType] = useState('');
  // const [sortDate, setSortDate] = useState({
  //   from: '',
  //   to: '',
  // });
  const [sort, setSort] = useState('school');

  const [tableData, setTableData] = useState([]);
  const totalPage = partnerCommissionList?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'country', label: 'Country ' },
    { id: 'type', label: 'Type ' },
    { id: 'partner_type', label: 'Partner Type ' },
    { id: 'direct_commission', label: 'Direct Income' },
    { id: 'hierarchy_commission', label: 'Hierarchy Income' },
    // { label: 'Sale Item Type', key: 'sale_item_type' },
    { id: 'priority', label: 'Priority ' },
    { id: '', label: '' },
  ];
  // if (role === 'super_admin') {
  //   TABLE_HEAD.push({ id: 'partner', label: 'Partner' }, { id: '' });
  // }

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      type: sort,
      typeValue: type,
      limit: storedRowsPerPage || table.rowsPerPage,
      partnerType: selectedPartnerType?.value,
      country: selectedCountry?.value,
      dispatch,
    };
    dispatch(getAllPartnerCommission(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    table.rowsPerPage,
    selectedPartnerType?.value,
    selectedCountry?.value,
    sort,
    storedRowsPerPage,
    type,
  ]);

  useEffect(() => {
    setTableData(partnerCommissionList?.partnerCommissions);
  }, [partnerCommissionList]);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  const TABS = [
    // {
    //   value: '',
    //   label: 'All',
    //   color: 'default',
    //   count: partnerCommissionList?.response?.count?.allCount ?? 0,
    // },
    {
      value: 'school',
      label: 'School lab',
      color: 'info',
      count: partnerCommissionList?.count?.totalSchoolCount,
    },
    {
      value: 'course',
      label: 'Course',
      color: 'success',
      count: partnerCommissionList?.count?.totalCourseCount,
    },
    {
      value: 'product',
      label: 'Kit',
      color: 'error',
      count: partnerCommissionList?.count?.totalProductCount,
    },
    {
      value: 'partnership',
      label: 'Partnership',
      color: 'secondary',
      count: partnerCommissionList?.count?.partnershipCount,
    },
    {
      value: 'other',
      label: 'Other Product',
      color: 'warning',
      count: partnerCommissionList?.count?.otherProductCount,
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
  const handleEditClick = (row) => {
    if (row) {
      setOpenCountryId(row);
    }
    setOpenCreatePartnerCommissionDialog(true);
  };
  // const handleFilters = (Type) => {
  //   switch (Type) {
  //     case 'Status':
  //       break;

  //     case 'Partner Type':
  //       setSelectedPartnerType();
  //       break;
  //     case 'Country':
  //       setSelectedCountry();
  //       break;

  //     case 'Reset':
  //       setSelectedPartnerType();
  //       setSelectedCountry();

  //       break;

  //     default:
  //       break;
  //   }
  // };
  useEffect(() => {
    const credentials = {
      module_type: 'partner_commission',
      search: searchText,
      partner_type: selectedPartnerType?.value,
      saleItemType: sort,
      type,
      country: selectedCountry?.value,
      dispatch,
    };
    dispatch(getExcelDetails(credentials));
  }, [dispatch, searchText, selectedCountry?.value, selectedPartnerType?.value, sort, type]);
  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Direct Income', key: 'direct_commission' },
    { label: 'Hierarchy Income', key: 'hierarchy_commission' },
    { label: 'Priority', key: 'priority' },
    { label: 'Type', key: 'type' },
    { label: 'Partner Type', key: 'partner_type' },
  ];

  const excelDownloadData = map(ExcelData?.partnerCommissions, (item, key) => ({
    ...item,
    sl: key,
    direct_commission: item.direct_commission,
    hierarchy_commission: item?.hierarchy_commission,
    priority: item.priority,
    type: item.type,
    partner_type: item?.partner_type?.title,
  }));

  const handleClose = () => {
    setOpenCreatePartnerCommissionDialog(false);
    dispatch(clearPartnerCommissionByPartnerType());
    setOpenCountryId({});
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      type: sort,
      limit: storedRowsPerPage || table.rowsPerPage,
      partnerType: selectedPartnerType?.value,
      country: selectedCountry?.value,
      dispatch,
    };
    dispatch(getAllPartnerCommission(credentials));
    const downloadCredentials = {
      module_type: 'partner_commission',
      search: searchText,
      partner_type: selectedPartnerType?.value,
      saleItemType: sort,
      country: selectedCountry?.value,
      dispatch,
    };
    dispatch(getExcelDetails(downloadCredentials));
  };

  const handleTypeChange = (value) => {
    setType(value);
  };

  return (
    <>
      <MetaHelmet title="Partner Income" />
      {openCreatePartnerCommissionDialog && (
        <CreatePartnerCommissionDialog
          isUpdate={openCountryId}
          handleClose={() => handleClose()}
          setOpen={setOpenCreatePartnerCommissionDialog}
          open={openCreatePartnerCommissionDialog}
        />
      )}
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Income"
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Partner Income' }]}
          action={
            <Stack spacing={2} flexDirection="row" alignItems="center">
              {ExcelData &&
                ExcelData?.partnerCommissions &&
                ExcelData?.partnerCommissions?.length > 0 && (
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
                      filename="Partner Income-List.csv"
                      style={{
                        textDecoration: 'none',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                      {ExcelData?.partnerCommissions.length})
                    </CSVLink>
                  </Button>
                )}
              {isCreateAllowed && (
                <Button
                  onClick={() => setOpenCreatePartnerCommissionDialog(true)}
                  variant="contained"
                  startIcon={<Iconify icon="mingcute:add-line" />}
                >
                  New Partner Income
                </Button>
              )}
            </Stack>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card>
          {/* <Tabs
            value={type}
            onChange={(e, newValue) => setType(newValue)}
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
                  <Label   variant={((tab.value === 'all' || tab.value === sort) && 'filled') || 'soft'} color={tab.color}>
                    {tab.count}
                  </Label>
                }
              />
            ))}
          </Tabs> */}
          <Stack flexDirection="row" justifyContent="space-between" alignItems="center">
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
                  icon={<Label color={tab.color}>{tab.count}</Label>}
                />
              ))}
            </Tabs>
            <PartnerCommissionTableToolbar
              filters={sort}
              onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
              setSelectedPartnerType={setSelectedPartnerType}
              setSelectedCountry={setSelectedCountry}
              type={type}
              handleChange={handleTypeChange}
            />
          </Stack>
          {/* {!table?.dense && (selectedPartnerType?.label || selectedCountry?.label) && (
            <PartnerCommissionFiltersResult
              filters={[
                {
                  title: 'Country',
                  value: selectedCountry?.label,
                },
                {
                  title: 'Partner Type',
                  value: selectedPartnerType?.label,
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

                {loading ? (
                  <TableBody>
                    <TableRow>
                      <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                        <Paper sx={{ textAlign: 'center' }}>
                          <CircularProgress color="warning" />
                        </Paper>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                ) : (
                  <TableBody>
                    {(tableData || []).map((row, index) => (
                      <PartnerCommissionTableRow
                        // setOpenCreatePartnerCommissionDialog={setOpenCreatePartnerCommissionDialog}
                        // setOpenCountryId={setOpenCountryId}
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
                        isDeleteAllowed={isDeleteAllowed}
                        isUpdateAllowed={isUpdateAllowed}
                      />
                    ))}
                  </TableBody>
                )}
                {/* <TableEmptyRows
                  height={denseHeight}
                  emptyRows={emptyRows(table.page, table.rowsPerPage, tableData?.length)}
                />  */}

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

import { map } from 'lodash';
import { CSVLink } from 'react-csv';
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

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
// import { useGetRoles } from 'src/hooks/useHandleSessions';

import { isAfter } from 'src/utils/format-time';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
// import { getExcelDetails } from 'src/server/api/excelDownload';

import { Paper, TableRow, TableCell, CircularProgress } from '@mui/material';

import { usePermission } from 'src/hooks/useHandlePermission';

import { deleteSubscriptionList, getAllSubscriptionList } from 'src/server/api/subscription';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import EmptyContent from 'src/components/empty-content/empty-content';
import {
  useTable,
  // emptyRows,
  // TableNoData,
  // TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import SubscriptionCrud from 'src/sections/subscription/SubscriptionCrud';
import SubscriptionTableRow from 'src/sections/subscription/subscription-table-row';
import SubscriptionTableToolbar from 'src/sections/subscription/subscription-table-toolbar';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function SubscriptionView() {
  const dispatch = useDispatch();
  // const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const confirm = useBoolean();
  const { isCreateAllowed } = usePermission('SUBSCRIPTION');

  // const { role } = useGetRoles();
  const [selectedSchool, setSelectedSchool] = useState('');
  // const [selectedExam, setSelectedExam] = useState('');

  const { loading, ExcelData, subscriptions } = useSelector((state) => ({
    loading: state.subscription.loading,
    ExcelData: state.excel.ExcelData,
    subscriptions: state.subscription.subscriptions,
  }));
  const identifier = 'subscription';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  // console.log(schoolList);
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
  const [openSubscriptionDialog, setOpenSubscriptionDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);
  const [subscriptionData, setSubscriptionData] = useState({});
  const [paymentStatus, setPaymentStatus] = useState('');

  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  const sort = 'all';
  // lab model
  const [selectedLabModel, setSelectedLabModel] = useState('');

  const [tableData, setTableData] = useState([]);
  const totalPage = subscriptions?.total;
  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Date' },
    { id: 'school', label: 'School' },
    { id: 'lab_model', label: 'Lab Model' },
    { id: 'start_date', label: 'Start Date' },
    { id: 'end_date', label: 'End Date' },
    // { id: 'lab_amount', label: 'Lab Amount' },
    // { id: 'course_amount', label: 'Course Amount' },
    // { id: 'discount', label: 'Discount' },
    { id: 'total_amount', label: 'Total Amount' },
    { id: 'payment_status', label: 'Payment Status' },
    // { id: '', label: '' },
  ];

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      school: selectedSchool?.value,
      labModel: selectedLabModel?.value,
      payment: paymentStatus,
      sortDate,
      dispatch,
    };
    dispatch(getAllSubscriptionList(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    table.rowsPerPage,
    storedRowsPerPage,
    selectedSchool?.value,
    selectedLabModel?.value,
    paymentStatus,
    sortDate,
  ]);

  useEffect(() => {
    setTableData(subscriptions?.subscriptions);
  }, [subscriptions]);

  const dateError = isAfter(sortDate.from, sortDate.to);

  // const denseHeight = table.dense ? 56 : 56 + 20;

  // const canReset = false;

  // const notFound = (!tableData?.length && canReset) || !tableData?.length;

  // const TABS = [
  //   { value: 'all', label: 'All', color: 'default', count: 0 },
  //   {
  //     value: 'pending',
  //     label: 'Pending',
  //     color: 'info',
  //     count: 0,
  //   },
  //   {
  //     value: 'approved',
  //     label: 'Approved',
  //     color: 'success',
  //     count: 0,
  //   },
  //   // {
  //   //   value: 'rejected',
  //   //   label: 'Rejected',
  //   //   color: 'error',
  //   //   count: 0,
  //   // },
  // ];

  const handleDeleteRow = (item) => {
    setSubscriptionData(item);
    setOpenDeleteConfirmDialog(true);
  };

  const handleDeleteRows = () => {};

  const handleCloseDeleteDialog = () => {
    setOpenDeleteConfirmDialog(false);
  };

  // const handleEditRow = useCallback(
  //   (id) => {
  //     router.push(paths.dashboard.invoice.edit(id));
  //   },
  //   [router]
  // );

  const handleEditRow = (item) => {
    setOpenSubscriptionDialog(true);
    setSubscriptionData(item);
  };

  const handleDeleteConfirmClick = () => {
    const credentials = {
      dispatch,
      subscriptionId: subscriptionData?._id,
      handleCloseDeleteDialog,
      subscriptionPage: table.page + 1,
    };
    dispatch(deleteSubscriptionList(credentials));
  };

  const handleViewRow = useCallback(
    (id) => {
      router.push(paths.dashboard.invoice.details(id));
    },
    [router]
  );
  // useEffect(() => {
  //   const credentials = {
  //     module_type: 'school',
  //     sort,
  //     date: sortDate,
  //     search: searchText || '',
  //     partner: selectedPartner?.value,
  //     partner_type: '',
  //     lab_model: selectedLabModel,
  //     status: '',
  //     type: '',
  //     country: '',
  //     dispatch,
  //   };
  //   dispatch(getExcelDetails(credentials));
  // }, [dispatch, searchText, selectedLabModel, selectedPartner?.value, sort, sortDate]);

  const headers = [
    { label: 'sl', key: 'sl' },

    { label: 'Name', key: 'name' },
    { label: 'Partner Code', key: 'partner_code' },
    { label: 'Phone', key: 'phone' },
    { label: 'Email', key: 'email' },
    { label: 'Lab Model', key: 'lab_model' },
    { label: 'Partner', key: 'partner' },
  ];

  const excelDownloadData = map(ExcelData?.schools, (item, key) => ({
    ...item,
    sl: key,
    name: item.name,
    partner_code: item?.partner_code,
    phone: item.phone,
    email: item.email,
    lab_model: item?.lab_model?.title,
    partner: item?.partner?.name,
  }));
  return (
    <>
      <MetaHelmet title="Subscription" />

      {openSubscriptionDialog && (
        <SubscriptionCrud
          setOpen={setOpenSubscriptionDialog}
          open={openSubscriptionDialog}
          isUpdate={subscriptionData}
          setSubscriptionData={setSubscriptionData}
          subscriptionPage={table.page + 1}
        />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        // item={[openCountryId.name]}
        title="Subscription"
      />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Subscriptions"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Subscription',
            },
          ]}
          action={
            <Stack flexDirection="row" spacing={2} alignItems="center">
              {ExcelData && ExcelData?.schools && ExcelData?.schools?.length > 0 && (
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
                    filename="School-List.csv"
                    style={{
                      textDecoration: 'none',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                    {ExcelData?.schools.length})
                  </CSVLink>
                </Button>
              )}
              {isCreateAllowed && (
                <Button
                  onClick={() => setOpenSubscriptionDialog(true)}
                  variant="contained"
                  startIcon={<Iconify icon="mingcute:add-line" />}
                >
                  Add Subscription
                </Button>
              )}
            </Stack>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card>
          {/* <Tabs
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
          </Tabs> */}

          <SubscriptionTableToolbar
            filters={sort}
            isSearchAvailable
            selectedLabModel={selectedLabModel}
            setSelectedLabModel={setSelectedLabModel}
            setSelectedSchool={setSelectedSchool}
            // setSelectedExam={setSelectedExam}
            // saleStatus={saleStatus}
            // setSaleStatus={setSaleStatus}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            dateError={dateError}
            dateFilter={{ state: sortDate, setState: setSortDate }}
            paymentStatus={paymentStatus}
            setPaymentStatus={setPaymentStatus}
            // add other filters dropdown
          />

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
                    {(tableData || []).map((row, index) => (
                      <SubscriptionTableRow
                        key={row.id}
                        row={row}
                        index={index}
                        page={table.page + 1}
                        rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                        selected={table?.selected?.includes(row.id)}
                        onSelectRow={() => table.onSelectRow(row.id)}
                        onViewRow={() => handleViewRow(row.id)}
                        onEditRow={() => handleEditRow(row)}
                        onDeleteRow={() => handleDeleteRow(row)}
                        loading={loading}
                        colSpan={TABLE_HEAD?.length}
                        subscriptionPage={table.page + 1}
                      />
                    ))}
                  </TableBody>
                )}
              </Table>
            </Scrollbar>
            {totalPage <= 0 && (
              <EmptyContent
                filled
                title="No Data"
                sx={{
                  py: 10,
                }}
              />
            )}
          </TableContainer>

          <TablePaginationCustom
            count={totalPage || 0}
            page={table.page}
            rowsPerPage={table.rowsPerPage || storedRowsPerPage || 5}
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

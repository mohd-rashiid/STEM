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
import {
  Tab,
  Tabs,
  Paper,
  alpha,
  TableRow,
  useTheme,
  TableCell,
  Typography,
  CircularProgress,
} from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllCourseOrders } from 'src/server/api/order';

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

import OrderTableRow from 'src/sections/course-orders/order-table-row';
import StudentFiltersResult from 'src/sections/student/student-filters-result';
import OrderTableToolbar from 'src/sections/course-orders/order-table-toolbar';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function CourseOrders() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const settings = useSettingsContext();
  const theme = useTheme();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const confirm = useBoolean();
  const [type, setType] = useState('');

  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');

  const { loading, allOrders, ExcelData, orderCount } = useSelector((state) => ({
    loading: state.orders.loading,
    allOrders: state.orders.allOrders,
    orderCount: state.orders.allOrders?.courseOrderCounts,
    ExcelData: state.excel.ExcelData,
  }));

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
  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  // const [sort, setSort] = useState('school');
  const identifier = 'admin-order';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [tableData, setTableData] = useState([]);
  const totalPage = allOrders?.total;

  const TABLE_HEAD = [
    { id: 'date', label: 'Date.' },
    { id: 'order_id', label: 'Order ID ' },
    { id: 'student', label: 'Student' },
    { id: 'course', label: 'Course' },
    { id: 'price', label: 'Total Price' },
    { id: 'status', label: 'Payment Status' },
    { id: '', label: '' },
  ];

  // if (!userType === 'country_head') {
  //   TABLE_HEAD.push({ id: 'country', label: 'Country ' });
  // }
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      date: sortDate,
      limit: storedRowsPerPage || table.rowsPerPage,
      course: selectedCourse?.value,
      student: selectedStudent?.value,
      dispatch,
      status: type,
    };
    dispatch(getAllCourseOrders(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    storedRowsPerPage,
    table.rowsPerPage,
    selectedStudent?.value,
    sortDate,
    type,
    selectedCourse?.value,
  ]);

  useEffect(() => {
    setTableData(allOrders?.courseorders);
  }, [allOrders]);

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

  const handleDeleteRows = () => {};

  const handleViewRow = useCallback(
    (id) => {
      router.push(paths.dashboard.course_order_view(id));
    },
    [router]
  );

  const handleFilters = (Type) => {
    switch (Type) {
      case 'Status':
        break;

      case 'Country':
        setSelectedStudent();
        break;

      case 'Reset':
        setSelectedStudent();

        break;

      default:
        break;
    }
  };
  // useEffect(() => {
  //   const credentials = {
  //     module_type: 'order',
  //     sort: '',
  //     date: '',
  //     search: searchText || '',
  //     partner: '',
  //     partner_type: '',
  //     lab_model: '',
  //     status: '',
  //     type: '',
  //     country: '',
  //     student: selectedStudent?.value,
  //     classID: '',
  //     dispatch,
  //   };
  //   dispatch(getExcelDetails(credentials));
  // }, [dispatch, searchText, selectedStudent?.value]);

  const headers = [
    { label: 'sl', key: 'sl' },

    { label: 'Name', key: 'name' },
    { label: 'Phone', key: 'phone' },
    { label: 'Email', key: 'email' },
    { label: 'Shuffle Code', key: 'shuffle_code' },
  ];

  const excelDownloadData = map(ExcelData?.courseorders, (item, key) => ({
    ...item,
    sl: key,
    name: item?.name,
    phone: item?.phone,
    email: item?.email,

    shuffle_code: item?.shuffle_code,
  }));

  const TABS = [
    {
      label: 'All',
      value: '',
      count: orderCount?.AllCourseOrderCount || 0,
    },
    {
      label: 'Pending',
      value: 'PENDING',
      count: orderCount?.pendingCourseOrderCount || 0,
    },
    {
      label: 'Completed',
      value: 'COMPLETED',
      count: orderCount?.completedCourseOrderCount || 0,
    },
    {
      label: 'Failed',
      value: 'FAILED',
      count: orderCount?.failedCourseOrderCount || 0,
    },
  ];

  return (
    <>
      <MetaHelmet title="Student" />

      {/* {openCreateStudentDialog && (
        <CreateStudetnDialog
          isUpdate={openStudentId}
          setOpenStudentId={setOpenStudentId}
          setOpen={setOpenCreateStudentDialog}
          open={openCreateStudentDialog}
          setOpenStudentSuccessDialog={setOpenStudentSuccessDialog}
        />
      )} */}
      {/* {openStudentSuccessDialog && (
        <StudentSuccessDialog
          // isUpdate={openStudentId}
          // setOpenStudentId={setOpenStudentId}
          onClose={() => setOpenStudentSuccessDialog(false)}
          setOpen={setOpenStudentSuccessDialog}
          open={openStudentSuccessDialog}
        />
      )} */}
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Course Orders"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Course',
            },
            {
              name: 'Course Order',
            },
          ]}
          action={
            <Stack direction="row" alignItems="start" justifyContent="flex-end" display="flex">
              {ExcelData && ExcelData?.courseorders && ExcelData?.courseorders?.length > 0 && (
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
                    filename="Student-List.csv"
                    style={{
                      textDecoration: 'none',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                    {ExcelData?.courseorders.length})
                  </CSVLink>
                </Button>
              )}
            </Stack>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card py={2}>
          <Tabs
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
                  <Label
                    variant={((tab.value === 'all' || tab.value === type) && 'filled') || 'soft'}
                    color={tab.color}
                  >
                    {tab.count}
                  </Label>
                }
              />
            ))}
          </Tabs>

          <OrderTableToolbar
            // filters={sort}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            isSearchAvailable
            setSelectedStudent={setSelectedStudent}
            setSelectedCourse={setSelectedCourse}
            dateFilter={{ state: sortDate, setState: setSortDate }}
          />

          {!table?.dense && selectedStudent?.label && (
            <StudentFiltersResult
              filters={[
                {
                  title: 'School',
                  value: selectedStudent?.label,
                },
              ]}
              onFilters={handleFilters}
              onResetFilters={handleFilters}
              results={tableData?.length}
              sx={{ p: 2.5, pt: 0 }}
            />
          )}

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
                        {searchText?.length > 0 && (
                          <Typography variant="body2">
                            Try checking for typos or using complete words.
                          </Typography>
                        )}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                ) : (
                  <TableBody>
                    {(tableData || []).map((row, index) => (
                      <OrderTableRow
                        index={index}
                        page={table.page + 1}
                        rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                        key={row.id}
                        row={row}
                        selected={table?.selected?.includes(row.id)}
                        onSelectRow={() => table.onSelectRow(row.id)}
                        onViewRow={() => handleViewRow(row._id)}
                        onDeleteRow={() => handleDeleteRow(row.id)}
                        loading={loading}
                        colSpan={TABLE_HEAD?.length}
                      />
                    ))}
                  </TableBody>
                )}
                {/* <TableEmptyRows
                  height={denseHeight}
                  emptyRows={emptyRows(table.page, table.rowsPerPage, tableData?.length)}
                />  */}
                {tableData?.length === 0 && <TableNoData notFound={notFound} />}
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

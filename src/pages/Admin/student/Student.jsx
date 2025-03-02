import { map } from 'lodash';
import { CSVLink } from 'react-csv';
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
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetails } from 'src/server/api/excelDownload';
import { getAllStudents, getStudentCoursesForAdmin } from 'src/server/api/student';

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

import StudentTableRow from 'src/sections/student/student-table-row';
import CreateStudetnDialog from 'src/sections/student/studentCreate';
import StudentTableToolbar from 'src/sections/student/student-table-toolbar';
import StudentFiltersResult from 'src/sections/student/student-filters-result';
import StudentSuccessDialog from 'src/sections/student/student-success-dialog';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function Student() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();

  const [type, setType] = useState('all');

  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');

  const { role } = useGetRoles();
  const { loading, studentsList, ExcelData, studentsCourses } = useSelector((state) => ({
    loading: state.student.loading,
    studentsList: state.student.students,
    studentsCourses: state.student.adminStudentCourse,
    ExcelData: state.excel.ExcelData,
  }));
  console.log(role, theme);
  console.log(studentsList);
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
  const [openCreateStudentDialog, setOpenCreateStudentDialog] = useState(false);
  const [openStudentSuccessDialog, setOpenStudentSuccessDialog] = useState(false);
  const [openStudentId, setOpenStudentId] = useState({});
  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  // const [sort, setSort] = useState('school');
  const identifier = 'admin-student';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [tableData, setTableData] = useState([]);
  const totalPage = type === 'COURSE' ? studentsCourses?.total : studentsList?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Registered Date' },
    { id: 'name', label: 'Name' },
    { id: 'phone', label: 'Phone' },
    { id: 'email', label: 'Email' },
    { id: '' },
  ];

  if (type === 'COURSE') {
    const registeredDateIndex = TABLE_HEAD.findIndex((item) => item.id === 'createDate');
    if (registeredDateIndex !== -1) {
      TABLE_HEAD[registeredDateIndex].label = 'Start Date';
    }

    const emailIndex = TABLE_HEAD.findIndex((item) => item.id === 'email');
    if (emailIndex !== -1) {
      TABLE_HEAD.splice(emailIndex + 1, 0, { id: 'course_name', label: 'Course Name' });
    }
  }

  console.log(TABLE_HEAD);
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      date: sortDate,

      limit: storedRowsPerPage || table.rowsPerPage,

      school: selectedCourse?.value,
      student_type: '',
      dispatch,
    };
    dispatch(getAllStudents(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    storedRowsPerPage,
    table.rowsPerPage,
    selectedCourse?.value,
    sortDate,
  ]);

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      date: sortDate,

      limit: storedRowsPerPage || table.rowsPerPage,

      school: selectedCourse?.value,
      student_type: '',
      dispatch,
    };
    dispatch(getAllStudents(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    storedRowsPerPage,
    table.rowsPerPage,
    selectedCourse?.value,
    sortDate,
  ]);

  useEffect(() => {
    if (type === 'COURSE') {
      const credentials = {
        page: table.page + 1,
        search: searchText || '',
        date: sortDate,
        limit: storedRowsPerPage || table.rowsPerPage,
        course: selectedCourse?.value,
        student: selectedStudent?.value,
        dispatch,
      };
      dispatch(getStudentCoursesForAdmin(credentials));
    }
  }, [
    dispatch,
    searchText,
    table.page,
    storedRowsPerPage,
    table.rowsPerPage,
    selectedCourse?.value,
    sortDate,
    type,
    selectedStudent?.value,
  ]);

  useEffect(() => {
    if (type === 'COURSE') {
      setTableData(studentsCourses?.studentCourses);
    } else {
      setTableData(studentsList?.students);
    }
  }, [studentsCourses?.studentCourses, studentsList, type]);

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
      setOpenStudentId(row);
    }
    setOpenCreateStudentDialog(true);
  };
  const handleFilters = (Type) => {
    switch (Type) {
      case 'Status':
        break;

      case 'Country':
        setSelectedCourse();
        break;

      case 'Reset':
        setSelectedCourse();

        break;

      default:
        break;
    }
  };
  useEffect(() => {
    const credentials = {
      module_type: 'student',
      sort: '',
      date: '',
      search: searchText || '',
      partner: '',
      partner_type: '',
      lab_model: '',
      status: '',
      type: '',
      country: '',
      school: selectedCourse?.value,
      classID: '',
      dispatch,
    };
    dispatch(getExcelDetails(credentials));
  }, [dispatch, searchText, selectedCourse?.value]);

  // useEffect(() => {
  //   const credentials = {
  //     module_type: 'student-course',
  //     sort: '',
  //     date: '',
  //     search: searchText || '',
  //     partner: '',
  //     partner_type: '',
  //     lab_model: '',
  //     status: '',
  //     type: '',
  //     country: '',
  //     school: selectedCourse?.value,
  //     classID: '',
  //     dispatch,
  //   };
  //   dispatch(getExcelDetails(credentials));
  // }, [dispatch, searchText, selectedCourse?.value]);

  const headers = [
    { label: 'sl', key: 'sl' },

    { label: 'Name', key: 'name' },
    { label: 'Phone', key: 'phone' },
    { label: 'Email', key: 'email' },
    { label: 'Shuffle Code', key: 'shuffle_code' },
  ];

  const excelDownloadData = map(ExcelData?.students || ExcelData?.studentCourses, (item, key) => ({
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
      value: 'all',
      count: studentsList?.total,
    },
    {
      label: 'Course',
      value: 'COURSE',
      count: '',
    },
  ];

  return (
    <>
      <MetaHelmet title="Student" />

      {openCreateStudentDialog && (
        <CreateStudetnDialog
          isUpdate={openStudentId}
          setOpenStudentId={setOpenStudentId}
          setOpen={setOpenCreateStudentDialog}
          open={openCreateStudentDialog}
          setOpenStudentSuccessDialog={setOpenStudentSuccessDialog}
        />
      )}
      {openStudentSuccessDialog && (
        <StudentSuccessDialog
          // isUpdate={openStudentId}
          // setOpenStudentId={setOpenStudentId}
          onClose={() => setOpenStudentSuccessDialog(false)}
          setOpen={setOpenStudentSuccessDialog}
          open={openStudentSuccessDialog}
        />
      )}
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Students"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Students',
            },
          ]}
          action={
            <Stack direction="row" alignItems="start" justifyContent="flex-end" display="flex">
              {ExcelData && ExcelData?.students && ExcelData?.students?.length > 0 && (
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
                    {ExcelData?.students.length})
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

          <StudentTableToolbar
            // filters={sort}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            isSearchAvailable
            setSelectedCourse={setSelectedCourse}
            dateFilter={{ state: sortDate, setState: setSortDate }}
            tab={type}
            setSelectedStudent={setSelectedStudent}
          />

          {!table?.dense && selectedCourse?.label && (
            <StudentFiltersResult
              filters={[
                {
                  title: 'Course',
                  value: selectedCourse?.label,
                },
                {
                  title: 'Student',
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
                      </TableCell>
                    </TableRow>
                  </TableBody>
                ) : (
                  <TableBody>
                    {(tableData || []).map((row, index) => (
                      <StudentTableRow
                        // setOpenCreateStudentDialog={setOpenCreateStudentDialog}
                        // setOpenStudentId={setOpenStudentId}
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
                        tab={type}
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

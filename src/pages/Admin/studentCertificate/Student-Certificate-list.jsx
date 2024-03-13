// import { useTheme } from '@emotion/react';
import PropTypes from 'prop-types';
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

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
// import { useGetRoles } from 'src/hooks/useHandleSessions';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllLmsExamCertificate } from 'src/server/api/lmsExamCertificate';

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

import StudentCertificateTableRow from 'src/sections/studentCertificate/student-certificate-table-row';
// import CreateExamDialog from 'src/sections/exam/examCreate';
import StudentCertificateTableToolbar from 'src/sections/studentCertificate/student-certificate-table-toolbar';
import StudentCertificateFiltersResult from 'src/sections/studentCertificate/student-certificate-filters-result';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function StudentCertificateList({ studentId }) {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  // const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();

  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedStudentExam, setSelectedStudentExam] = useState('');
  // const { role } = useGetRoles();
  const { loading, studentCertificates } = useSelector((state) => ({
    loading: state.lmsExamCertificate.loading,
    studentCertificates: state.lmsExamCertificate.certificates,
  }));
  console.log(studentCertificates);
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
  // const [sortDate, setSortDate] = useState({
  //   from: '',
  //   to: '',
  // });
  // const [sort, setSort] = useState('school');

  const [tableData, setTableData] = useState([]);
  const totalPage = studentCertificates?.total;
  console.log(tableData);
  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Issued Date' },
    { id: 'certificate_number', label: 'Certificate Number' },
    { id: 'download', label: 'Download' },
    { id: 'student', label: 'Student' },
    { id: 'email', label: 'email' },
    { id: 'exam', label: 'Exam' },
  ];
  // if (studentId) {
  //   TABLE_HEAD.push({ id: 'download', label: 'download' });
  // }
  // if (!studentId) {
  //   TABLE_HEAD.push(
  //     { id: 'student', label: 'Student' },
  //     { id: 'email', label: 'email' },
  //     { id: 'exam', label: 'Exam' }
  //   );
  // }

  const identifier = 'admin-studentCertificate';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage || 5,
      student: studentId || selectedStudent?.value,
      student_exam: selectedStudentExam?.value || '',
      dispatch,
    };
    dispatch(getAllLmsExamCertificate(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    table.rowsPerPage,
    selectedStudentExam?.value,
    selectedStudent,
    storedRowsPerPage,
    studentId,
  ]);

  useEffect(() => {
    if (studentCertificates) {
      setTableData(studentCertificates?.studentCertificates);
    }
  }, [studentCertificates]);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  // const TABS = [
  //   {
  //     value: 'school',
  //     label: 'School',
  //     color: 'info',
  //     count: studentCertificates?.response?.count?.totalSchoolCount,
  //   },
  //   {
  //     value: 'course',
  //     label: 'Course',
  //     color: 'success',
  //     count: courseList?.response?.count?.totalCourseCount,
  //   },
  //   // {
  //   //   value: 'product',
  //   //   label: 'Product',
  //   //   color: 'info',
  //   //   count: courseList?.response?.count?.totalProductCount,
  //   // },

  //   {
  //     value: 'other',
  //     label: 'Other',
  //     color: 'error',
  //     count: courseList?.response?.count?.totalOtherCount,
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
  // const handleEditClick = (row) => {
  //   if (row) {
  //     setOpenExamId(row);
  //   }
  //   setOpenCreateExamDialog(true);
  // };
  const handleFilters = (Type) => {
    switch (Type) {
      case 'Status':
        break;

      case 'Student':
        setSelectedStudent();
        break;
      case 'Student Exam':
        setSelectedStudentExam();
        break;

      case 'Search':
        setSearchText();
        break;
      case 'Reset':
        setSelectedStudent();
        setSelectedStudentExam();
        setSearchText();
        break;

      default:
        break;
    }
  };

  return (
    <>
      {/* {openCreateExamDialog && (
        <CreateExamDialog
          isUpdate={openExamId}
          setOpenExamId={setOpenExamId}
          setOpen={setOpenCreateExamDialog}
          open={openCreateExamDialog}
        />
      )} */}
      <MetaHelmet title="Student Certificate" />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Certificates"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Certificates',
            },
          ]}
          // action={
          //   <Button
          //     onClick={() => setOpenCreateExamDialog(true)}
          //     variant="contained"
          //     startIcon={<Iconify icon="mingcute:add-line" />}
          //   >
          //     New Exam
          //   </Button>
          // }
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
                icon={<Label color={tab.color}>{tab.count}</Label>}
              />
            ))}
          </Tabs> */}
          <StudentCertificateTableToolbar
            // filters={sort}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            setSelectedStudent={setSelectedStudent}
            setSelectedStudentExam={setSelectedStudentExam}
            studentId={studentId}
            isSearchAvailable
          />
          {!table?.dense &&
            (selectedStudent?.label || selectedStudentExam?.label || searchText) && (
              <StudentCertificateFiltersResult
                filters={[
                  {
                    title: 'Student',
                    value: selectedStudent?.label,
                  },

                  {
                    title: 'Student Exam',
                    value: selectedStudentExam?.label,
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

                <TableBody>
                  {(tableData || []).map((row, index) => (
                    <StudentCertificateTableRow
                      // setOpenCreateExamDialog={setOpenCreateExamDialog}
                      // setOpenExamId={setOpenExamId}
                      index={index}
                      page={table.page + 1}
                      rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                      // handleEditClick={handleEditClick}
                      key={row.id}
                      row={row}
                      selected={table?.selected?.includes(row.id)}
                      onSelectRow={() => table.onSelectRow(row.id)}
                      onViewRow={() => handleViewRow(row.id)}
                      onEditRow={() => handleEditRow(row.id)}
                      onDeleteRow={() => handleDeleteRow(row.id)}
                      loading={loading}
                      colSpan={TABLE_HEAD?.length}
                      studentId={studentId}
                    />
                  ))}
                </TableBody>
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

StudentCertificateList.propTypes = {
  studentId: PropTypes.any,
};

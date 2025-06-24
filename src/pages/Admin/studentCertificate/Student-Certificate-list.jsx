import moment from 'moment';
import { map } from 'lodash';
import PropTypes from 'prop-types';
import { CSVLink } from 'react-csv';
import { useDropzone } from 'react-dropzone';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
// import { Typography } from '@mui/material';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { usePermission } from 'src/hooks/useHandlePermission';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetails } from 'src/server/api/excelDownload';
import {
  bulkUploadCertificateV5,
  getAllLmsExamCertificate,
} from 'src/server/api/lmsExamCertificate';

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

import CertificateCrud from 'src/sections/studentCertificate/certificateCrud';
import StudentCertificateDialog from 'src/sections/studentCertificate/StudentCertificateDialog';
import StudentCertificateTableRow from 'src/sections/studentCertificate/student-certificate-table-row';
import StudentCertificateTableToolbar from 'src/sections/studentCertificate/student-certificate-table-toolbar';
import StudentCertificateFiltersResult from 'src/sections/studentCertificate/student-certificate-filters-result';
// eslint-disable-next-line import/no-extraneous-dependencies
const xlsx = require('xlsx');
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function StudentCertificateList({ studentId }) {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const confirm = useBoolean();
  const { isCreateAllowed, isUpdateAllowed, isDeleteAllowed } =
    usePermission('STUDENT_CERTIFICATE');

  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const { loading, studentCertificates, ExcelData } = useSelector((state) => ({
    loading: state.lmsExamCertificate.loading,
    studentCertificates: state.lmsExamCertificate.certificates,
    ExcelData: state.excel.ExcelData,
  }));
  const [openCreateCertificateDialog, setOpenCreateCertificateDialog] = useState(false);
  const [certificateData, setCertificateData] = useState({});
  const [openCertificateDialog, setOpenCertificateDialog] = useState(false);
  const [certificateUrl, setCertificateUrl] = useState('');
  const [uploadedExcelDataAsJson, setUploadedExcelDataAsJson] = useState();
  const [searchText, setSearchText] = useState();

  const [tableData, setTableData] = useState([]);
  const totalPage = studentCertificates?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Issued Date' },
    { id: 'certificate_number', label: 'Certificate Number' },
    { id: 'title', label: 'Title' },
    { id: 'name', label: 'Name' },
    { id: 'phone', label: 'Phone' },
    { id: 'email', label: 'email' },
    { id: 'exam', label: 'Exam' },
    { id: 'course', label: 'Course' },
    { id: 'download', label: 'Download' },
  ];

  if (!studentId) {
    TABLE_HEAD.push({ id: '', label: '' });
  }

  const identifier = 'admin-studentCertificate';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage || 5,
      student: studentId || selectedStudent?.value,
      exam: selectedExam?.value || '',
      course: selectedCourse?.value || '',
      dispatch,
    };
    dispatch(getAllLmsExamCertificate(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    table.rowsPerPage,
    selectedExam?.value,
    selectedStudent,
    storedRowsPerPage,
    studentId,
    selectedCourse?.value,
  ]);

  useEffect(() => {
    if (studentCertificates) {
      setTableData(studentCertificates?.studentCertificates);
    }
  }, [studentCertificates]);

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

  const handleEditRow = (item) => {
    setOpenCreateCertificateDialog(true);
    setCertificateData(item);
  };

  const handleViewRow = useCallback(
    (id) => {
      router.push(paths.dashboard.invoice.details(id));
    },
    [router]
  );

  const handleFilters = (Type) => {
    switch (Type) {
      case 'Status':
        break;

      case 'Student':
        setSelectedStudent();
        break;
      case 'Student Exam':
        setSelectedExam();
        break;

      case 'Search':
        setSearchText();
        break;
      case 'Reset':
        setSelectedStudent();
        setSelectedExam();
        setSearchText();
        break;

      default:
        break;
    }
  };

  useEffect(() => {
    const credentials = {
      module_type: 'student_certificate',
      search: searchText,
      student: studentId || selectedStudent?.value,
      student_exam: selectedExam?.value || '',
      dispatch,
    };
    dispatch(getExcelDetails(credentials));
  }, [dispatch, searchText, selectedStudent?.value, selectedExam?.value, studentId]);

  const headers = [
    { label: 'sl No.', key: 'sl' },
    { label: 'Issued Date', key: 'issued_date' },
    { label: 'Certificate Number', key: 'certificate_number' },
    { label: 'Title', key: 'title' },
    { label: 'Name', key: 'name' },
    { label: 'Phone', key: 'phone' },
    { label: 'Email', key: 'email' },
    { label: 'Exam', key: 'exam' },
    { label: 'Course', key: 'course' },
    { label: 'Student', key: 'student' },
  ];

  const excelDownloadData = map(ExcelData?.studentCertificates, (item, key) => ({
    ...item,
    sl: key,
    issued_date: moment(item?.issued_date).format('DD-MM-YYYY'),
    certificate_number: item?.certificate_number,
    title: item?.title,
    name: item?.name,
    phone: item?.phone,
    email: item?.email,
    exam: item?.exam?.title,
    course: item?.course?.title,
    student: item?.student?.name,
  }));

  const readUploadFile = (files) => {
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const data = event.target.result;
        const workbook = xlsx.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = xlsx.utils.sheet_to_json(worksheet);
        setUploadedExcelDataAsJson(json);
      };
      reader.readAsArrayBuffer(file);
    }
  };

  useEffect(() => {
    if (uploadedExcelDataAsJson?.length > 0) {
      const modifiedData = uploadedExcelDataAsJson?.map((item) => ({
        title: item?.Title,
        name: item?.Name,
        phone: item?.Phone,
        email: item?.Email,
      }));

      // const modifiedData = uploadedExcelDataAsJson?.map((item, index) => {
      //   const { Title, Name, Phone, Email } = item;

      //   if (!Title || !Name || !Phone || !Email) {
      //     // notificTION
      //     return null;
      //   }

      //   return item;
      // });

      // console.log(modifiedData);

      const credentials = {
        state: {
          studentCertificateData: modifiedData,
        },
        dispatch,
      };
      dispatch(bulkUploadCertificateV5(credentials));
    }
  }, [dispatch, uploadedExcelDataAsJson]);

  const { getRootProps, getInputProps } = useDropzone({
    // accept: '.pdf', // Change the file extension based on your requirement
    multiple: false,
    onDrop: readUploadFile,
  });

  const handleDownloadPDF = (data) => {
    if (data) {
      setOpenCertificateDialog(true);
      setCertificateUrl(data);
    }
  };

  return (
    <>
      {openCreateCertificateDialog && (
        <CertificateCrud
          isUpdate={certificateData}
          setCertificateData={setCertificateData}
          setOpen={setOpenCreateCertificateDialog}
          open={openCreateCertificateDialog}
        />
      )}
      {openCertificateDialog && (
        <StudentCertificateDialog
          open={openCertificateDialog}
          setOpen={setOpenCertificateDialog}
          certificateData={certificateUrl}
        />
      )}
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
          action={
            <>
              {!studentId && (
                <Stack spacing={2} flexDirection="row" alignItems="center">
                  <div {...getRootProps()}>
                    <input {...getInputProps()} />
                    <Button variant="contained" color="success">
                      <CloudUploadIcon sx={{ marginRight: '5px' }} />
                      Upload File
                      {/* <CircularProgress size={14} sx={{ mx: 1 }} /> */}
                    </Button>
                  </div>
                  {ExcelData &&
                    ExcelData?.studentCertificates &&
                    ExcelData?.studentCertificates?.length > 0 && (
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
                          filename="Student-certificate-List.csv"
                          style={{
                            textDecoration: 'none',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                          {ExcelData?.studentCertificates.length})
                        </CSVLink>
                      </Button>
                    )}
                  {isCreateAllowed && (
                    <Button
                      onClick={() => setOpenCreateCertificateDialog(true)}
                      variant="contained"
                      startIcon={<Iconify icon="mingcute:add-line" />}
                    >
                      Create Certificate
                    </Button>
                  )}
                </Stack>
              )}
            </>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card>
          {/* <Typography p={3}>Total : {allExcelData?.length}</Typography> */}
          <StudentCertificateTableToolbar
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            setSelectedStudent={setSelectedStudent}
            setSelectedExam={setSelectedExam}
            setSelectedCourse={setSelectedCourse}
            studentId={studentId}
            isSearchAvailable
          />
          {!table?.dense && (selectedStudent?.label || selectedExam?.label || searchText) && (
            <StudentCertificateFiltersResult
              filters={[
                {
                  title: 'Student',
                  value: selectedStudent?.label,
                },

                {
                  title: 'Student Exam',
                  value: selectedExam?.label,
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
                />

                <TableBody>
                  {(tableData || []).map((row, index) => (
                    <StudentCertificateTableRow
                      isUpdateAllowed={isUpdateAllowed}
                      isDeleteAllowed={isDeleteAllowed}
                      index={index}
                      page={table.page + 1}
                      rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                      // handleEditClick={handleEditClick}
                      key={row.id}
                      row={row}
                      selected={table?.selected?.includes(row.id)}
                      onSelectRow={() => table.onSelectRow(row.id)}
                      onViewRow={() => handleViewRow(row.id)}
                      onEditRow={() => handleEditRow(row)}
                      onDeleteRow={() => handleDeleteRow(row.id)}
                      loading={loading}
                      colSpan={TABLE_HEAD?.length}
                      studentId={studentId}
                      handleDownloadPDF={() => handleDownloadPDF(row)}
                    />
                  ))}
                </TableBody>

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

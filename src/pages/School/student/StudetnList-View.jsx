import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { CSVLink } from 'react-csv';
import { useDropzone } from 'react-dropzone';

import {
  Card,
  Container,
  Stack,
  Table,
  TableBody,
  Button,
  TableContainer,
  Autocomplete,
  TextField,
  InputAdornment,
  Grid,
} from '@mui/material';
import Iconify from 'src/components/iconify';
// import { format } from 'date-fns';
import Scrollbar from 'src/components/scrollbar';
// import { useBoolean } from 'src/hooks/use-boolean';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
// import { useSettingsContext } from 'src/components/settings';
import { getAllStudents } from 'src/server/api/school';
import { getAllSchoolDivision } from 'src/server/api/schoolDivision';
import { getAllSchoolClass } from 'src/server/api/schoolClass';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
// import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { paths } from 'src/routes/routes/paths';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import StudentTableRow from 'src/sections/app/school/student/student-table-row';
// import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import CreateStudentModal from './CreateStudentModal';
// eslint-disable-next-line import/no-extraneous-dependencies
const xlsx = require('xlsx');

export default function StudentSchoolView() {
  const dispatch = useDispatch();
//   const settings = useSettingsContext();
  const table = useTable({ defaultOrderBy: 'createdAt' });

  const { loading, studentList, schoolDivision, schoolClassList } = useSelector((state) => ({
    loading: state.resource.loading,
    studentList: state.school.studentList,
    schoolDivision: state.schoolDivision.schoolDivisions,
    schoolClassList: state.schoolClass.schoolClasses,
  }));

  const totalPage = studentList?.total;

  const identifier = 'student';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [searchText, setSearchText] = useState('');
  const [tableData, setTableData] = useState([]);
  const [pageStudent, setPageStudent] = useState(1);
  const [filterData, setFilterData] = useState({ class: '', division: '', createdAt: {} });
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedDivision, setSelectedDivision] = useState(null);
  const [sortDate, setSortDate] = useState({ from: '', to: '' });
  const [uploadedExcelDataAsJson, setUploadedExcelDataAsJson] = useState();

  const [openCreateModal, setOpenCreateModal] = useState(false);

  const TABLE_HEAD = [
    { id: 'name', label: 'Name' },
    { id: 'email', label: 'Email' },
    { id: 'class', label: 'Class' },
    { id: 'division', label: 'Division' },
    { id: 'added', label: 'Added' },
    { id: 'action', label: 'Action' },
  ];

  const optionClass = (schoolClassList?.schoolClasses || []).map((cls) => ({
    label: cls?.title,
    value: cls?._id,
  }));

  const optionDivision = (schoolDivision?.schoolDivisions || []).map((div) => ({
    label: div?.title,
    value: div?._id,
  }));

  useEffect(() => {
    const filter_data = {};
    if (filterData.class) filter_data.school_class = filterData.class;
    if (filterData.division) filter_data.school_division = filterData.division;

    const credentials = {
      page: table.page + 1,
      search: searchText,
      state: {
        filter_data,
        sort_data: { createAt: -1 },
      },
      date: sortDate,
      limit: table.rowsPerPage,
      dispatch,
    };

    dispatch(getAllStudents(credentials));
  }, [
    dispatch,
    searchText,
    storedRowsPerPage,
    pageStudent,
    filterData.class,
    filterData.division,
    sortDate,
    table.page,
    table.rowsPerPage,
  ]);

  useEffect(() => {
    setTableData(studentList?.students || []);
  }, [studentList]);

  useEffect(() => {
    dispatch(getAllSchoolClass({ page: 1, search: '', dispatch }));
  }, [dispatch]);

  useEffect(() => {
    if (selectedClass?.value) {
      dispatch(
        getAllSchoolDivision({ page: 1, search: '', schoolClass: selectedClass?.value, dispatch })
      );
    }
  }, [dispatch, selectedClass?.value]);

  const handleSearch = (value) => {
    setSearchText(value);
    setPageStudent(1);
  };

  const handleAutocompleteChangeClass = (_, value) => {
    setSelectedClass(value);
    setFilterData((prev) => ({
      ...prev,
      class: value?.value || '',
      division: '',
    }));
    setSelectedDivision(null);
    setPageStudent(1);
  };

  const handleAutocompleteChangeDivision = (_, value) => {
    setSelectedDivision(value);
    setFilterData((prev) => ({
      ...prev,
      division: value?.value || '',
    }));
    setPageStudent(1);
  };

  const handleClearFilters = () => {
    setSearchText('');
    setSelectedClass(null);
    setSelectedDivision(null);
    setSortDate({ from: '', to: '' });
    setFilterData({ class: '', division: '', createdAt: {} });
    setPageStudent(1);
  };

  const handleDateChange = (key, value) => {
    const updated = { ...sortDate, [key]: value };
    setSortDate(updated);

    const createdAt = {};
    if (updated.from) createdAt.$gte = new Date(updated.from).toISOString();
    if (updated.to) createdAt.$lte = new Date(updated.to).toISOString();

    setFilterData((prev) => ({
      ...prev,
      createdAt,
    }));
    setPageStudent(1);
  };

  //   const handleDeleteRow = (item) => {
  //     setResourceData(item);
  //     setOpenDeleteConfirmDialog(true);
  //   };

  //   const handleEditRow = (item) => {
  //     setOpenResourceDialog(true);
  //     setResourceData(item);
  //   };

//   const headers = [
//     { label: 'sl No.', key: 'sl' },
//     { label: 'Issued Date', key: 'issued_date' },
//     { label: 'Certificate Number', key: 'certificate_number' },
//     { label: 'Title', key: 'title' },
//     { label: 'Name', key: 'name' },
//     { label: 'Phone', key: 'phone' },
//     { label: 'Email', key: 'email' },
//     { label: 'Exam', key: 'exam' },
//     { label: 'Course', key: 'course' },
//     { label: 'Student', key: 'student' },
//   ];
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
  const { getRootProps, getInputProps } = useDropzone({
    // accept: '.pdf', // Change the file extension based on your requirement
    multiple: false,
    onDrop: readUploadFile,
  });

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

    //   const credentials = {
    //     state: {
    //       studentCertificateData: modifiedData,
    //     },
    //     dispatch,
    //   };
      // dispatch(bulkUploadCertificateV5(credentials));
    }
  }, [dispatch, uploadedExcelDataAsJson]);
  return (
    <>
      <MetaHelmet title="Student" />

      {openCreateModal && (
        <CreateStudentModal open={openCreateModal} onClose={() => setOpenCreateModal(false)} />
      )}

      <Container maxWidth="xl">
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          {/* Left Side: Breadcrumbs */}
          <CustomBreadcrumbs
            heading="Students"
            links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Students' }]}
          />

          {/* Right Side: Upload + New Student */}
          <Stack direction="row" spacing={2}>
            <div {...getRootProps()}>
              <input {...getInputProps()} />
              <Button variant="contained" color="success">
                <CloudUploadIcon sx={{ marginRight: '5px' }} />
                Upload File
              </Button>
            </div>

            <Button variant="contained" onClick={() => setOpenCreateModal(true)}>
              New Student
            </Button>
          </Stack>
        </Stack>

        <Card>
          <Stack direction="row" spacing={2} p={2} mt={2}>
            <Grid container spacing={2}>
              <Stack
                direction="row"
                spacing={2}
                px={2}
                alignItems="center"
                width="100%"
                flexWrap="wrap"
              >
                <TextField
                  sx={{ width: { xs: '100%', sm: '100%', md: '25%' } }}
                  placeholder="Search by name or email"
                  value={searchText}
                  onChange={(e) => handleSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Iconify
                          icon="eva:search-fill"
                          sx={{ color: 'text.disabled', width: 20, height: 20 }}
                        />
                      </InputAdornment>
                    ),
                  }}
                />

                <Autocomplete
                  id="class-select"
                  options={optionClass}
                  autoHighlight
                  size="medium"
                  sx={{ width: '33%' }}
                  value={selectedClass}
                  getOptionLabel={(option) => option.label}
                  onChange={handleAutocompleteChangeClass}
                  renderInput={(params) => (
                    <TextField {...params} label="Class" autoComplete="off" />
                  )}
                />

                {selectedClass?.value && (
                  <Autocomplete
                    id="division-select"
                    options={optionDivision}
                    autoHighlight
                    size="medium"
                    sx={{ width: '33%' }}
                    value={selectedDivision}
                    getOptionLabel={(option) => option.label}
                    onChange={handleAutocompleteChangeDivision}
                    renderInput={(params) => (
                      <TextField {...params} label="Division" autoComplete="off" />
                    )}
                  />
                )}

                <Stack direction="row" spacing={2}>
                  <TextField
                    label="From Date"
                    sx={{ width: 150 }}
                    size="small"
                    type="date"
                    variant="filled"
                    InputLabelProps={{ shrink: true }}
                    value={sortDate.from}
                    onChange={(e) => handleDateChange('from', e.target.value)}
                  />
                  <TextField
                    label="To Date"
                    sx={{ width: 150 }}
                    size="small"
                    type="date"
                    variant="filled"
                    InputLabelProps={{ shrink: true }}
                    value={sortDate.to}
                    onChange={(e) => handleDateChange('to', e.target.value)}
                  />
                </Stack>

                <Button
                  variant="outlined"
                  onClick={handleClearFilters}
                  sx={{ width: { xs: '100%', sm: '100%', md: 'auto' } }}
                >
                  Clear Filters
                </Button>
              </Stack>
            </Grid>
          </Stack>

          <Scrollbar>
            <TableContainer sx={{ minWidth: 800 }}>
              <Table size={table.dense ? 'small' : 'medium'}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={tableData?.length}
                  numSelected={table.selected.length}
                  onSort={table.onSort}
                />
                <TableBody>
                  {tableData?.map((row) => (
                    <StudentTableRow
                      key={row.id}
                      row={row}
                      page={table.page + 1}
                      rowsPerPage={table.rowsPerPage}
                      selected={table.selected.includes(row.id)}
                      onSelectRow={() => table.onSelectRow(row.id)}
                      //   onEditRow={() => handleEditRow(row)}
                      //   onDeleteRow={() => handleDeleteRow(row)}
                      loading={loading}
                      colSpan={TABLE_HEAD.length}
                    />
                  ))}
                </TableBody>
                <TableNoData notFound={!tableData.length} />
              </Table>
            </TableContainer>
          </Scrollbar>

          <TablePaginationCustom
            count={totalPage || 0}
            page={table.page}
            rowsPerPage={table.rowsPerPage}
            onPageChange={table.onChangePage}
            onRowsPerPageChange={table.onChangeRowsPerPage}
            dense={table.dense}
            onChangeDense={table.onChangeDense}
          />
        </Card>
      </Container>
    </>
  );
}

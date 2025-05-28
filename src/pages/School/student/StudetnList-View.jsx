import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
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
import { format } from 'date-fns';
import Scrollbar from 'src/components/scrollbar';
import { useBoolean } from 'src/hooks/use-boolean';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import { useSettingsContext } from 'src/components/settings';
import { getAllStudents } from 'src/server/api/school';
import { getAllSchoolDivision } from 'src/server/api/schoolDivision';
import { getAllSchoolClass } from 'src/server/api/schoolClass';
import { paths } from 'src/routes/routes/paths';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';
import StudentTableToolbar from 'src/sections/app/school/student/student-table-toolbar';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import ResourceCrudDialog from 'src/sections/Resource/ResourceCrud';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import CreateStudentModal from './CreateStudentModal';

export default function StudentSchoolView() {
  const dispatch = useDispatch();
  const settings = useSettingsContext();
  const table = useTable({ defaultOrderBy: 'createdAt' });

  const { loading, studentList, schoolDivision, schoolClassList } = useSelector((state) => ({
    loading: state.resource.loading,
    studentList: state.school.studentList,
    schoolDivision: state.schoolDivision.schoolDivisions,
    schoolClassList: state.schoolClass.schoolClasses,
  }));

  const identifier = 'student';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [openResourceDialog, setOpenResourceDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);
  const [resourceData, setResourceData] = useState({});
  const [searchText, setSearchText] = useState('');
  const [tableData, setTableData] = useState([]);
  const [pageResource, setPageResource] = useState(1);
  const [filterData, setFilterData] = useState({ class: '', division: '', createdAt: {} });
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedDivision, setSelectedDivision] = useState(null);
  const [sortDate, setSortDate] = useState({ from: '', to: '' });
  const [openCreateModal, setOpenCreateModal] = useState(false);

  console.log('sortDate', sortDate);

  const TABLE_HEAD = [
    { id: 'name', label: 'Name' },
    { id: 'email', label: 'Email' },
    { id: 'class', label: 'Class' },
    { id: 'division', label: 'Division' },
    { id: 'added', label: 'Added' },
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
    const credentials = {
      page: pageResource,
      search: searchText,
      state: {
        filter_data: {
          class: filterData.class,
          division: filterData.division,
        },
        date: sortDate,
      },
      limit: 18,
      dispatch,
    };
    dispatch(getAllStudents(credentials));
  }, [
    dispatch,
    searchText,
    storedRowsPerPage,
    pageResource,
    filterData.class,
    filterData.division,
    sortDate,
  ]);
  useEffect(() => {
    setTableData(studentList?.students || []);
  }, [studentList]);

  useEffect(() => {
    dispatch(getAllSchoolClass({ page: 1, search: '', dispatch }));
  }, [dispatch]);

  useEffect(() => {
    if (filterData.class) {
      dispatch(
        getAllSchoolDivision({ page: 1, search: '', schoolClass: filterData.class, dispatch })
      );
    }
  }, [dispatch, filterData.class]);

  const handleSearch = (value) => {
    setSearchText(value);
    setPageResource(1);
  };

  const handleAutocompleteChangeClass = (_, value) => {
    setSelectedClass(value);
    setFilterData((prev) => ({
      ...prev,
      class: value?.value || '',
      division: '',
    }));
    setSelectedDivision(null);
    setPageResource(1);
  };

  const handleAutocompleteChangeDivision = (_, value) => {
    setSelectedDivision(value);
    setFilterData((prev) => ({
      ...prev,
      division: value?.value || '',
    }));
    setPageResource(1);
  };

  const handleClearFilters = () => {
    setSearchText('');
    setSelectedClass(null);
    setSelectedDivision(null);
    setSortDate({ from: '', to: '' });
    setFilterData({ class: '', division: '', createdAt: {} });
    setPageResource(1);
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
    setPageResource(1);
  };

  const handleDeleteRow = (item) => {
    setResourceData(item);
    setOpenDeleteConfirmDialog(true);
  };

  const handleEditRow = (item) => {
    setOpenResourceDialog(true);
    setResourceData(item);
  };

  return (
    <>
      <MetaHelmet title="Student" />

      {openCreateModal && (
        <CreateStudentModal
          open={openCreateModal}
          onClose={() => setOpenCreateModal(false)}
          onSuccess={() => {
            setOpenCreateModal(false);
            dispatch(
              getAllStudents({
                page: pageResource,
                search: searchText,
                state: {
                  filter_data: {
                    class: filterData.class,
                    division: filterData.division,
                  },
                  date: sortDate,
                },
                limit: 18,
                dispatch,
              })
            );
          }}
        />
      )}

      <Container maxWidth="xl">
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <CustomBreadcrumbs
            heading="Students"
            links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Students' }]}
          />
          <Button variant="contained" onClick={() => setOpenCreateModal(true)}>
            New Student
          </Button>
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
                  {tableData.map((row) => (
                    <StudentTableToolbar
                      key={row.id}
                      row={row}
                      page={table.page + 1}
                      rowsPerPage={table.rowsPerPage}
                      selected={table.selected.includes(row.id)}
                      onSelectRow={() => table.onSelectRow(row.id)}
                      onEditRow={() => handleEditRow(row)}
                      onDeleteRow={() => handleDeleteRow(row)}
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
            count={Math.ceil((studentList?.total || 0) / 18)}
            page={pageResource}
            rowsPerPage={18}
            onPageChange={(event, newPage) => setPageResource(newPage)}
            dense={table.dense}
            onChangeDense={table.onChangeDense}
          />
        </Card>
      </Container>
    </>
  );
}

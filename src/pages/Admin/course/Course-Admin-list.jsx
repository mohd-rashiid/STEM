// import { useTheme } from '@emotion/react';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import ListIcon from '@mui/icons-material/List';
import IconButton from '@mui/material/IconButton';
import { alpha, useTheme } from '@mui/material/styles';
import TableContainer from '@mui/material/TableContainer';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import Label from 'src/components/label';
// import { useGetRoles } from 'src/hooks/useHandleSessions';

import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useNavigate } from 'react-router';

import { Tab, Tabs, Link, Paper, TableRow, TableCell, CircularProgress } from '@mui/material';

import { usePermission } from 'src/hooks/useHandlePermission';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllCoursesList } from 'src/server/api/courses';
import { getExcelDetails } from 'src/server/api/excelDownload';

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

import CourseTableRow from 'src/sections/course/course-table-row';
import CreateCourseDialog from 'src/sections/course/courseCreate';
import CourseTableToolbar from 'src/sections/course/course-table-toolbar';
import CourseFiltersResult from 'src/sections/course/course-filters-result';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function Course() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  // const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const confirm = useBoolean();
  const navigate = useNavigate();
  const { isDetailsReadAllowed, isCreateAllowed, isDeleteAllowed, isUpdateAllowed } =
    usePermission('COURSE');

  const [selectedClass, setSelectedClass] = useState('');
  const [selectedLabModel, setSelectedLabModel] = useState('');

  // const { role } = useGetRoles();
  const { loading, courseList, ExcelData } = useSelector((state) => ({
    loading: state.Course.loading,
    courseList: state.Course.course,
    ExcelData: state.excel.ExcelData,
  }));
  const theme = useTheme();

  const identifier = 'admin-course';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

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
  const [openCreateSchoolDialog, setOpenCreateSchoolDialog] = useState(false);
  const [openSchoolId, setOpenSchoolId] = useState({});
  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });

  const [sort, setSort] = useState('');
  const [selectCategory, setSelectCategory] = useState('');
  const [selectGrade, setSelectGrade] = useState('');
  const [paymentType, setPaymentType] = useState('');
  const [draft, setDraft] = useState('');

  console.log(selectCategory);

  const [tableData, setTableData] = useState([]);
  const totalPage = courseList?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'title', label: 'Title' },
    // { id: 'type', label: 'Course Type' },
    { id: 'platform', label: 'Platform' },
    { id: 'status', label: 'Status' },
    { id: 'action', label: 'Action' },
  ];

  if (sort === 'ACADEMY' || sort === '') {
    TABLE_HEAD.splice(2, 0, { id: 'base_price', label: 'Base Price' });
    TABLE_HEAD.splice(3, 0, { id: 'price', label: 'Price' });
  }

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      platform: sort,
      sort: draft,
      date: sortDate,
      search: searchText || '',
      limit: table.rowsPerPage,
      lab_model: selectedLabModel?.value,
      classID: selectedClass?.value,
      category: selectCategory?.value,
      grade: selectGrade?.value,
      course_type: paymentType,

      dispatch,
    };
    dispatch(getAllCoursesList(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    table.rowsPerPage,
    selectedClass?.value,
    selectedLabModel?.value,
    sortDate,
    sort,
    selectCategory?.value,
    selectGrade?.value,
    paymentType,
    draft,
  ]);

  useEffect(() => {
    setTableData(courseList?.courses);
  }, [courseList]);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  const TABS = [
    {
      value: '',
      label: 'All',
      color: 'success',
      count: courseList?.count?.allCount,
    },
    {
      value: 'ACADEMY',
      label: 'Academy',
      color: 'warning',
      count: courseList?.count?.academyCourseCount,
    },
    {
      value: 'SCHOOL',
      label: 'School',
      color: 'warning',
      count: courseList?.count?.schoolCourseCount,
    },
    // {
    //   value: 'product',
    //   label: 'Product',
    //   color: 'info',
    //   count: courseList?.count?.totalProductCount,
    // },

    {
      value: 'STEM_CENTER',
      label: 'Stem Center',
      color: 'error',
      count: courseList?.count?.centerCourseCount,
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
      setOpenSchoolId(row);
    }
    // setOpenCreateSchoolDialog(true);
    navigate(paths?.dashboard?.course_update(row?._id));
  };
  const handleFilters = (Type) => {
    switch (Type) {
      case 'Status':
        break;

      case 'Class':
        setSelectedClass();
        break;
      case 'Lab Model':
        setSelectedLabModel();
        break;
      case 'Search':
        setSearchText();
        break;
      case 'Reset':
        setSelectedClass();
        setSearchText();
        break;

      default:
        break;
    }
  };
  useEffect(() => {
    const credentials = {
      module_type: 'course',
      platform: sort,
      date: sortDate,
      search: searchText || '',
      partner: '',
      partner_type: '',
      lab_model: selectedLabModel?.value,
      status: '',
      type: '',
      country: '',
      school: '',
      classID: selectedClass?.value,
      dispatch,
    };
    dispatch(getExcelDetails(credentials));
  }, [dispatch, searchText, selectedLabModel?.value, selectedClass?.value, sortDate, sort]);

  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Title', key: 'title' },
    { label: 'Description', key: 'description' },
  ];

  const excelDownloadData = map(ExcelData?.courses, (item, key) => ({
    ...item,
    _id: key + 1,
    title: item?.title,
    description: item?.description,
  }));

  const setPage = () => {
    table.setPage(0);
  };

  console.log(selectCategory);
  console.log(selectGrade);

  return (
    <>
      <MetaHelmet title="Course" />

      {openCreateSchoolDialog && (
        <CreateCourseDialog
          isUpdate={openSchoolId}
          setOpenSchoolId={setOpenSchoolId}
          setOpen={setOpenCreateSchoolDialog}
          open={openCreateSchoolDialog}
        />
      )}

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Course"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Course',
            },
          ]}
          action={
            <Stack flexDirection="row" spacing={2}>
              <Stack direction="row" alignItems="start" justifyContent="flex-end">
                {ExcelData?.courses?.length > 0 && (
                  <Stack spacing={2} direction="row">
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
                        filename="Course-List.csv"
                        style={{
                          textDecoration: 'none',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <CloudDownloadIcon sx={{ marginRight: '5px' }} />
                        Download ({ExcelData.courses.length})
                      </CSVLink>
                    </Button>
                    <Link href={paths?.dashboard?.course_category}>
                      <Button
                        startIcon={<ListIcon />}
                        sx={{
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                          color: 'white',
                        }}
                      >
                        Category
                      </Button>
                    </Link>
                    <Link href={paths.dashboard.course_grade}>
                      <Button
                        startIcon={<Iconify icon="zondicons:badge" />}
                        sx={{
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                          color: 'white',
                        }}
                      >
                        Grade
                      </Button>
                    </Link>
                  </Stack>
                )}
              </Stack>
              <Link href={paths?.dashboard?.course_create}>
                {isCreateAllowed && (
                  <Button
                    // onClick={() => setOpenCreateSchoolDialog(true)}
                    variant="contained"
                    startIcon={<Iconify icon="mingcute:add-line" />}
                  >
                    New Course
                  </Button>
                )}
              </Link>
            </Stack>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card>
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
                  icon={
                    <Label
                      variant={((tab.value === '' || tab.value === sort) && 'filled') || 'soft'}
                      color={tab.color}
                    >
                      {tab.count}
                    </Label>
                  }
                />
              ))}
            </Tabs>
          </Stack>

          <CourseTableToolbar
            // filters={sort}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            setSelectedClass={setSelectedClass}
            isSearchAvailable
            dateFilter={{ state: sortDate, setState: setSortDate }}
            setSelectedLabModel={setSelectedLabModel}
            setPage={setPage}
            setSort={setSort}
            setSelectCategory={setSelectCategory}
            selectCategory={selectCategory}
            selectGrade={selectGrade}
            setSelectGrade={setSelectGrade}
            setPaymentType={setPaymentType}
            paymentType={paymentType}
            setDraft={setDraft}
            draft={draft}
          />
          {!table?.dense && (selectedClass?.label || searchText || selectedLabModel?.label) && (
            <CourseFiltersResult
              filters={[
                {
                  title: 'Class',
                  value: selectedClass?.label,
                },
                {
                  title: 'Lab Model',
                  value: selectedLabModel?.label,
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

            {/* {loading && (
              <Stack sx={{ alignItems: "center", justifyContent: "center", width: "100%", my: 3 }} >
                <CircularProgress size="20px" />
              </Stack>
            )} */}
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

                {loading && (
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
                )}

                <TableBody>
                  {(tableData || []).map((row, index) => (
                    <CourseTableRow
                      // setOpenCreateSchoolDialog={setOpenCreateSchoolDialog}
                      // setOpenSchoolId={setOpenSchoolId}
                      isDetailsReadAllowed={isDetailsReadAllowed}
                      isDeleteAllowed={isDeleteAllowed}
                      isUpdateAllowed={isUpdateAllowed}
                      index={index}
                      page={table.page + 1}
                      rowsPerPage={storedRowsPerPage || table.rowsPerPage || 10}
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
                      sort={sort}
                      setSort={setSort}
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

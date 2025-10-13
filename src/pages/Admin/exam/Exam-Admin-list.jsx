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
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
// import { useGetRoles } from 'src/hooks/useHandleSessions';

import { useTheme } from '@emotion/react';

import {
  Tab,
  Box,
  Tabs,
  Paper,
  alpha,
  TableRow,
  MenuItem,
  TableCell,
  CircularProgress,
} from '@mui/material';

import { usePermission } from 'src/hooks/useHandlePermission';

import { getAllExams } from 'src/server/api/exam';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSnackbar } from 'src/components/snackbar';
import { usePopover } from 'src/components/custom-popover';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import CustomPopover from 'src/components/custom-popover/custom-popover';
import {
  useTable,
  // emptyRows,
  TableNoData,
  // TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import ExamTableRow from 'src/sections/exam/exam-table-row';
import CreateExamDialog from 'src/sections/exam/examCreate';
import ExamTableToolbar from 'src/sections/exam/exam-table-toolbar';
import ExamFiltersResult from 'src/sections/exam/exam-filters-result';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function Exams() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const popover = usePopover();
  const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const confirm = useBoolean();
  const [type, setType] = useState('');
  const { isDetailsReadAllowed, isUpdateAllowed, isDeleteAllowed, isCreateAllowed } =
    usePermission('EXAM');

  const [typeLabel, setTypeLabel] = useState();
  const [sort, setSort] = useState('all');

  const [selectedSchool, setSelectedSchool] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  // const { role } = useGetRoles();
  const { loading, examList } = useSelector((state) => ({
    loading: state.exam.loading,
    examList: state.exam.exams,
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
  const [openCreateExamDialog, setOpenCreateExamDialog] = useState(false);
  const [openExamId, setOpenExamId] = useState({});
  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  // const [sort, setSort] = useState('school');

  const [tableData, setTableData] = useState([]);
  const totalPage = examList?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Date' },
    { id: 'title', label: 'Title' },
    { id: 'exam_type', label: 'Exam Type' },
    { id: 'is_active', label: 'Active' },
    { id: 'is_time_limited', label: 'Time Limited' },
    { id: 'duration', label: 'Duration' },
    { id: 'description', label: 'Description' },
    { id: '', label: '' },
  ];
  // if (role === 'super_admin') {
  //   TABLE_HEAD.push({ id: 'partner', label: 'Partner' }, { id: '' });
  // }

  const identifier = 'admin-exam';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      sort,
      date: sortDate,
      school: selectedSchool?.value,
      course: selectedCourse?.value,
      exam_type: type,
      dispatch,
    };
    dispatch(getAllExams(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    table.rowsPerPage,
    selectedSchool?.value,
    selectedCourse?.value,
    type,
    storedRowsPerPage,
    sort,
    sortDate,
  ]);

  useEffect(() => {
    setTableData(examList?.exams);
  }, [examList]);

  useEffect(() => {
    sessionStorage.setItem('page-exam', table.page + 1);
  }, [table.page]);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  const TABS = [
    {
      value: '',
      label: 'All',
      color: 'default',
      count: examList?.count?.allCount ?? 0,
    },
    {
      value: 'school',
      label: 'School',
      color: 'success',
      count: examList?.count?.schoolCount ?? 0,
    },
    {
      value: 'course',
      label: 'Course',
      color: 'warning',
      count: examList?.count?.courseCount ?? 0,
    },
    {
      value: 'common',
      label: 'Common',
      color: 'secondary',
      count: examList?.count?.commonCount ?? 0,
    },
  ];
  const TABSORT = [
    {
      value: 'all',
      label: 'All',
      color: 'default',
      count: examList?.count?.allCount ?? 0,
    },
    {
      value: 'active',
      label: 'Active',
      color: 'success',
      count: examList?.count?.activeCount ?? 0,
    },
    {
      value: 'inactive',
      label: 'Inactive',
      color: 'warning',
      count: examList?.count?.inactiveCount ?? 0,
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
      setOpenExamId(row);
    }
    setOpenCreateExamDialog(true);
  };
  const handleFilters = (Type) => {
    switch (Type) {
      case 'Status':
        break;

      case 'School':
        setSelectedSchool();
        break;
      case 'Course':
        setSelectedCourse();
        break;
      case 'Exam Type':
        setTypeLabel();
        break;
      case 'Search':
        setSearchText();
        break;
      case 'Reset':
        setSelectedSchool();
        setSelectedCourse();
        setTypeLabel();
        setSearchText();
        break;

      default:
        break;
    }
  };
  return (
    <>
      <MetaHelmet title="Exam" />

      {openCreateExamDialog && (
        <CreateExamDialog
          isUpdate={openExamId}
          setOpenExamId={setOpenExamId}
          setOpen={setOpenCreateExamDialog}
          open={openCreateExamDialog}
        />
      )}
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Exam"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Exam',
            },
          ]}
          action={
            <Stack>
              {isCreateAllowed && (
                <Button
                  onClick={() => setOpenCreateExamDialog(true)}
                  variant="contained"
                  startIcon={<Iconify icon="mingcute:add-line" />}
                >
                  New Exam
                </Button>
              )}
            </Stack>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card>
          <Stack display="flex" flexDirection="row">
            <Tabs
              md={6}
              value={sort}
              onChange={(e, newValue) => {
                setSort(newValue);
                setType('');
              }}
              sx={{
                px: 2.5,
                mb: 1,
                boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
              }}
            >
              {TABSORT?.map((tab) => (
                <Tab
                  key={tab.value}
                  value={tab.value}
                  label={tab.label}
                  iconPosition="end"
                  icon={<Label color={tab.color}>{tab.count}</Label>}
                />
              ))}
            </Tabs>
            <Stack alignItems="center" direction="row">
              <Button
                disableRipple
                color="inherit"
                variant="outlined"
                onClick={popover.onOpen}
                endIcon={
                  <Iconify
                    icon={
                      popover.open ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'
                    }
                  />
                }
                sx={{ fontWeight: 'fontWeightSemiBold' }}
              >
                Sort By Exam Type :
                <Box
                  component="span"
                  sx={{
                    ml: 1.5,
                    fontWeight: 'fontWeightBold',
                    textTransform: 'capitalize',
                  }}
                >
                  {type || 'All'}
                </Box>
              </Button>

              <CustomPopover open={popover.open} onClose={popover.onClose} sx={{ width: 140 }}>
                {TABS.map((option) => (
                  <MenuItem
                    key={option.value}
                    selected={option.value === type}
                    onClick={() => {
                      popover.onClose();
                      setType(option.value);
                    }}
                  >
                    {option.label}
                  </MenuItem>
                ))}
              </CustomPopover>
            </Stack>
            {/* <Tabs
              md={6}
              value={type}
              onChange={(e, newValue) => {setType(newValue);setSort(""); table.setPage(0)}}
              sx={{
                px: 2.5,
                mb: 1,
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
          </Stack>
          <ExamTableToolbar
            type={type}
            setType={setType}
            setTypeLabel={setTypeLabel}
            // filters={sort}
            dateFilter={{ state: sortDate, setState: setSortDate }}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            setSelectedSchool={setSelectedSchool}
            setSelectedCourse={setSelectedCourse}
            isSearchAvailable
          />
          {!table?.dense &&
            (selectedSchool?.label || selectedCourse?.label || typeLabel || searchText) && (
              <ExamFiltersResult
                filters={[
                  {
                    title: 'School',
                    value: selectedSchool?.label,
                  },
                  {
                    title: 'Exam Type',
                    value: typeLabel,
                  },
                  {
                    title: 'Course',
                    value: selectedCourse?.label,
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
                    <ExamTableRow
                      // setOpenCreateExamDialog={setOpenCreateExamDialog}
                      // setOpenExamId={setOpenExamId}
                      isDetailsReadAllowed={isDetailsReadAllowed}
                      isUpdateAllowed={isUpdateAllowed}
                      isDeleteAllowed={isDeleteAllowed}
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

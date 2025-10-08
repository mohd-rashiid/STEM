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
import { alpha, useTheme } from '@mui/material/styles';
import TableContainer from '@mui/material/TableContainer';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import Label from 'src/components/label';
// import { useGetRoles } from 'src/hooks/useHandleSessions';

import { Tab, Tabs, Paper, TableRow, TableCell, CircularProgress } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { changeMemberStatus } from 'src/server/api/member';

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

import LearningCenterTableRow from 'src/sections/learningCenter/learning-center-table-row';
import CreateLearningCenterDialog from 'src/sections/learningCenter/learningCenterCreate';
import LearningCenterTableToolbar from 'src/sections/learningCenter/learning-center-table-toolbar';
import LearningCenterFiltersResult from 'src/sections/learningCenter/learning-center-filters-result';
import { getAllLearningCenterList } from 'src/server/api/learningCenter';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function LearingCenter() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  // const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const confirm = useBoolean();

  const [selectedClass, setSelectedClass] = useState('');
  const [selectedLabModel, setSelectedLabModel] = useState('');

  // const { role } = useGetRoles();
  const { loading, learningCenterList } = useSelector((state) => ({
    loading: state.learningCenter.loading,
    learningCenterList: state.learningCenter.learningCenters,
  }));
  const theme = useTheme();

  const identifier = 'learning-center';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [openCreateLearningCenterDialog, setOpenCreateLearningCenterDialog] = useState(false);
  const [openLearningCenterId, setOpenLearningCenterId] = useState({});
  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });

  const [sort, setSort] = useState('all');

  const [tableData, setTableData] = useState([]);
  const totalPage = learningCenterList?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'name', label: 'Name' },
    { id: 'contact', label: 'Contact' },
    { id: 'email', label: 'Email' },
    { id: 'location', label: 'Location' },
    { id: 'category', label: 'Category' },

    // { id: 'status', label: 'Status' },
    { id: 'action', label: 'Action' },
  ];

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      sort,
      date: sortDate,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,

      dispatch,
    };
    dispatch(getAllLearningCenterList(credentials));
  }, [dispatch, searchText, table.page, table.rowsPerPage, sortDate, sort, storedRowsPerPage]);

  useEffect(() => {
    setTableData(learningCenterList?.learningCenters);
  }, [learningCenterList]);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  const TABS = [
    {
      value: 'all',
      label: 'All',
      color: 'default',
      count: learningCenterList?.counts?.allLearningCenterCount || 0,
    },
    {
      value: 'BASIC',
      label: 'Basic',
      color: 'warning',
      count: learningCenterList?.counts?.basicLearningCenterCount || 0,
    },

    {
      value: 'ADVANCED',
      label: 'Advanced',
      color: 'info',
      count: learningCenterList?.counts?.advancedLearningCenterCount || 0,
    },

    {
      value: 'PREMIUM',
      label: 'Premium',
      color: 'success',
      count: learningCenterList?.counts?.premiumLearningCenterCount || 0,
    },
  ];
  useEffect(() => {
    sessionStorage.setItem('page-learing-center', table.page + 1);
  }, [table.page]);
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
    console.log('row', row);
    if (row) {
      setOpenLearningCenterId(row);
    }
    setOpenCreateLearningCenterDialog(true);
    // navigate(paths?.dashboard?.course_update(row?._id));
  };
  const handleFilters = (Type) => {
    switch (Type) {
      case 'Status':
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

  const setPage = () => {
    table.setPage(0);
  };

  console.log(sort);
  const handleChangeStatus = (_id, value) => {
    console.log(_id);
    const credentials = {
      memberId: _id,
      dispatch,
      sort,
    };
    dispatch(changeMemberStatus(credentials));
  };
  return (
    <>
      <MetaHelmet title="Learning Centre" />

      {openCreateLearningCenterDialog && (
        <CreateLearningCenterDialog
          isUpdate={openLearningCenterId}
          setOpenLearningCenterId={setOpenLearningCenterId}
          setOpen={setOpenCreateLearningCenterDialog}
          open={openCreateLearningCenterDialog}
          sort
        />
      )}

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Learning Centre"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Learning Centre',
            },
          ]}
          action={
            <Stack flexDirection="row" spacing={2}>
              {/* <Link href={paths?.dashboard?.course_create}> */}
              <Button
                onClick={() => setOpenCreateLearningCenterDialog(true)}
                variant="contained"
                startIcon={<Iconify icon="mingcute:add-line" />}
              >
                Learning Centre
              </Button>
              {/* </Link> */}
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
                      variant={((tab.value === 'all' || tab.value === sort) && 'filled') || 'soft'}
                      color={tab.color}
                    >
                      {tab.count}
                    </Label>
                  }
                />
              ))}
            </Tabs>
          </Stack>

          <LearningCenterTableToolbar
            // filters={sort}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            setSelectedClass={setSelectedClass}
            isSearchAvailable
            dateFilter={{ state: sortDate, setState: setSortDate }}
            setSelectedLabModel={setSelectedLabModel}
            setPage={setPage}
            setSort={setSort}
          />
          {!table?.dense && (selectedClass?.label || searchText || selectedLabModel?.label) && (
            <LearningCenterFiltersResult
              filters={[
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
                    <LearningCenterTableRow
                      // setOpenCreateLearningCenterDialog={setOpenCreateLearningCenterDialog}
                      // setOpenLearningCenterId={setOpenLearningCenterId}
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
                      onChangeStatus={handleChangeStatus}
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

import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import { Card } from '@mui/material';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
// import { useGetRoles } from 'src/hooks/useHandleSessions';

import { isAfter } from 'src/utils/format-time';

import { getAllCourses } from 'src/server/api/courses';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSnackbar } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import CourseTableRow from 'src/sections/course/course-table-row';
import CourseTableToolbar from 'src/sections/course/course-table-toolbar';
import CourseTableFiltersResult from 'src/sections/course/course-table-filters-result';
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function CourseListView({ minimal }) {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();
  // const { role } = useGetRoles();

  // lab model
  const [selectedSchool, setSelectedSchool] = useState('');

  const { loading, courseList } = useSelector((state) => ({
    loading: state.Course.loading,
    courseList: state.Course.courses,
  }));

  // console.log(courseList);

  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });

  const [tableData, setTableData] = useState([]);

  // console.log(tableData);

  const totalPage = courseList?.total;
  const TABLE_HEAD = [
    { id: 'images', label: '' },
    { id: 'title', label: 'Sale Item Name' },
    // { id: 'description', label: 'Description' },
    // { id: 'updatedAt', label: 'Update' },
    { id: 'action', label: '' },
    { id: '', label: '' },
  ];
  // if (role === 'super_admin') {
  //   TABLE_HEAD.push({ id: 'partner', label: 'Partner' }, { id: '' });
  // }

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      limit: table.rowsPerPage,
      search: searchText || '',
      school: selectedSchool,
      dispatch,
    };
    dispatch(getAllCourses(credentials));
  }, [dispatch, selectedSchool, searchText, sortDate, table.page, table.rowsPerPage]);

  useEffect(() => {
    setTableData(courseList?.courses);
  }, [courseList?.courses]);

  // console.log(courseList);

  const dateError = isAfter(sortDate.from, sortDate.to);

  // console.log(dateError);

  const dataInPage = [];

  // const denseHeight = table.dense ? 56 : 56 + 20;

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
  // const handleCopy = () => {
  //   enqueueSnackbar('Link copied!', { variant: 'success' });
  // };
  const handleFilters = (type) => {
    switch (type) {
      case 'Search':
        setSearchText();
        break;

      case 'Reset':
        setSearchText();

        break;

      default:
        break;
    }
  };

  const handleShowFilter = () => {
    if (searchText) return true;
    return false;
  };
  return (
    <Card>
      {/* <Stack sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
        {!minimal ? (
          <Box lg={6}>
            <CustomBreadcrumbs
              // links={[
              //   {
              //     name: 'Dashboard',
              //     href: paths.dashboard.root,
              //   },

              //   {
              //     name: 'Course',
              //   },
              // ]}
              action="" // add create button here
              sx={{
                mb: { xs: 3, md: 5 },
              }}
            />
          </Box>
        ) : (
          <Box lg={6} />
        )}
        <Box lg={6} sx={{ pr: 3 }}>
          {' '}
          <CopyToClipboard
            text={`${paths.auth.course}?ref='12344`}
            onCopy={handleCopy}
            sx={{ width: '100%', mb: 2 }}
          >
            <Button
              variant="outlined"
              color="inherit"
              size="medium"
              endIcon={<Iconify icon="eva:arrow-ios-forward-fill" />}
            >
              Share All Courses
            </Button>
          </CopyToClipboard>
        </Box>
      </Stack> */}

      <CourseTableToolbar
        filters=""
        isSearchAvailable
        selectedSchool={selectedSchool}
        setSelectedSchool={setSelectedSchool}
        // saleStatus={saleStatus}
        // setSaleStatus={setSaleStatus}
        onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
        dateError={dateError}
        dateFilter={{ sate: sortDate, setSate: setSortDate }}
        // add other filters dropdown
      />
      {!table?.dense && handleShowFilter() && (
        <CourseTableFiltersResult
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

            <TableBody className="course-table" sx={{ minHeight: '500px' }}>
              {(tableData || []).map((row) => (
                <CourseTableRow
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
            /> */}

            <TableNoData title="Course" notFound={notFound} />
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
      />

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
    </Card>
  );
}

CourseListView.propTypes = {
  minimal: PropTypes.any,
};

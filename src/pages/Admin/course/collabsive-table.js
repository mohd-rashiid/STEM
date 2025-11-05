import PropTypes from 'prop-types';
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Table from '@mui/material/Table';
import Paper from '@mui/material/Paper';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import {
  Card,
  Stack,
  Button,
  // Divider,
  Tooltip,
  // MenuItem,
  TextField,
  TableContainer,
  InputAdornment,
  CircularProgress,
} from '@mui/material';

import { getAllBulkContents } from 'src/server/api/content';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
// import CustomPopover, { usePopover } from 'src/components/custom-popover';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import CreateContentDialog from 'src/sections/content/contentCreate';

import CollapsibleTableRow from './collabsable-Table-Row';
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export function CollapsibleTable({ CourseDetails }) {
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const dispatch = useDispatch();
  const params = useParams();
  const [tableData, setTableData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [openCreateContentDialog, setOpenCreateContentDialog] = useState(false);
  const [openContentId, setOpenContentId] = useState({});

  const { loading, contents, createdContent } = useSelector((state) => ({
    loading: state.content.loading,
    contents: state.content.contents,
    createdContent: state.content.createdContent,
  }));

  const totalPage = contents?.total;
  const identifier = 'admin-contents';
  const isAcademyCourse = CourseDetails?.is_academy_course;

  useEffect(() => {
    setTableData(contents?.contents);
  }, [contents]);

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      limit: table.rowsPerPage,
      courseId: params.id,
      search: searchQuery,
      dispatch,
    };
    dispatch(getAllBulkContents(credentials));
  }, [dispatch, table.page, table.rowsPerPage, params.id, searchQuery, openCreateContentDialog]);

  const handleSearch = (event) => {
    setSearchQuery(event.target.value); // Update state
  };

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'title', label: 'Title' },
    { id: 'subcontent', label: 'Sub Contents' },
    { id: 'platform', label: 'Platforms' },
    { id: 'subscription', label: 'Subscription' },
    { id: 'material', label: 'Materials' },
    { id: 'is_free', label: 'Status' },
    { id: 'action', label: 'Action' },
  ];

  // Add 'Sub Content' only if it's an Academy Course
  // if (isAcademyCourse) {
  //   TABLE_HEAD.splice(2, 0, { id: 'subcontent', label: 'Sub Content' });
  // }

  // Add 'Subscription' column only for non-Academy Courses
  // if (!isAcademyCourse) {
  //   const insertIndex = TABLE_HEAD.length - 1; // second last position
  //   TABLE_HEAD.splice(insertIndex, 0, { id: 'subscription', label: 'Subscription' });
  // }

  return (
    <Card sx={{ p: 3 }}>
      {/* Header Section */}
      {openCreateContentDialog && (
        <CreateContentDialog
          isUpdate={openContentId}
          setOpenContentId={setOpenContentId}
          setOpen={setOpenCreateContentDialog}
          open={openCreateContentDialog}
          isAcademyCourse={isAcademyCourse}
        />
      )}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6">Contents ({tableData?.length || 0})</Typography>
        <Button
          variant="contained"
          color="inherit"
          sx={{ width: '181px', height: '36px' }}
          onClick={() => setOpenCreateContentDialog(true)}
          startIcon={<Iconify icon="eva:plus-fill" />}
        >
          New Content
        </Button>
      </Stack>
      {/* Search Bar */}
      <TextField
        fullWidth
        onChange={handleSearch}
        placeholder="Search a Content"
        size="small"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          ),
        }}
        sx={{ maxWidth: 250, height: 40, mb: 2 }}
      />
      {/* Table Container */}
      <Card sx={{ border: '1px solid #DDE0E3' }}>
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
                  <IconButton color="primary">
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

              {loading && (
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                      <Paper sx={{ textAlign: 'center' }}>
                        <CircularProgress color="warning" />
                      </Paper>
                    </TableCell>
                  </TableRow>
                </TableBody>
              )}

              <TableBody>
                {(tableData || []).map((row, index) => (
                  <CollapsibleTableRow
                    createdContent={createdContent}
                    key={index}
                    row={row?.mainContent}
                    index={index}
                    page={table.page + 1}
                    rowsPerPage={table.rowsPerPage || 5}
                    subContents={row?.subContents}
                    setTableData={setTableData}
                    setOpenCreateContentDialog={setOpenCreateContentDialog}
                    setOpenContentId={setOpenContentId}
                    isAcademyCourse={isAcademyCourse}
                  />
                ))}
              </TableBody>

              <TableNoData title="Contents" notFound={!tableData?.length} />
            </Table>
          </Scrollbar>
        </TableContainer>
      </Card>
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
  );
}

CollapsibleTable.propTypes = {
  CourseDetails: PropTypes.any,
};

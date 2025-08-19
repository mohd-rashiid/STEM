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

import { useParams } from 'react-router';

import { Typography } from '@mui/material';

import { getAllBulkContents } from 'src/server/api/content';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSnackbar } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import {
  useTable,
  // emptyRows,
  TableNoData,
  // TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import ContentTableRow from 'src/sections/content/content-table-row';
import CreateContentDialog from 'src/sections/content/contentCreate';
import ContentTableToolbar from 'src/sections/content/content-table-toolbar';
import ContentFiltersResult from 'src/sections/content/content-filters-result';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function Content() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  // const theme = useTheme();
  const settings = useSettingsContext();
  const params = useParams();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();

  const [selectedSchool, setSelectedSchool] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  // const { role } = useGetRoles();
  const { loading, contents } = useSelector((state) => ({
    loading: state.content.loading,
    contents: state.content.contents,
  }));

  const identifier = 'admin-courseContent';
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
  const [openCreateContentDialog, setOpenCreateContentDialog] = useState(false);
  const [openContentId, setOpenContentId] = useState({});
  const [searchText, setSearchText] = useState();
  // const [sortDate, setSortDate] = useState({
  //   from: '',
  //   to: '',
  // });
  const [sort, setSort] = useState('school');
  console.log(setSort);
  const [tableData, setTableData] = useState([]);
  const totalPage = contents?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    // { id: 'createDate', label: 'Created at' },
    { id: 'title', label: 'Title' },

    { id: 'description', label: 'Description' },
    { id: 'is_free', label: 'Status' },
    { id: 'subcontent', label: 'Sub-Content' },
    // { id: 'material', label: 'Material' },
    { id: '', label: '' },
  ];
  // if (role === 'super_admin') {
  //   TABLE_HEAD.push({ id: 'partner', label: 'Partner' }, { id: '' });
  // }
  console.log(params.id);
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,

      courseId: params.id,
      school: selectedSchool?.value,
      course: selectedCourse?.value,
      dispatch,
    };
    dispatch(getAllBulkContents(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    table.rowsPerPage,
    params.id,
    selectedSchool?.value,
    selectedCourse?.value,
    storedRowsPerPage,
  ]);

  useEffect(() => {
    setTableData(contents?.contents);
  }, [contents]);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  // const TABS = [
  //   {
  //     value: 'school',
  //     label: 'School',
  //     color: 'info',
  //     count: contents?.response?.count?.totalSchoolCount,
  //   },
  //   {
  //     value: 'course',
  //     label: 'Course',
  //     color: 'success',
  //     count: contents?.response?.count?.totalCourseCount,
  //   },
  //   // {
  //   //   value: 'product',
  //   //   label: 'Product',
  //   //   color: 'info',
  //   //   count: contents?.response?.count?.totalProductCount,
  //   // },

  //   {
  //     value: 'other',
  //     label: 'Other',
  //     color: 'error',
  //     count: contents?.response?.count?.totalOtherCount,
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

  const handleViewRow = useCallback(
    (id) => {
      router.push(paths.dashboard.invoice.details(id));
    },
    [router]
  );
  const handleEditClick = (row) => {
    // const credentials = {
    //   contentId: row?._id,
    //   dispatch,
    // };
    // dispatch(getContentDetails(credentials));

    setOpenContentId(row);
    setOpenCreateContentDialog(true);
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
      case 'Search':
        setSearchText();
        break;
      case 'Reset':
        setSelectedSchool();
        setSelectedCourse();
        setSearchText();
        break;

      default:
        break;
    }
  };
  return (
    <>
      {openCreateContentDialog && (
        <CreateContentDialog
          isUpdate={openContentId}
          setOpenContentId={setOpenContentId}
          setOpen={setOpenCreateContentDialog}
          open={openCreateContentDialog}
        />
      )}
      <Container maxWidth={settings.themeStretch ? false : 'xl'} style={{ padding: '0px' }}>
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
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ margin: '1rem' }}
          >
            <Typography fontSize="20px" fontWeight={500} color="#212B36">
              Contents ({tableData?.length})
            </Typography>
            <Button
              sx={{ width: '200px' }}
              onClick={() => setOpenCreateContentDialog(true)}
              variant="contained"
              startIcon={<Iconify icon="mingcute:add-line" />}
            >
              New Content
            </Button>
          </Stack>
          <ContentTableToolbar
            filters={sort}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            setSelectedSchool={setSelectedSchool}
            setSelectedCourse={setSelectedCourse}
            isSearchAvailable
          />
          {!table?.dense && (selectedSchool?.label || searchText) && (
            <ContentFiltersResult
              filters={[
                {
                  title: 'School',
                  value: selectedSchool?.label,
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

                <TableBody>
                  {(tableData || []).map((row, index) => (
                    <ContentTableRow
                      // setOpenCreateContentDialog={setOpenCreateContentDialog}
                      // setOpenContentId={setOpenContentId}
                      index={index}
                      page={table.page + 1}
                      rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                      // handleEditClick={handleEditClick}
                      key={row.id}
                      row={row}
                      selected={table?.selected?.includes(row.id)}
                      onSelectRow={() => table.onSelectRow(row.id)}
                      onViewRow={() => handleViewRow(row.id)}
                      onEditRow={() => handleEditClick(row)}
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

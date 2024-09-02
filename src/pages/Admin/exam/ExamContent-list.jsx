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

import { getAllExamContents } from 'src/server/api/exam';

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

import ExamContentTableRow from 'src/sections/examContent/examContent-table-row';
import CreateExamContentDialog from 'src/sections/examContent/examContentCreate';
import ExamContentTableToolbar from 'src/sections/examContent/examContent-table-toolbar';
import ExamContentFiltersResult from 'src/sections/examContent/examContent-filters-result';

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

  // const { role } = useGetRoles();
  const { loading, examContents } = useSelector((state) => ({
    loading: state.exam.loading,

    examContents: state.exam.examContents,
  }));
  console.log(examContents);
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
  const [openExamContentId, setOpenExamContentId] = useState({});
  const [searchText, setSearchText] = useState();
  // const [sortDate, setSortDate] = useState({
  //   from: '',
  //   to: '',
  // });
  const [sort, setSort] = useState('school');
  console.log(setSort);
  const [tableData, setTableData] = useState([]);
  const totalPage = examContents?.total;
  const identifier = 'admin-examContent';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Date' },
    { id: 'question', label: 'Question' },

    { id: 'content_type', label: 'Content Type' },
    { id: 'answer', label: 'Answer' },
    { id: 'multi_options', label: 'Options' },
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

      exam: params.id,
      school: selectedSchool?.value,

      dispatch,
    };
    dispatch(getAllExamContents(credentials));
  }, [
    dispatch,
    searchText,
    storedRowsPerPage,
    table.page,
    table.rowsPerPage,
    params.id,
    selectedSchool?.value,
  ]);

  useEffect(() => {
    setTableData(examContents?.examContents);
  }, [examContents]);

  const dataInPage = [];

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  // const TABS = [
  //   {
  //     value: 'school',
  //     label: 'School',
  //     color: 'info',
  //     count: examContents?.response?.count?.totalSchoolCount,
  //   },
  //   {
  //     value: 'course',
  //     label: 'Course',
  //     color: 'success',
  //     count: examContents?.response?.count?.totalCourseCount,
  //   },
  //   // {
  //   //   value: 'product',
  //   //   label: 'Product',
  //   //   color: 'info',
  //   //   count: examContents?.response?.count?.totalProductCount,
  //   // },

  //   {
  //     value: 'other',
  //     label: 'Other',
  //     color: 'error',
  //     count: examContents?.response?.count?.totalOtherCount,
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
  const handleEditClick = (row) => {
    if (row) {
      setOpenExamContentId(row);
    }
    setOpenCreateContentDialog(true);
  };
  const handleFilters = (Type) => {
    switch (Type) {
      case 'Status':
        break;

      case 'School':
        setSelectedSchool();
        break;
      case 'Search':
        setSearchText();
        break;
      case 'Reset':
        setSelectedSchool();
        setSearchText();
        break;

      default:
        break;
    }
  };
  return (
    <>
      {openCreateContentDialog && (
        <CreateExamContentDialog
          isUpdate={openExamContentId}
          setOpenExamContentId={setOpenExamContentId}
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
          <Stack sx={{ alignItems: 'flex-end', margin: '1rem' }}>
            <Button
              sx={{ width: '200px' }}
              onClick={() => setOpenCreateContentDialog(true)}
              variant="contained"
              startIcon={<Iconify icon="mingcute:add-line" />}
            >
              New Exam Content
            </Button>
          </Stack>
          <ExamContentTableToolbar
            filters={sort}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            setSelectedSchool={setSelectedSchool}
            isSearchAvailable
          />
          {!table?.dense && (selectedSchool?.label || searchText) && (
            <ExamContentFiltersResult
              filters={[
                {
                  title: 'School',
                  value: selectedSchool?.label,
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
                    <ExamContentTableRow
                      // setOpenCreateContentDialog={setOpenCreateContentDialog}
                      // setOpenExamContentId={setOpenExamContentId}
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

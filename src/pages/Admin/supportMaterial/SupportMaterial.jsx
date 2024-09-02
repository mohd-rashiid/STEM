import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useTheme } from '@emotion/react';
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
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import { Paper, TableRow, TableCell, CircularProgress } from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetails } from 'src/server/api/excelDownload';
import { getAllSupportMaterial } from 'src/server/api/supportMaterial';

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

import SupportMaterialTableRow from 'src/sections/supportMaterial/supportMaterial-table-row';
import CreateSupportMaterialDialog from 'src/sections/supportMaterial/supportMaterialCreate';
import SupportMaterialTableToolbar from 'src/sections/supportMaterial/supportMaterial-table-toolbar';
import SupportMaterialFiltersResult from 'src/sections/supportMaterial/supportMaterial-filters-result';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function SupportMaterial() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();

  const [selectedLabModel, setSelectedLabModel] = useState('');

  const { role } = useGetRoles();
  const { loading, supportMaterialList, ExcelData } = useSelector((state) => ({
    loading: state.supportMaterial.loading,
    supportMaterialList: state.supportMaterial.supportMaterial,
    ExcelData: state.excel.ExcelData,
  }));
  console.log(role, theme);
  console.log(supportMaterialList);

  const identifier = 'admin-supportMaterial';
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
  const [openCreateSupportMaterialDialog, setOpenCreateSupportMaterialDialog] = useState(false);
  const [openSupportMaterialId, setOpenSupportMaterialId] = useState({});
  const [searchText, setSearchText] = useState();
  // const [sortDate, setSortDate] = useState({
  //   from: '',
  //   to: '',
  // });
  // const [sort, setSort] = useState('school');

  const [tableData, setTableData] = useState([]);
  const totalPage = supportMaterialList?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    // { id: 'createDate', label: 'Joined On' },

    { id: 'title', label: 'Title' },
    { id: 'lab_model', label: 'Lab Model' },
    { id: 'description', label: 'Description' },
    { id: 'material', label: 'Material' },
    { id: '' },
  ];

  // if (!userType === 'country_head') {
  //   TABLE_HEAD.push({ id: 'country', label: 'Country ' });
  // }
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      lab_model: selectedLabModel?.value,
      dispatch,
    };
    dispatch(getAllSupportMaterial(credentials));
  }, [
    dispatch,
    searchText,
    table.page,
    table.rowsPerPage,
    selectedLabModel?.value,
    storedRowsPerPage,
  ]);

  useEffect(() => {
    setTableData(supportMaterialList?.supportMaterials);
  }, [supportMaterialList]);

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
      setOpenSupportMaterialId(row);
    }
    setOpenCreateSupportMaterialDialog(true);
  };
  const handleFilters = (Type) => {
    switch (Type) {
      case 'Status':
        break;

      case 'Lab Model':
        setSelectedLabModel();
        break;

      case 'Reset':
        setSelectedLabModel();

        break;

      default:
        break;
    }
  };

  useEffect(() => {
    const credentials = {
      module_type: 'support_material',
      sort: '',
      date: '',
      search: searchText || '',
      partner: '',
      partner_type: '',
      lab_model: selectedLabModel?.value,
      status: '',
      type: '',
      country: '',
      school: '',
      dispatch,
    };
    dispatch(getExcelDetails(credentials));
  }, [dispatch, searchText, selectedLabModel?.value]);

  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Title', key: 'title' },
    { label: 'Description', key: 'description' },
    { label: 'Lab Model', key: 'lab_model' },
  ];

  const excelDownloadData = map(ExcelData?.supportMaterials, (item, key) => ({
    ...item,
    sl: key,
    title: item?.title,
    description: item?.description,
    lab_model: item?.lab_model?.title,
  }));

  return (
    <>
      <MetaHelmet title="School Material" />

      {openCreateSupportMaterialDialog && (
        <CreateSupportMaterialDialog
          isUpdate={openSupportMaterialId}
          setOpenSupportMaterialId={setOpenSupportMaterialId}
          setOpen={setOpenCreateSupportMaterialDialog}
          open={openCreateSupportMaterialDialog}
        />
      )}
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Support Material"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Support Material',
            },
          ]}
          action={
            <Stack spacing={2} alignItems="center" flexDirection="row">
              {ExcelData &&
                ExcelData?.supportMaterials &&
                ExcelData?.supportMaterials?.length > 0 && (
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
                      filename="Support Material-List.csv"
                      style={{
                        textDecoration: 'none',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                      {ExcelData?.supportMaterials.length})
                    </CSVLink>
                  </Button>
                )}
              <Button
                onClick={() => setOpenCreateSupportMaterialDialog(true)}
                variant="contained"
                startIcon={<Iconify icon="mingcute:add-line" />}
              >
                New Support Material
              </Button>
            </Stack>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card>
          {/* <Tabs
            value={type}
            onChange={(e, newValue) => setType(newValue)}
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
                  <Label   variant={((tab.value === 'all' || tab.value === sort) && 'filled') || 'soft'} color={tab.color}>
                    {tab.count}
                  </Label>
                }
              />
            ))}
          </Tabs> */}
          <Stack direction="row" alignItems="start" justifyContent="space-between" display="flex">
            <SupportMaterialTableToolbar
              onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
              isSearchAvailable
              setSelectedLabModel={setSelectedLabModel}
            />
          </Stack>
          {!table?.dense && selectedLabModel?.label && (
            <SupportMaterialFiltersResult
              filters={[
                {
                  title: 'Lab Model',
                  value: selectedLabModel?.label,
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
                    <SupportMaterialTableRow
                      // setOpenCreateSupportMaterialDialog={setOpenCreateSupportMaterialDialog}
                      // setOpenSupportMaterialId={setOpenSupportMaterialId}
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
            identifier={identifier}
            onRowsPerPageChange={table.onChangeRowsPerPage}
            dense={table.dense}
            onChangeDense={table.onChangeDense}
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

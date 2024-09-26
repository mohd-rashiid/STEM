import { map } from 'lodash';
import { CSVLink } from 'react-csv';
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

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { isAfter } from 'src/utils/format-time';

import { getAllSchool } from 'src/server/api/school';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetails } from 'src/server/api/excelDownload';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSnackbar } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import {
  useTable,
  emptyRows,
  TableNoData,
  TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import SchoolTableRow from 'src/sections/school/school-table-row';
import CreateSchoolDialog from 'src/sections/school/CreateSchoolDialog';
import SchoolTableToolbar from 'src/sections/school/school-table-toolbar';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function EarningListView() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  // const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();
  const { role } = useGetRoles();
  const [selectedPartner, setSelectedPartner] = useState('');

  const { loading, schoolList, ExcelData } = useSelector((state) => ({
    loading: state.earning.loading,
    earningList: state.earning.earning,
    ExcelData: state.excel.ExcelData,

    schoolList: state.school.school,
  }));
  const identifier = 'school';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  // console.log(schoolList);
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

  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  const [sort] = useState('all');
  // lab model
  const [selectedLabModel, setSelectedLabModel] = useState('');
  const [selectedCountry, setSelectedCountry] = useState();
  const [selectedState, setSelectedState] = useState();
  const [selectedDistrict, setSelectedDistrict] = useState();

  const [tableData, setTableData] = useState([]);
  const totalPage = schoolList?.total;
  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Date' },
    { id: 'name', label: 'Name ' },
    { id: 'phone', label: 'Phone ' },
    { id: 'email', label: 'Email' },
    { id: 'lab_model', label: 'Lab Model', align: 'center' },
  ];
  if (role === 'super_admin') {
    TABLE_HEAD.push({ id: 'partner', label: 'Partner' }, { id: '' });
  }
  console.log(table);
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      partner: selectedPartner?.value,
      lab_model: selectedLabModel,
      countryId: selectedCountry?.value || '',
      stateId: selectedState?.value || '',
      districtId: selectedDistrict?.value || '',
      // sale_status: sort,
      // date: sortDate,
      // sort,
      dispatch,
    };
    dispatch(getAllSchool(credentials));
  }, [
    dispatch,
    selectedLabModel,
    selectedCountry,
    selectedDistrict,
    selectedState,
    searchText,
    sort,
    sortDate,
    table.page,
    table.rowsPerPage,
    storedRowsPerPage,
    selectedPartner?.value,
  ]);

  useEffect(() => {
    setTableData(schoolList?.schools);
  }, [schoolList]);

  const dateError = isAfter(sortDate.from, sortDate.to);

  console.log(dateError);

  const dataInPage = [];

  const denseHeight = table.dense ? 56 : 56 + 20;

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  // const TABS = [
  //   { value: 'all', label: 'All', color: 'default', count: 0 },
  //   {
  //     value: 'pending',
  //     label: 'Pending',
  //     color: 'info',
  //     count: 0,
  //   },
  //   {
  //     value: 'approved',
  //     label: 'Approved',
  //     color: 'success',
  //     count: 0,
  //   },
  //   // {
  //   //   value: 'rejected',
  //   //   label: 'Rejected',
  //   //   color: 'error',
  //   //   count: 0,
  //   // },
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
  useEffect(() => {
    const credentials = {
      module_type: 'school',
      sort,
      date: sortDate,
      search: searchText || '',
      partner: selectedPartner?.value,
      partner_type: '',
      lab_model: selectedLabModel,
      status: '',
      type: '',
      country: '',
      dispatch,
    };
    dispatch(getExcelDetails(credentials));
  }, [dispatch, searchText, selectedLabModel, selectedPartner?.value, sort, sortDate]);

  const headers = [
    { label: 'sl', key: 'sl' },

    { label: 'Name', key: 'name' },
    { label: 'Partner Code', key: 'partner_code' },
    { label: 'Phone', key: 'phone' },
    { label: 'Email', key: 'email' },
    { label: 'Lab Model', key: 'lab_model' },
    { label: 'Partner', key: 'partner' },
  ];

  const excelDownloadData = map(ExcelData?.schools, (item, key) => ({
    ...item,
    sl: key,
    name: item.name,
    partner_code: item?.partner_code,
    phone: item.phone,
    email: item.email,
    lab_model: item?.lab_model?.title,
    partner: item?.partner?.name,
  }));
  return (
    <>
      <MetaHelmet title="School" />

      {openCreateSchoolDialog && (
        <CreateSchoolDialog setOpen={setOpenCreateSchoolDialog} open={openCreateSchoolDialog} />
      )}
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Schools"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'School',
            },
          ]}
          action={
            <Stack flexDirection="row" spacing={2} alignItems="center">
              {ExcelData && ExcelData?.schools && ExcelData?.schools?.length > 0 && (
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
                    filename="School-List.csv"
                    style={{
                      textDecoration: 'none',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                    {ExcelData?.schools.length})
                  </CSVLink>
                </Button>
              )}
              <Button
                onClick={() => setOpenCreateSchoolDialog(true)}
                variant="contained"
                startIcon={<Iconify icon="mingcute:add-line" />}
              >
                New School
              </Button>
            </Stack>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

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
          </Tabs> */}

          <SchoolTableToolbar
            filters={sort}
            isSearchAvailable
            selectedLabModel={selectedLabModel}
            setSelectedLabModel={setSelectedLabModel}
            setSelectedPartner={setSelectedPartner}
            setSelectedCountry={setSelectedCountry}
            setSelectedState={setSelectedState}
            setSelectedDistrict={setSelectedDistrict}
            selectedCountry={selectedCountry}
            selectedState={selectedState}
            // saleStatus={saleStatus}
            // setSaleStatus={setSaleStatus}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            dateError={dateError}
            dateFilter={{ sate: sortDate, setSate: setSortDate }}
            // add other filters dropdown
          />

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
                    <SchoolTableRow
                      key={row.id}
                      row={row}
                      index={index}
                      page={table.page + 1}
                      rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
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
                <TableEmptyRows
                  height={denseHeight}
                  emptyRows={emptyRows(table.page, table.rowsPerPage, tableData?.length)}
                />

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

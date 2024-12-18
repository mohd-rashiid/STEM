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
import { CircularProgress } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllSchoolV3 } from 'src/server/api/school';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetailsV3 } from 'src/server/api/excelDownload';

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
import PartnerFilterToolbar from 'src/sections/admin/partner/parner-filter-Toolbar';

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

  const { loading, schoolList, ExcelData, excelLoading } = useSelector((state) => ({
    loading: state.school.loading,
    excelLoading: state.excel.loading,
    ExcelData: state.excel.ExcelData,
    schoolList: state.school.schoolV3,
  }));
  const identifier = 'school';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  const [openCreateSchoolDialog, setOpenCreateSchoolDialog] = useState(false);

  const [searchText, setSearchText] = useState();
  // lab model
  const [selectedLabModel, setSelectedLabModel] = useState('');
  const [selectedCountry, setSelectedCountry] = useState();
  const [selectedState, setSelectedState] = useState();
  const [selectedDistrict, setSelectedDistrict] = useState();

  const [partnerSerach, setPartnerSearchText] = useState();
  const [type, setType] = useState();
  const [partnerType, setPartnerType] = useState();
  const [parnterCountry, setPartnerCountry] = useState();
  const [partnerState, setPartnerState] = useState();
  const [partnerDistrict, setPartnerDistrict] = useState();
  const [partnerTaluk, setPartnerTaluk] = useState();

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
  const filterValue = {
    partnerSerach,
    type,
    partnerType,
    parnterCountry,
    partnerState,
    partnerDistrict,
    partnerTaluk,
  };

  useEffect(() => {
    const partnerFilterValue = {
      partnerFilterValue: {
        search: partnerSerach,
        partnerType,
        type,
        country: parnterCountry,
        state: partnerState,
        district: partnerDistrict,
        taluk: partnerTaluk,
      },
    };

    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      partner: selectedPartner?.value,
      lab_model: selectedLabModel?.value,
      countryId: selectedCountry?.value || '',
      stateId: selectedState?.value || '',
      districtId: selectedDistrict?.value || '',
      state: partnerFilterValue || {},
      dispatch,
    };
    dispatch(getAllSchoolV3(credentials));
  }, [
    dispatch,
    parnterCountry,
    partnerDistrict,
    partnerSerach,
    partnerState,
    partnerTaluk,
    partnerType,
    searchText,
    selectedCountry?.value,
    selectedDistrict?.value,
    selectedLabModel?.value,
    selectedPartner?.value,
    selectedState?.value,
    storedRowsPerPage,
    table.page,
    table.rowsPerPage,
    type,
  ]);

  useEffect(() => {
    setTableData(schoolList?.schools);
  }, [schoolList]);

  const dataInPage = [];

  const denseHeight = table.dense ? 56 : 56 + 20;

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
  useEffect(() => {
    const partnerFilterValue = {
      partnerFilterValue: {
        search: partnerSerach,
        partnerType,
        type,
        country: parnterCountry,
        state: partnerState,
        district: partnerDistrict,
        taluk: partnerTaluk,
      },
    };
    const credentials = {
      module_type: 'school',
      search: searchText || '',
      partner: selectedPartner?.value,
      lab_model: selectedLabModel?.value,
      country: selectedCountry?.value,
      stateId: selectedState?.value || '',
      districtId: selectedDistrict?.value || '',
      state: partnerFilterValue || {},
      dispatch,
    };
    dispatch(getExcelDetailsV3(credentials));
  }, [
    dispatch,
    parnterCountry,
    partnerDistrict,
    partnerSerach,
    partnerState,
    partnerTaluk,
    partnerType,
    searchText,
    selectedCountry?.value,
    selectedDistrict?.value,
    selectedLabModel?.value,
    selectedPartner?.value,
    selectedState?.value,
    type,
  ]);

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
                    {excelLoading ? (
                      <CircularProgress color="inherit" size={10} />
                    ) : (
                      ExcelData?.schools.length
                    )}
                    )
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
          <PartnerFilterToolbar
            filterValue={filterValue}
            setPartnerSearchText={setPartnerSearchText}
            setType={setType}
            setPartnerType={setPartnerType}
            setPartnerCountry={setPartnerCountry}
            setPartnerState={setPartnerState}
            setPartnerDistrict={setPartnerDistrict}
            setPartnerTaluk={setPartnerTaluk}
          />
          <SchoolTableToolbar
            isSearchAvailable
            selectedLabModel={selectedLabModel}
            setSelectedLabModel={setSelectedLabModel}
            setSelectedPartner={setSelectedPartner}
            setSelectedCountry={setSelectedCountry}
            setSelectedState={setSelectedState}
            setSelectedDistrict={setSelectedDistrict}
            selectedCountry={selectedCountry}
            selectedState={selectedState}
            selectedPartner={selectedPartner}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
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

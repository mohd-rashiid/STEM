import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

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

import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllSchoolV3 } from 'src/server/api/school';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetailsV3 } from 'src/server/api/excelDownload';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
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

import { usePermission } from 'src/hooks/useHandlePermission';

import SchoolTableRow from 'src/sections/school/school-table-row';
import CreateSchoolDialog from 'src/sections/school/CreateSchoolDialog';
import SchoolTableToolbar from 'src/sections/school/school-table-toolbar';
import PartnerFilterToolbar from 'src/sections/admin/partner/parner-filter-Toolbar';

// ----------------------------------------------------------------------

export default function EarningListView() {
  const dispatch = useDispatch();
  const settings = useSettingsContext();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const confirm = useBoolean();
  const { isDetailsReadAllowed, isDeleteAllowed, isCreateAllowed } = usePermission('SCHOOL');

  const { role } = useGetRoles();

  const { loading, schoolList, ExcelData, excelLoading } = useSelector((state) => ({
    loading: state.school.loading,
    excelLoading: state.excel.loading,
    ExcelData: state.excel.ExcelData,
    schoolList: state.school.schoolV3,
  }));
  const identifier = 'school';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  const [openCreateSchoolDialog, setOpenCreateSchoolDialog] = useState(false);

  const [searchText, setSearchText] = useState('');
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
   if ((role === 'super_admin'|| role === 'member')) {
    TABLE_HEAD.push({ id: 'partner', label: 'Partner' }, { id: '' });
  }

  useEffect(() => {
    const partnerFilterValue = {
      partnerFilterValue: {
        search: partnerSerach,
        partnerType: partnerType?.value,
        type,
        country: parnterCountry?.value,
        state: partnerState?.value,
        district: partnerDistrict?.value,
        taluk: partnerTaluk?.value,
      },
    };
    const credentials = {
      page: table.page + 1,
      search: searchText,
      limit: storedRowsPerPage || table.rowsPerPage,
      lab_model: selectedLabModel?.value,
      countryId: selectedCountry?.value,
      stateId: selectedState?.value,
      districtId: selectedDistrict?.value,
      state: partnerFilterValue || {},
      dispatch,
    };
    dispatch(getAllSchoolV3(credentials));
  }, [
    dispatch,
    parnterCountry?.value,
    partnerDistrict?.value,
    partnerSerach,
    partnerState?.value,
    partnerTaluk?.value,
    partnerType?.value,
    searchText,
    selectedCountry?.value,
    selectedDistrict?.value,
    selectedLabModel?.value,
    selectedState?.value,
    storedRowsPerPage,
    table.page,
    table.rowsPerPage,
    type,
  ]);

  useEffect(() => {
    setTableData(schoolList?.schools);
  }, [schoolList]);

  const denseHeight = table.dense ? 56 : 56 + 20;

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  useEffect(() => {
    const partnerFilterValue = {
      partnerFilterValue: {
        search: partnerSerach,
        partnerType: partnerType?.value,
        type,
        country: parnterCountry?.value,
        state: partnerState?.value,
        district: partnerDistrict?.value,
        taluk: partnerTaluk?.value,
      },
    };
    const credentials = {
      module_type: 'school',
      search: searchText || '',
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
    parnterCountry?.value,
    partnerDistrict?.value,
    partnerSerach,
    partnerState?.value,
    partnerTaluk?.value,
    partnerType?.value,
    searchText,
    selectedCountry?.value,
    selectedDistrict?.value,
    selectedLabModel?.value,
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

  const handleSetPage = () => {
    table.setPage(0);
  };

  const handleSearchSchool = (value) => {
    setSearchText(value);
    handleSetPage();
  };

  const schoolFilters = {
    setSelectedLabModel,
    setSelectedCountry,
    setSelectedState,
    setSelectedDistrict,
    selectedCountry,
    selectedState,
    handleSearchSchool,
    handleSetPage,
  };

  const partnerFilters = {
    setPartnerSearchText,
    setType,
    setPartnerType,
    setPartnerCountry,
    setPartnerState,
    setPartnerDistrict,
    setPartnerTaluk,
    type,
    parnterCountry,
    partnerState,
    partnerDistrict,
    handleSetPage,
  };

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
              {isCreateAllowed && (
                <Button
                  onClick={() => setOpenCreateSchoolDialog(true)}
                  variant="contained"
                  startIcon={<Iconify icon="mingcute:add-line" />}
                >
                  New School
                </Button>
              )}
            </Stack>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card>
          <PartnerFilterToolbar partnerFilters={partnerFilters} />
          <SchoolTableToolbar schoolFilters={schoolFilters} />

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
                {loading ? (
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
                ) : (
                  <TableBody>
                    {(tableData || []).map((row, index) => (
                      <SchoolTableRow
                        key={row.id}
                        row={row}
                        index={index}
                        page={table.page + 1}
                        rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                        selected={table?.selected?.includes(row.id)}
                        loading={loading}
                        colSpan={TABLE_HEAD?.length}
                        isDetailsReadAllowed={isDetailsReadAllowed}
                        isDeleteAllowed={isDeleteAllowed}
                      />
                    ))}
                  </TableBody>
                )}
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
    </>
  );
}

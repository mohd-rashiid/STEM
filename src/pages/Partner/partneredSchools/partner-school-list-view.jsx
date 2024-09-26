import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Tab, Tabs } from '@mui/material';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import { alpha, useTheme } from '@mui/material/styles';
import TableContainer from '@mui/material/TableContainer';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { isAfter } from 'src/utils/format-time';

import { getExcelDetails } from 'src/server/api/excelDownload';
import { getAllPartnerSchool, getAllSubPartnerSchool } from 'src/server/api/partner';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSnackbar } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import {
  useTable,
  emptyRows,
  // emptyRows,
  TableNoData,
  TableEmptyRows,
  // TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import CreateSchoolDialog from 'src/sections/school/CreateSchoolDialog';
import PartnerSchoolTableRow from 'src/sections/partnerSchool/partnerSchool-table-row';
import PartnerSchoolTableToolbar from 'src/sections/partnerSchool/partnerSchool-table-toolbar';
import PartnerSchoolSingleViewDialog from 'src/sections/partnerSchool/partner-school-single-view';
import PartnerTableFiltersResult from 'src/sections/partnerSchool/partner-school-table-filters-result';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function PartneredSchools() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const settings = useSettingsContext();
  const router = useRouter();
  const theme = useTheme();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();

  const { loading, partnerSchool, subPartnerList, ExcelData, partnerProfile } = useSelector(
    (state) => ({
      loading: state.partner.loading,
      partnerSchool: state.partner.partnerSchool,
      subPartnerList: state.partner.subPartnerSchool,
      ExcelData: state.excel.ExcelData,
      partnerProfile: state.partner.profile?.findPartner,
    })
  );

  // console.log('partner-schools', partnerSchool);
  // console.log('subpartner schools', subPartnerList);

  // console.log('subpartner schools',partnerSchool);
  console.log('partner type', partnerProfile.type);

  console.log(loading);
  const [openCreateSchoolDialog, setOpenCreateSchoolDialog] = useState(false);
  const identifier = 'partnerSchool';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });

  const [partnerSchoolSingleViewDialog, setPartnerSchoolSingleViewDialog] = useState(false);
  const [partnerSchoolId, setPartnerSchoolId] = useState({});
  const [sortTab, setSortTab] = useState('direct');

  // lab model
  const [selectedLabModel, setSelectedLabModel] = useState('');

  const [tableData, setTableData] = useState([]);
  const totalPage = partnerSchool?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'date', label: 'Date' },
    { id: 'name', label: 'Name' },
    { id: 'contact', label: 'Contact' },
    { id: 'labmodel', label: 'Lab Model' },
  ];
  if (sortTab === 'subpartner') {
    TABLE_HEAD.push({ id: 'partner', label: 'Partner' });
  }
  TABLE_HEAD.push({ id: '', label: '' });

  const handleEditClick = (row) => {
    // console.log(row);
    if (row) {
      setPartnerSchoolId(row);
    }
    setPartnerSchoolSingleViewDialog(true);
  };
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      date: sortDate,
      limit: storedRowsPerPage || table.rowsPerPage,
      partner: '',
      lab_model: selectedLabModel?.value,
      dispatch,
    };
    if (sortTab === 'direct') {
      dispatch(getAllPartnerSchool(credentials));
    } else {
      dispatch(getAllSubPartnerSchool(credentials));
    }
  }, [
    dispatch,
    searchText,
    sortDate,
    selectedLabModel,
    table.page,
    table.rowsPerPage,
    storedRowsPerPage,
    sortTab,
    partnerProfile?.type,
  ]);

  useEffect(() => {
    if (sortTab === 'direct') {
      setTableData(partnerSchool?.schools || []);
    } else {
      setTableData(subPartnerList?.subPartnerschools || []);
    }
  }, [partnerSchool, subPartnerList, sortTab, partnerProfile?.type]);

  // console.log('table datas',tableData);

  const dateError = isAfter(sortDate.from, sortDate.to);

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

  const handleFilters = (type) => {
    switch (type) {
      case 'Date':
        setSortDate({
          from: '',
          to: '',
        });
        break;
      case 'Search':
        setSearchText();
        break;
      case 'LabModel':
        setSelectedLabModel();
        break;
      case 'Reset':
        setSelectedLabModel();
        setSearchText();
        setSortDate({
          from: '',
          to: '',
        });

        break;

      default:
        break;
    }
  };

  const handleShowFilter = () => {
    if (selectedLabModel?.label) return true;
    if (sortDate?.from && sortDate?.to) return true;
    if (searchText) return true;
    return false;
  };
  useEffect(() => {
    if (partnerProfile?.type !== 'affiliate') {
      const credentials = {
        module_type: 'school',
        sort: '',
        date: sortDate,
        search: searchText || '',
        partner: '',
        partner_type: '',
        lab_model: selectedLabModel?.value,
        status: '',
        type: '',
        dispatch,
      };
      dispatch(getExcelDetails(credentials));
    }
  }, [dispatch, partnerProfile?.type, searchText, selectedLabModel?.value, sortDate]);

  const headers = [
    { label: 'sl', key: 'sl' },

    { label: 'Name', key: 'name' },
    { label: 'partner Code', key: 'partner_code' },
    { label: 'Phone', key: 'phone' },
    { label: 'Email', key: 'email' },
    { label: 'Lab Model', key: 'lab_model' },
  ];

  const excelDownloadData = map(ExcelData?.schools, (item, key) => ({
    ...item,
    sl: key,
    name: item.name,
    partner_code: item?.partner_code,
    phone: item.phone,
    email: item.email,
    lab_model: item?.lab_model?.title,
  }));

  const TABS = [];

  if (partnerProfile?.type !== 'affiliate') {
    TABS.push(
      {
        value: 'direct',
        label: 'Direct',
      },
      {
        value: 'subpartner',
        label: 'Subpartner',
      }
    );
  }

  return (
    <>
      {openCreateSchoolDialog && (
        <CreateSchoolDialog setOpen={setOpenCreateSchoolDialog} open={openCreateSchoolDialog} />
      )}
      {partnerSchoolSingleViewDialog && (
        <PartnerSchoolSingleViewDialog
          isUpdate={partnerSchoolId}
          setPartnerSchoolId={setPartnerSchoolId}
          setOpen={setPartnerSchoolSingleViewDialog}
          open={partnerSchoolSingleViewDialog}
        />
      )}
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Partnered Schools"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: ' Partnered Schools',
            },
          ]}
          // action={
          //   <Button
          //     onClick={() => setOpenCreateSchoolDialog(true)}
          //     variant="contained"
          //     startIcon={<Iconify icon="mingcute:add-line" />}
          //   >
          //     New School
          //   </Button>
          // }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card>
          {partnerProfile?.type !== 'affiliate' && (
            <Tabs
              value={sortTab}
              onChange={(e, newValue) => setSortTab(newValue)}
              sx={{
                px: 2.5,
                boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
              }}
            >
              {TABS?.map((tab) => (
                <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
              ))}
            </Tabs>
          )}

          <Stack padding="5px" flexDirection="row" justifyContent="flex-end" alignItems="center">
            {partnerProfile?.type !== 'affiliate' &&
              ExcelData &&
              ExcelData?.schools &&
              ExcelData?.schools?.length > 0 && (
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
                    filename="School List.csv"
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
          </Stack>
          <PartnerSchoolTableToolbar
            filters={sortTab}
            isSearchAvailable
            setSelectedLabModel={setSelectedLabModel}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            dateError={dateError}
            dateFilter={{ sate: sortDate, setSate: setSortDate }}
          />

          {!table?.dense && handleShowFilter() && (
            <PartnerTableFiltersResult
              filters={[
                {
                  title: 'LabModel',
                  value: selectedLabModel?.label,
                },
                {
                  title: 'Date',
                  value: sortDate,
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
                    <PartnerSchoolTableRow
                      tabValue={sortTab}
                      page={table.page + 1}
                      rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                      index={index}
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
                <TableEmptyRows
                  height="500px"
                  emptyRows={emptyRows(table.page, table.rowsPerPage, tableData?.length)}
                />

                <TableNoData notFound={notFound} />
              </Table>
            </Scrollbar>
          </TableContainer>

          <TablePaginationCustom
            count={totalPage || 0}
            page={table.page}
            rowsPerPage={storedRowsPerPage || table.rowsPerPage}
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

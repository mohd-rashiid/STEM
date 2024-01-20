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
import { Tab, Tabs, alpha } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';
import Label from 'src/components/label';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllPartnerCommission } from 'src/server/api/partnerCommission';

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

import PartnerCommissionTableRow from 'src/sections/partnerCommission/partnerCommissiom-table-row';
import CreatePartnerCommissionDialog from 'src/sections/partnerCommission/PartnerCommissionCreate';
import PartnerCommissionTableToolbar from 'src/sections/partnerCommission/partnerCommission-table-toolbar';
import PartnerCommissionTableFiltersResult from 'src/sections/partnerCommission/partnerCommission-table-filters-result';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function PartneredCommission() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();
  const [selectedPartnerType, setSelectedPartnerType] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');

  const { role } = useGetRoles();
  const { loading, partnerCommissionList } = useSelector((state) => ({
    loading: state.enquiry.loading,
    partnerCommissionList: state.partnerCommission.partnerCommission,
  }));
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
  const [openCreatePartnerCommissionDialog, setOpenCreatePartnerCommissionDialog] = useState(false);
  const [openCountryId, setOpenCountryId] = useState({});
  const [searchText, setSearchText] = useState();
  // const [sortDate, setSortDate] = useState({
  //   from: '',
  //   to: '',
  // });
  const [type] = useState('');
  const [sort, setSort] = useState('all');

  const [tableData, setTableData] = useState([]);
  const totalPage = partnerCommissionList?.response?.total;
  console.log(totalPage);
  const TABLE_HEAD = [
    { id: '', label: 'Index' },
    { id: 'createDate', label: 'Create' },
    { id: 'country', label: 'Country ' },
    { id: 'partner_type', label: 'Partner Type ' },
    { id: 'direct_commission', label: 'Direct Commission' },
    { id: 'type', label: 'Type ' },
  ];
  if (role === 'super_admin') {
    TABLE_HEAD.push({ id: 'partner', label: 'Partner' }, { id: '' });
  }
  if (role === 'partner') {
    TABLE_HEAD.push({ id: '' });
  }
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      sort,
      limit: table.rowsPerPage,
      partnerType: selectedPartnerType?.value,
      country: selectedCountry?.value,
      // partner: '',
      // lab_model: selectedLabModel,
      // lab_model: selectedLabModel,
      // sale_status: sort,
      type,
      dispatch,
    };
    dispatch(getAllPartnerCommission(credentials));
  }, [
    dispatch,
    sort,
    searchText,
    type,
    table.page,
    table.rowsPerPage,
    selectedPartnerType?.value,
    selectedCountry?.value,
  ]);

  useEffect(() => {
    setTableData(partnerCommissionList?.response?.partnerCommissions);
  }, [partnerCommissionList]);

  // const dateError = isAfter(sortDate.from, sortDate.to);

  const dataInPage = [];

  // const denseHeight = table.dense ? 56 : 56 + 20;

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  const TABS = [
    {
      value: 'all',
      label: 'All',
      color: 'default',
      count: partnerCommissionList?.total,
    },

    {
      value: 'school',
      label: 'School',
      color: 'info',
      count: partnerCommissionList?.response?.count?.totalSchoolCount,
    },
    {
      value: 'course',
      label: 'Course',
      color: 'success',
      count: partnerCommissionList?.response?.count?.totalCourseCount,
    },
    {
      value: 'product',
      label: 'Product',
      color: 'info',
      count: partnerCommissionList?.response?.count?.totalProductCount,
    },

    {
      value: 'other',
      label: 'Other',
      color: 'error',
      count: partnerCommissionList?.response?.count?.totalOtherCount,
    },
  ];
  console.log(partnerCommissionList?.response?.count?.totalProductCount);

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
      setOpenCountryId(row);
    }
    setOpenCreatePartnerCommissionDialog(true);
  };
  const handleFilters = (Type) => {
    switch (Type) {
      case 'Status':
        setSort('all');

        break;
      case 'Search':
        setSearchText();
        break;
      case 'Partner Type':
        setSelectedPartnerType();
        break;
      case 'Country':
        setSelectedCountry();
        break;

      case 'Reset':
        setSearchText();
        setSelectedPartnerType();
        setSelectedCountry();
        setSort('all');

        break;

      default:
        break;
    }
  };
  return (
    <>
      {openCreatePartnerCommissionDialog && (
        <CreatePartnerCommissionDialog
          isUpdate={openCountryId}
          setOpenCountryId={setOpenCountryId}
          setOpen={setOpenCreatePartnerCommissionDialog}
          open={openCreatePartnerCommissionDialog}
        />
      )}
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <CustomBreadcrumbs
          heading="Commission"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Partner Commission',
            },
          ]}
          // action={
          //   <Button
          //     onClick={() => setOpenCreatePartnerCommissionDialog(true)}
          //     variant="contained"
          //     startIcon={<Iconify icon="mingcute:add-line" />}
          //   >
          //     New Partner Commission
          //   </Button>
          // }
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
          <Tabs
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
          </Tabs>
          <PartnerCommissionTableToolbar
            filters={type}
            isSearchAvailable
            // saleStatus={saleStatus}
            // setSaleStatus={setSaleStatus}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            // dateError={dateError}
            // dateFilter={{ sate: sortDate, setSate: setSortDate }}
            // add other filters dropdown
            setSelectedPartnerType={setSelectedPartnerType}
            setSelectedCountry={setSelectedCountry}
          />
          {!table?.dense && (
            <PartnerCommissionTableFiltersResult
              filters={[
                {
                  title: 'Status',
                  value: sort,
                },
                {
                  title: 'Country',
                  value: selectedCountry?.label,
                },
                {
                  title: 'Partner Type',
                  value: selectedPartnerType?.label,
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
                  onSelectAllRows={(checked) =>
                    table.onSelectAllRows(
                      checked,
                      tableData.map((row) => row.id)
                    )
                  }
                />

                <TableBody>
                  {(tableData || []).map((row, index) => (
                    <PartnerCommissionTableRow
                      // setOpenCreatePartnerCommissionDialog={setOpenCreatePartnerCommissionDialog}
                      // setOpenCountryId={setOpenCountryId}
                      index={index}
                      page={table.page + 1}
                      rowsPerPage={table.rowsPerPage}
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

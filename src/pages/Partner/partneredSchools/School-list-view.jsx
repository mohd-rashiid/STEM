import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { isAfter } from 'src/utils/format-time';

import { getAllSchool } from 'src/server/api/school';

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

import PartnerSchoolTableRow from 'src/sections/partnerSchool/partnerSchool-table-row';
import CreateSchoolDialog from 'src/sections/school/CreateSchoolDialog';
import PartnerSchoolTableToolbar from 'src/sections/partnerSchool/partnerSchool-table-toolbar';
import { getAllPartnerSchool } from 'src/server/api/partner';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function PartneredSchools() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const theme = useTheme();
  const settings = useSettingsContext();
  const router = useRouter();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();
  const { role } = useGetRoles();

  const { loading, partnerSchoolList } = useSelector((state) => ({
    loading: state.enquiry.loading,
    earningList: state.earning.earning,
    partnerSchoolList: state.partner.partnerSchool.response,
  }));
  console.log(partnerSchoolList);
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
  const [sort, setSort] = useState('all');
  // lab model
  const [selectedLabModel, setSelectedLabModel] = useState('');

  const [tableData, setTableData] = useState([]);
  const totalPage = partnerSchoolList?.total;
  const TABLE_HEAD = [
    { id: 'createDate', label: 'Create' },
    { id: 'name', label: 'Name ' },
    { id: 'phone', label: 'Phone ' },
    { id: 'email', label: 'Email' },
    { id: 'partner_code', label: 'Partner Code ' },
    { id: '' },
  ];
  // if (role === 'super_admin') {
  //   TABLE_HEAD.push({ id: 'partner', label: 'Partner' }, { id: '' });
  // }
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: table.rowsPerPage,
      partner: '',
      lab_model: selectedLabModel,
      // lab_model: selectedLabModel,
      // sale_status: sort,
      // date: sortDate,
      // sort,
      dispatch,
    };
    dispatch(getAllPartnerSchool(credentials));
  }, [dispatch, searchText, sort, sortDate, selectedLabModel, table.page, table.rowsPerPage]);

  useEffect(() => {
    setTableData(partnerSchoolList?.schools);
  }, [partnerSchoolList]);

  const dateError = isAfter(sortDate.from, sortDate.to);

  console.log(dateError);

  const dataInPage = [];

  const denseHeight = table.dense ? 56 : 56 + 20;

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  const TABS = [
    { value: 'all', label: 'All', color: 'default', count: 0 },
    {
      value: 'pending',
      label: 'Pending',
      color: 'info',
      count: 0,
    },
    {
      value: 'approved',
      label: 'Approved',
      color: 'success',
      count: 0,
    },
    // {
    //   value: 'rejected',
    //   label: 'Rejected',
    //   color: 'error',
    //   count: 0,
    // },
  ];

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

  return (
    <>
      {openCreateSchoolDialog && (
        <CreateSchoolDialog setOpen={setOpenCreateSchoolDialog} open={openCreateSchoolDialog} />
      )}
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <CustomBreadcrumbs
          // heading="List"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: ' Partnered School',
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

          <PartnerSchoolTableToolbar
            filters={sort}
            isSearchAvailable
            selectedLabModel={selectedLabModel}
            setSelectedLabModel={setSelectedLabModel}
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
                  onSelectAllRows={(checked) =>
                    table.onSelectAllRows(
                      checked,
                      tableData.map((row) => row.id)
                    )
                  }
                />

                <TableBody>
                  {(tableData || []).map((row) => (
                    <PartnerSchoolTableRow
                    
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

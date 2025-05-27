import moment from 'moment';
import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useTheme } from '@emotion/react';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import { Tab, Tabs, Paper, alpha, TableRow, TableCell, CircularProgress } from '@mui/material';

// import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { usePermission } from 'src/hooks/useHandlePermission';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  getAllRegistrations,
  downloadRegistrations,
  getRegistrationPaymentCount,
} from 'src/server/api/registrations';

import Label from 'src/components/label';
import Scrollbar from 'src/components/scrollbar';
// import { useSnackbar } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import RegistrationsTableRow from 'src/sections/registrations/Registration';
import RegistrationTableToolbar from 'src/sections/registrations/Registration-toolbar';

export default function Registrations() {
  const dispatch = useDispatch();
  const settings = useSettingsContext();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  // const router = useRouter();
  const confirm = useBoolean();
  const theme = useTheme();
    const { isDetailsReadAllowed} = usePermission('REGISTRATION');
  

  const [tableData, setTableData] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [Category, setCategory] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [selctedParner, setSelectedPartner] = useState('');
  const [selectedOtherProduct, setSelectedOtherProduct] = useState('');
  const [payment, setPayment] = useState('');

  console.log('payment', payment);

  const { allRegistrations, loading, downloadData, paymentCount } = useSelector((state) => ({
    loading: state.registrations.loading,
    allRegistrations: state.registrations.allRegistrations,
    downloadData: state.registrations.downloadRegistrations,
    paymentCount: state.registrations.paymentCount?.counts,
  }));

  const totalPage = allRegistrations?.total;
  const identifier = 'admin-registrations';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const handleDateChange = (field, value) => {
    const updatedDates = { ...dateRange, [field]: value };
    setDateRange(updatedDates);
  };

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      otherproductId: selectedOtherProduct.value,
      partner: selctedParner.value,
      dateFrom: dateRange.from,
      dateTo: dateRange.to,
      filterValue: payment,
      dispatch,
    };
    dispatch(getAllRegistrations(credentials));
  }, [
    dispatch,
    table.page,
    selectedOtherProduct.value,
    table.rowsPerPage,
    dateRange.from,
    dateRange.to,
    storedRowsPerPage,
    searchText,
    selctedParner,
    payment,
  ]);

  useEffect(() => {
    setTableData(allRegistrations?.registrations);
  }, [allRegistrations]);

  const notFound = !tableData?.length;

  const TABLE_HEAD = [
    { id: 'date', label: 'Date' },
    { id: 'name', label: 'Name' },
    { id: 'contact', label: 'Contact' },
    { id: 'otherprouct', label: 'Other Product' },
    { id: 'partner', label: 'Partner' },
    { id: 'status', label: 'Status' },
    { id: 'price', label: 'Price' },
    { id: 'action', label: 'Action' },
  ];

  useEffect(() => {
    const credentials = {
      search: searchText,
      otherproductId: selectedOtherProduct.value,
      partner: selctedParner.value,
      dateFrom: dateRange?.from,
      dateTo: dateRange?.to,
      filterValue: payment,
      dispatch,
    };
    dispatch(downloadRegistrations(credentials));
  }, [
    dateRange?.from,
    dateRange?.to,
    dispatch,
    searchText,
    selctedParner.value,
    selectedOtherProduct.value,
    payment,
  ]);

  useEffect(() => {
    const credentials = {
      search: searchText || '',
      otherproductId: selectedOtherProduct.value,
      dateFrom: dateRange.from,
      dateTo: dateRange.to,
      partner: selctedParner.value,
      dispatch,
    };
    dispatch(getRegistrationPaymentCount(credentials));
  }, [
    dateRange.from,
    dateRange.to,
    dispatch,
    searchText,
    selectedOtherProduct.value,
    selctedParner.value,
  ]);

  const headers = [
    { label: 'Date', key: 'date' },
    { label: 'Name', key: 'name' },
    { label: 'Contact', key: 'contact' },
    { label: 'Email', key: 'email' },
    { label: 'Other Product', key: 'otherprouct' },
    { label: 'Partner', key: 'partner' },
    { label: 'Status', key: 'status' },
    { label: 'Price', key: 'price' },
    { label: 'Offer Price', key: 'offer' },
    { label: 'Transaction Id', key: 'transaction_id' },
  ];

  const excelDownloadData = map(downloadData?.registrations, (item, key) => ({
    ...item,
    sl: key + 1,
    date: moment(item?.createdAt).format('DD-MM-YYYY'),
    name: item?.name,
    email: item?.email,
    contact: item?.phone,
    otherprouct: item?.other_product?.title,
    partner: item?.partner?.name,
    status: item?.is_paid ? 'Paid' : 'Unpaid',
    price: item?.other_product?.price,
    offer: item?.other_product?.offer_price,
    transaction_id: item?.payment_transaction_id,
  }));

  const PaymentTabs = [
    {
      label: 'All',
      value: '',
      color: 'default',
      count: paymentCount?.allRegistrations,
    },
    {
      label: 'Paid',
      value: 'PAID',
      color: 'success',
      count: paymentCount?.paidRegistrations,
    },
    {
      label: 'Unpaid',
      value: 'UNPAID',
      color: 'error',
      count: paymentCount?.unPaidRegistrations,
    },
  ];

  return (
    <>
      <MetaHelmet title="Registrations" />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Registrations"
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Registrations' }]}
          action={
            <>
              {downloadData &&
                downloadData?.registrations &&
                downloadData?.registrations?.length > 0 && (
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
                      filename="Registration-List.csv"
                      style={{
                        textDecoration: 'none',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                      {downloadData?.total})
                    </CSVLink>
                  </Button>
                )}
            </>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card>
          <Tabs
            value={payment}
            onChange={(e, newValue) => {
              setPayment(newValue);
              table.setPage(0);
            }}
            sx={{
              pt: 2,
              px: 2.5,
              boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
            }}
          >
            {PaymentTabs?.map((tab) => (
              <Tab
                key={tab.value}
                value={tab.value}
                label={tab.label}
                iconPosition="end"
                icon={
                  <Label
                    variant={((tab.value === 'all' || tab.value === payment) && 'filled') || 'soft'}
                    color={tab.color}
                  >
                    {tab.count}
                  </Label>
                }
              />
            ))}
          </Tabs>
          <RegistrationTableToolbar
            searchValue={searchText}
            onSearch={setSearchText}
            filters={Category}
            onCategory={setCategory}
            dateValue={dateRange}
            setDate={handleDateChange}
            setSelectedPartner={setSelectedPartner}
            setSelectedOtherProduct={setSelectedOtherProduct}
          />

          <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
            <Scrollbar>
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  numSelected={table.selected.length}
                  onSort={table.onSort}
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
                    {tableData?.map((row) => (
                      <RegistrationsTableRow
                      isDetailsReadAllowed={isDetailsReadAllowed}
                        key={row._id}
                        row={row}
                        selected={table.selected.includes(row._id)}
                        onSelectRow={() => table.onSelectRow(row._id)}
                      />
                    ))}
                  </TableBody>
                )}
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
        content={`Are you sure you want to delete ${table.selected.length} items?`}
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              // handleDeleteRows logic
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

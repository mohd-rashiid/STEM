import moment from 'moment';
import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import { Paper, TableRow, TableCell, CircularProgress } from '@mui/material';

// import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllRegistrations, downloadRegistrations } from 'src/server/api/registrations';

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
  const table = useTable({ defaultOrderBy: 'createdAt' });
  // const router = useRouter();
  const confirm = useBoolean();

  const [tableData, setTableData] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [Category, setCategory] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  const { allRegistrations, partnerProfile, loading, downloadData } = useSelector((state) => ({
    loading: state.registrations.loading,
    allRegistrations: state.registrations.allRegistrations,
    partnerProfile: state.partner.profile?.findPartner,
    downloadData: state.registrations.downloadRegistrations,
  }));

  const totalPage = allRegistrations?.total;
  const identifier = 'partner-registrations';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [selctedParner, setSelectedPartner] = useState('');
  const [selectedOtherProduct, setSelectedOtherProduct] = useState('');

  const handleDateChange = (field, value) => {
    const updatedDates = { ...dateRange, [field]: value };
    setDateRange(updatedDates);
  };

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      category: Category.toLocaleUpperCase(),
      otherproductId: selectedOtherProduct.value,
      partner: selctedParner.value,
      paymentType: '',
      country: '',
      state: '',
      dateFrom: dateRange.from,
      dateTo: dateRange.to,
      district: '',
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
    Category,
    storedRowsPerPage,
    searchText,
    selctedParner?.value,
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
    { id: 'status', label: 'Status' },
    { id: 'price', label: 'Price' },
    { id: 'action', label: 'Action' },
  ];

  if (partnerProfile?.type === 'country_head') {
    TABLE_HEAD.splice(4, 0, { id: 'partner', label: 'Partner', alignRight: true });
  }

  useEffect(() => {
    const credentials = {
      search: searchText,
      otherproductId: selectedOtherProduct.value,
      partner: selctedParner.value,
      dateFrom: dateRange?.from,
      dateTo: dateRange?.to,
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
  ]);

  const headers = [
    { label: 'Date', key: 'date' },
    { label: 'Name', key: 'name' },
    { label: 'Contact', key: 'contact' },
    { label: 'Email', key: 'email' },
    { label: 'Other Product', key: 'otherprouct' },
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
    status: item?.is_paid ? 'Paid' : 'Unpaid',
    price: item?.other_product?.price,
    offer: item?.other_product?.offer_price,
    transaction_id: item?.payment_transaction_id,
  }));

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
        />

        <Card>
          <RegistrationTableToolbar
            searchValue={searchText}
            onSearch={setSearchText}
            filters={Category}
            onCategory={setCategory}
            dateValue={dateRange}
            setDate={handleDateChange}
            setSelectedPartner={setSelectedPartner}
            setSelectedOtherProduct={setSelectedOtherProduct}
            type={partnerProfile?.type}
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
                        key={row._id}
                        row={row}
                        selected={table.selected.includes(row._id)}
                        onSelectRow={() => table.onSelectRow(row._id)}
                        type={partnerProfile?.type}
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

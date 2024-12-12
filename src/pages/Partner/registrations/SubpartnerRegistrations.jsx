import PropTypes from 'prop-types';
import { useTheme } from '@emotion/react';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import { Tab, Tabs, Paper, alpha, TableRow, TableCell, CircularProgress } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import {
  getSubpartnerRegistrations,
  getSubPartnerRegistrationPaymentCount,
} from 'src/server/api/registrations';

import Label from 'src/components/label';
import Scrollbar from 'src/components/scrollbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import RegistrationsTableRow from 'src/sections/registrations/Registration';
import PartnerRegistrationTableToolbar from 'src/sections/registrations/Registration-toolbar-partner';

SubpartnerRegistrations.propTypes = {
  filterData: PropTypes.any,
};

export default function SubpartnerRegistrations({ filterData }) {
  const dispatch = useDispatch();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();
  const theme = useTheme();

  const [tableData, setTableData] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [Category, setCategory] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const { payment, setPayment } = filterData;
  // const [payment, setPayment] = useState('');

  const { subpartnerRegistrations, partnerProfile, loading, subPartnerPaymentCount } = useSelector(
    (state) => ({
      loading: state.registrations.loading,
      subpartnerRegistrations: state.registrations.subpartnerRegistrations,
      partnerProfile: state.partner.profile?.findPartner,
      subPartnerPaymentCount: state.registrations.subPartnerPaymentCount?.counts,
    })
  );

  const totalPage = subpartnerRegistrations?.total;
  const identifier = 'subpartner-registrations';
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
      dateFrom: dateRange.from,
      dateTo: dateRange.to,
      filterValue: payment,
      dispatch,
    };
    dispatch(getSubpartnerRegistrations(credentials));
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
    payment,
  ]);

  useEffect(() => {
    setTableData(subpartnerRegistrations?.registrations);
  }, [subpartnerRegistrations]);

  useEffect(() => {
    const credentials = {
      search: searchText || '',
      otherproductId: selectedOtherProduct.value,
      dateFrom: dateRange.from,
      dateTo: dateRange.to,
      dispatch,
    };
    dispatch(getSubPartnerRegistrationPaymentCount(credentials));
  }, [dateRange.from, dateRange.to, dispatch, searchText, selectedOtherProduct.value]);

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

  const PaymentTabs = [
    {
      label: 'All',
      value: '',
      color: 'default',
      count: subPartnerPaymentCount?.allRegistrations,
    },
    {
      label: 'Paid',
      value: 'PAID',
      color: 'success',
      count: subPartnerPaymentCount?.paidRegistrations,
    },
    {
      label: 'Unpaid',
      value: 'UNPAID',
      color: 'error',
      count: subPartnerPaymentCount?.unPaidRegistrations,
    },
  ];

  return (
    <>
      <Card>
        <Tabs
          value={payment}
          onChange={(e, newValue) => setPayment(newValue)}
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
        <PartnerRegistrationTableToolbar
          searchValue={searchText}
          onSearch={setSearchText}
          filters={Category}
          onCategory={setCategory}
          dateValue={dateRange}
          setDate={handleDateChange}
          setSelectedPartner={setSelectedPartner}
          setSelectedOtherProduct={setSelectedOtherProduct}
          type={partnerProfile?.type}
          filterData={filterData}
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
                      tab={filterData?.sortTab}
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

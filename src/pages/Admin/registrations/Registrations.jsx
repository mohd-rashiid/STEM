import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

// import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllRegistrations } from 'src/server/api/registrations';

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
  const [exactOtherProduct, setExactOtherProduct] = useState('');
  const [allOtherproducts, setOtherProducts] = useState([]);
  const [selctedParner, setSelectedPartner] = useState('');

  const { allRegistrations } = useSelector((state) => ({
    loading: state.registrations.loading,
    allRegistrations: state.registrations.allRegistrations,
  }));

  const totalPage = allRegistrations?.total;
  const identifier = 'admin-registrations';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const handleDateChange = (field, value) => {
    const updatedDates = { ...dateRange, [field]: value };
    setDateRange(updatedDates);
  };

  console.log('all partner', allRegistrations);

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      category: Category.toLocaleUpperCase(),
      otherproductId: exactOtherProduct._id,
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
    exactOtherProduct._id,
    table.rowsPerPage,
    dateRange.from,
    dateRange.to,
    Category,
    storedRowsPerPage,
    searchText,
    selctedParner,
  ]);

  const handleProductSelect = (selectedProductName) => {
    setExactOtherProduct(selectedProductName);
  };

  useEffect(() => {
    if (allRegistrations && allRegistrations.registrations) {
      setTableData(allRegistrations.registrations);

      const extractedOtherProducts = allRegistrations.registrations.map(
        (registration) => registration.other_product
      );

      const flattenedProducts = extractedOtherProducts.flat();

      setOtherProducts(flattenedProducts);
    }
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

  return (
    <>
      <MetaHelmet title="Registrations" />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Registrations"
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Registrations' }]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card>
          <RegistrationTableToolbar
            searchValue={searchText}
            onSearch={setSearchText}
            filters={Category}
            onCategory={setCategory}
            dateValue={dateRange}
            setDate={handleDateChange}
            otherProducts={allOtherproducts}
            setOtherProducts={handleProductSelect}
            otherProductvalue={exactOtherProduct}
            setSelectedPartner={setSelectedPartner}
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
                <TableBody>
                  {tableData.map((row) => (
                    <RegistrationsTableRow
                      key={row._id}
                      row={row}
                      selected={table.selected.includes(row._id)}
                      onSelectRow={() => table.onSelectRow(row._id)}
                    />
                  ))}
                </TableBody>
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

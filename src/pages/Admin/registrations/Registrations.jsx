
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

import { useRouter } from 'src/routes/hooks';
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
  const router = useRouter();
  const confirm = useBoolean();


  const [tableData, setTableData] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [Category, setCategory] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  console.log('date',dateRange);
  


  const { AllRegistrations } = useSelector((state) => ({
    loading: state.registrations.loading,
    AllRegistrations: state.registrations.AllRegistrations,
  }));

  

  const totalPage = AllRegistrations?.total;
  const identifier = 'admin-registrations';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);


  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      category: Category.toLocaleUpperCase(),
      otherproductId: '',
      paymentType: '',
      country:'',
      state:'',
      dateFrom:dateRange.from,
      dateTo:dateRange.to,
      district:'',
      dispatch,
    };
    dispatch(getAllRegistrations(credentials));
  }, [dispatch, table.page, table.rowsPerPage,dateRange.from,dateRange.to,Category, storedRowsPerPage, searchText]);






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

  const handleDateChange = (field, value) => {
    const updatedDates = { ...dateRange, [field]: value };
    setDateRange(updatedDates);
  };


  
  // Update table data
  useEffect(() => {
    if (AllRegistrations && AllRegistrations.registrations) {
      setTableData(AllRegistrations.registrations);
    }
  }, [AllRegistrations]);

  console.log('table data',AllRegistrations.registrations);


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
          setDate ={handleDateChange}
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
                    onViewRow={() => handleViewRow(row._id)}
                    onEditRow={() => handleEditRow(row._id)}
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
  )
}

// import moment from 'moment';
// import { useTheme } from '@emotion/react';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import {
  //   Tab,
  Card,
  //   Tabs,
  Table,
  Stack,
  Paper,
  //   alpha,
  //   Button,
  TableRow,
  TableBody,
  TableCell,
  Typography,
  //   IconButton,
  TableContainer,
  CircularProgress,
} from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
// import { getAllCountry, deleteCountry } from 'src/server/api/country';

// components
// import Iconify from 'src/components/iconify';

import { TableHeadCustom, TablePaginationCustom } from 'src/components/table';

// import ListHead from 'src/sections/common/ListHead';
// import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import { deleteDistrict, getAllDistrict } from 'src/server/api/district';

import DistrictTableRow from 'src/sections/common/Region/District/District-TableRow';
// import CreateCountryDialog from 'src/sections/countrys/CountryCreate';
import DistrictTableToolbar from 'src/sections/common/Region/District/District-Toolbar';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { _id: 'name', label: 'Name', alignRight: false },
  { _id: 'state', label: 'State', alignRight: false },
  { _id: 'country', label: 'Country ', alignRight: false },
  { _id: '', label: 'Action', alignRight: true },
];

// ----------------------------------------------------------------------

export default function DistrictPage() {
  const dispatch = useDispatch();
  //   const theme = useTheme();

  const { loading, districtList } = useSelector((state) => ({
    loading: state.country.loading,
    districtList: state.district.district,
  }));

  const [Type, setType] = useState({
    tab: 0,
    label: 'courses',
  });

  //   const [openCountryId, setOpenCountryId] = useState({});
  //   const [openCreateCountryDialog, setOpenCreateCountryDialog] = useState(false);
  //   const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc');
  const [sortBy, setSortBy] = useState('');
  const [selectedcountry, setSelectedcountry] = useState('');
  const [selectedState, setSelectedState] = useState('');

  console.log('selectedState', selectedState);

  const [selectedCountryIds, setSelectedCountryIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(5);
  const total = districtList?.total;
  const identifier = 'district';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  useEffect(() => {
    const credentials = {
      page: page + 1,
      search: searchText,
      country: selectedcountry?.value,
      state: selectedState?.value,
      dispatch,
      limit: storedRowsPerPage || limit,
    };
    dispatch(getAllDistrict(credentials));
  }, [dispatch, page, limit, searchText, storedRowsPerPage, selectedcountry, selectedState?.value]);

  //   const handleCloseDeleteDialog = () => {
  //     setOpenDeleteConfirmDialog(false);
  //   };

  const handleRequestSort = (event, property) => {
    const isAsc = sortBy === property && sortDirection === 'asc';
    setSortDirection(isAsc ? 'desc' : 'asc');
    setSortBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelectedIds = districtList?.list?.map((n) => n._id);
      setSelectedCountryIds(newSelectedIds);
      return;
    }
    setSelectedCountryIds([]);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setPage(0);
    setLimit(parseInt(event.target.value, 10));
  };

  const handleDelete = (id) => {
    console.log('id in page', id);

    const credentials = {
      dispatch,
      districtId: id,
    };
    dispatch(deleteDistrict(credentials));
  };

  // const handleFilterByName = (event) => {
  //   setPage(0);
  //   setSearchText(event.target.value);
  // };

  // const emptyRows = page > 0 ? Math.max(0, (1 + page) * limit - total) : 0;

  //   const handleDeleteClick = (item) => {
  //     setOpenCountryId(item);
  //     setOpenDeleteConfirmDialog(true);
  //   };

  //   const handleDeleteConfirmClick = () => {
  //     const credentials = {
  //       dispatch,
  //       countryId: openCountryId?._id,
  //       handleCloseDeleteDialog,
  //     };
  //     dispatch(deleteCountry(credentials));
  //   };

  //   const handleEditClick = (item) => {
  //     if (item) {
  //       setOpenCountryId(item);
  //     }
  //     setOpenCreateCountryDialog(true);
  //   };

  //   const handleTabChange = (event, newValue) => {
  //     setSelectedTabType(newValue); // Directly set the tab's value (e.g., "country", "state")
  //     setPage(0); // Reset the page when the tab changes
  //   };

  return (
    <>
      <MetaHelmet title="Region" />
      {/* {openCreateCountryDialog && (
        <CreateCountryDialog
          setOpen={setOpenCreateCountryDialog}
          open={openCreateCountryDialog}
          isUpdate={openCountryId}
          setOpenCountryId={setOpenCountryId}
        />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        item={[openCountryId.name]}
        title="Region"
      /> */}

      <Card>
        <Stack direction="row" alignItems="center" justifyContent="space-between" display="flex">
          <DistrictTableToolbar
            numSelected={selectedCountryIds.length}
            filterName={searchText}
            onSearch={setSearchText}
            selectedcountry={selectedcountry}
            setSelectedcountry={setSelectedcountry}
            setSelectedState={setSelectedState}
            setType={setType}
            setPage={setPage}
            type={Type}
            heading={{ title: 'Country list', subTitle: `Total ${districtList?.total} Country` }}
          />
        </Stack>

        <TableContainer sx={{ minWidth: 800 }}>
          <Table>
            {loading ? (
              <TableBody>
                <TableRow>
                  <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                    <Paper sx={{ textAlign: 'center' }}>
                      <CircularProgress color="warning" />
                    </Paper>
                  </TableCell>
                </TableRow>
              </TableBody>
            ) : (
              <>
                {districtList?.districts?.length === 0 ? (
                  <TableBody>
                    <TableRow>
                      <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                        <Paper sx={{ textAlign: 'center' }}>
                          <Typography variant="h6" paragraph>
                            No Districts yet!
                          </Typography>
                          <Typography variant="body2">
                            No results found &nbsp;
                            <br /> Try checking for typos or using complete words.
                          </Typography>
                        </Paper>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                ) : (
                  <>
                    {/* <ListHead
                  order={sortDirection}
                  orderBy={sortBy}
                  headLabel={TABLE_HEAD}
                  rowCount={total}
                  onRequestSort={handleRequestSort}
                  numSelected={selectedCountryIds.length}
                  onSelectAllClick={handleSelectAllClick}
                /> */}
                    <TableHeadCustom
                      order={sortDirection}
                      orderBy={sortBy}
                      headLabel={TABLE_HEAD}
                      rowCount={total}
                      onRequestSort={handleRequestSort}
                      numSelected={selectedCountryIds.length}
                      onSelectAllClick={handleSelectAllClick}
                    />
                    <TableBody>
                      {districtList?.districts?.map((row) => (
                        <DistrictTableRow
                          key={row._id}
                          row={row}
                          selected={selectedCountryIds.includes(row._id)}
                          onSelectRow={() =>
                            setSelectedCountryIds((prev) =>
                              prev.includes(row._id)
                                ? prev.filter((id) => id !== row._id)
                                : [...prev, row._id]
                            )
                          }
                          //   onEditClick={() => handleEditClick(row)}
                          onDelete={handleDelete}
                        />
                      ))}
                    </TableBody>
                  </>
                )}
              </>
            )}
          </Table>
        </TableContainer>

        <TablePaginationCustom
          count={total}
          page={page}
          rowsPerPage={limit}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </>
  );
}

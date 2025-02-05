// import moment from 'moment';
// import { useTheme } from '@emotion/react';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import {
  // Tab,
  // Tabs,
  Table,
  Stack,
  Paper,
  // alpha,
  // Button,
  TableRow,
  TableBody,
  TableCell,
  Typography,
  // IconButton,
  TableContainer,
  CircularProgress,
} from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllCountry, deleteCountry } from 'src/server/api/country';

// components
// import Iconify from 'src/components/iconify';
import { TableHeadCustom, TablePaginationCustom } from 'src/components/table';

// import ListHead from 'src/sections/common/ListHead';
// import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CountryToolbar from 'src/sections/common/Region/country/Country-Toolbar';
import CountryTableRow from 'src/sections/common/Region/country/Country-TableRow';
// import CreateCountryDialog from 'src/sections/common/Region/country/CountryCreate';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  // { _id: 'created_on', label: 'Date', alignRight: false },
  { _id: 'flag_image', label: 'Flag image', alignRight: false },
  { _id: 'name', label: 'Name', alignRight: false },
  { _id: 'currency', label: 'Currency ', alignRight: false },
  { _id: 'country_code', label: 'Country code', alignRight: false },
  { _id: 'currency_symbol', label: 'Currency symbol', alignRight: false },
  { _id: '', label: 'Action', alignRight: true },
];

// ----------------------------------------------------------------------

export default function CountryPage() {
  const dispatch = useDispatch();
  // const theme = useTheme();

  const { loading, countryList } = useSelector((state) => ({
    loading: state.country.loading,
    countryList: state.country.country,
  }));

  const [Type, setType] = useState({
    tab: 0,
    label: 'courses',
  });

  // const [openCountryId, setOpenCountryId] = useState({});
  // const [openCreateCountryDialog, setOpenCreateCountryDialog] = useState(false);
  // const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  // const [sortDirection, setSortDirection] = useState('asc');
  // const [sortBy, setSortBy] = useState('');
  // const [selectedTabType, setSelectedTabType] = useState('country');

  const [selectedCountryIds, setSelectedCountryIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const total = countryList?.total;
  const identifier = 'country';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  useEffect(() => {
    const credentials = {
      page: page + 1,
      search: searchText,
      dispatch,
      limit: storedRowsPerPage || limit,
    };
    dispatch(getAllCountry(credentials));
  }, [dispatch, page, limit, searchText, storedRowsPerPage]);

  // const handleRequestSort = (event, property) => {
  //   const isAsc = sortBy === property && sortDirection === 'asc';
  //   setSortDirection(isAsc ? 'desc' : 'asc');
  //   setSortBy(property);
  // };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelectedIds = countryList?.list?.map((n) => n._id);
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

  const handleFilterByName = (event) => {
    setPage(0);
    setSearchText(event.target.value);
  };

  // const emptyRows = page > 0 ? Math.max(0, (1 + page) * limit - total) : 0;

  // const handleDeleteClick = (item) => {
  //   setOpenCountryId(item);
  //   setOpenDeleteConfirmDialog(true);
  // };

  const handleDelete = (id, handleClose) => {
    const credentials = {
      dispatch,
      countryId: id,
      handleClose,
    };
    dispatch(deleteCountry(credentials));
  };
  // const handleEditClick = (item) => {
  //   if (item) {
  //     setOpenCountryId(item);
  //   }
  //   setOpenCreateCountryDialog(true);
  // };

  // const handleTabChange = (event, newValue) => {
  //   setSelectedTabType(newValue); // Directly set the tab's value (e.g., "country", "state")
  //   setPage(0); // Reset the page when the tab changes
  // };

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
      )} */}

      {/* <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        item={[openCountryId.name]}
        title="Region"
      /> */}

      <Stack direction="row" alignItems="center" justifyContent="space-between" display="flex">
        <CountryToolbar
          numSelected={selectedCountryIds.length}
          filterName={searchText}
          onFilterName={handleFilterByName}
          setType={setType}
          type={Type}
          // heading={{ title: 'Country list', subTitle: `Total ${countryList?.total} Country` }}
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
              {countryList?.countries?.length === 0 ? (
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                      <Paper sx={{ textAlign: 'center' }}>
                        <Typography variant="h6" paragraph>
                          No Country yet!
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
                    // order={sortDirection}
                    // orderBy={sortBy}
                    headLabel={TABLE_HEAD}
                    // rowCount={total}
                    // onRequestSort={handleRequestSort}
                    numSelected={selectedCountryIds.length}
                    onSelectAllClick={handleSelectAllClick}
                  />
                  <TableBody>
                    {countryList?.countries?.map((row) => (
                      <CountryTableRow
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
                        // onEditClick={() => handleEditClick(row)}
                        onDelete={handleDelete}
                        loading={loading}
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
    </>
  );
}

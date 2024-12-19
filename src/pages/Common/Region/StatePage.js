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
import { deleteState, getAllState } from 'src/server/api/state';
// import { getAllCountry, deleteCountry } from 'src/server/api/country';

// components
// import Iconify from 'src/components/iconify';
import { TableHeadCustom, TablePaginationCustom } from 'src/components/table';

// import ListHead from 'src/sections/common/ListHead';
// import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
// import CreateCountryDialog from 'src/sections/countrys/CountryCreate';
import StateTableRow from 'src/sections/common/Region/State/State-TableRow';
import StateTableToolbar from 'src/sections/common/Region/State/State-Toolbar';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { _id: 'country', label: 'Country', alignRight: false },
  { _id: 'state', label: 'State ', alignRight: false },
  { _id: '', label: 'Action', alignRight: false },
];

// ----------------------------------------------------------------------

export default function StatePage() {
  const dispatch = useDispatch();
  //   const theme = useTheme();

  const { loading, stateList } = useSelector((state) => ({
    loading: state.state.loading,
    stateList: state.state.stateList,
  }));

  const [Type, setType] = useState({
    tab: 0,
    label: 'states',
  });

  //   const [openCountryId, setOpenCountryId] = useState({});
  //   const [openCreateCountryDialog, setOpenCreateCountryDialog] = useState(false);
  //   const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc');
  const [sortBy, setSortBy] = useState('');
  const [selectedcountry, setSelectedcountry] = useState('');

  const [selectedCountryIds, setSelectedCountryIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(5);
  const total = stateList?.total;
  const identifier = 'state';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  useEffect(() => {
    const credentials = {
      page: page + 1,
      search: searchText,
      country: selectedcountry?.value,
      dispatch,
      limit: storedRowsPerPage || limit,
    };
    dispatch(getAllState(credentials));
  }, [dispatch, page, limit, searchText, storedRowsPerPage, selectedcountry?.value]);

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
      const newSelectedIds = stateList?.list?.map((n) => n._id);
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
    const credentials = {
      dispatch,
      stateId: id,
    };
    dispatch(deleteState(credentials));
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
      />

      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ marginBottom: '0px' }}>
          Country
        </Typography>
        <Button
          onClick={() => setOpenCreateCountryDialog(true)}
          variant="contained"
          startIcon={<Iconify icon="eva:plus-fill" />}
          type="button"
        >
          New Country
        </Button>
      </Stack> */}
      <Card>
        <Stack direction="row" alignItems="center" justifyContent="space-between" display="flex">
          <StateTableToolbar
            numSelected={selectedCountryIds.length}
            filterName={searchText}
            onSearch={setSearchText}
            setSelectedcountry={setSelectedcountry}
            setType={setType}
            type={Type}
            heading={{ title: 'Country list', subTitle: `Total ${stateList?.total} Country` }}
            setPage={setPage}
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
                {stateList?.states?.length === 0 ? (
                  <TableBody>
                    <TableRow>
                      <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                        <Paper sx={{ textAlign: 'center' }}>
                          <Typography variant="h6" paragraph>
                            No States yet!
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
                      {stateList?.states?.map((row) => (
                        <StateTableRow
                          key={row._id}
                          row={row}
                          //   selected={selectedCountryIds.includes(row._id)}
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

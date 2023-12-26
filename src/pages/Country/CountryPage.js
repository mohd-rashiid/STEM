import moment from 'moment';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import {
  Card,
  Table,
  Stack,
  Paper,
  Button,
  TableRow,
  MenuItem,
  TableBody,
  TableCell,
  TextField,
  Typography,
  IconButton,
  TableContainer,
  TablePagination,
  CircularProgress,
} from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllCountry, deleteCountry } from 'src/server/api/country';

// components
import Iconify from 'src/components/iconify';
// import Label from 'src/components/label/Label';
import Scrollbar from 'src/components/scrollbar';
// import { deleteCountry, getAllEnquiry } from 'src/server/api/enquiry';
import TextTruncate from 'src/components/Typography/TextTruncate';

import ListHead from 'src/sections/common/ListHead';
// sections
import ListToolbar from 'src/sections/common/ListToolbar';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreateCountryDialog from 'src/sections/Countrys/CountryCreate';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  // { id: '_id', label: 'Sl no', alignRight: false },
  { _id: 'created_on', label: 'Created On', alignRight: false },
  { _id: 'flag_image', label: 'Flag image', alignRight: false },
  { _id: 'name', label: 'Name', alignRight: false },
  { _id: 'currency', label: 'Currency ', alignRight: false },
  { _id: 'country_code', label: 'Country code', alignRight: false },
  { _id: 'currency_symbol', label: 'Currency symbol', alignRight: false },
  { _id: '', label: 'Action', alignRight: true },
];

// ----------------------------------------------------------------------

export default function Enquiry() {
  const dispatch = useDispatch();
  const [status, setStatus] = useState('');

  const { loading, countryList } = useSelector((state) => ({
    loading: state.enquiry.loading,
    countryList: state.country.country,
  }));

  const [enquiryType, setEnquiryType] = useState({
    tab: 0,
    label: 'courses',
  });

  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });

  const [openCountryId, setOpenCountryId] = useState({});

  const [openCreateCountryDialog, setOpenCreateCountryDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  const [sortBy, setSortBy] = useState('');

  const [selectedCountryIds, setSelectedEnquiryIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const total = countryList?.total;

  useEffect(() => {
    const credentials = {
      page: page + 1,
      search: searchText,
      dispatch,
      limit,
    };
    dispatch(getAllCountry(credentials));
  }, [dispatch, page, limit, searchText]);
  const handleCloseDeleteDialog = () => {
    setOpenDeleteConfirmDialog(false);
  };
  console.log(limit);
  const handleRequestSort = (event, property) => {
    const isAsc = sortBy === property && sortDirection === 'asc';
    setSortDirection(isAsc ? 'desc' : 'asc');
    setSortBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelectedIds = countryList?.list?.map((n) => n._id);
      setSelectedEnquiryIds(newSelectedIds);
      return;
    }
    setSelectedEnquiryIds([]);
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

  const handleStatusChange = (event) => {
    setStatus(event.target.value);
  };
  const statusOptions = [
    { label: 'New', value: 'new' },
    { label: 'Opened', value: 'opened' },
    { label: 'Closed', value: 'closed' },
  ];

  const emptyRows = page > 0 ? Math.max(0, (1 + page) * limit - total) : 0;

  const handleDeleteClick = (item) => {
    setOpenCountryId(item);
    setOpenDeleteConfirmDialog(true);
  };

  const handleDeleteConfirmClick = () => {
    const credentials = {
      dispatch,
      countryId: openCountryId?._id,
      handleCloseDeleteDialog,
    };
    dispatch(deleteCountry(credentials));
  };

  const handleEditClick = (item) => {
    if (item) {
      setOpenCountryId(item);
    }
    setOpenCreateCountryDialog(true);
  };

  // eslint-disable-next-line no-shadow
  const hanldeStatusColors = (status) =>
    // eslint-disable-next-line no-nested-ternary
    status === 'new' ? 'primary' : status === 'opened' ? 'success' : 'error';

  return (
    <>
      <MetaHelmet title="Country" />
      {openCreateCountryDialog && (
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
        title="Country"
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
      </Stack>
      <Card sx={{ padding: 3 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" display="flex">
          <ListToolbar
            numSelected={selectedCountryIds.length}
            filterName={searchText}
            onFilterName={handleFilterByName}
            setType={setEnquiryType}
            type={enquiryType}
            // handleDelete={}
            heading={{ title: 'Country list', subTitle: `Total ${countryList?.total} Country` }}
            children=""
          />
        </Stack>

        <Scrollbar>
          <TableContainer sx={{ minWidth: 800 }}>
            <Table>
              {loading && (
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
              )}

              {countryList?.countrys <= 0 ? (
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                      <Paper
                        sx={{
                          textAlign: 'center',
                        }}
                      >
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
                  <ListHead
                    order={sortDirection}
                    orderBy={sortBy}
                    headLabel={TABLE_HEAD}
                    rowCount={total}
                    onRequestSort={handleRequestSort}
                    numSelected={selectedCountryIds.length}
                    onSelectAllClick={handleSelectAllClick}
                    // isCheckBox
                  />
                  <TableBody>
                    {countryList?.countrys?.map((item, key) => {
                      const {
                        _id,
                        country_code,
                        currency,
                        currency_symbol,
                        name,
                        createdAt,
                        flag_image,
                      } = item;
                      const selectedCountry = selectedCountryIds.indexOf(_id) !== -1;
                      return (
                        <TableRow
                          hover
                          key={_id}
                          tabIndex={-1}
                          role="checkbox"
                          selected={selectedCountry}
                        >
                          <TableCell align="left">{moment(createdAt).format('ll')}</TableCell>
                          <TableCell align="left">
                            {flag_image && flag_image.url && (
                              <img
                                src={flag_image.url}
                                alt={`Flag of ${name}`}
                                style={{ height: '50px', width: '50px' }}
                              />
                            )}
                          </TableCell>
                          <TableCell align="left">{name}</TableCell>
                          <TableCell align="left">{currency}</TableCell>

                          <TableCell align="left">
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={2}
                              sx={{ cursor: 'pointer' }}
                              onClick={() => handleEditClick(_id)}
                            >
                              {country_code}
                            </Stack>
                          </TableCell>
                          <TableCell align="left">{currency_symbol}</TableCell>

                          <TableCell align="right">
                            <Stack direction="row" alignItems="center" justifyContent="end">
                              <IconButton
                                size="large"
                                color="inherit"
                                onClick={() => handleEditClick(item)}
                              >
                                <Iconify icon="eva:edit-fill" />
                              </IconButton>
                              <IconButton
                                size="large"
                                color="error"
                                onClick={() => handleDeleteClick(item)}
                              >
                                <Iconify icon="eva:trash-2-outline" />
                              </IconButton>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    {emptyRows > 0 && (
                      <TableRow style={{ height: 53 * emptyRows }}>
                        <TableCell colSpan={6} />
                      </TableRow>
                    )}
                  </TableBody>
                </>
              )}
            </Table>
          </TableContainer>
        </Scrollbar>

        {total > 0 && (
          <TablePagination
            rowsPerPageOptions={[1, 5, 10, 25]}
            component="div"
            count={total}
            rowsPerPage={limit}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        )}
      </Card>
    </>
  );
}

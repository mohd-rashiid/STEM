import moment from 'moment';
import { debounce, map } from 'lodash';
import ReactSelect from 'react-select';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect, Fragment } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import VisibilityIcon from '@mui/icons-material/Visibility';
// @mui
import {
  Card,
  Table,
  Stack,
  Paper,
  Button,
  Popover,
  TableRow,
  MenuItem,
  TableBody,
  TableCell,
  Typography,
  TableContainer,
  TablePagination,
  CircularProgress,
  Grid,
  IconButton,
  Box,
  Chip,
  TextField,
} from '@mui/material';

// components
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
// import { deleteSale, getAllStaff } from 'src/server/api/users';

import { getAllCountry } from 'src/server/api/country';
import { getAllPartner } from 'src/server/api/partner';
import { getAllSaleItem } from 'src/server/api/saleItem';
import { deleteSale, getAllSale } from 'src/server/api/sale';

import ListHead from 'src/sections/common/ListHead';
// sections
import ListToolbar from 'src/sections/common/ListToolbar';
import CreateSaleDialog from 'src/sections/sale/CreateSaleDialog';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  // { _id: 'auto_id', label: 'Sl no', alignRight: false },
  { _id: 'created_on', label: 'Created On', alignRight: false },
  { _id: 'total_price', label: 'Price', alignRight: false },
  { _id: 'sale_status', label: 'Status', alignRight: false },
  { _id: 'commission_amount', label: 'Commission Amount', alignRight: false },
  { _id: 'partner', label: 'Partner', alignRight: false },

  { _id: '', label: 'Action', alignRight: true },
];
const statusOptions = [
  { label: 'Pending', value: 'pending' },
  { label: 'Approved', value: 'approved' },
];

export default function SalePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, saleList, countryList, partnersList, saleItemList } = useSelector((state) => ({
    loading: state.partner.loading,
    saleList: state.sale.sale,
    countryList: state.country.country,
    partnersList: state.partner.partner,
    saleItemList: state.saleItem.saleItem,
  }));
  console.log(saleList);
  const [sort, setSort] = useState('all');
  // saleItem
  const [saleItem, setSaleItem] = useState('Search saleItem');
  const [selectedSaleItemId, setSelectedSaleItemId] = useState();
  const [saleItemSearchText, setSaleItemSearchText] = useState('');

  const [saleStatus, setSaleStatus] = useState('');

  // partner
  const [partnerName, setPartnerName] = useState('Search Partner ');
  const [selectedPartnerId, setSelectedPartnerId] = useState();
  const [partnerSearchText, setPartnerSearchText] = useState('');

  const [staffType, setStaffType] = useState({
    tab: 0,
    label: 'all',
  });
  console.log();
  const [open, setOpen] = useState(null);
  const [openStaffId, setOpenStaffId] = useState({
    _id: '',
    name: '',
  });
  const handleSaleItemTypeChange = (event) => {
    setSaleStatus(event.target.value);
  };
  const [openCreateSaleDialog, setOpenCreateSaleDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  const [sortBy, setSortBy] = useState('');
  console.log(sortBy);
  const [selectedStaffIds, setSelectedStaffIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const total = saleList?.total;

  useEffect(() => {
    const credentials = {
      page: page + 1,
      limit,
      search: searchText,
      partner: selectedPartnerId,
      sale_items: selectedSaleItemId,
      sale_status: saleStatus,
      dispatch,
    };
    dispatch(getAllSale(credentials));
  }, [dispatch, page, limit, searchText, saleStatus, selectedSaleItemId, selectedPartnerId]);

  // const handleOpenMenu = (event, _id, name) => {
  //   setOpenStaffId({
  //     _id,
  //     name,
  //   });
  //   setOpen(event.currentTarget);
  // };

  const handleCloseMenu = () => {
    setOpen(null);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteConfirmDialog(false);
  };

  const handleRequestSort = (event, property) => {
    const isAsc = sortBy === property && sortDirection === 'asc';
    setSortDirection(isAsc ? 'desc' : 'asc');
    setSortBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelectedIds = saleList?.sale?.map((n) => n._id);
      setSelectedStaffIds(newSelectedIds);
      return;
    }
    setSelectedStaffIds([]);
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
    const text = event.target.value;
    debouncedSetSearchText(text);
  };

  const debouncedSetSearchText = debounce((text) => {
    setSearchText(text);
  }, 600);

  const emptyRows = page > 0 ? Math.max(0, (1 + page) * limit - total) : 0;

  const handleDeleteClick = (_id, name) => {
    setOpenStaffId({
      _id,
      name,
    });
    handleCloseMenu();
    setOpenDeleteConfirmDialog(true);
  };

  const handleDeleteConfirmClick = () => {
    const credentials = {
      dispatch,
      saleId: openStaffId?._id,
      handleCloseDeleteDialog,
    };
    dispatch(deleteSale(credentials));
  };

  const handleEditClick = (_id) => {
    if (_id && _id !== null) {
      navigate(`/dashboard/sale/${_id}`, {
        state: _id,
      });
    } else {
      navigate(`/dashboard/sale/${openStaffId?.name}`, {
        state: openStaffId?._id,
      });
      handleCloseMenu();
    }
  };
  function handlerFinalValueSaleItem(event) {
    setSaleItem(event.label);
    setSelectedSaleItemId(event.value);
  }
  const optionSaleItem = [
    {
      options: (saleItemList?.saleItems || [])?.map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    },
  ];

  const handleEntersSaleItem = (textEntered) => {
    setSaleItemSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      limit: '',
      search: saleItemSearchText,

      dispatch,
    };
    dispatch(getAllSaleItem(credentials));
  }, [saleItemSearchText, dispatch]);

  // PARTNER
  function handlerFinalValuePartner(event) {
    setPartnerName(event.label);
    setSelectedPartnerId(event.value);
  }
  const optionPartner = [
    {
      options: (partnersList?.partners || [])?.map((results) => ({
        label: results?.name,
        value: results?._id,
      })),
    },
  ];

  const handleEntersPartner = (textEntered) => {
    setPartnerSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: partnerSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllPartner(credentials));
  }, [dispatch, partnerSearchText]);
  return (
    <>
      <MetaHelmet title="Sale" />
      {openCreateSaleDialog && (
        <CreateSaleDialog setOpen={setOpenCreateSaleDialog} open={openCreateSaleDialog} />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        item={[openStaffId.name]}
        title="Sale "
      />

      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ marginBottom: '0px' }}>
          Sale
        </Typography>
        {/* <Button
          onClick={() => setOpenCreateSaleDialog(true)}
          variant="contained"
          startIcon={<Iconify icon="eva:plus-fill" />}
        >
          New Sale
        </Button> */}
      </Stack>

      <Card sx={{ padding: 3 }}>
        <Grid alignItems={3}>
          <Stack
            sx={{
              display: 'flex',
              alignItems: 'start',
              justifyContent: 'space-between',
              flexDirection: 'row',
            }}
          >
            <ListToolbar
              numSelected={selectedStaffIds.length}
              filterName={searchText}
              onFilterName={handleFilterByName}
              setType={setStaffType}
              type={staffType}
              // handleDelete={}
              // tabs={[]}
              heading={{ title: ' Sale list', subTitle: `Total ${saleList?.total}  Sale  ` }}
            />
            {/* <Box sx={{ marginTop: '1em' }}>
              {map(tableTitles, (head, key) => (
                <Fragment key={key}>
                  <Chip
                    label={head?.title}
                    onClick={() => setSort(head?.value || 'all')}
                    color={sort === head.value ? 'primary' : 'default'}
                    variant={sort === head.value ? 'filled' : 'outlined'}
                    style={{
                      whiteSpace: 'nowrap',
                      marginRight: '8px', 
                    }}
                  />
                </Fragment>
              ))}
            </Box> */}
            {/* <Stack direction={'row'} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
              <Stack sx={{ paddingRight: 5 }}>
                <TextField
                  sx={{ width: 250 }}
                  id="outlined-select-verified"
                
                  select
                  fullWidth
                  label="Sale Item Type"
                  size="small"
                  name="sale_item_type"
                  value={saleStatus}
                  defaultValue={saleStatus || ''}
                  onChange={handleSaleItemTypeChange}
                  InputLabelProps={{
                    shrink: true,
                  }}
                >
                  {statusOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Stack>
            </Stack> */}
          </Stack>
          <Stack>
            <Stack
              direction="row"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-around',
                marginBottom: '2rem',
              }}
            >
              <Stack>
                <ReactSelect
                  onInputChange={handleEntersSaleItem}
                  placeholder={saleItem}
                  value={saleItem}
                  options={optionSaleItem}
                  classNamePrefix="select2-selection"
                  onChange={(e) => handlerFinalValueSaleItem(e)}
                  type="text"
                  isLoading={loading}
                  menuPortalTarget={document.body}
                  styles={{
                    container: (base) => ({ ...base, width: '100%' }),
                    valueContainer: (base) => ({ ...base, width: '100%' }),
                    menuPortal: (base) => ({
                      ...base,
                      // Set the width to 100%
                      borderRadius: '4px',
                      zIndex: 9999,
                    }),
                  }}
                />
              </Stack>
              <Stack sx={{ paddingRight: 5 }}>
                <ReactSelect
                  onInputChange={handleEntersPartner}
                  placeholder={partnerName}
                  value={partnerName}
                  options={optionPartner}
                  classNamePrefix="select2-selection"
                  onChange={(e) => handlerFinalValuePartner(e)}
                  type="text"
                  isLoading={loading}
                  menuPortalTarget={document.body}
                  styles={{
                    container: (base) => ({ ...base, width: '100%' }),
                    valueContainer: (base) => ({ ...base, width: '100%' }),
                    menuPortal: (base) => ({
                      ...base,
                      // Set the width to 100%
                      borderRadius: '4px',
                      zIndex: 9999,
                    }),
                  }}
                />
              </Stack>

              <Stack sx={{ paddingRight: 5 }}>
                <TextField
                  sx={{ width: 250 }}
                  id="outlined-select-verified"
                  // {...register('saleStatus', {
                  //   required: { value: false, message: 'saleStatus is required' },
                  // })}
                  select
                  fullWidth
                  label="Sale Status"
                  size="small"
                  name="sale_status"
                  value={saleStatus}
                  defaultValue={saleStatus || ''}
                  onChange={handleSaleItemTypeChange}
                  InputLabelProps={{
                    shrink: true,
                  }}
                >
                  {statusOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Stack>
            </Stack>
          </Stack>
        </Grid>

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

              {saleList?.sales <= 0 ? (
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                      <Paper
                        sx={{
                          textAlign: 'center',
                        }}
                      >
                        <Typography variant="h6" paragraph>
                          No Sale yet!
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
                    numSelected={selectedStaffIds.length}
                    onSelectAllClick={handleSelectAllClick}
                  />
                  <TableBody>
                    {saleList?.sales?.map((item) => {
                      const {
                        _id,
                        commission_amount,
                        sale_status,
                        partner,
                        link,
                        createdAt,
                        country,
                        total_price,
                      } = item;
                      const selectedStaff = selectedStaffIds.indexOf(_id) !== -1;
                      return (
                        <TableRow
                          hover
                          key={`${_id}-sale-item-table`}
                          tabIndex={-1}
                          role="checkbox"
                          selected={selectedStaff}
                        >
                          {/* <TableCell padding="checkbox">
                              <Checkbox checked={selectedStaff} onChange={(event) => handleClick(event, _id)} />
                            </TableCell> */}
                          {/* 
                          <TableCell align="left">
                            <Typography
                              variant="overline"
                              noWrap
                              sx={{ cursor: 'pointer' }}
                              onClick={() => handleEditClick(item?._id)}
                            >
                              {key + 1}
                            </Typography>
                          </TableCell> */}
                          <TableCell align="left">{moment(createdAt).format('ll')}</TableCell>

                          <TableCell align="left">{total_price}</TableCell>

                          <TableCell align="left">{sale_status}</TableCell>
                          <TableCell align="left">
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={2}
                              sx={{ cursor: 'pointer' }}
                              onClick={() => handleEditClick(_id)}
                            >
                              {commission_amount}
                            </Stack>
                          </TableCell>
                          <TableCell align="left">{partner?.name}</TableCell>

                          <TableCell align="right">
                            {/* <IconButton size="large" color="inherit" onClick={(e) => handleOpenMenu(e, _id, name)}>
                              <MoreVertIcon />
                            </IconButton> */}
                            <Stack direction="row" alignItems="center" justifyContent="end">
                              <IconButton
                                size="large"
                                color="inherit"
                                onClick={() => handleEditClick(_id)}
                              >
                                <VisibilityIcon titleAccess="View Deatils" />
                              </IconButton>
                              <IconButton
                                size="large"
                                color="error"
                                onClick={() => handleDeleteClick(item?._id, item?.name)}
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

      <Popover
        open={Boolean(open)}
        anchorEl={open}
        onClose={handleCloseMenu}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            p: 1,
            width: 140,
            '& .MuiMenuItem-root': {
              px: 1,
              typography: 'body2',
              borderRadius: 0.75,
            },
          },
        }}
      >
        <MenuItem onClick={() => handleEditClick(null)}>
          <Iconify icon="eva:edit-fill" sx={{ mr: 2 }} />
          Edit
        </MenuItem>

        <MenuItem onClick={handleDeleteClick} sx={{ color: 'error.main' }}>
          <Iconify icon="eva:trash-2-outline" sx={{ mr: 2 }} />
          Delete
        </MenuItem>
      </Popover>
    </>
  );
}

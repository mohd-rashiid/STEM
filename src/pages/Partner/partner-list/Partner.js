import { debounce } from 'lodash';
import ReactSelect from 'react-select';
import { useNavigate } from 'react-router-dom';
import { useState, Fragment, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import VisibilityIcon from '@mui/icons-material/Visibility';
// @mui
import {
  Card,
  Chip,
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
  IconButton,
  TableContainer,
  TablePagination,
  CircularProgress,
} from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

// components
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
// import { deletePartner, getAllStaff } from 'src/server/api/users';

import { paths } from 'src/routes/routes/paths';

import { useGetRoles, useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { getAllCountry } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { deletePartner, getAllPartner } from 'src/server/api/partner';

import ListHead from 'src/sections/common/ListHead';
// sections
import ListToolbar from 'src/sections/common/ListToolbar';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreatePartnerDialog from 'src/sections/partner/CreatePartnerDialog';

// ----------------------------------------------------------------------

export default function PartnerPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data: userType } = useGetEncryptLocalData('partnerType');

  const { loading, partnersList, partnerTypesList, countryList } = useSelector((state) => ({
    loading: state.partner.loading,
    partnersList: state.partner.partner,
    countryList: state.country.country,
    partnerTypesList: state.partnerType.partnerType,
  }));

  // country
  const [countryName, setCountryName] = useState('Search ');
  const [selectedCountryId, setSelectedCountryId] = useState();
  const [countrySearchText, setCountrySearchText] = useState('');

  const [saleItemType] = useState('');

  // partner type
  const [partnerType, setPartnerType] = useState('Search ');
  const [selectedPartnerTypeId, setSelectedPartnerTypeId] = useState();
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');

  const [staffType, setStaffType] = useState({
    tab: 0,
    label: 'all',
  });

  const [open, setOpen] = useState(null);
  const [openStaffId, setOpenStaffId] = useState({
    _id: '',
    name: '',
  });

  const [openCreatePartnerDialog, setOpenCreatePartnerDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  const [sortBy, setSortBy] = useState('');
  const [selectedStaffIds, setSelectedStaffIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const total = partnersList?.total;
  const { role } = useGetRoles();
  const TABLE_HEAD = [
    { _id: 'name', label: 'Name', alignRight: false },
    { _id: 'phone', label: 'Phone', alignRight: false },

    { _id: 'type', label: 'Type', alignRight: false },
    { _id: 'partner_type', label: 'Partner Type', alignRight: false },
    { _id: 'head_partner', label: 'Head Partner', alignRight: false },
  ];
  if (role === 'super_admin') {
    TABLE_HEAD.push({ _id: '', label: 'Action', alignRight: true });
  }
  if (role === 'partner' && userType !== 'country_head') {
    TABLE_HEAD.push(
      { _id: 'country', label: 'Country', alignRight: false },
      { _id: '', label: 'Action', alignRight: true }
    );
  }
  if (role === 'partner' && userType === 'country_head') {
    TABLE_HEAD.push({ _id: '', label: 'Action', alignRight: true });
  }
  // const handleSaleItemTypeChange = (event) => {
  //   setSaleItemType(event.target.value);
  // };
  useEffect(() => {
    const credentials = {
      page: page + 1,
      search: searchText,
      dispatch,
      limit,
      type: saleItemType,
      partner_type: selectedPartnerTypeId,
      country: selectedCountryId,
    };
    dispatch(getAllPartner(credentials));
  }, [dispatch, page, limit, searchText, saleItemType, selectedPartnerTypeId, selectedCountryId]);

  function handlerFinalValueCountry(event) {
    setCountryName(event.label);
    setSelectedCountryId(event.value);
  }
  const optionCountry = [
    { label: 'All', value: '' },
    {
      options: (countryList?.countries || [])?.map((results) => ({
        label: results?.name,
        value: results?._id,
      })),
    },
  ];

  const handleEntersCountry = (textEntered) => {
    setCountrySearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      limit: '',
      search: countrySearchText,

      dispatch,
    };
    dispatch(getAllCountry(credentials));
  }, [countrySearchText, dispatch]);
  // partner type
  function handlerFinalValuePartnerType(event) {
    setPartnerType(event.label);
    setSelectedPartnerTypeId(event.value);
  }
  const optionPartnerType = [
    { label: 'All', value: '' },
    {
      options: (partnerTypesList?.partnerTypes || [])?.map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    },
  ];

  const handleEntersPartnerType = (textEntered) => {
    setPartnerTypeSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: partnerTypeSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerTypeSearchText]);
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
      const newSelectedIds = partnersList?.list?.map((n) => n._id);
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
      partnerId: openStaffId?._id,
      handleCloseDeleteDialog,
    };
    dispatch(deletePartner(credentials));
  };

  const handleEditClick = (_id) => {
    navigate(paths.dashboard.partner_view(_id), {
      state: _id,
    });
  };

  // const statusOptions = [
  //   { label: 'All', value: '' },
  //   { label: 'Affiliate', value: 'affiliate' },
  //   { label: 'Franchise', value: 'franchise' },
  //   { label: 'Country Head', value: 'country_head' },
  // ];

  return (
    <>
      <MetaHelmet title="Partners" />
      {openCreatePartnerDialog && (
        <CreatePartnerDialog setOpen={setOpenCreatePartnerDialog} open={openCreatePartnerDialog} />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        item={[openStaffId.name]}
        title="Partner"
      />

      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ marginBottom: '0px' }}>
          Partners
        </Typography>
        <Button
          onClick={() => setOpenCreatePartnerDialog(true)}
          variant="contained"
          startIcon={<Iconify icon="eva:plus-fill" />}
        >
          New Partner
        </Button>
      </Stack>

      <Card sx={{ padding: 3 }}>
        <Stack>
          <Stack
            direction="row"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'start',
              marginTop: '10px',
            }}
          >
            <Stack>
              <ListToolbar
                // style={{ paddingTop: '25px' }}
                numSelected={selectedStaffIds.length}
                filterName={searchText}
                onFilterName={handleFilterByName}
                setType={setStaffType}
                type={staffType}
                // handleDelete={}
                // tabs={[]}
                heading={{
                  title: 'Partner  list',
                  subTitle: `Total ${partnersList?.total} Partner `,
                }}
              />
            </Stack>
            {userType !== 'country_head' && (
              <Stack sx={{ marginTop: '-4rem', mr: 3 }}>
                <Typography gutterBottom sx={{ fontSize: '12px' }}>
                  Select Country
                </Typography>
                <ReactSelect
                  onInputChange={handleEntersCountry}
                  placeholder={countryName}
                  value={countryName}
                  options={optionCountry}
                  classNamePrefix="select2-selection"
                  onChange={(e) => handlerFinalValueCountry(e)}
                  type="text"
                  isLoading={loading}
                  menuPortalTarget={document.body}
                  styles={{
                    container: (base) => ({ ...base, width: '100%', minWidth: '200px' }),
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
            )}
            <Stack sx={{ marginTop: '-4rem' }}>
              <Typography gutterBottom sx={{ fontSize: '12px' }}>
                Select Partner Type
              </Typography>
              <ReactSelect
                onInputChange={handleEntersPartnerType}
                placeholder={partnerType}
                value={partnerType}
                options={optionPartnerType}
                classNamePrefix="select2-selection"
                onChange={(e) => handlerFinalValuePartnerType(e)}
                type="text"
                isLoading={loading}
                menuPortalTarget={document.body}
                styles={{
                  container: (base) => ({ ...base, width: '100%', minWidth: '200px' }),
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
            {/* 
            <Stack sx={{ paddingRight: '3px', marginTop: '-2.4rem' }}>
              <TextField
                sx={{ width: 180 }}
                id="outlined-select-verified"
                // {...register('saleItemType', {
                //   required: { value: false, message: 'saleItemType is required' },
                // })}
                select
                fullWidth
                label="Type"
                size="small"
                name="type"
                value={saleItemType}
                defaultValue={saleItemType || ''}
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
            </Stack> */}
          </Stack>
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

              {partnersList?.partners <= 0 ? (
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                      <Paper
                        sx={{
                          textAlign: 'center',
                        }}
                      >
                        <Typography variant="h6" paragraph>
                          No Partner yet!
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
                    {partnersList?.partners?.map((item) => {
                      const { _id, name, type, head_partner, phone, partner_type, country } = item;
                      const selectedStaff = selectedStaffIds.indexOf(_id) !== -1;
                      return (
                        <TableRow
                          hover
                          key={`${_id}-staff-table`}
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
                          {/* <TableCell align="left">{moment(createdAt).format('ll')}</TableCell>  */}

                          <TableCell align="left">
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={2}
                              sx={{ cursor: 'pointer' }}
                              onClick={() => handleEditClick(_id)}
                            >
                              {name}
                            </Stack>
                          </TableCell>
                          <TableCell align="left">{phone}</TableCell>
                          <TableCell align="left">
                            <Chip
                              color="default"
                              variant="outlined"
                              size="small"
                              label={type?.replace('_', ' ')}
                              sx={{
                                textTransform: 'capitalize',
                              }}
                            />
                          </TableCell>
                          <TableCell align="left">
                            {partner_type?.title ? (
                              <Chip label={partner_type?.title} color="warning" size="small" />
                            ) : (
                              '---'
                            )}
                          </TableCell>
                          <TableCell align="left">{head_partner?.name}</TableCell>
                          {userType !== 'country_head' && (
                            <TableCell align="left">{country?.name}</TableCell>
                          )}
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

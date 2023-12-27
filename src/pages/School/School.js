import moment from 'moment';
import { debounce, map } from 'lodash';
import ReactSelect from 'react-select';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect, Fragment } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import VisibilityIcon from '@mui/icons-material/Visibility';
import BorderColorTwoToneIcon from '@mui/icons-material/BorderColorTwoTone';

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

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

// components
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
// import { deleteSchool, getAllStaff } from 'src/server/api/users';

import { getAllPartner } from 'src/server/api/partner';
import { getAllLabModel } from 'src/server/api/labModel';
import { deleteSchool, getAllSchool } from 'src/server/api/school';

import ListHead from 'src/sections/common/ListHead';
// sections
import ListToolbar from 'src/sections/common/ListToolbar';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreateSchoolDialog from 'src/sections/school/CreateSchoolDialog';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  // { _id: 'auto_id', label: 'Sl no', alignRight: false },
  { _id: 'created_on', label: 'Created On', alignRight: false },
  { _id: 'name', label: 'Name', alignRight: false },
  { _id: 'email', label: 'Email', alignRight: false },
  { _id: 'lab_model', label: 'Lab Model', alignRight: false },
  { _id: 'partner', label: 'Partner', alignRight: false },

  { _id: '', label: 'Action', alignRight: true },
];
const statusOptions = [
  { label: 'Pending', value: 'pending' },
  { label: 'Approved', value: 'approved' },
];

export default function SchoolPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, schoolList, countryList, labModelList, partnersList, saleItemList } =
    useSelector((state) => ({
      loading: state.partner.loading,
      schoolList: state.school.school,
      countryList: state.country.country,
      partnersList: state.partner.partner,
      labModelList: state.labModel.labModel,
    }));
  console.log(schoolList);
  const [sort, setSort] = useState('all');
  // LabModel
  const [labModel, setLabModel] = useState('Search Lab Model');
  const [selectedLabModelId, setSelectedLabModelId] = useState();
  const [labModelSearchText, setLabModelSearchText] = useState('');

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
  const [openCreateSchoolDialog, setOpenCreateSchoolDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  const [sortBy, setSortBy] = useState('');
  console.log(sortBy);
  const [selectedStaffIds, setSelectedStaffIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const total = schoolList?.total;

  useEffect(() => {
    const credentials = {
      page: page + 1,
      limit,
      search: searchText,
      partner: selectedPartnerId,
      lab_model: selectedLabModelId,
      dispatch,
    };
    dispatch(getAllSchool(credentials));
  }, [dispatch, page, limit, searchText, selectedLabModelId, selectedPartnerId]);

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
      const newSelectedIds = schoolList?.sale?.map((n) => n._id);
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
      schoolId: openStaffId?._id,
      handleCloseDeleteDialog,
    };
    dispatch(deleteSchool(credentials));
  };

  const handleEditClick = (_id) => {
    if (_id && _id !== null) {
      navigate(`/dashboard/school/${_id}`, {
        state: _id,
      });
    } else {
      navigate(`/dashboard/school/${openStaffId?.name}`, {
        state: openStaffId?._id,
      });
      handleCloseMenu();
    }
  };
  const handleViewClick = (_id) => {
    navigate(`/dashboard/school/singleView/${_id}`, {
      state: _id,
    });
    handleCloseMenu();
  };
  // lab model
  function handlerFinalValueLabModel(event) {
    setLabModel(event.label);
    setSelectedLabModelId(event.value);
  }
  const optionLabModel = [
    { label: 'All', value: '' },
    {
      options: (labModelList?.labModels || [])?.map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    },
  ];

  const handleEntersLabModel = (textEntered) => {
    setLabModelSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      limit: '',
      search: labModelSearchText,

      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [labModelSearchText, dispatch]);

  // PARTNER
  function handlerFinalValuePartner(event) {
    setPartnerName(event.label);
    setSelectedPartnerId(event.value);
  }
  const optionPartner = [
    { label: 'All', value: '' },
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
      <MetaHelmet title="School" />
      {openCreateSchoolDialog && (
        <CreateSchoolDialog setOpen={setOpenCreateSchoolDialog} open={openCreateSchoolDialog} />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        item={[openStaffId.name]}
        title="School "
      />

      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ marginBottom: '0px' }}>
          School
        </Typography>
        <Button
          onClick={() => setOpenCreateSchoolDialog(true)}
          variant="contained"
          startIcon={<Iconify icon="eva:plus-fill" />}
        >
          New School
        </Button>
      </Stack>

      <Card sx={{ padding: 3 }}>
        <Grid alignItems={3}>
          <Stack
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexDirection: 'row',
            }}
          >
            <Stack>
              <ListToolbar
                numSelected={selectedStaffIds.length}
                filterName={searchText}
                onFilterName={handleFilterByName}
                setType={setStaffType}
                type={staffType}
                // handleDelete={}
                // tabs={[]}
                heading={{
                  title: ' School list',
                  subTitle: `Total ${schoolList?.total}  School  `,
                }}
              />
            </Stack>
            <Stack>
              <Typography
                gutterBottom
                sx={{ fontSize: '12px', paddingBottom: '4px', paddingTop: '.25rem' }}
              >
                Select Lab Model
              </Typography>
              <ReactSelect
                onInputChange={handleEntersLabModel}
                placeholder={labModel}
                value={labModel}
                options={optionLabModel}
                classNamePrefix="select2-selection"
                onChange={(e) => handlerFinalValueLabModel(e)}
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
            <Stack sx={{ paddingRight: 5, display: 'flex', alignItems: 'center' }}>
              <Typography
                gutterBottom
                sx={{ fontSize: '12px', paddingBottom: '4px', paddingTop: '.25rem' }}
              >
                Select Partner
              </Typography>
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

              {schoolList?.schools <= 0 ? (
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                      <Paper
                        sx={{
                          textAlign: 'center',
                        }}
                      >
                        <Typography variant="h6" paragraph>
                          No School yet!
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
                    {schoolList?.schools?.map((item) => {
                      const { _id, lab_model, email, partner, link, createdAt, country, name } =
                        item;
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

                          <TableCell align="left">{name}</TableCell>

                          <TableCell align="left">{email}</TableCell>
                          <TableCell align="left">
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={2}
                              sx={{ cursor: 'pointer' }}
                              // onClick={() => handleEditClick(_id)}
                            >
                              {lab_model?.title}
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
                                <BorderColorTwoToneIcon
                                  titleAccess="Edit Details"
                                  style={{ color: 'green' }}
                                />
                              </IconButton>
                              <IconButton
                                size="large"
                                color="error"
                                onClick={() => handleDeleteClick(item?._id, item?.name)}
                              >
                                <Iconify icon="eva:trash-2-outline" />
                              </IconButton>
                              <IconButton
                                size="large"
                                color="inherit"
                                onClick={() => handleViewClick(_id)}
                              >
                                <VisibilityIcon
                                  titleAccess="View Details"
                                  style={{ color: 'blue' }}
                                />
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

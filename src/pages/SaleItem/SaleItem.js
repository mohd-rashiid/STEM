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

// components
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
// import { deleteSaleItem, getAllStaff } from 'src/server/api/users';

import { getAllCountry } from 'src/server/api/country';
import { getAllCourses } from 'src/server/api/Courses';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { deleteSaleItem, getAllSaleItem } from 'src/server/api/saleItem';

import ListHead from 'src/sections/common/ListHead';
// sections
import ListToolbar from 'src/sections/common/ListToolbar';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreateSaleItemDialog from 'src/sections/saleItem/CreateSaleItemDialog';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  // { _id: 'auto_id', label: 'Sl no', alignRight: false },
  { _id: 'created_on', label: 'Created On', alignRight: false },
  { _id: 'sale_item_images', label: 'Image', alignRight: false },
  { _id: 'course', label: 'Course', alignRight: false },
  { _id: 'title', label: 'Title', alignRight: false },
  { _id: 'kit', label: 'Kit', alignRight: false },
  // { _id: 'link', label: 'Link', alignRight: false },
  { _id: 'country', label: 'country', alignRight: false },
  { _id: '', label: 'Action', alignRight: true },
];
const statusOptions = [
  { label: 'course', value: 'Course' },
  { label: 'school', value: 'School' },
  { label: 'kit', value: 'Kit' },
];

export default function SaleItemPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, saleItemList, countryList, partnerTypesList, courseList } = useSelector(
    (state) => ({
      loading: state.partner.loading,
      saleItemList: state.saleItem.saleItem,
      countryList: state.country.country,
      partnerTypesList: state.partnerType.partnerType,
      courseList: state.Course.courses,
    })
  );
  console.log(saleItemList);
  const [sort, setSort] = useState('all');
  // country
  const [countryName, setCountryName] = useState('Search Country');
  const [selectedCountryId, setSelectedCountryId] = useState();
  const [countrySearchText, setCountrySearchText] = useState('');

  const [saleItemType, setSaleItemType] = useState('');

  // partner type
  const [partnerType, setPartnerType] = useState('Search Partner Type');
  const [selectedPartnerTypeId, setSelectedPartnerTypeId] = useState();
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');
  // Courses
  const [Courses, setCourses] = useState('Search Courses ');
  const [selectedCoursesId, setSelectedCoursesId] = useState();
  const [coursesSearchText, setCoursesSearchText] = useState('');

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
    setSaleItemType(event.target.value);
  };
  const [openCreateSaleItemDialog, setOpenCreateSaleItemDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  const [sortBy, setSortBy] = useState('');
  console.log(sortBy);
  const [selectedStaffIds, setSelectedStaffIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const total = saleItemList?.total;

  useEffect(() => {
    const credentials = {
      page: page + 1,
      limit,
      search: searchText,
      sale_item_type: saleItemType,
      country: selectedCountryId,
      partner_type: selectedPartnerTypeId,
      course: selectedCoursesId,
      dispatch,
    };
    dispatch(getAllSaleItem(credentials));
  }, [
    dispatch,
    page,
    limit,
    searchText,
    saleItemType,
    selectedCountryId,
    selectedPartnerTypeId,
    selectedCoursesId,
  ]);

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
      const newSelectedIds = saleItemList?.list?.map((n) => n._id);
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
      saleItemId: openStaffId?._id,
      handleCloseDeleteDialog,
    };
    dispatch(deleteSaleItem(credentials));
  };

  const handleEditClick = (_id) => {
    if (_id && _id !== null) {
      navigate(`/dashboard/saleItem/${_id}`, {
        state: _id,
      });
    } else {
      navigate(`/dashboard/saleItem/${openStaffId?.name}`, {
        state: openStaffId?._id,
      });
      handleCloseMenu();
    }
  };
  const handleViewClick = (_id) => {
    navigate(`/dashboard/saleItem/singleView/${_id}`, {
      state: _id,
    });
    handleCloseMenu();
  };
  function handlerFinalValueCountry(event) {
    setCountryName(event.label);
    setSelectedCountryId(event.value);
  }
  const optionCountry = [
    { label: 'All', value: '' },
    {
      options: (countryList?.countrys || [])?.map((results) => ({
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
  // courses
  function handlerFinalValueCourses(event) {
    setCourses(event.label);
    setSelectedCoursesId(event.value);
  }
  const optionCourses = [
    { label: 'All', value: '' },
    {
      options: (courseList?.courses || [])?.map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    },
  ];

  const handleEntersCourses = (textEntered) => {
    setCoursesSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: coursesSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllCourses(credentials));
  }, [dispatch, coursesSearchText]);

  return (
    <>
      <MetaHelmet title="Sale Items" />
      {openCreateSaleItemDialog && (
        <CreateSaleItemDialog
          setOpen={setOpenCreateSaleItemDialog}
          open={openCreateSaleItemDialog}
        />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        item={[openStaffId.name]}
        title="SaleItem "
      />

      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ marginBottom: '0px' }}>
          Sale Item
        </Typography>
        <Button
          onClick={() => setOpenCreateSaleItemDialog(true)}
          variant="contained"
          startIcon={<Iconify icon="eva:plus-fill" />}
        >
          New Sale Item
        </Button>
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
              heading={{
                title: ' Sale Item  list',
                subTitle: `Total ${saleItemList?.total}  Sale Item `,
              }}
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
                <Typography gutterBottom sx={{ fontSize: '12px', paddingTop: '.25rem' }}>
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
                <Typography gutterBottom sx={{ fontSize: '12px', paddingTop: '.25rem' }}>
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
              <Stack>
                <Typography gutterBottom sx={{ fontSize: '12px', paddingTop: '.25rem' }}>
                  Select Course
                </Typography>
                <ReactSelect
                  onInputChange={handleEntersCourses}
                  placeholder={Courses}
                  value={Courses}
                  options={optionCourses}
                  classNamePrefix="select2-selection"
                  onChange={(e) => handlerFinalValueCourses(e)}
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
                <Typography
                  gutterBottom
                  sx={{ fontSize: '12px', paddingTop: '.25rem', marginBottom: '.6rem' }}
                >
                  Select Sale Item Type
                </Typography>
                <TextField
                  sx={{ width: 250 }}
                  id="outlined-select-verified"
                  // {...register('saleItemType', {
                  //   required: { value: false, message: 'saleItemType is required' },
                  // })}
                  select
                  fullWidth
                  label="Sale Item Type"
                  size="small"
                  name="sale_item_type"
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

              {saleItemList?.saleItems <= 0 ? (
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                      <Paper
                        sx={{
                          textAlign: 'center',
                        }}
                      >
                        <Typography variant="h6" paragraph>
                          No Sale Item yet!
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
                    {saleItemList?.saleItems?.map((item) => {
                      const { _id, course, title, kit, createdAt, country, sale_item_images } =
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

                          <TableCell align="left">
                            {sale_item_images &&
                              sale_item_images.length > 0 &&
                              sale_item_images[0].url && (
                                // eslint-disable-next-line jsx-a11y/img-redundant-alt
                                <img
                                  src={sale_item_images[0].url}
                                  alt={`Image of ${title}`}
                                  style={{ height: '50px', width: '50px' }}
                                />
                              )}
                          </TableCell>
                          <TableCell align="left">
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={2}
                              sx={{ cursor: 'pointer' }}
                              onClick={() => handleEditClick(_id)}
                            >
                              {course?.title}
                            </Stack>
                          </TableCell>
                          <TableCell align="left">{title}</TableCell>
                          <TableCell align="left">{kit}</TableCell>

                          {/* <TableCell align="left">{link}</TableCell> */}
                          <TableCell align="left">{country?.name}</TableCell>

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

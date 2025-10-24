import { map } from 'lodash';
import { useNavigate } from 'react-router-dom';
import { useState, Fragment, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import VisibilityIcon from '@mui/icons-material/Visibility';
// @mui
import {
  Tab,
  Card,
  Chip,
  Tabs,
  Table,
  Stack,
  Paper,
  alpha,
  Button,
  Popover,
  Tooltip,
  TableRow,
  MenuItem,
  useTheme,
  TableBody,
  TableCell,
  Typography,
  IconButton,
  TableContainer,
  CircularProgress,
} from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

// components
import Iconify from 'src/components/iconify';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import PartnerTableToolbar from 'src/sections/admin/partner/partner-table-toolbar';
// import { deletePartner, getAllStaff } from 'src/server/api/users';

import { CSVLink } from 'react-csv';

import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { paths } from 'src/routes/routes/paths';

import { usePermission } from 'src/hooks/useHandlePermission';

import { getExcelDetails } from 'src/server/api/excelDownload';
import { deletePartner, getAllPartner } from 'src/server/api/partner';

import Label from 'src/components/label';

// sections
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreatePartnerDialog from 'src/sections/partner/CreatePartnerDialog';

// ----------------------------------------------------------------------

export default function PartnerPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const { isDetailsReadAllowed, isCreateAllowed, isDeleteAllowed } = usePermission('PARTNER');

  const theme = useTheme();

  const { loading, partnersList, ExcelData } = useSelector((state) => ({
    loading: state.partner.loading,
    partnersList: state.partner.partner,
    // countryList: state.country.country,
    ExcelData: state.excel.ExcelData,
  }));

  // country
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedTaluk, setSelectedTaluk] = useState('');

  const [sortType, setType] = useState('');

  // partner type
  const [selectedPartnerType, setSelectedPartnerType] = useState();

  const [open, setOpen] = useState(null);
  const [openStaffId, setOpenStaffId] = useState({
    _id: '',
    name: '',
  });

  const [openCreatePartnerDialog, setOpenCreatePartnerDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  // const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  // const [sortBy, setSortBy] = useState('');

  // const [selectedStaffIds, setSelectedStaffIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState('');

  const total = partnersList?.total;
  const identifier = 'admin-partner';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  // const handleSaleItemTypeChange = (event) => {
  //   setSaleItemType(event.target.value);
  //   setPage(0);
  // };

  const TABLE_HEAD = [
    { _id: 'name', label: 'name', alignRight: false },
    { _id: 'contact', label: 'Contact', alignRight: false },
    { _id: 'type', label: 'Type', alignRight: false },
    { _id: 'region', label: 'Partner Type / Region', alignRight: false },
    { _id: 'head_partner', label: 'Head Partner', alignRight: false },
    { _id: 'country', label: 'country', alignRight: false },
    { _id: '', label: 'Action', alignRight: false },
  ];

  if (sortType === 'sub_head') {
    TABLE_HEAD.splice(2, 0, { _id: 'partner_type', label: 'Partner Type', alignRight: false });
  }

  const notFound = !partnersList?.partners?.length;

  useEffect(() => {
    const credentials = {
      page: page + 1,
      search: searchText,
      dispatch,
      limit: storedRowsPerPage || table.rowsPerPage,
      type: sortType,
      partner_type: selectedPartnerType?.value,
      country: selectedCountry?.value,
      state: selectedState?.value,
      district: selectedDistrict?.value,
      taluk: selectedTaluk?.value,
    };
    dispatch(getAllPartner(credentials));
  }, [
    dispatch,
    page,
    limit,
    searchText,
    storedRowsPerPage,
    selectedCountry?.value,
    selectedPartnerType?.value,
    sortType,
    selectedState?.value,
    selectedDistrict?.value,
    selectedTaluk?.value,
    table.rowsPerPage,
  ]);

  const handleClose = () => {
    setOpenCreatePartnerDialog(false);
    const credentials = {
      page: page + 1,
      search: searchText,
      dispatch,
      limit: storedRowsPerPage || table.rowsPerPage,
      type: sortType,
      partner_type: selectedPartnerType?.value,
      country: selectedCountry?.value,
      state: selectedState?.value,
      district: selectedDistrict?.value,
      taluk: selectedTaluk?.value,
    };
    dispatch(getAllPartner(credentials));
  };

  const handleCloseMenu = () => {
    setOpen(null);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteConfirmDialog(false);
  };

  // const handleSelectAllClick = (event) => {
  //   if (event.target.checked) {
  //     const newSelectedIds = partnersList?.list?.map((n) => n._id);
  //     setSelectedStaffIds(newSelectedIds);
  //     return;
  //   }
  //   setSelectedStaffIds([]);
  // };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setPage(0);
    setLimit(parseInt(event.target.value, 10));
  };

  const setTablePage = () => {
    setPage(0);
  };

  // const handleFilterByName = (event) => {
  //   setPage(0);
  //   const text = event.target.value;
  //   debouncedSetSearchText(text);
  // };

  // const debouncedSetSearchText = debounce((text) => {
  //   setSearchText(text);
  // }, 600);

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

  const sortOptions = [
    {
      label: 'All',
      value: '',
      color: 'default',
      count: partnersList?.partnerTypeCounts?.AllPartnerCount,
    },
    {
      label: 'Partners',
      value: 'country_head',
      color: 'warning',
      count: partnersList?.partnerTypeCounts?.countryHeadPartnerCount,
    },
    {
      label: 'Sub Partners',
      value: 'sub_head',
      color: 'warning',
      count: partnersList?.partnerTypeCounts?.subHeadPartnerCount,
    },
    {
      label: 'Company Promoter',
      value: 'affiliate',
      color: 'warning',
      count: partnersList?.partnerTypeCounts?.affiliatePartnerCount,
    },
    {
      label: 'Learning Centers',
      value: 'franchise',
      color: 'warning',
      count: partnersList?.partnerTypeCounts?.franchisePartnerCount,
    },
  ];

  useEffect(() => {
    const credentials = {
      module_type: 'partner',
      search: searchText,
      partner_type: selectedPartnerType?.value,
      type: sortType,
      country: selectedCountry?.value,
      stateId: selectedState?.value,
      districtId: selectedDistrict?.value,
      talukId: selectedTaluk?.value,
      dispatch,
    };
    dispatch(getExcelDetails(credentials));
  }, [
    dispatch,
    searchText,
    selectedCountry?.value,
    selectedDistrict?.value,
    selectedPartnerType?.value,
    selectedState?.value,
    selectedTaluk?.value,
    sortType,
  ]);

  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Name', key: 'name' },
    { label: 'Email', key: 'email' },
    { label: 'Partner_code', key: 'partner_code' },
    { label: 'Phone', key: 'phone' },
    { label: 'Qualification', key: 'qualification' },
    { label: 'Type / Region', key: 'type' },
    { label: 'Country', key: 'country' },
  ];

  const excelDownloadData = map(ExcelData?.partners, (item, key) => ({
    ...item,
    sl: key,
    name: item.name,
    email: item?.email,
    partner_code: item.partner_code,
    phone: item.phone,
    qualification: item?.qualification,
    type: item?.type,
    country: item?.country?.name,
  }));

  // const TABS = [
  //   {
  //     label: 'All',
  //     value: '',
  //     color: 'default',
  //     // count: paymentCount?.allRegistrations,
  //   },
  //   ...(partnerType?.partnerTypes?.map((type) => ({
  //     label: type.title,
  //     value: type._id,
  //     // color: 'default',
  //   })) || []),
  // ];

  return (
    <>
      <MetaHelmet title="Partners" />
      {openCreatePartnerDialog && (
        <CreatePartnerDialog
          setOpen={setOpenCreatePartnerDialog}
          open={openCreatePartnerDialog}
          identifier={identifier}
          handleClose={() => handleClose()}
        />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        onClose={handleCloseDeleteDialog}
        open={openDeleteConfirmDialog}
        item={[openStaffId.name]}
        title="Partner"
      />

      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ marginBottom: '0px' }}>
          Partners
        </Typography>
        <Stack flexDirection="row" alignItems="center" spacing={2}>
          <Stack flexDirection="row" justifyContent="flex-end" alignItems="center">
            {ExcelData && ExcelData?.partners && ExcelData?.partners?.length > 0 && (
              <Button
                sx={{
                  borderRadius: '8px',
                  padding: '6px 16px',
                  fontSize: '14px',

                  backgroundColor: '#fda92d',
                  ':hover': { backgroundColor: '#B66816' },
                }}
              >
                <CSVLink
                  data={excelDownloadData}
                  headers={headers}
                  filename="Partner-List.csv"
                  style={{
                    textDecoration: 'none',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                  {ExcelData?.partners.length})
                </CSVLink>
              </Button>
            )}
          </Stack>
          {isCreateAllowed && (
            <Button
              onClick={() => setOpenCreatePartnerDialog(true)}
              variant="contained"
              startIcon={<Iconify icon="eva:plus-fill" />}
            >
              New Partner
            </Button>
          )}
        </Stack>
      </Stack>

      <Card>
        <Tabs
          value={sortType}
          onChange={(e, newValue) => {
            setType(newValue);
            // table.setPage(0);
          }}
          sx={{
            px: 2,
            boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
          }}
        >
          {sortOptions?.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              label={tab.label}
              iconPosition="end"
              icon={
                <Label
                  variant={((tab.value === 'all' || tab.value === sortType) && 'filled') || 'soft'}
                  color={tab.color}
                >
                  {tab.count}
                </Label>
              }
            />
          ))}
        </Tabs>
        <Stack direction="row" spacing={2} p={2} mt={2}>
          <PartnerTableToolbar
            searchValue={searchText}
            selectedPartnerType={selectedPartnerType}
            setSelectedPartnerType={setSelectedPartnerType}
            onSearch={setSearchText}
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
            selectedState={selectedState}
            setSelectedState={setSelectedState}
            selectedDistrict={selectedDistrict}
            setSelectedDistrict={setSelectedDistrict}
            selectedTaluk={selectedTaluk}
            setSelectedTaluk={setSelectedTaluk}
            sortType={sortType}
            setPage={setTablePage}
            //  handleFilterByName={handleFilterByName}
            //  onCategory={setCategory}
            //  dateValue={dateRange}
            //  setDate={handleDateChange}
            //  setSelectedPartner={setSelectedPartner}
            //  setSelectedOtherProduct={setSelectedOtherProduct}
          />
          {/* <Box sx={{ mt: -1.2 }}>
            <ListToolbar
              numSelected={selectedStaffIds.length}
              filterName={searchText}
              onFilterName={handleFilterByName}
              setType={setStaffType}
              type={staffType}
              heading={{
                title: 'Partner  list',
                subTitle: `Total ${partnersList?.total} Partner `,
              }}
            />
          </Box>
         
          <TextField
            className="small-select"
            id="outlined-select-verified"
            select
            label="Type"
            size="small"
            name="type"
            value={saleItemType}
            defaultValue={saleItemType || ''}
            onChange={handleSaleItemTypeChange}
            sx={{ width: '20%' }}
          >
            {statusOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField> */}
        </Stack>

        <TableContainer sx={{ minWidth: 800 }}>
          <Table>
            {/* {loading && (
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
                    {searchText?.length > 0 && (
                      <Typography variant="body2">
                        Try checking for typos or using complete words.
                      </Typography>
                    )}
                  </TableCell>
                </TableRow>
              </TableBody>
            )} */}

            {loading ? (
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
                    {searchText?.length > 0 && (
                      <Typography variant="body2">
                        Try checking for typos or using complete words.
                      </Typography>
                    )}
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
                  // onRequestSort={handleRequestSort}
                  numSelected={selectedStaffIds.length}
                  // onSelectAllClick={handleSelectAllClick}
                /> */}

                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  // numSelected={table.selected.length}
                  onSort={table.onSort}
                />
                <TableBody>
                  {partnersList?.partners?.map((item) => {
                    const {
                      _id,
                      name,
                      type,
                      head_partner,
                      phone,
                      email,
                      partner_type,
                      country,
                      other_country,
                      country_code,
                      address,
                    } = item;
                    // const selectedStaff = selectedStaffIds.indexOf(_id) !== -1;
                    const formattedCountryCode = country_code?.startsWith('+')
                      ? country_code?.slice(1)
                      : `${country_code}`;
                    const phoneNumber = country_code ? `+${formattedCountryCode} ${phone}` : phone;
                    return (
                      <TableRow
                        hover
                        key={`${_id}-staff-table`}
                        tabIndex={-1}
                        role="checkbox"
                        // selected={selectedStaff}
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
                        {/* <Typography></Typography> */}
                        <TableCell align="left">
                          <Typography>{phone ? phoneNumber : '------'}</Typography>
                          <Typography sx={{ color: '#919EAB' }}>{email}</Typography>
                        </TableCell>{' '}
                        {type === 'sub_head' && sortType !== '' && (
                          <TableCell>{partner_type?.title || '------'}</TableCell>
                        )}
                        <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
                          {type === 'country_head' && (
                            <Chip label="Partner" color="warning" size="small" />
                          )}
                          {type === 'sub_head' && (
                            <Chip label="Sub Partner" color="warning" size="small" />
                          )}
                          {type === 'affiliate' && (
                            <Chip label="Company Promoter" color="warning" size="small" />
                          )}
                          {type !== 'country_head' &&
                            type !== 'sub_head' &&
                            type !== 'affiliate' && (
                              <Chip label={type?.replace('_', ' ')} color="warning" size="small" />
                            )}
                        </TableCell>
                        <TableCell align="left">
                          <Typography
                            sx={{ pt: 0.5, color: '#919EAB', textTransform: 'capitalize' }}
                          >
                            {partner_type?.title} <br />
                            {partner_type?.region_type === 'state' && address?.state?.name}
                            {partner_type?.region_type === 'country' && address?.country?.name}
                            {partner_type?.region_type === 'district' && address?.district?.name}
                            {partner_type?.region_type === 'taluk' && address?.taluk?.name}
                          </Typography>
                        </TableCell>
                        <TableCell align="left">{head_partner?.name || '---'}</TableCell>
                        <TableCell align="left">{country?.name || other_country}</TableCell>
                        <TableCell align="left">
                          {/* <IconButton size="large" color="inherit" onClick={(e) => handleOpenMenu(e, _id, name)}>
                              <MoreVertIcon />
                            </IconButton> */}
                          <Stack direction="row">
                            <Tooltip
                              title={
                                isDetailsReadAllowed ? 'View Details' : "You don't have permission"
                              }
                            >
                              <span>
                                <IconButton
                                  disabled={!isDetailsReadAllowed}
                                  size="large"
                                  color="inherit"
                                  onClick={() => handleEditClick(_id)}
                                >
                                  <VisibilityIcon titleAccess="View Details" />
                                </IconButton>
                              </span>
                            </Tooltip>

                            <Tooltip
                              title={isDeleteAllowed ? 'Delete' : "You don't have permission"}
                            >
                              <span>
                                <IconButton
                                  disabled={!isDeleteAllowed}
                                  size="large"
                                  color="error"
                                  onClick={() => handleDeleteClick(item?._id, item?.name)}
                                >
                                  <Iconify icon="eva:trash-2-outline" />
                                </IconButton>
                              </span>
                            </Tooltip>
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

            <TableNoData notFound={notFound} />
          </Table>
        </TableContainer>

        {/* {total > 0 && (
          <TablePagination
            rowsPerPageOptions={[1, 5, 10, 25]}
            component="div"
            count={total}
            rowsPerPage={limit}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        )} */}
        <TablePaginationCustom
          rowsPerPageOptions={[1, 5, 10, 25]}
          count={total}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          identifier={identifier}
        />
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

import { useNavigate } from 'react-router-dom';
import { useState, Fragment, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import VisibilityIcon from '@mui/icons-material/Visibility';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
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
  TableRow,
  MenuItem,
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
// import { deletePartner, getAllStaff } from 'src/server/api/users';

import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useTheme } from '@emotion/react';

import { paths } from 'src/routes/routes/paths';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { fDate } from 'src/utils/format-time';

import { getExcelDetailsV2 } from 'src/server/api/excelDownload';
import { deletePartner, getAllPartner } from 'src/server/api/partner';

import Label from 'src/components/label';
import { TablePaginationCustom } from 'src/components/table';

import ListHead from 'src/sections/common/ListHead';
// sections
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreatePartnerDialog from 'src/sections/partner/CreatePartnerDialog';
import PartnerTableToolbar from 'src/sections/partner/partner-list-toolbar';

// ----------------------------------------------------------------------

export default function SubPartnerPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { role } = useGetRoles();
  const theme = useTheme();

  const { loading, partnersList, ExcelData, partnerProfile } = useSelector((state) => ({
    loading: state.partner.loading,
    partnersList: state.partner.partner,
    countryList: state.country.country,
    partnerTypesList: state.partnerType.partnerType,
    ExcelData: state.excel.ExcelData,
    partnerProfile: state.partner.profile?.findPartner,
  }));

  const [sort, setSort] = useState('');
  const [selectedPartnerType, setSelectedPartnerType] = useState();
  const identifier = 'sub-partner';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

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
  const [limit, setLimit] = useState(5);
  const total = partnersList?.total;

  const TABLE_HEAD = [
    { _id: 'name', label: 'Name', alignRight: false },
    { _id: 'phone', label: 'Phone', alignRight: false },
    { _id: 'type', label: 'Type', alignRight: false },
    { _id: 'partner_type', label: 'Partner Type', alignRight: false },
    { _id: 'head_partner', label: 'Head Partner', alignRight: false },
    { _id: 'createdAt', label: 'Joined on', alignRight: false },
    // { _id: '', label: 'Action', alignRight: true },
  ];
  if (role === 'super_admin') {
    TABLE_HEAD.push({ _id: '' });
  }
  if (partnerProfile?.type !== 'sub_head') {
    TABLE_HEAD.push({ _id: '', label: 'Action', alignRight: true });
  }

  useEffect(() => {
    const credentials = {
      page: page + 1,
      search: searchText,
      dispatch,
      limit: storedRowsPerPage || limit,
      type: sort,
      partner_type: selectedPartnerType?.value,
      country: partnerProfile?.country?._id && partnerProfile?.country?._id,
      partnerType: partnerProfile?.type,
    };
    dispatch(getAllPartner(credentials));
  }, [
    dispatch,
    page,
    sort,
    limit,
    searchText,
    selectedPartnerType,
    storedRowsPerPage,
    partnerProfile,
  ]);

  const handleClose = () => {
    setOpenCreatePartnerDialog(false);
    const credentials = {
      page: page + 1,
      search: searchText,
      dispatch,
      limit: storedRowsPerPage || limit,
      type: sort,
      partner_type: selectedPartnerType?.value,
      country: partnerProfile?.country?._id && partnerProfile?.country?._id,
      partnerType: partnerProfile?.type,
    };
    dispatch(getAllPartner(credentials));
  };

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
  console.log(partnersList);
  const TABS = [
    { value: '', label: 'All', color: 'default', count: partnersList?.total },
    {
      value: 'affiliate',
      label: 'Affiliate',
      color: 'info',
      count: partnersList?.count?.affiliate,
    },
    {
      value: 'franchise',
      label: 'Learning Center',
      color: 'success',
      count: partnersList?.count?.franchise,
    },
    {
      value: 'sub_head',
      label: 'Sub Partner',
      color: 'error',
      count: partnersList?.count?.sub_head,
    },
  ];
  useEffect(() => {
    const credentials = {
      module_type: 'partner',
      listType: 'SUB_PARTNER',
      sort,
      date: '',
      search: searchText,
      partner: '',
      partner_type: selectedPartnerType?.value,
      lab_model: '',
      status: '',
      type: sort,
      country: partnerProfile?.country?._id && partnerProfile?.country?._id,
      dispatch,
    };
    dispatch(getExcelDetailsV2(credentials));
  }, [dispatch, searchText, selectedPartnerType?.value, sort, partnerProfile]);
  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Name', key: 'name' },
    { label: 'Email', key: 'email' },
    { label: 'Partner_code', key: 'partner_code' },
    { label: 'Phone', key: 'phone' },
    { label: 'Qualification', key: 'qualification' },
    { label: 'Type', key: 'type' },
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
  }));
  return (
    <>
      <MetaHelmet title="Partners" />
      {openCreatePartnerDialog && (
        <CreatePartnerDialog
          setOpen={setOpenCreatePartnerDialog}
          open={openCreatePartnerDialog}
          handleClose={() => handleClose()}
        />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        item={[openStaffId.name]}
        title="Partner"
      />

      <Stack direction="row" alignItems="center" justifyContent="space-between">
        {partnerProfile?.type !== 'sub_head' && (
          <Tabs
            value={sort}
            onChange={(e, newValue) => setSort(newValue)}
            sx={{
              px: 2.5,
              boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
            }}
          >
            {TABS?.map((tab) => (
              <Tab
                key={tab.value}
                value={tab.value}
                label={tab.label}
                iconPosition="end"
                icon={
                  <Label
                    variant={((tab.value === 'all' || tab.value === sort) && 'filled') || 'soft'}
                    color={tab.color}
                  >
                    {tab.count}
                  </Label>
                }
              />
            ))}
          </Tabs>
        )}
        <Stack direction="row" spacing={1} pr={1}>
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
          {partnerProfile?.type !== 'sub_head' && (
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
        {/* <Stack
          flexDirection="row"
          justifyContent={partnerProfile?.type !== 'sub_head' ? 'space-between' : 'flex-end'}
          alignItems="center"
        >
          {partnerProfile?.type !== 'sub_head' && (
            <Tabs
              value={sort}
              onChange={(e, newValue) => setSort(newValue)}
              sx={{
                px: 2.5,
                boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
              }}
            >
              {TABS?.map((tab) => (
                <Tab
                  key={tab.value}
                  value={tab.value}
                  label={tab.label}
                  iconPosition="end"
                  icon={
                    <Label
                      variant={((tab.value === 'all' || tab.value === sort) && 'filled') || 'soft'}
                      color={tab.color}
                    >
                      {tab.count}
                    </Label>
                  }
                />
              ))}
            </Tabs>
          )}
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
        </Stack> */}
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
              <PartnerTableToolbar
                filters={sort}
                isSearchAvailable
                onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
                setSelectedPartnerType={setSelectedPartnerType}
                setPage={setPage}
              />
            </Stack>
          </Stack>
        </Stack>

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
                    {searchText?.length > 0 && (
                      <Typography variant="body2">
                        Try checking for typos or using complete words.
                      </Typography>
                    )}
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
                        No Partners yet!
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
                    const { _id, name, type, head_partner, phone, partner_type, createdAt } = item;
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
                            label={
                              // eslint-disable-next-line no-nested-ternary
                              type === 'country_head'
                                ? 'Partner'
                                : type === 'sub_head'
                                  ? 'Sub Partner'
                                  : type?.replace('_', ' ')
                            }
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
                        <TableCell align="left">{fDate(createdAt)}</TableCell>

                        {partnerProfile?.type !== 'sub_head' && (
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
                              {/* <IconButton
                                size="large"
                                color="error"
                                onClick={() => handleDeleteClick(item?._id, item?.name)}
                              >
                                <Iconify icon="eva:trash-2-outline" />
                              </IconButton> */}
                            </Stack>
                          </TableCell>
                        )}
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

        {/* <TablePagination
          rowsPerPageOptions={[1, 5, 10, 25]}
          component="div"
          count={total}
          rowsPerPage={limit}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          identifier={identifier}
        /> */}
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

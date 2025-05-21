import moment from 'moment';
import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
// @mui
import {
  Box,
  Card,
  Table,
  Stack,
  Paper,
  Button,
  TableRow,
  TableBody,
  TableCell,
  TextField,
  Typography,
  IconButton,
  Autocomplete,
  TableContainer,
  // TablePagination,
  CircularProgress,
  Tooltip,
} from '@mui/material';

// import Label from 'src/components/label/Label';
import { getAllSchool } from 'src/server/api/school';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetails } from 'src/server/api/excelDownload';
import { deleteSchoolUser, getAllSchoolUser } from 'src/server/api/schoolUser';

// components
import Iconify from 'src/components/iconify';
// import Scrollbar from 'src/components/scrollbar';
import { useTable, TablePaginationCustom } from 'src/components/table';

import ListHead from 'src/sections/common/ListHead';
// sections
import ListToolbar from 'src/sections/common/ListToolbar';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreateSchoolUserDialog from 'src/sections/schoolUser/SchoolUserCreate';
import { usePermission } from 'src/hooks/useHandlePermission';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  // { id: '_id', label: 'Sl no', alignRight: false },
  { _id: 'created_on', label: 'Date', alignRight: false },
  // { _id: 'flag_image', label: 'Flag image', alignRight: false },
  { _id: 'name', label: 'Name ', alignRight: false },
  { _id: 'email', label: 'Email', alignRight: false },
  { _id: 'phone', label: 'Phone', alignRight: false },
  { _id: 'school', label: 'School', alignRight: false },
  { _id: '', label: 'Action', alignRight: true },
];

// ----------------------------------------------------------------------

export default function SchoolUser() {
  const dispatch = useDispatch();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });

  const { loading, schoolUserList, schoolList, ExcelData } = useSelector((state) => ({
    loading: state.schoolUser.loading,
    schoolUserList: state.schoolUser.schoolUser,
    schoolList: state.school.school,
    ExcelData: state.excel.ExcelData,
  }));
  console.log(schoolUserList);
  const [schoolUserType, setSchoolUserType] = useState({
    tab: 0,
    label: 'courses',
  });
  const { isCreateAllowed, isUpdateAllowed, isDeleteAllowed } = usePermission('SCHOOL_USER');

  const [openSchoolUserId, setOpenSchoolUserId] = useState({});

  const [openCreateSchoolUserDialog, setOpenCreateSchoolUserDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  const [sortBy, setSortBy] = useState('');

  const [selectedCountryIds, setSelectedCountryIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(5);
  const total = schoolUserList?.total;
  const identifier = 'admin-schoolUser';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [selectedSchool, setSelectedSchool] = useState('');
  const [schoolSearchText, setSchoolSearchText] = useState('');

  useEffect(() => {
    const credentials = {
      page: page + 1,
      search: searchText,
      dispatch,
      limit: storedRowsPerPage || table.rowsPerPage,
      school: selectedSchool?.value,
    };
    dispatch(getAllSchoolUser(credentials));
  }, [
    dispatch,
    page,
    limit,
    searchText,
    storedRowsPerPage,
    selectedSchool?.value,
    table.rowsPerPage,
  ]);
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
      const newSelectedIds = schoolUserList?.list?.map((n) => n._id);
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

  const emptyRows = page > 0 ? Math.max(0, (1 + page) * limit - total) : 0;

  const handleDeleteClick = (item) => {
    setOpenSchoolUserId(item);
    setOpenDeleteConfirmDialog(true);
  };

  const handleDeleteConfirmClick = () => {
    const credentials = {
      dispatch,
      schoolUserId: openSchoolUserId?._id,
      handleCloseDeleteDialog,
    };
    dispatch(deleteSchoolUser(credentials));
  };

  const handleEditClick = (item) => {
    if (item) {
      setOpenSchoolUserId(item);
    }
    setOpenCreateSchoolUserDialog(true);
  };

  // school
  const handleEntersSchool = (textEntered) => {
    setSchoolSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: schoolSearchText || '',
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllSchool(credentials));
  }, [dispatch, schoolSearchText]);

  const handlePartnerAutocompleteChange = (e, newValue) => {
    setSelectedSchool(newValue || '');
  };
  const optionSchool = [
    { label: 'All', value: '' },
    ...(schoolList?.schools || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];
  useEffect(() => {
    const credentials = {
      module_type: 'school_user',
      sort: '',
      date: '',
      search: searchText || '',
      partner: '',
      partner_type: '',
      lab_model: '',
      status: '',
      type: '',
      country: '',
      school: selectedSchool?.value,
      dispatch,
    };
    dispatch(getExcelDetails(credentials));
  }, [dispatch, searchText, selectedSchool?.value]);

  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Name', key: 'name' },
    { label: 'Phone', key: 'phone' },
    { label: 'Email', key: 'email' },
    { label: 'School', key: 'school' },
    { label: 'User', key: 'user' },
  ];

  const excelDownloadData = map(ExcelData?.schoolusers, (item, key) => ({
    ...item,
    sl: key,
    name: item?.name,
    phone: item?.phone,
    email: item?.email,
    school: item.school?.name,
    user: item?.user?.name,
  }));
  return (
    <>
      <MetaHelmet title="School User" />
      {openCreateSchoolUserDialog && (
        <CreateSchoolUserDialog
          setOpen={setOpenCreateSchoolUserDialog}
          open={openCreateSchoolUserDialog}
          isUpdate={openSchoolUserId}
          setOpenSchoolUserId={setOpenSchoolUserId}
        />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        item={[openSchoolUserId.name]}
        title="School User"
      />

      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ marginBottom: '0px' }}>
          School User
        </Typography>
        <Stack spacing={2} flexDirection="row" alignItems="center">
          {ExcelData && ExcelData?.schoolusers && ExcelData?.schoolusers?.length > 0 && (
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
                filename="School User-List.csv"
                style={{
                  textDecoration: 'none',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                {ExcelData?.schoolusers.length})
              </CSVLink>
            </Button>
          )}
          {isCreateAllowed && (
            <Button
              onClick={() => setOpenCreateSchoolUserDialog(true)}
              variant="contained"
              startIcon={<Iconify icon="eva:plus-fill" />}
              type="button"
            >
              New School User
            </Button>
          )}
        </Stack>
      </Stack>

      <Card sx={{ padding: 3 }}>
        <Stack direction="row" alignItems="start" justifyContent="space-between" display="flex">
          <Box sx={{ marginTop: -1.3 }}>
            <ListToolbar
              numSelected={selectedCountryIds.length}
              filterName={searchText}
              onFilterName={handleFilterByName}
              setType={setSchoolUserType}
              type={schoolUserType}
              heading={{
                title: 'School User list',
                subTitle: `Total ${schoolUserList?.total} School User`,
              }}
              children=""
            />
          </Box>
          <Stack direction="row" sx={{ flexDirection: 'column' }}>
            <Autocomplete
              id="school-select-demo"
              options={optionSchool}
              autoHighlight
              sx={{ width: 300 }}
              size="small"
              className="small-select"
              getOptionLabel={(option) => option.label}
              defaultValue={
                selectedSchool?.value
                  ? selectedSchool
                  : {
                      label: 'select school...',
                      value: '',
                    }
              }
              onChange={handlePartnerAutocompleteChange}
              renderOption={(props, option) => (
                <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                  {option?.label}
                </Box>
              )}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="School"
                  onChange={handleEntersSchool}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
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
                  </TableCell>
                </TableRow>
              </TableBody>
            )}

            {schoolUserList?.schoolusers <= 0 ? (
              <TableBody>
                <TableRow>
                  <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                    <Paper
                      sx={{
                        textAlign: 'center',
                      }}
                    >
                      <Typography variant="h6" paragraph>
                        No School User yet!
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
                  {schoolUserList?.schoolusers?.map((item, key) => {
                    const { _id, phone, email, school, name, createdAt } = item;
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
                        {/* <TableCell align="left">
                            {flag_image && flag_image.url && (
                              <img
                                src={flag_image.url}
                                alt={`Flag of ${name}`}
                                style={{ height: '50px', width: '50px' }}
                              />
                            )}
                          </TableCell> */}
                        <TableCell align="left">{name}</TableCell>
                        <TableCell align="left">{email}</TableCell>

                        <TableCell align="left">
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2}
                            // sx={{ cursor: 'pointer' }}
                            // onClick={() => handleEditClick(_id)}
                          >
                            {phone}
                          </Stack>
                        </TableCell>
                        <TableCell align="left">{school?.name}</TableCell>

                        <TableCell align="right">
                          <Stack direction="row" alignItems="center" justifyContent="end">
                            <Tooltip
                              title={isUpdateAllowed ? 'Edit' : "You don't have permission"}
                            >
                              <span>
                                <IconButton
                                  disabled={!isUpdateAllowed}
                                  size="large"
                                  color="inherit"
                                  onClick={() => handleEditClick(item)}
                                >
                                  <Iconify icon="eva:edit-fill" />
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
                                  onClick={() => handleDeleteClick(item)}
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
          </Table>
        </TableContainer>

        <TablePaginationCustom
          rowsPerPageOptions={[1, 5, 10, 25]}
          count={total}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          identifier={identifier}
        />
      </Card>
    </>
  );
}

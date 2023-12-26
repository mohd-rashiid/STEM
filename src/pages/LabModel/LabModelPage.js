import moment from 'moment';
import ReactSelect from 'react-select';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// @mui
import {
  Card,
  Table,
  Stack,
  Paper,
  Button,
  TableRow,
  TableBody,
  TableCell,
  Typography,
  TableContainer,
  TablePagination,
  CircularProgress,
  TextField,
  IconButton,
  MenuItem,
} from '@mui/material';

import { getAllSchool } from 'src/server/api/school';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllLabModel, deleteLabModel } from 'src/server/api/labModel';

// components
import Iconify from 'src/components/iconify';
// import Label from 'src/components/label/Label';
import Scrollbar from 'src/components/scrollbar';
import TextTruncate from 'src/components/Typography/TextTruncate';

import ListHead from 'src/sections/common/ListHead';
// sections
import ListToolbar from 'src/sections/common/ListToolbar';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreateCountryDialog from 'src/sections/LabModel/LabModelCreate';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  // { id: '_id', label: 'Sl no', alignRight: false },
  { _id: 'created_on', label: 'Created On', alignRight: false },
  // { _id: 'flag_image', label: 'Flag image', alignRight: false },
  { _id: 'title', label: 'Title', alignRight: false },
  { _id: 'description', label: 'Description ', alignRight: false },
  { _id: 'lab_cost', label: 'Lab Cost', alignRight: false },
  // { _id: 'currency_symbol', label: 'Currency symbol', alignRight: false },
  { _id: '', label: 'Action', alignRight: true },
];

// ----------------------------------------------------------------------

export default function LabModel() {
  const dispatch = useDispatch();
  const [status, setStatus] = useState('');

  const { loading, labModelList, schoolList } = useSelector((state) => ({
    loading: state.enquiry.loading,
    labModelList: state.labModel.labModel,
    schoolList: state.school.school,
  }));
  console.log(labModelList);
  const [enquiryType, setEnquiryType] = useState({
    tab: 0,
    label: 'courses',
  });

  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  // school
  const [school, setSchool] = useState('Search school ');
  const [selectedSchoolId, setSelectedSchoolId] = useState();
  const [schoolSearchText, setSchoolSearchText] = useState('');

  const [openLabModelId, setOpenLabModelId] = useState({});

  const [openCreateLabModelDialog, setOpenCreateLabModelDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  const [sortBy, setSortBy] = useState('');

  const [selectedCountryIds, setSelectedEnquiryIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState('');
  const total = labModelList?.total;

  useEffect(() => {
    const credentials = {
      page: page + 1,
      search: searchText,
      dispatch,
      limit,
      school: selectedSchoolId,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, page, limit, selectedSchoolId, searchText]);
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
      const newSelectedIds = labModelList?.list?.map((n) => n._id);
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
    setOpenLabModelId(item);
    setOpenDeleteConfirmDialog(true);
  };

  const handleDeleteConfirmClick = () => {
    const credentials = {
      dispatch,
      labModelId: openLabModelId?._id,
      handleCloseDeleteDialog,
    };
    dispatch(deleteLabModel(credentials));
  };

  const handleEditClick = (item) => {
    if (item) {
      setOpenLabModelId(item);
    }
    setOpenCreateLabModelDialog(true);
  };

  // eslint-disable-next-line no-shadow
  const hanldeStatusColors = (status) =>
    // eslint-disable-next-line no-nested-ternary
    status === 'new' ? 'primary' : status === 'opened' ? 'success' : 'error';
  // console.log(openLabModelId)
  function handlerFinalValueSchool(event) {
    setSchool(event.label);
    setSelectedSchoolId(event.value);
  }

  const optionSchool = [
    { label: 'All', value: '' },
    {
      options: (schoolList?.schools || [])?.map((results) => ({
        label: results?.name,
        value: results?._id,
      })),
    },
  ];

  const handleEntersSchool = (textEntered) => {
    setSchoolSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: schoolSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllSchool(credentials));
  }, [dispatch, schoolSearchText]);
  return (
    <>
      <MetaHelmet title="Lab-model" />
      {openCreateLabModelDialog && (
        <CreateCountryDialog
          setOpen={setOpenCreateLabModelDialog}
          open={openCreateLabModelDialog}
          isUpdate={openLabModelId}
          setOpenLabModelId={setOpenLabModelId}
        />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        item={[openLabModelId.title]}
        title="Lab Model"
      />

      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ marginBottom: '0px' }}>
          Lab Model
        </Typography>
        <Button
          onClick={() => setOpenCreateLabModelDialog(true)}
          variant="contained"
          startIcon={<Iconify icon="eva:plus-fill" />}
          type="button"
        >
          New Lab Model
        </Button>
      </Stack>
      <Card sx={{ padding: 3 }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          display="flex"
        >
          <ListToolbar
            numSelected={selectedCountryIds.length}
            filterName={searchText}
            onFilterName={handleFilterByName}
            setType={setEnquiryType}
            type={enquiryType}
            // handleDelete={}
            heading={{
              title: 'Lab Model list',
              subTitle: `Total ${labModelList?.total} Lab Model`,
            }}
            children=""
          />
          <Stack>
            <Typography
              gutterBottom
              sx={{ fontSize: '12px', paddingBottom: '4px', paddingTop: '.25rem' }}
            >
              Select School
            </Typography>
            <ReactSelect
              onInputChange={handleEntersSchool}
              placeholder={school}
              value={school}
              options={optionSchool}
              classNamePrefix="select2-selection"
              onChange={(e) => handlerFinalValueSchool(e)}
              type="text"
              isLoading={loading}
              menuPortalTarget={document.body}
              styles={{
                container: (base) => ({ ...base, width: '300px' }),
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
        {/* <Stack>
        
        </Stack> */}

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

              {labModelList?.labModels <= 0 ? (
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                      <Paper
                        sx={{
                          textAlign: 'center',
                        }}
                      >
                        <Typography variant="h6" paragraph>
                          No Lab Model yet!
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
                    {labModelList?.labModels?.map((item, key) => {
                      const { _id, lab_cost, description, title, createdAt, flag_image } = item;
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
                          <TableCell align="left">{title}</TableCell>
                          <TableCell
                            align="left"
                            style={{
                              maxWidth: '100px',
                              whiteSpace: 'normal',
                              wordWrap: 'break-word',
                            }}
                          >
                            {description}
                          </TableCell>

                          <TableCell align="left">
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={2}
                              sx={{ cursor: 'pointer' }}
                              // onClick={() => handleEditClick(_id)}
                            >
                              {lab_cost}
                            </Stack>
                          </TableCell>
                          {/* <TableCell align="left">{currency_symbol}</TableCell> */}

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

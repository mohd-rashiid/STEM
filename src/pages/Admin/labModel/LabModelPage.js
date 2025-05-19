import moment from 'moment';
// eslint-disable-next-line import/no-extraneous-dependencies
// import parse from 'html-react-parser';
import { useState, Fragment, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
// @mui
import {
  Card,
  // Chip,
  Table,
  Stack,
  Paper,
  Button,
  TableRow,
  TableBody,
  TableCell,
  Typography,
  IconButton,
  TableContainer,
  CircularProgress,
} from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllLabModel, deleteLabModel } from 'src/server/api/labModel';

// components
import Iconify from 'src/components/iconify';
// import Label from 'src/components/label/Label';

import { map } from 'lodash';
import { CSVLink } from 'react-csv';

import { usePermission } from 'src/hooks/useHandlePermission';

import { getExcelDetails } from 'src/server/api/excelDownload';

// import TextMaxLine from 'src/components/text-max-line';
import { useTable, TablePaginationCustom } from 'src/components/table';

import ListHead from 'src/sections/common/ListHead';
// sections
import ListToolbar from 'src/sections/common/ListToolbar';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreateLabModelDialog from 'src/sections/labModel/LabModelCreate';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  // { id: '_id', label: 'Sl no', alignRight: false },
  { _id: 'no', label: 'No', alignRight: false },
  // { _id: 'flag_image', label: 'Flag image', alignRight: false },
  { _id: 'title', label: 'Title', alignRight: false },
  // { _id: 'priority', label: 'Priority', alignRight: false },
  // { _id: 'description', label: 'Description ', alignRight: false },
  { _id: 'lab_cost', label: 'Cost', alignRight: false },
  { _id: 'base_price', label: 'Base Price', alignRight: false },

  { _id: 'price', label: 'Price', alignRight: false },
  { _id: 'added_on', label: 'Added On', alignRight: false },

  // { _id: 'equipment_list', label: 'Equipment', alignRight: false },
  // { _id: 'currency_symbol', label: 'Currency symbol', alignRight: false },
  { _id: '', label: 'Action', alignRight: true },
];

// ----------------------------------------------------------------------

export default function LabModel() {
  const dispatch = useDispatch();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });

  const { loading, labModelList, ExcelData } = useSelector((state) => ({
    loading: state.labModel.loading,
    labModelList: state.labModel.labModel,
    schoolList: state.school.school,
    ExcelData: state.excel.ExcelData,
  }));

  const [labModelType, setLabModelType] = useState({
    tab: 0,
    label: 'courses',
  });

  // school
  // const [selectedSchool, setSelectedSchool] = useState();
  // const [schoolSearchText, setSchoolSearchText] = useState('');

  const [openLabModelId, setOpenLabModelId] = useState({});

  const [openCreateLabModelDialog, setOpenCreateLabModelDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  const [sortBy, setSortBy] = useState('');

  const [selectedCountryIds, setSelectedCountryIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState('');
  const total = labModelList?.total;
  const identifier = 'admin-labModel';
  const { isCreateAllowed, isUpdateAllowed } = usePermission('LAB_MODEL');

  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  useEffect(() => {
    const credentials = {
      page: page + 1,
      search: searchText || '',
      dispatch,
      limit: storedRowsPerPage || table.rowsPerPage,
      // school: selectedSchool?.value,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, page, limit, searchText, storedRowsPerPage, table.rowsPerPage]);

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

  // const handleDeleteClick = (item) => {
  //   setOpenLabModelId(item);
  //   setOpenDeleteConfirmDialog(true);
  // };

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
      setOpenCreateLabModelDialog(true);
    }
  };

  // school
  // const handleAutocompleteChangeCountry = (e, newValue) => {
  //   setSelectedSchool(newValue || '');
  // };

  // const optionSchool = [
  //   { label: 'All', value: '' },
  //   ...(schoolList?.schools || []).map((results) => ({
  //     label: results?.name,
  //     value: results?._id,
  //   })),
  // ];

  // const handleEntersSchool = (textEntered) => {
  //   setSchoolSearchText(textEntered);
  // };
  // useEffect(() => {
  //   const credentials = {
  //     page: '',
  //     search: schoolSearchText,
  //     dispatch,
  //     limit: '',
  //     sort: '',
  //   };
  //   dispatch(getAllSchool(credentials));
  // }, [dispatch, schoolSearchText]);
  useEffect(() => {
    const credentials = {
      module_type: 'lab_model',
      sort: '',
      date: '',
      search: searchText || '',
      partner: '',
      partner_type: '',
      lab_model: '',
      status: '',
      type: '',
      dispatch,
    };
    dispatch(getExcelDetails(credentials));
  }, [dispatch, searchText]);

  const headers = [
    { label: 'sl', key: 'sl' },

    { label: 'Title', key: 'title' },
    { label: 'Description', key: 'description' },
    { label: 'Lab Cost', key: 'lab_cost' },
    { label: 'Equipment List', key: 'equipment_list' },
  ];

  const excelDownloadData = map(ExcelData?.labModels, (item, key) => {
    console.log('Mapped item:', item);
    return {
      ...item,
      sl: key,
      title: item.title,
      description: item?.description,
      lab_cost: item.lab_cost,
      equipment_list: item.equipment_list?.map((eq) => eq.name),
    };
  });

  return (
    <>
      <MetaHelmet title="Lab-model" />
      {openCreateLabModelDialog && (
        <CreateLabModelDialog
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
        <Stack flexDirection="row" spacing={2} alignItems="center">
          {ExcelData && ExcelData?.labModels && ExcelData?.labModels?.length > 0 && (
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
                filename="Lab Model-List.csv"
                style={{
                  textDecoration: 'none',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                {ExcelData?.labModels.length})
              </CSVLink>
            </Button>
          )}
          {isCreateAllowed && (
            <Button
              onClick={() => setOpenCreateLabModelDialog(true)}
              variant="contained"
              startIcon={<Iconify icon="eva:plus-fill" />}
              type="button"
            >
              New Lab Model
            </Button>
          )}
        </Stack>
      </Stack>
      <Card sx={{ padding: 2 }}>
        <Stack direction="row" alignItems="start" justifyContent="space-between" display="flex">
          <ListToolbar
            numSelected={selectedCountryIds.length}
            filterName={searchText}
            onFilterName={handleFilterByName}
            setType={setLabModelType}
            type={labModelType}
            // handleDelete={}
            heading={{
              title: 'Lab Model list',
              subTitle: `Total ${labModelList?.total} Lab Model`,
            }}
            children=""
          />

          {/* <Stack>
            <Autocomplete
              id="country-select-demo"
              sx={{ width: 300 }}
              options={optionSchool}
              autoHighlight
              size="small"
              className="small-select"
              getOptionLabel={(option) => option.label}
              onChange={handleAutocompleteChangeCountry}
              renderOption={(props, option) => (
                <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                  {option.label}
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
          </Stack> */}
        </Stack>
        {/* <Stack>
        
        </Stack> */}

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
                    const {
                      _id,
                      lab_cost,
                      // description,
                      title,
                      createdAt,
                      // priority,
                      offer_price,
                      price,
                      base_price,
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
                        <TableCell variant="caption" align="left">
                          {key + 1}
                        </TableCell>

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
                        {/* <TableCell align="left">{priority || '-----'}</TableCell>
                        <TableCell
                          align="left"
                          style={{
                            maxWidth: '300px',
                            
                          }}
                        >
                          <TextMaxLine variant="caption" line={3}>
                            {parse(description)}
                          </TextMaxLine>
                        </TableCell> */}

                        <TableCell variant="caption" align="left">
                          {lab_cost ? `₹${lab_cost}` : '₹0'}
                        </TableCell>

                        <TableCell variant="caption" align="left">
                          ₹{base_price}
                        </TableCell>

                        <TableCell align="left">
                          {/* <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2}
                            sx={{ cursor: 'pointer', whiteSpace: 'nowrap' }}
                            // onClick={() => handleEditClick(_id)}
                          >
                            ₹ {lab_cost}
                          </Stack> */}
                          <Stack direction="row" alignItems="center" spacing={1}>
                            {offer_price > 0 && (
                              <Typography
                                variant="caption"
                                sx={{ color: 'text.secondary', textDecoration: 'line-through' }}
                              >
                                ₹{price}
                              </Typography>
                            )}
                            <Typography
                              variant="caption"
                              sx={{ color: 'text.primary', fontWeight: 'bold' }}
                            >
                              ₹{offer_price > 0 ? offer_price : price}
                            </Typography>
                          </Stack>
                        </TableCell>

                        {/* <TableCell align="left">
                          {item?.equipment_list?.map((eq, index) => (
                            <Fragment key={index}>
                              <Chip
                                label={eq?.name}
                                variant="outlined"
                                color="warning"
                                size="small"
                                sx={{ mb: 1 }}
                              />
                              &nbsp;&nbsp;
                            </Fragment>
                          ))}
                        </TableCell> */}

                        <TableCell align="left">{moment(createdAt).format('ll')}</TableCell>
                        <TableCell align="right">
                          <Stack direction="row" alignItems="center" justifyContent="end">
                            <IconButton
                              size="large"
                              color="inherit"
                              disabled={!isUpdateAllowed}
                              onClick={() => handleEditClick(item)}
                            >
                              <Iconify icon="eva:edit-fill" />
                            </IconButton>
                            {/* <IconButton
                              size="large"
                              color="error"
                              onClick={() => handleDeleteClick(item)}
                            >
                              <Iconify icon="eva:trash-2-outline" />
                            </IconButton> */}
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

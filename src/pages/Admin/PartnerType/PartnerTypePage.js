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
  Tooltip,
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
} from '@mui/material';

import { usePermission } from 'src/hooks/useHandlePermission';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllCountry } from 'src/server/api/country';
import { getExcelDetails } from 'src/server/api/excelDownload';
import { deletePartnerType, getAllPartnerType } from 'src/server/api/partnerType';

// components
import Iconify from 'src/components/iconify';
import { useTable, TablePaginationCustom } from 'src/components/table';

import ListHead from 'src/sections/common/ListHead';
// sections
import ListToolbar from 'src/sections/common/ListToolbar';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreatePartnerTypeDialog from 'src/sections/partnerTypes/PartnerTypeCreateDialog';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  // { id: '_id', label: 'Sl no', alignRight: false },
  { _id: 'created_on', label: 'Date', alignRight: false },
  { _id: 'title', label: 'Title', alignRight: false },

  { _id: 'head_partner_type', label: 'Head Partner Type', alignRight: false },
  { _id: 'country', label: 'Country', alignRight: false },
  // { _id: 'description', label: 'Description', alignRight: false },
  { _id: 'priority', label: 'Priority', alignRight: false },
  { _id: '', label: 'Action', alignRight: true },
];

// ----------------------------------------------------------------------

export default function PartnerType() {
  const dispatch = useDispatch();
  const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
  const { 
    isUpdateAllowed, isCreateAllowed, isDeleteAllowed } =
    usePermission('PARTNER_TYPE');
  const { loading, partnerTypesList, ExcelData, countryList } = useSelector((state) => ({
    loading: state.partnerType.loading,
    partnerTypesList: state.partnerType.partnerType,
    ExcelData: state.excel.ExcelData,
    countryList: state.country.country,
  }));

  const [openPartnerTypeId, setOpenPartnerTypeId] = useState({});

  const [openCreatePartnerTypeDialog, setOpenCreatePartnerTypeDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  const [sortBy, setSortBy] = useState('');

  const [selectedCountry, setSelectedCountry] = useState('');
  const [countrySearchText, setCountrySearchText] = useState('');

  const [selectedPartnerTypeIds, setSelectedPartnerTypeIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState('');
  const total = partnerTypesList?.total;
  const identifier = 'admin-partnerType';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  useEffect(() => {
    const credentials = {
      page: page + 1,
      limit: storedRowsPerPage || table.rowsPerPage,
      search: searchText,
      country: selectedCountry?.value,
      dispatch,
    };
    dispatch(getAllPartnerType(credentials));
  }, [
    dispatch,
    page,
    limit,
    searchText,
    storedRowsPerPage,
    selectedCountry?.value,
    table.rowsPerPaget,
    table.rowsPerPage,
  ]);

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
      const newSelectedIds = partnerTypesList?.list?.map((n) => n._id);
      setSelectedPartnerTypeIds(newSelectedIds);
      return;
    }
    setSelectedPartnerTypeIds([]);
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
    setOpenPartnerTypeId(item);
    setOpenDeleteConfirmDialog(true);
  };

  const handleDeleteConfirmClick = () => {
    const credentials = {
      dispatch,
      partnerTypeId: openPartnerTypeId?._id,
      handleCloseDeleteDialog,
    };
    dispatch(deletePartnerType(credentials));
  };

  const handleEditClick = (item) => {
    if (item) {
      setOpenPartnerTypeId(item);
    }
    setOpenCreatePartnerTypeDialog(true);
  };
  useEffect(() => {
    const credentials = {
      module_type: 'partner_type',
      sort: '',
      date: '',
      search: searchText,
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
    { label: 'Priority ', key: 'priority' },
    { label: 'Description', key: 'description' },
  ];

  const excelDownloadData = map(ExcelData?.partnerTypes, (item, key) => ({
    ...item,
    sl: key,
    title: item.title,
    priority: item?.priority,
    description: item.description,
  }));

  const handleAutocompleteChangeCountry = (newValue) => {
    setSelectedCountry(newValue || '');
    setPage(0);
  };

  const optionCountry = [
    { label: 'All', value: '' },
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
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

  return (
    <>
      <MetaHelmet title="Partner Type" />
      {openCreatePartnerTypeDialog && (
        <CreatePartnerTypeDialog
          setOpen={setOpenCreatePartnerTypeDialog}
          open={openCreatePartnerTypeDialog}
          isUpdate={openPartnerTypeId}
          setOpenPartnerTypeId={setOpenPartnerTypeId}
          identifier={identifier}
        />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        item={[openPartnerTypeId.title]}
        title="Partner Type"
      />

      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ marginBottom: '0px' }}>
          Partner Type
        </Typography>
        <Stack flexDirection="row" alignItems="center" spacing={2}>
          {ExcelData && ExcelData?.partnerTypes && ExcelData?.partnerTypes?.length > 0 && (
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
                filename="PartnerType-List.csv"
                style={{
                  textDecoration: 'none',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                {ExcelData?.partnerTypes.length})
              </CSVLink>
            </Button>
          )}
          {isCreateAllowed && (
            <Button
              onClick={() => setOpenCreatePartnerTypeDialog(true)}
              variant="contained"
              startIcon={<Iconify icon="eva:plus-fill" />}
              type="button"
            >
              New Partner Type
            </Button>
          )}
        </Stack>
      </Stack>
      <Card sx={{ padding: 3 }}>
        <Stack direction="row" alignItems="center">
          <ListToolbar
            numSelected={selectedPartnerTypeIds.length}
            filterName={searchText}
            onFilterName={handleFilterByName}
            // handleDelete={}
            heading={{
              title: 'Partner Type list',
              subTitle: `Total ${partnerTypesList?.total} Partner Type`,
            }}
            children=""
          />
          <Autocomplete
            id="country-select-demo"
            sx={{ width: '30%', mb: 4.5 }}
            options={optionCountry}
            autoHighlight
            size="small"
            // className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={(e, v) => handleAutocompleteChangeCountry(v)}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Country"
                onChange={handleEntersCountry}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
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

            {partnerTypesList?.partnerTypes <= 0 ? (
              <TableBody>
                <TableRow>
                  <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                    <Paper
                      sx={{
                        textAlign: 'center',
                      }}
                    >
                      <Typography variant="h6" paragraph>
                        No Partner Type yet!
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
                  numSelected={selectedPartnerTypeIds.length}
                  onSelectAllClick={handleSelectAllClick}
                  // isCheckBox
                />
                <TableBody>
                  {partnerTypesList?.partnerTypes?.map((item, key) => {
                    const { _id, title, head_partner_type, priority, country, createdAt } = item;
                    const selectedPartnerType = selectedPartnerTypeIds.indexOf(_id) !== -1;
                    return (
                      <TableRow
                        hover
                        key={_id}
                        tabIndex={-1}
                        role="checkbox"
                        selected={selectedPartnerType}
                      >
                        <TableCell align="left">{moment(createdAt).format('ll')}</TableCell>

                        <TableCell align="left">
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2}
                            sx={{ cursor: 'pointer' }}
                            onClick={() => handleEditClick(_id)}
                          >
                            {title}
                          </Stack>
                        </TableCell>
                        <TableCell align="left">{head_partner_type?.title || '---'}</TableCell>
                        <TableCell align="left">{country?.name}</TableCell>
                        <TableCell align="left">{priority}</TableCell>
                        {/* <TableCell align="left">{description}</TableCell> */}

                        {/* <TableCell align="left" sx={{ textDecoration: 'none' }}>
                            <Label color={hanldeStatusColors(status)}>{status}</Label>
                          </TableCell> */}

                        <TableCell align="right">
                          <Stack direction="row" alignItems="center" justifyContent="end">
                            <Tooltip
                              title={isUpdateAllowed ? 'Edit Details' : "You don't have permission"}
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

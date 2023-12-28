import moment from 'moment';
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
  MenuItem,
  TableBody,
  TableCell,
  TextField,
  Typography,
  IconButton,
  TableContainer,
  TablePagination,
  CircularProgress,
} from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { deleteEnquiry, getAllEnquiry } from 'src/server/api/enquiry';
import { deletePartnerType, getAllPartnerType } from 'src/server/api/partnerType';

// components
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import TextTruncate from 'src/components/Typography/TextTruncate';

import ListHead from 'src/sections/common/ListHead';
// sections
import ListToolbar from 'src/sections/common/ListToolbar';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreatePartnerTypeDialog from 'src/sections/partnerTypes/PartnerTypeCreateDialog';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  // { id: '_id', label: 'Sl no', alignRight: false },
  { _id: 'created_on', label: 'Created On', alignRight: false },
  { _id: 'title', label: 'Title', alignRight: false },
  { _id: 'type', label: 'Type', alignRight: false },
  { _id: 'head_partner_type', label: 'Head Partner', alignRight: false },
  { _id: 'country', label: 'Country', alignRight: false },
  { _id: 'description', label: 'Description', alignRight: false },

  { _id: '', label: 'Action', alignRight: true },
];

// ----------------------------------------------------------------------

export default function PartnerType() {
  const dispatch = useDispatch();
  const [status, setStatus] = useState('');

  const { loading, partnerTypesList } = useSelector((state) => ({
    loading: state.enquiry.loading,
    partnerTypesList: state.partnerType.partnerType,
  }));

  const [openPartnerTypeId, setOpenPartnerTypeId] = useState({});

  const [openCreatePartnerTypeDialog, setOpenCreatePartnerTypeDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const [sortDirection, setSortDirection] = useState('asc'); // asc , desc
  const [sortBy, setSortBy] = useState('');

  const [selectedPartnerTypeIds, setSelectedPartnerTypeIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const total = partnerTypesList?.total;

  useEffect(() => {
    const credentials = {
      page: page + 1,
      limit,
      search: searchText,

      dispatch,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, page, limit, searchText]);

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

  // eslint-disable-next-line no-shadow
  const hanldeStatusColors = (status) =>
    // eslint-disable-next-line no-nested-ternary
    status === 'new' ? 'primary' : status === 'opened' ? 'success' : 'error';
  console.log(openPartnerTypeId);
  return (
    <>
      <MetaHelmet title="Partner Type" />
      {openCreatePartnerTypeDialog && (
        <CreatePartnerTypeDialog
          setOpen={setOpenCreatePartnerTypeDialog}
          open={openCreatePartnerTypeDialog}
          isUpdate={openPartnerTypeId}
          setOpenPartnerTypeId={setOpenPartnerTypeId}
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
        <Button
          onClick={() => setOpenCreatePartnerTypeDialog(true)}
          variant="contained"
          startIcon={<Iconify icon="eva:plus-fill" />}
          type="button"
        >
          New Partner Type
        </Button>
      </Stack>
      <Card sx={{ padding: 3 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" display="flex">
          <ListToolbar
            numSelected={selectedPartnerTypeIds.length}
            filterName={searchText}
            onFilterName={handleFilterByName}
            // setType={setEnquiryType}
            // type={enquiryType}
            // handleDelete={}
            heading={{
              title: 'Partner Type list',
              subTitle: `Total ${partnerTypesList?.total} Partner Type`,
            }}
            children=""
          />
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
                      const {
                        _id,
                        title,
                        description,
                        head_partner_type,
                        type,
                        country,
                        createdAt,
                      } = item;
                      const selectedEnquiry = selectedPartnerTypeIds.indexOf(_id) !== -1;
                      return (
                        <TableRow
                          hover
                          key={_id}
                          tabIndex={-1}
                          role="checkbox"
                          selected={selectedEnquiry}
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
                          <TableCell align="left">{type}</TableCell>
                          <TableCell align="left">{head_partner_type?.title}</TableCell>
                          <TableCell align="left">{country?.name}</TableCell>
                          <TableCell align="left">{description}</TableCell>

                          {/* <TableCell align="left" sx={{ textDecoration: 'none' }}>
                            <Label color={hanldeStatusColors(status)}>{status}</Label>
                          </TableCell> */}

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

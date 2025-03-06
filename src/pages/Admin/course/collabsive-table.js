import PropTypes from 'prop-types';
import parse from 'html-react-parser';
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Table from '@mui/material/Table';
import Paper from '@mui/material/Paper';
import TableRow from '@mui/material/TableRow';
import Collapse from '@mui/material/Collapse';
import AddIcon from '@mui/icons-material/Add';
import TableHead from '@mui/material/TableHead';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Box, Stack, Button, Switch, Divider, MenuItem, CircularProgress } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { deleteContent, getAllBulkContents, updateContentDetails } from 'src/server/api/content';

import Iconify from 'src/components/iconify';
import { useTable } from 'src/components/table';
import Scrollbar from 'src/components/scrollbar';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

import ConfirmDialog from 'src/sections/common/DeleteConfirm';
import CreateSubContentDialog from 'src/sections/content/sub-contentCreate';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: '', label: 'No.' },
  // { id: 'createDate', label: 'Created at' },
  { id: 'title', label: 'Title' },

  { id: 'description', label: 'Description' },
  { id: 'is_free', label: 'Status' },
  { id: 'subcontent', label: 'Sub-Content' },
  // { id: 'material', label: 'Material' },
  { id: '', label: '' },
];

// ----------------------------------------------------------------------

export function CollapsibleTable() {
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const dispatch = useDispatch();
  const params = useParams();
  const [tableData, setTableData] = useState([]);

  const { loading, contents } = useSelector((state) => ({
    loading: state.content.loading,
    contents: state.content.contents,
  }));

  useEffect(() => {
    setTableData(contents?.contents);
  }, [contents]);
  console.log('tableData =>', tableData);

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      // search: searchText || '',
      limit: table.rowsPerPage,

      courseId: params.id,
      // school: selectedSchool?.value,
      // course: selectedCourse?.value,
      dispatch,
    };
    dispatch(getAllBulkContents(credentials));
  }, [dispatch, table.page, table.rowsPerPage, params.id]);
  return (
    <Scrollbar>
      <Table sx={{ minWidth: 800 }}>
        <TableHead>
          <TableRow>
            {TABLE_HEAD.map((i, index) => (
              <TableCell key={index}>{i?.label}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        {loading ? (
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
        ) : null}
        <TableBody>
          {tableData?.map((row, index) => (
            <CollapsibleTableRow
              key={index}
              row={row?.mainContent}
              subContents={row?.subContents}
              setTableData={setTableData}
            />
          ))}
        </TableBody>
      </Table>
    </Scrollbar>
  );
}

function CollapsibleTableRow({ row, subContents, setTableData }) {
  const collapsible = useBoolean();
  const [openCreateContentDialog, setOpenCreateContentDialog] = useState(false);
  const [openContentId, setOpenContentId] = useState({});
  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  console.log(row, 'row');

  const handleEditClickSubContent = (item) => {
    setOpenCreateContentDialog(true);
    setOpenContentId(item);
  };

  const handleToggle = (e, value) => {
    const updatedRow = {
      ...row,
      is_active: value,
    };

    const UpdateCredentials = {
      state: {
        ...updatedRow,
        course: row?.course?._id || row?.course,
      },
      ContentId: row?._id,
      dispatch,
    };

    dispatch(updateContentDetails(UpdateCredentials));

    setTableData((prevData) =>
      prevData.map((item) =>
        item.mainContent._id === row._id ? { ...item, mainContent: updatedRow } : item
      )
    );
  };

  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      ContentId: id,
      dispatch,
    };
    console.log(id);

    dispatch(deleteContent(credentials));
    confirm.onFalse();
  };

  return (
    <>
      {openCreateContentDialog && (
        <CreateSubContentDialog
          isUpdate={openContentId}
          setOpenContentId={setOpenContentId}
          setOpen={setOpenCreateContentDialog}
          open={openCreateContentDialog}
          contentId={row?._id}
        />
      )}
      <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell component="th" scope="row">
          {1}
        </TableCell>
        <TableCell align="left">{row?.title}</TableCell>
        <TableCell align="left">{parse(row?.description)}</TableCell>
        <TableCell align="right">
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="start"
            width="54px"
          >
            <Switch checked={row?.is_active} onChange={(e) => handleToggle(e, e.target.checked)} />
            <Typography variant="caption" textAlign="center">
              {row?.is_active ? 'Published' : 'Draft'}
            </Typography>
          </Box>
        </TableCell>
        <TableCell>
          {subContents?.length > 0 ? (
            <IconButton
              size="medium"
              onClick={collapsible.onToggle}
              sx={{
                borderRadius: '5px',
                backgroundColor: collapsible.value ? '#fda92d' : '#fda92d',
                color: 'white',
                '&:hover': {
                  backgroundColor: collapsible.value ? '#fda92d' : '#fda92d',
                  color: 'white',
                },
              }}
            >
              <Typography variant="subtitle2">Sub-Contents ({subContents?.length})</Typography>
              <Iconify
                icon={
                  collapsible.value ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'
                }
              />
            </IconButton>
          ) : (
            <IconButton
              size="medium"
              sx={{
                borderRadius: '5px',
                backgroundColor: collapsible.value ? '#fda92d' : '#fda92d',
                color: 'white',
                '&:hover': {
                  backgroundColor: collapsible.value ? '#fda92d' : '#fda92d',
                  color: 'white',
                },
              }}
            >
              <AddIcon />
              <Typography variant="subtitle2" onClick={() => handleEditClickSubContent(row)}>
                Add Sub-Contents
              </Typography>
            </IconButton>
          )}
        </TableCell>
        <TableCell align="right" sx={{ px: 1 }}>
          <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell sx={{ py: 0 }} colSpan={6}>
          <Collapse in={collapsible.value} timeout="auto" unmountOnExit>
            <Paper
              variant="outlined"
              sx={{
                py: 2,
                mb: 2,
                borderRadius: 1.5,
                ...(collapsible.value && { boxShadow: (theme) => theme.customShadows.z20 }),
              }}
            >
              <Stack direction="row" alignItems="center" justifyContent="space-between" px={2}>
                <Typography variant="h6" component="div" sx={{ p: 2 }}>
                  Sub Contents ({subContents?.length})
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => handleEditClickSubContent(row)}
                  startIcon={<AddIcon />}
                >
                  New
                </Button>
              </Stack>
              {subContents?.length > 0 && (
                <Table size="small" aria-label="purchases">
                  <TableHead>
                    <TableRow>
                      {TABLE_HEAD?.map((i, k) => (
                        <TableCell key={k}>{i?.label}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {subContents?.map((historyRow, k) => (
                      <TableRow key={historyRow.date}>
                        <TableCell component="th" scope="row">
                          {k + 1}
                        </TableCell>
                        <TableCell align="left">{historyRow.title}</TableCell>
                        <TableCell align="left">{historyRow.description}</TableCell>
                        <TableCell align="left">
                          <Box
                            display="flex"
                            flexDirection="column"
                            alignItems="center"
                            justifyContent="start"
                            width="54px"
                          >
                            <Switch
                              checked={historyRow?.is_active}
                              onChange={(e) => handleToggle(e, !historyRow?.is_active)}
                            />
                            <Typography variant="caption" textAlign="center">
                              {historyRow?.is_active ? 'Published' : 'Draft'}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="right" sx={{ px: 1 }}>
                          <IconButton
                            color={popover.open ? 'inherit' : 'default'}
                            onClick={popover.onOpen}
                          >
                            <Iconify icon="eva:more-vertical-fill" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </Paper>
          </Collapse>
        </TableCell>
      </TableRow>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        {/* <MenuItem onClick={() => handleViewClick(_id)}>
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem> */}

        <MenuItem
          onClick={() => {
            popover.onClose();
            handleEditClickSubContent();
          }}
        >
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuItem
          onClick={() => {
            confirm.onTrue();
            popover.onClose();
          }}
          sx={{ color: 'error.main' }}
        >
          <Iconify icon="solar:trash-bin-trash-bold" />
          Delete
        </MenuItem>
      </CustomPopover>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content="Are you sure want to delete?"
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => handleDeleteConfirmClick(row?._id)}
          >
            Delete
          </Button>
        }
      />
    </>
  );
}

CollapsibleTableRow.propTypes = {
  row: PropTypes.any,
  subContents: PropTypes.any,
  setTableData: PropTypes.func.isRequired,
};

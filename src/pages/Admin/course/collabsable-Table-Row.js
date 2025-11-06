import PropTypes from 'prop-types';
import parse from 'html-react-parser';
import { useParams } from 'react-router';
import { useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';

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
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import { Box, Stack, Button, Switch, Divider, MenuItem, Tooltip } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { softDeleteContent, updateContentDetails } from 'src/server/api/content';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
// import CustomPopover, { usePopover } from 'src/components/custom-popover';

import CustomPopover, { usePopover } from 'src/components/custom-popover';

import ConfirmDialog from 'src/sections/common/DeleteConfirm';
// import CreateContentDialog from 'src/sections/content/contentCreate';
import CreateSubContentDialog from 'src/sections/content/sub-contentCreate';
import { usePermission } from 'src/hooks/useHandlePermission';

export default function CollapsibleTableRow({
  row,
  subContents,
  setTableData,
  setOpenCreateContentDialog,
  setOpenContentId,
  createdContent,
  index,
  page,
  rowsPerPage,
  isAcademyCourse,
}) {
  const collapsible = useBoolean();
  const [openCreateSubContentDialog, setOpenCreateSubContentDialog] = useState(false);
  const [openSubContentId, setOpenSubContentId] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const dispatch = useDispatch();
  const popover = usePopover();
  const [selectedSubItem, setSelectedSubItem] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);

  console.log(row);

  const handleOpenPopover = (event, item) => {
    setAnchorEl(event.currentTarget);
    setSelectedSubItem(item);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
    setSelectedSubItem(null);
  };
  const confirm = useBoolean();
  const params = useParams();
  const handleEditClick = (item) => {
    setOpenCreateContentDialog(true);
    setOpenContentId(item);
  };
  const handleEditSubcontentClick = (item) => {
    setOpenCreateSubContentDialog(true);
    setOpenSubContentId(item);
  };

  const handleToggle = (e, value, Item) => {
    const updatedRow = { ...Item, is_active: value };
    const updateCredentials = {
      state: { ...updatedRow, course: row?.course?._id },
      ContentId: Item?._id,
      dispatch,
    };
    dispatch(updateContentDetails(updateCredentials));
    setTableData((prevData) =>
      prevData.map((item) =>
        item.mainContent._id === row._id ? { ...item, mainContent: updatedRow } : item
      )
    );
  };

  const handleDelete = (item) => {
    if (item?._id) {
      dispatch(softDeleteContent({ ContentId: item?._id, dispatch, courseId: params?.id }));
    }
    confirm.onFalse();
  };

  const handleDeleteContetent = () => {
    handleDelete(row);
  };

  // const handleDeleteSubcontent = (item) => {
  //   console.log('delete item', item);

  //   dispatch(deleteContent({ ContentId: item?._id, dispatch }));
  //   // confirm.onFalse();
  // };

  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggleCollabse = () => {
    setIsExpanded((prev) => !prev);
    collapsible.onToggle();
  };
  useEffect(() => {
    if (subContents?.some((content) => content._id === createdContent?._id)) {
      setIsExpanded(true);
    }
  }, [createdContent, subContents]);
  useEffect(() => {
    if (openCreateSubContentDialog) {
      handleClosePopover();
    }
  }, [createdContent, openCreateSubContentDialog, subContents]);

  const { isUpdateAllowed, isDeleteAllowed } = usePermission('CONTENT');

  const handlePlatformName = (platformName) => {
    if (platformName === 'ACADEMY') {
      return 'Academy';
    }
    if (platformName === 'SCHOOL') {
      return 'School';
    }
    if (platformName === 'STEM_CENTER') {
      return 'Stem Center';
    }
    return '';
  };

  console.log('row =>>>>>>>>>>>>>>>>>>', row);

  const contentMaterials = row?.content_materials;

  return (
    <>
      {openCreateSubContentDialog && (
        <CreateSubContentDialog
          isUpdate={openSubContentId}
          setOpenContentId={setOpenSubContentId}
          setOpenSubContentId={setOpenSubContentId}
          setOpen={setOpenCreateSubContentDialog}
          open={openCreateSubContentDialog}
          contentId={row}
          handleToggleCollabse={handleToggleCollabse}
          isAcademyCourse={isAcademyCourse}
        />
      )}

      <TableRow>
        <TableCell> {(page - 1) * rowsPerPage + index + 1}</TableCell>
        <TableCell align="left">
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="body2">{row?.title}</Typography>
            {row?.is_preview && (
              <Label color="info" sx={{ width: 'auto', whiteSpace: 'nowrap' }}>
                Preview
              </Label>
            )}
          </Stack>
        </TableCell>
        <TableCell align="left">
          {subContents?.length > 0 ? (
            <Stack direction="row" alignItems="center" spacing={1}>
              <Label>Sub-Contents ({subContents?.length})</Label>
              <IconButton onClick={handleToggleCollabse} sx={{ padding: 0 }}>
                {isExpanded ? (
                  <ExpandLessIcon fontSize="small" />
                ) : (
                  <ExpandMoreIcon fontSize="small" />
                )}
              </IconButton>
            </Stack>
          ) : (
            <Button
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={() => setOpenCreateSubContentDialog(true)}
              sx={{
                width: '132px',
                height: '24px',
                fontSize: '12px',
                borderRadius: '6px',
                color: '#6b7280',
                borderColor: '#ccc',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                textTransform: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              New Sub-Content
            </Button>
          )}
        </TableCell>
        <TableCell>
          <Stack direction="column" spacing={1}>
            {row?.platforms?.length > 0
              ? row?.platforms?.map((i, key) => (
                  <Label
                    key={key}
                    color="success"
                    sx={{
                      borderRadius: '6px',
                      padding: '4px 8px',
                      width: 'fit-content',
                      textTransform: 'capitalize',
                    }}
                  >
                    {handlePlatformName(i?.type)}
                  </Label>
                ))
              : '---'}
          </Stack>
        </TableCell>

        <TableCell align="start">
          <Label color={row?.is_free ? 'success' : 'warning'} sx={{ width: '59px' }}>
            {row?.is_free ? 'Free' : 'Paid'}
          </Label>
        </TableCell>

        {/* <TableCell align="center">Demo</TableCell> */}
        <TableCell align="center">
          <Stack direction="row" alignItems="center" spacing={1}>
            {contentMaterials?.video?.video_id && <PlayCircleIcon sx={{ color: 'red' }} />}

            {contentMaterials?.activity_sheet?.document_url?.url ||
            contentMaterials?.student_material?.document_url?.url ||
            contentMaterials?.trainer_material?.document_url?.url ||
            contentMaterials?.trainer_ppt?.document_url?.url ? (
              <Box
                component="img"
                src="/assets/icons/files/ic_pdf.svg"
                sx={{ width: 22, height: 22 }}
              />
            ) : (
              ''
            )}
          </Stack>
        </TableCell>

        <TableCell align="left">
          <Switch
            checked={row?.is_active}
            onChange={(e) => handleToggle(e, e.target.checked, row)}
          />
          <Typography variant="caption">{row?.is_active ? 'Published' : 'Draft'}</Typography>
        </TableCell>
        <TableCell
          align="left"
          // sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Tooltip title={isUpdateAllowed ? 'Edit' : 'You do not have permission'}>
            <IconButton
              onClick={() => handleEditClick(row)}
              sx={{
                pointerEvents: isUpdateAllowed ? 'auto' : 'none',
              }}
            >
              <Iconify icon="solar:pen-bold" />
            </IconButton>
          </Tooltip>

          <Tooltip title={isDeleteAllowed ? 'Delete' : 'You do not have permission'}>
            <IconButton
              onClick={() => {
                setSelectedRow(row);
                confirm.onTrue();
              }}
              sx={{
                pointerEvents: isDeleteAllowed ? 'auto' : 'none',
              }}
            >
              <Iconify icon="mdi:delete" color="gray" fontSize={20} />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={8} sx={{ py: 0 }}>
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <Paper variant="outlined" sx={{ borderRadius: 1.5, my: 2, backgroundColor: '#F8F9FB' }}>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                mb={2}
                p={2}
              >
                <Typography variant="h6">Sub Contents ({subContents?.length})</Typography>
                <Button variant="contained" onClick={() => setOpenCreateSubContentDialog(true)}>
                  New
                </Button>
              </Stack>
              {subContents?.length > 0 && (
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>No</TableCell>
                      <TableCell>Content Title</TableCell>
                      <TableCell>Description</TableCell>
                      <TableCell>Materials</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell> </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {subContents.map((subItem, k) => (
                      <TableRow key={k}>
                        {console.log(subItem)}
                        <TableCell>{k + 1}</TableCell>
                        <TableCell align="left">{subItem.title}</TableCell>
                        <TableCell align="left">{parse(subItem.description)}</TableCell>
                        <TableCell align="center">
                          <Stack direction="row" alignItems="center" spacing={1}>
                            {subItem?.content_materials?.video?.video_id && (
                              <PlayCircleIcon sx={{ color: 'red' }} />
                            )}

                            {subItem?.contentMaterials?.activity_sheet?.document_url?.url ||
                            subItem?.contentMaterials?.student_material?.document_url?.url ||
                            subItem?.contentMaterials?.trainer_material?.document_url?.url ||
                            subItem?.contentMaterials?.trainer_ppt?.document_url?.url ? (
                              <Box
                                component="img"
                                src="/assets/icons/files/ic_pdf.svg"
                                sx={{ width: 22, height: 22 }}
                              />
                            ) : (
                              ''
                            )}
                          </Stack>
                        </TableCell>
                        <TableCell align="left">
                          <Switch
                            checked={subItem?.is_active}
                            onChange={(e) => handleToggle(e, !subItem?.is_active, subItem)}
                          />
                          <Typography variant="caption">
                            {subItem?.is_active ? 'Published' : 'Draft'}
                          </Typography>
                        </TableCell>
                        <TableCell
                          align="left"
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <IconButton
                            color={popover.open ? 'inherit' : 'default'}
                            onClick={(e) => handleOpenPopover(e, subItem)}
                          >
                            <Iconify icon="eva:more-vertical-fill" />
                          </IconButton>

                          <CustomPopover
                            open={Boolean(anchorEl)}
                            anchorEl={anchorEl}
                            onClose={handleClosePopover}
                            arrow="right-top"
                            sx={{ width: 160 }}
                          >
                            <Tooltip
                              title={isUpdateAllowed ? 'Edit' : 'You do not have permission'}
                            >
                              <MenuItem
                                onClick={() =>
                                  isUpdateAllowed && handleEditSubcontentClick(selectedSubItem)
                                }
                                sx={{
                                  color: 'text.primary',
                                  pointerEvents: isUpdateAllowed ? 'auto' : 'none',
                                }}
                              >
                                <Iconify icon="solar:pen-bold" />
                                Edit
                              </MenuItem>
                            </Tooltip>

                            <Divider sx={{ borderStyle: 'dashed' }} />

                            <Tooltip
                              title={isDeleteAllowed ? 'Delete' : 'You do not have permission'}
                            >
                              <MenuItem
                                onClick={() => isDeleteAllowed && handleDelete(selectedSubItem)}
                                sx={{
                                  color: 'error.main',
                                  pointerEvents: isDeleteAllowed ? 'auto' : 'none',
                                }}
                              >
                                <Iconify icon="solar:trash-bin-trash-bold" />
                                Delete
                              </MenuItem>
                            </Tooltip>
                          </CustomPopover>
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

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        onConfirmClick={handleDeleteContetent}
        content={`Are you sure you want to delete ${selectedRow?.title}?`}
        // action={
        //   <Button variant="contained" color="error" onClick={handleDelete}>
        //     Delete
        //   </Button>
        // }
      />
    </>
  );
}

CollapsibleTableRow.propTypes = {
  row: PropTypes.any,
  subContents: PropTypes.any,
  setTableData: PropTypes.func.isRequired,
  setOpenCreateContentDialog: PropTypes.any,
  setOpenContentId: PropTypes.any,
  index: PropTypes.any,
  page: PropTypes.any,
  rowsPerPage: PropTypes.any,
  createdContent: PropTypes.any,
  isAcademyCourse: PropTypes.any,
};

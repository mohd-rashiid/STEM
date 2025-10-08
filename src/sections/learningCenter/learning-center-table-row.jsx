import PropTypes from 'prop-types';

import { TableRow, TableCell, IconButton, Typography, Tooltip } from '@mui/material';
import Label from 'src/components/label/label';

import Iconify from 'src/components/iconify';
import TextMaxLine from 'src/components/text-max-line';
import { useDispatch } from 'react-redux';
// import { usePopover } from 'src/components/custom-popover';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import { useState } from 'react';
import { deleteLearningCenter } from 'src/server/api/learningCenter';

export default function LearningCenterTableRow({
  row,
  selected,
  handleEditClick,
  index,
  page,
  rowsPerPage,
  sort,
  onChangeStatus,
}) {
  const { name, _id, phone, country_code, category, email, contactPerson, location } = row;
  const dispatch = useDispatch();
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);

  const handleDeleteClick = (id) => {
    // setOpenStaffId({
    //   _id,
    //   name,
    // });
    handleCloseMenu();
    setOpenDeleteConfirmDialog(true);
  };
  const handleCloseMenu = () => {
    // setOpen(null);
  };
  const handleCloseDeleteDialog = () => {
    setOpenDeleteConfirmDialog(false);
  };

  const handleDeleteConfirmClick = () => {
    const credentials = {
      dispatch,
      learningCenterId: _id,
      handleCloseDeleteDialog,
    };
    dispatch(deleteLearningCenter(credentials));
  };
  const handleStatus = (value) => {
    switch (value) {
      case 'BASIC':
        return 'success';
      case 'ADVANCED':
        return 'info';
      case 'PREMIUM':
        return 'error';
      default:
        return 'default';
    }
  };
  return (
    <>
      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        onClose={handleCloseDeleteDialog}
        open={openDeleteConfirmDialog}
        // item={[openStaffId.name]}
        title={`Delete ${name}`}
      />
      <TableRow hover selected={selected}>
        <TableCell>
          <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
            {(page - 1) * rowsPerPage + index + 1}
          </Typography>
        </TableCell>
        <TableCell
          sx={{
            maxWidth: '200px',
            minWidth: '150px',
            wordWrap: 'break-word',
            whiteSpace: 'normal',
            pr: 2,
          }}
        >
          <TextMaxLine line={2}>
            <Typography variant="caption">{name || '--'}</Typography>
          </TextMaxLine>
        </TableCell>
        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          {contactPerson}

          <br />
          <Typography variant="caption">
            {phone ? `+${country_code || ''} ${phone}` : '---'}
          </Typography>
        </TableCell>

        {/* <TableCell>
          <Stack direction="row" alignItems="center">
            <Switch
              color="success"
              checked={is_active}
              onChange={(e) => onChangeStatus(_id, e.target.checked)}
            />{' '}
            <Typography variant="caption">Active</Typography>
          </Stack>
        </TableCell> */}
        <TableCell
          sx={{
            maxWidth: '200px',
            minWidth: '150px',
            wordWrap: 'break-word',
            whiteSpace: 'normal',
            pr: 2,
          }}
        >
          <TextMaxLine line={2}>
            <Typography variant="caption">{email || '--'}</Typography>
          </TextMaxLine>
        </TableCell>{' '}
        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          {location || '---'}

          {/* <br />
          <Typography variant="caption">
            {phone ? `+${country_code || ''} ${phone}` : '---'}
          </Typography> */}
        </TableCell>
        <TableCell>
          <Label
            variant="soft"
            color={handleStatus(category) || 'default'}
            sx={{ borderRadius: '6px', px: 1 }}
          >
            {category?.toLowerCase()}
          </Label>
        </TableCell>
        <TableCell align="left" sx={{ px: 1 }}>
          <Tooltip title="Edit">
            <IconButton onClick={() => handleEditClick(row)} sx={{ color: 'gray', ml: 1 }}>
              <Iconify icon="solar:pen-bold" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton onClick={() => handleDeleteClick(_id)} sx={{ color: 'error.main' }}>
              <Iconify icon="eva:trash-2-outline" sx={{ mr: 0 }} />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>
    </>
  );
}

LearningCenterTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  handleEditClick: PropTypes.func,
  index: PropTypes.number,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  sort: PropTypes.string,
  onChangeStatus: PropTypes.any,
};

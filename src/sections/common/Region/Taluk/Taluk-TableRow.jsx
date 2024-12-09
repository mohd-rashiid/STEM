import { useState } from 'react';
import PropTypes from 'prop-types';

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Stack, IconButton, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

import CreateTalukDialog from './TalukCreate';
import ConfirmDialog from '../../DeleteConfirm';

// ----------------------------------------------------------------------

export default function TalukTableRow({ row, selected, onDelete }) {
  const { district, name } = row;

  const [isUpdate, setIsUpdate] = useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    console.log('in row funtion');
    
    setDeleteDialogOpen(false);
    onDelete(row._id); 
  };

  const { state } = district;
  const { country } = state;

  return (
    <>
      <TableRow hover selected={selected}>
        <TableCell>
          <Typography variant="body2">{name}</Typography>
        </TableCell>
        {/* Name */}
        <TableCell>
          <Typography variant="body2">{district?.name}</Typography>
        </TableCell>
        <TableCell>
          <Typography variant="body2">{state?.name}</Typography>
        </TableCell>

        <TableCell align="left">{country?.name}</TableCell>
        <Stack direction="row">
          <IconButton size="large" color="inherit" onClick={() => setIsUpdate(true)}>
            <Iconify icon="eva:edit-fill" />
          </IconButton>
          <IconButton
              size="large"
              color="error"
              onClick={handleDeleteClick} 
            >
              <Iconify icon="eva:trash-2-outline" />
            </IconButton>
        </Stack>
      </TableRow>
      {isUpdate && <CreateTalukDialog open={isUpdate} setOpen={setIsUpdate} isUpdate={row} />}
      {deleteDialogOpen && (
        <ConfirmDialog
          open={deleteDialogOpen}
          setOpen={setDeleteDialogOpen}
          onConfirmClick={handleConfirmDelete}
          title={`Delete ${name}?`}
        />
      )}
    </>
  );
}

TalukTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  onDelete: PropTypes.any,
};

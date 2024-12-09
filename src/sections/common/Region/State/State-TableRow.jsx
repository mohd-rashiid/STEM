import { useState } from 'react';
import PropTypes from 'prop-types';

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Stack, IconButton, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

import CreateStateDialog from './StateCreate';
import DeleteConfirmDialog from '../../DeleteConfirm';

// ----------------------------------------------------------------------

export default function StateTableRow({ row, selected, onDelete }) {

  const { country, name } = row;

  const [isUpdate, setIsUpdate] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };
  const handleConfirmDelete = () => {

    console.log('delte fucntion row');
    
    setDeleteDialogOpen(false);
    onDelete(row._id);   };

  return (
    <>
      <TableRow hover selected={selected}>
        <TableCell>
          <Typography variant="body2">{country?.name}</Typography>
        </TableCell>
        {/* Name */}

        <TableCell align="left">{name}</TableCell>
        <Stack direction="row">
        <IconButton
              size="large"
              color="inherit"
              onClick={() => setIsUpdate(true)} 
            >
              <Iconify icon="eva:edit-fill" />
            </IconButton>
            <IconButton
              size="large"
              color="error"
              onClick={handleDeleteClick} // Open delete confirmation dialog
            >
              <Iconify icon="eva:trash-2-outline" />
            </IconButton>
        </Stack>
      </TableRow>
      {isUpdate && <CreateStateDialog open={isUpdate} setOpen={setIsUpdate} isUpdate={row} />}
      {deleteDialogOpen && (
        <DeleteConfirmDialog
          open={deleteDialogOpen}
          setOpen={setDeleteDialogOpen}
          onConfirmClick={handleConfirmDelete}
          item={row}
          title={name}
        />
      )}
    </>
  );
}

StateTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  onDelete: PropTypes.any,
  
};

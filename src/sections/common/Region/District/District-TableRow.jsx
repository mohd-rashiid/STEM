// import { format } from 'date-fns';
import { useState } from 'react';
import PropTypes from 'prop-types';

// import { Link } from 'react-router-dom';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Stack, IconButton, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

import ConfirmDialog from '../../DeleteConfirm';
import CreateDistrictDialog from './DistrictCreate';

// import { paths } from 'src/routes/routes/paths';

// import { fDate } from 'src/utils/format-time';

// import Label from 'src/components/label';

// ----------------------------------------------------------------------

export default function DistrictTableRow({ row, selected, onDelete }) {

  const { state, name } = row;

  console.log('row district', row);
  
  const [isUpdate, setIsUpdate] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {    
    setDeleteDialogOpen(false);
    onDelete(row._id); 
  };

  return (
    <>
    <TableRow hover selected={selected}>
      <TableCell>
        <Typography variant="body2">{name}</Typography>
      </TableCell>
      {/* Name */}
      <TableCell>
        <Typography variant="body2">{state?.name}</Typography>
      </TableCell>
      <TableCell align="left">{state?.country?.name}</TableCell>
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
          {isUpdate && <CreateDistrictDialog open={isUpdate} setOpen={setIsUpdate} isUpdate={row} />}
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

DistrictTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  onDelete: PropTypes.any,
};

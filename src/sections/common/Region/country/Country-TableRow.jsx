import { useState } from 'react';
import PropTypes from 'prop-types';

import { Stack, TableRow, TableCell, CardMedia, IconButton } from '@mui/material';

import Iconify from 'src/components/iconify';

import ConfirmDialog from '../../DeleteConfirm';
import CreateCountryDialog from './CountryCreate';

export default function CountryTableRow({ row, selected, onDelete, loading }) {
  const { country_code, currency, currency_symbol, flag_image, name } = row;

  const [isUpdate, setIsUpdate] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleClose = () => {
    setDeleteDialogOpen(false);
  };

  const handleConfirmDelete = () => {
    onDelete(row._id, handleClose);
  };

  return (
    <>
      <TableRow hover selected={selected}>
        {/* Flag Image */}
        <TableCell align="left">
          {flag_image && flag_image.url && (
            <CardMedia
              component="img"
              src={flag_image.url}
              alt={`Flag of ${name}`}
              style={{ height: '50px', width: '50px' }}
            />
          )}
        </TableCell>

        {/* Country Details */}
        <TableCell align="left">{name}</TableCell>
        <TableCell align="left">{currency}</TableCell>
        <TableCell align="left">{country_code}</TableCell>
        <TableCell align="left">{currency_symbol}</TableCell>

        {/* Actions */}
        <TableCell>
          <Stack direction="row">
            {/* Edit Button */}
            <IconButton
              size="large"
              color="inherit"
              onClick={() => setIsUpdate(true)} // Open dialog with update data
            >
              <Iconify icon="eva:edit-fill" />
            </IconButton>

            {/* Delete Button */}
            <IconButton
              size="large"
              color="error"
              onClick={handleDeleteClick} // Open delete confirmation dialog
            >
              <Iconify icon="eva:trash-2-outline" />
            </IconButton>
          </Stack>
        </TableCell>
      </TableRow>

      {/* Conditional Rendering for Dialogs */}
      {isUpdate && <CreateCountryDialog open={isUpdate} setOpen={setIsUpdate} isUpdate={row} />}
      {deleteDialogOpen && (
        <ConfirmDialog
          open={deleteDialogOpen}
          setOpen={setDeleteDialogOpen}
          onConfirmClick={handleConfirmDelete}
          title={`Delete ${name}?`}
          loading={loading}
        />
      )}
    </>
  );
}

CountryTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onDelete: PropTypes.func.isRequired, // Prop to handle the delete action
  loading: PropTypes.any,
};

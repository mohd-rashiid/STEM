import * as React from 'react';
import PropTypes from 'prop-types';

import { Dialog, Button, DialogTitle, DialogContent, DialogActions } from '@mui/material';

export default function ConfirmDialog({ open, setOpen, onConfirmClick, title }) {
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="confirm-dialog-title"
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle id="confirm-dialog-title">{title || 'Confirm Action'}</DialogTitle>
      <DialogContent>
        Are you sure you want to proceed? 
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} >
          Cancel
        </Button>
        <Button onClick={onConfirmClick} color="error" variant="contained">
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
}

ConfirmDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  onConfirmClick: PropTypes.func.isRequired,
  title: PropTypes.string,
};
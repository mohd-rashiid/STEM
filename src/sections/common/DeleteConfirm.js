import * as React from 'react';
import PropTypes from 'prop-types';

import { LoadingButton } from '@mui/lab';
import { Dialog, Button, DialogTitle, DialogContent, DialogActions } from '@mui/material';

export default function ConfirmDialog({
  open,
  setOpen,
  onClose,
  content,
  onConfirmClick,
  title,
  loading,
}) {
  // const handleClose = () => {
  //   setOpen(false);
  // };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="confirm-dialog-title"
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle id="confirm-dialog-title">{title || 'Confirm Action'}</DialogTitle>
      <DialogContent>{content || 'Are you sure you want to proceed'}</DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <LoadingButton loading={loading} onClick={onConfirmClick} color="error" variant="contained">
          Confirm
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}

ConfirmDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  onConfirmClick: PropTypes.func.isRequired,
  title: PropTypes.string,
  content: PropTypes.string,
  onClose: PropTypes.string,
  loading: PropTypes.any,
};

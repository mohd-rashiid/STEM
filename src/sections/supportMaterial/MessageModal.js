import React from 'react';
import PropTypes from 'prop-types';

import { green } from '@mui/material/colors';
import { Dialog, Button, Typography, DialogTitle, DialogContent } from '@mui/material';

export default function MessageModal({ message, onClose }) {
  return (
    <Dialog open={!!message} onClose={onClose}>
      <DialogTitle color="green" sx={{ mb: 0, pb: 0 }}>
        Your registration has been successfully completed
      </DialogTitle>

      <DialogTitle color="GrayText" variant="body2">
        <Typography variant="subtitle2" sx={{ color: green[700] }}>
          {/* {schoolDetails?.setPasswordData?.message} */}
        </Typography>
        By using this link, you can create a password. Once you have both the email and password,
        you will be able to login to your dashboard.
      </DialogTitle>
      <DialogContent>
        <Typography>{message}</Typography>
        <Button onClick={onClose} color="primary" variant="contained">
          Close
        </Button>
      </DialogContent>
      {/* <DialogActions>
       <Button variant="outlined" onClick={() => router.push(paths.auth.login_school)}>
         Login
       </Button>
     </DialogActions> */}
    </Dialog>
  );
}
MessageModal.propTypes = {
  message: PropTypes.any,
  onClose: PropTypes.any,
};

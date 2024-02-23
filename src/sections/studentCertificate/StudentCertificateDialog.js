import * as React from 'react';
import PropTypes from 'prop-types';

// import { orange } from '@mui/material/colors';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
import CollectionsIcon from '@mui/icons-material/Collections';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
// @mui
import {
  Stack,
  Dialog,
  Button,
  Avatar,
  Typography,
  DialogTitle,
  DialogContent,
} from '@mui/material';

StudentCertificateDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};

export default function StudentCertificateDialog({ open, setOpen }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        className="partner-type-modal"
      >
        <DialogTitle id="responsive-dialog-title">
          {'Student Certificate '}{' '}
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
            sx={{
              position: 'relative',
              left: '15.5rem',
              top: '-15px',
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ minWidth: '500px' }}>
          <Stack direction="row" justifyContent="center" spacing={7}>
            <Button
              // onClick={() => setCurrentRole(role?.role)}
              variant="outlined"
              color="error"
              className="role-select-card"
              sx={{
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: 'fit-content',
                // p: 2,
                borderRadius: '8px',
                mb: 5,
              }}
            >
              <Avatar sx={{ bgcolor: 'red', mb: 1 }} variant="rounded">
                <PictureAsPdfIcon />
              </Avatar>
              <Typography variant="subtitle2" sx={{ textTransform: 'capitalize' }}>
                PDF
              </Typography>
            </Button>
            <Button
              // onClick={() => setCurrentRole(role?.role)}
              variant="outlined"
              color="info"
              className="role-select-card"
              sx={{
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: 'fit-content',
                // p: 2,
                borderRadius: '8px',
                mb: 5,
              }}
            >
              <Avatar sx={{ bgcolor: 'skyblue', mb: 1 }} variant="rounded">
                <CollectionsIcon />
              </Avatar>
              <Typography variant="subtitle2" sx={{ textTransform: 'capitalize' }}>
                IMAGE
              </Typography>
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </div>
  );
}

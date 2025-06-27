import PropTypes from 'prop-types';

import CloseIcon from '@mui/icons-material/Close';
import { Dialog, IconButton, DialogContent } from '@mui/material';

import Image from 'src/components/image';

export default function PopupBanner({ open, onClose, imageUrl }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      onClick={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          maxWidth: '600px',
          borderRadius: 2,
          overflow: 'hidden',
        },
      }}
    >
      <DialogContent
        sx={{
          position: 'relative',
          p: 0,
          height: { xs: '60vh', sm: '70vh' },
          maxHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}

      >
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 1,
            color: '#fff',
            backgroundColor: 'rgba(0,0,0,0.3)',
            '&:hover': {
              backgroundColor: 'rgba(0,0,0,0.5)',
            },
          }}
        >
          <CloseIcon />
        </IconButton>

        <Image
          alt="Banner"
          src={imageUrl}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'contain', // Ensures image stays within container
            display: 'block',
            // p: 1,
            backgroundColor: 'background.paper',
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

PopupBanner.propTypes = {
  open: PropTypes.any,
  onClose: PropTypes.any,
  imageUrl: PropTypes.any,
};

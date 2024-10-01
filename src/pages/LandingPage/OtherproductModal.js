import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';

import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  Dialog,
  Button,
  CardMedia,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { useRouter } from 'src/routes/hooks';

const image = '/assets/otherproduct/modalimage.png';

OtherProductModal.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
};

export default function OtherProductModal({ open, setOpen }) {
  const theme = useTheme();
  const router = useRouter();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const [seconds, setSeconds] = useState(5);

  const handleClose = () => {
    setOpen(false);
    router?.push('/home');
  };

  // useEffect(() => {
  //   setTimeout(() => {
  //     router?.push('/home');
  //   }, 5000);
  // }, [router]);

  useEffect(() => {
    if (seconds > 0) {
      const timer = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
    return router.push('/home');
  }, [seconds, router]);

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        // onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        PaperProps={{
          sx: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '40vh',
            maxWidth: '700px',
            width: '100%',
            padding: '20px',
          },
        }}
      >
        <DialogTitle
          id="responsive-dialog-title"
          sx={{
            textAlign: 'center',
            fontSize: '1.5rem',
            fontWeight: 'bold',
          }}
        >
          You’ve successfully registered. Thank you!
        </DialogTitle>

        <DialogContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '100%',
            padding: '0 20px',
          }}
        >
          <CardMedia
            component="img"
            src={image}
            alt="modal image"
            style={{
              width: '50vw',
              maxWidth: '140px',
              height: 'auto',
              marginBottom: '20px',
            }}
          />
          <Typography
            variant="caption"
            color="text.disabled"
            fontSize={15}
          >{`You will be redirected to Home page in ${seconds} sec`}</Typography>
        </DialogContent>

        <DialogActions
          sx={{
            display: 'flex',
            justifyContent: 'center',
            width: '100%',

            paddingBottom: '20px',
          }}
        >
          <Button
            onClick={handleClose}
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: '#F49935',
              color: '#fff',
              maxWidth: '500px',
              margin: '0 20px',
              padding: '10px',
              '&:hover': {
                backgroundColor: '#E64A19',
              },
            }}
          >
            Go back to home
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

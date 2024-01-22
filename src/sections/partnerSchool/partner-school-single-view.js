import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import { Stack, Dialog, Typography, DialogTitle, DialogContent } from '@mui/material';

// components
import { clearEnquiryError } from 'src/server/store/enquiry';

import FormProvider from 'src/components/hook-form';

PartnerSchoolSingleViewDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setPartnerSchoolId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function PartnerSchoolSingleViewDialog({
  open,
  setOpen,
  isUpdate,
  setPartnerSchoolId,
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  // console.log(isUpdate);
  const handleClose = () => {
    setOpen(false);
    setPartnerSchoolId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();

  const renderSaleDetails = (
    <Stack spacing={1} sx={{ p: 1 }}>
      <Typography sx={{ fontSize: '12px', fontWeight: '400', color: '#00A76F' }}>
        Partnered School Details
      </Typography>

      <Typography sx={{ fontSize: '16px', fontWeight: '600' }}>{isUpdate?.name}</Typography>

      <Typography sx={{ fontSize: '12px', fontWeight: '400', color: '#919EAB' }}>
        {isUpdate?.partner_code}
      </Typography>

      <Stack sx={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: '5px' }}>
        <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#637381' }}>
          Phone
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>{isUpdate?.phone}</Typography>
      </Stack>
      <Stack sx={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: '5px' }}>
        <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#637381' }}>
          Email
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>{isUpdate?.email}</Typography>
      </Stack>
      <Stack sx={{ marginBottom: '1rem' }}>
        <Typography
          sx={{ fontSize: '14px', fontWeight: '400', color: '#637381', marginBottom: '1rem' }}
        >
          School Address :
        </Typography>
        <div style={{ marginLeft: '5px' }}>
          <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
            {isUpdate?.address?.address_line1}
          </Typography>
          <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
            {isUpdate?.address?.address_line2}
          </Typography>
          <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
            {isUpdate?.address?.country}, {isUpdate?.address?.pincode}
          </Typography>
          <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
            {' '}
            {isUpdate?.address?.district}, {isUpdate?.address?.state}
          </Typography>
          <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
            {isUpdate?.address?.country}
          </Typography>
        </div>
      </Stack>
    </Stack>
  );
  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title" sx={{ padding: '0px', paddingTop: '1rem' }}>
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
            sx={{ position: 'absolute', top: 14, left: '18rem' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ minWidth: '350px' }}>
          <FormProvider>{renderSaleDetails}</FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}

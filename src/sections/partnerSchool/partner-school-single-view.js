import PropTypes from 'prop-types';

import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import { Stack, Dialog, Typography, DialogTitle, DialogContent } from '@mui/material';

// components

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
  };

  const renderSaleDetails = (
    <Stack spacing={1} sx={{ px: 1, py: 2 }}>
      <Typography variant="subtitle2" sx={{ color: '#00A76F' }}>
        Partnered School Details
      </Typography>
      <Typography variant="subtitle1">{isUpdate?.name}</Typography>
      <Typography variant="caption" color="gray">
        {isUpdate?.partner_code}
      </Typography>

      <Stack sx={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Typography color="gray" variant="body2">
          Phone
        </Typography>
        <Typography variant="body2">{isUpdate?.phone}</Typography>
      </Stack>
      <Stack sx={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Typography color="gray" variant="body2">
          Email
        </Typography>
        <Typography variant="body2">{isUpdate?.email}</Typography>
      </Stack>
      <Stack>
        <Typography color="gray" variant="body2" sx={{ mb: 1 }}>
          School Address :
        </Typography>

        <div style={{ marginLeft: '15px' }}>
          <Typography variant="subtitle2">{isUpdate?.address?.address_line1}</Typography>
          <Typography variant="subtitle2">{isUpdate?.address?.address_line2}</Typography>
          <Typography variant="subtitle2">{isUpdate?.address?.pincode}</Typography>
          <Typography variant="subtitle2">
            {isUpdate?.address?.district?._id
              ? isUpdate?.address?.district?.name
              : isUpdate?.address?.other_district}
            ,{' '}
            {isUpdate?.address?.state?._id
              ? isUpdate?.address?.state?.name
              : isUpdate?.address?.other_state}
          </Typography>
          <Typography variant="subtitle2">
            {isUpdate?.address?.country?._id
              ? isUpdate?.address?.country?.name
              : isUpdate?.address?.other_country}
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
        <DialogTitle id="responsive-dialog-title" sx={{ paddingTop: 0 }}>
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
            sx={{ position: 'absolute', top: 5, right: 15, color: 'gray' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ minWidth: '350px', padding: 2 }}>
          <FormProvider>{renderSaleDetails}</FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}

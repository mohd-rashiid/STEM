import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import { Grid, Stack, Dialog, Typography, DialogTitle, DialogContent } from '@mui/material';

import noImage from 'src/assets/other/noImage.png';
// components
import { clearEnquiryError } from 'src/server/store/enquiry';

import Label from 'src/components/label';
import FormProvider from 'src/components/hook-form';

SaleSingleViewDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setSaleId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function SaleSingleViewDialog({ open, setOpen, isUpdate, setSaleId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  console.log(isUpdate);
  const handleClose = () => {
    setOpen(false);
    setSaleId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();

  const renderSaleDetails = (
    <Stack spacing={3} sx={{ p: 3 }}>
      <Stack
        sx={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px dotted #ccc',
          paddingBottom: '1.5rem',
        }}
      >
        <Stack sx={{ display: 'flex', flexDirection: 'row' }}>
          <Grid item>
            {/* <img src={product} alt="product" /> */}
            {isUpdate?.sale_item?.course?.images &&
            isUpdate?.sale_item?.course?.images.length > 0 ? (
              <img
                style={{ width: '48px', height: '48px', borderRadius: '12px' }}
                src={isUpdate?.sale_item?.course?.images[0].url}
                alt="course img"
              />
            ) : (
              <img
                style={{ width: '48px', height: '48px', borderRadius: '12px' }}
                src={noImage} // Replace with the path to your default image
                alt="default img"
              />
            )}
          </Grid>
          <Grid item sx={{ display: 'flex', flexDirection: 'column', marginLeft: '1rem' }}>
            {isUpdate?.sale_item?.course?.title ? (
              <Typography sx={{ fontSize: '14px', fontWeight: '400', marginTop: '1rem' }}>
                {isUpdate?.sale_item?.course?.title}
              </Typography>
            ) : null}
            {isUpdate?.sale_item?.school?.name ? (
              <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                {isUpdate?.sale_item?.school?.name}
              </Typography>
            ) : null}
            {isUpdate?.sale_item?.school?.email ? (
              <Typography sx={{ color: '#919EAB', fontSize: '14px', fontWeight: '400' }}>
                {isUpdate?.sale_item?.school?.email}
              </Typography>
            ) : null}
          </Grid>
        </Stack>
        <Stack sx={{ flexDirection: 'row' }}>
          <Grid item sx={{ mx: '5rem' }}>
            <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>x1</Typography>
          </Grid>
          <Grid item sx={{}}>
            <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
              {' '}
              {/* ₹{isUpdate?.item_price} */}
              ₹150
            </Typography>
          </Grid>
        </Stack>
      </Stack>

      {/* total */}
      <Stack sx={{ justifyContent: 'space-between' }}>
        <Stack sx={{ flexDirection: 'column', marginLeft: 'auto' }}>
          {/* <Grid
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '8px',
            }}
          >
            <Grid sx={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
              <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#919EAB' }}>
                SubTotal
              </Typography>
            </Grid>
            <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
              {' '}
              <Typography sx={{ fontSize: '14px', fontWeight: '400', color: 'black' }}>
                ₹5622
              </Typography>
            </Grid>
          </Grid> */}
          {isUpdate?.discount  && (
            <Grid
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '8px',
              }}
            >
              <Grid sx={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#919EAB' }}>
                  Discount
                </Typography>
              </Grid>
              <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
                {' '}
                <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#22C55E' }}>
                  ₹{isUpdate?.discount}
                </Typography>
              </Grid>
            </Grid>
          )}
          {isUpdate?.item_price && (
            <Grid
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Grid sx={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
                <Typography sx={{ fontSize: '16px', fontWeight: '400', color: 'black' }}>
                  Sub Total
                </Typography>
              </Grid>
              <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
                {' '}
                <Typography sx={{ fontSize: '16px', fontWeight: '400', color: 'black' }}>
                  ₹{isUpdate?.item_price}
                </Typography>
              </Grid>
            </Grid>
          )}
          {isUpdate?.total_price && (
            <Grid
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Grid sx={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
                <Typography sx={{ fontSize: '16px', fontWeight: '600', color: 'black' }}>
                  Total
                </Typography>
              </Grid>
              <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
                {' '}
                <Typography sx={{ fontSize: '16px', fontWeight: '600', color: 'black' }}>
                  ₹{isUpdate?.total_price}
                </Typography>
              </Grid>
            </Grid>
          )}
        </Stack>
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
        <DialogTitle id="responsive-dialog-title">
          Sale Items Details
          {isUpdate?.status && (
            <Label
              variant="soft"
              color={
                (isUpdate?.status === 'approved' && 'success') ||
                (isUpdate?.status === 'processing' && 'warning') ||
                (isUpdate?.status === 'overdue' && 'rejected') ||
                'default'
              }
              sx={{ marginLeft: 2 }}
            >
              {isUpdate?.status}
            </Label>
          )}
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
            sx={{ position: 'absolute', top: 14, left: '31rem' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ minWidth: '550px' }}>
          <FormProvider>{renderSaleDetails}</FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}

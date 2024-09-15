import PropTypes from 'prop-types';

import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import { Box, Grid, Stack, Dialog, Typography, DialogTitle, DialogContent } from '@mui/material';
import ListItemText from '@mui/material/ListItemText';

import noImage from 'src/assets/other/noImage.png';
// components

import Label from 'src/components/label';
import FormProvider from 'src/components/hook-form';

SaleSingleViewDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setSaleId: PropTypes.func,
  saleData: PropTypes.object,
};

export default function SaleSingleViewDialog({ open, setOpen, saleData, setSaleId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  console.log(saleData);
  const handleClose = () => {
    setOpen(false);
    setSaleId({});
  };

  const getSaleItemDetails = () => {
    switch (saleData?.type) {
      case "other":
        return {
          title: saleData?.other_product?.title,
          subtitle: 'Other Product'
        }
      
      case "course":
        return {
          title: saleData?.course?.title,
          subtitle: 'Course'
        }
    
      case "school":
        return {
          title: saleData?.school?.name,
          subtitle: 'School'
        }

      default:
        break;
    }
  };

  const renderSaleDetails = (
    <Stack spacing={3} sx={{}}>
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
            {saleData?.course?.images &&
            saleData?.course?.images.length > 0 ? (
              <img
                style={{ width: '48px', height: '48px', borderRadius: '12px' }}
                src={saleData?.course?.images[0].url}
                alt="course img"
              />
            ) : (
              <img
                style={{ width: '48px', height: '48px', borderRadius: '12px' }}
                src={noImage}
                alt="default img"
              />
            )}
          </Grid>
          <Grid item sx={{ display: 'flex', flexDirection: 'column', marginLeft: '1rem' }}>
            {/* {saleData?.course?.title ? (
              <Typography variant="body2">{saleData?.course?.title}</Typography>
            ) : null}
            {saleData?.school?.name ? (
              <Typography variant="body2">{saleData?.school?.name}</Typography>
            ) : null}
            {saleData?.school?.email ? (
              <Typography variant="body2" sx={{ color: '#919EAB' }}>
                {saleData?.school?.email}
              </Typography>
            ) : null} */}
            
            <ListItemText
              primary={getSaleItemDetails()?.title}
              secondary={getSaleItemDetails()?.subtitle}
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              secondaryTypographyProps={{
                mt: 0.5,
                component: 'span',
                typography: 'caption',
              }}
            />
          </Grid>
        </Stack>
        {/* <Stack sx={{ flexDirection: 'row' }}>
          <Grid item sx={{ mx: '5rem' }}>
            <Typography variant="body2">x1</Typography>
          </Grid>
          <Grid item sx={{}}>
            <Typography variant="subtitle2"> ₹{saleData?.amount}</Typography>
          </Grid>
        </Stack> */}
        <Grid>
          <Typography variant="subtitle2"> ₹ {saleData?.amount}</Typography>
        </Grid>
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
          {saleData?.discount && (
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
                <Typography variant="body2" sx={{ color: '#919EAB' }}>
                  Discount
                </Typography>
              </Grid>
              <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
                {' '}
                <Typography variant="subtitle2" sx={{ color: '#22C55E' }}>
                  ₹ {saleData?.discount}
                </Typography>
              </Grid>
            </Grid>
          )}
          {/* {saleData?.amount && (
            <Grid
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 1,
              }}
            >
              <Grid sx={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
                <Typography variant="body2">Sub Total</Typography>
              </Grid>
              <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
                {' '}
                <Typography variant="subtitle2">₹ {saleData?.amount}</Typography>
              </Grid>
            </Grid>
          )} */}
          {saleData?.amount && (
            <Grid
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Grid sx={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
                <Typography variant="subtitle2">Total</Typography>
              </Grid>
              <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
                <Typography variant="subtitle2">₹ {saleData?.amount}</Typography>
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
          <Stack
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexDirection: 'row',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}
            >
              <Typography variant="subtitle2">Sale Items Details</Typography>
              {saleData?.status && (
                <Label
                  variant="soft"
                  color={
                    (saleData?.status === 'approved' && 'success') ||
                    (saleData?.status === 'processing' && 'warning') ||
                    (saleData?.status === 'overdue' && 'rejected') ||
                    'default'
                  }
                  sx={{ marginLeft: 2 }}
                >
                  {saleData?.status}
                </Label>
              )}
            </Box>
            <IconButton
              edge="end"
              color="inherit"
              onClick={handleClose}
              aria-label="close"
              sx={{ color: 'gray', mx: 0 }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent sx={{ minWidth: '550px', px: 2, pb: 4 }}>
          <FormProvider>{renderSaleDetails}</FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';

import { fCurrency } from 'src/utils/format-number';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';

// ----------------------------------------------------------------------

export default function OrderDetailsItems({
  items,
  taxes,
  shipping,
  discount,
  subTotal,
  totalAmount,
  partnerSchoolDetails,
}) {
  const renderTotal = (
    <Stack
      spacing={2}
      alignItems="flex-end"
      sx={{ my: 3, textAlign: 'right', typography: 'body2' }}
    >
      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Subtotal</Box>
        <Box sx={{ width: 160, typography: 'subtitle2' }}>{fCurrency(subTotal) || '-'}</Box>
      </Stack>

      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Shipping</Box>
        <Box
          sx={{
            width: 160,
            ...(shipping && { color: 'error.main' }),
          }}
        >
          {shipping ? `- ${fCurrency(shipping)}` : '-'}
        </Box>
      </Stack>

      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Discount</Box>
        <Box
          sx={{
            width: 160,
            ...(discount && { color: 'error.main' }),
          }}
        >
          {discount ? `- ${fCurrency(discount)}` : '-'}
        </Box>
      </Stack>

      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Taxes</Box>
        <Box sx={{ width: 160 }}>{taxes ? fCurrency(taxes) : '-'}</Box>
      </Stack>

      <Stack direction="row" sx={{ typography: 'subtitle1' }}>
        <Box>Total</Box>
        <Box sx={{ width: 160 }}>{fCurrency(totalAmount) || '-'}</Box>
      </Stack>
    </Stack>
  );
  console.log(items);
  return (
    <Card sx={{ marginTop: '1rem' }}>
      <CardHeader
        title="  Partnered School Details"
        // action={
        //   <IconButton>
        //     <Iconify icon="solar:pen-bold" />
        //   </IconButton>
        // }
      />

      <Stack
        sx={{
          px: 3,
        }}
      >
        <Scrollbar>
          <Stack sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-around' }}>
            <Stack>
              <ListItemText
                primary={partnerSchoolDetails?.name}
                secondary={partnerSchoolDetails?.email}
                // secondary={partnerSchoolDetails?.phone}
                primaryTypographyProps={{
                  typography: 'body2',
                  mt: 1,
                }}
                secondaryTypographyProps={{
                  component: 'span',
                  color: 'text.disabled',
                  mt: 0.5,
                }}
              />
            </Stack>
            <Stack spacing={1.5} sx={{ p: 3, typography: 'body2' }}>
              <Stack direction="row">
                <Box component="span" sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
                  Address
                </Box>
                {partnerSchoolDetails?.address?.address_line1} <br />
                {partnerSchoolDetails?.address?.address_line2}
              </Stack>
              <Stack direction="row">
                <Box component="span" sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
                  Country
                </Box>
                {partnerSchoolDetails?.address?.country}
              </Stack>
              <Stack direction="row">
                <Box component="span" sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
                  District
                </Box>
                {partnerSchoolDetails?.address?.district}
              </Stack>
              <Stack direction="row">
                <Box component="span" sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
                  Pincode
                </Box>
                {partnerSchoolDetails?.address?.pincode}
              </Stack>
              <Stack direction="row">
                <Box component="span" sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
                  State
                </Box>
                {partnerSchoolDetails?.address?.state}
              </Stack>
              <Stack direction="row">
                <Box component="span" sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
                  Phone number
                </Box>
                {partnerSchoolDetails?.phone}
              </Stack>
            </Stack>
          </Stack>
          {/* {items.map((item) => (
            <Stack
              key={item.id}
              direction="row"
              alignItems="center"
              sx={{
                py: 3,
                minWidth: 640,
                borderBottom: (theme) => `dashed 2px ${theme.palette.background.neutral}`,
              }}
            >
              <Avatar src={item.coverUrl} variant="rounded" sx={{ width: 48, height: 48, mr: 2 }} />

              <ListItemText
                primary={item.name}
                secondary={item.sku}
                primaryTypographyProps={{
                  typography: 'body2',
                }}
                secondaryTypographyProps={{
                  component: 'span',
                  color: 'text.disabled',
                  mt: 0.5,
                }}
              />

              <Box sx={{ typography: 'body2' }}>x{item.quantity}</Box>

              <Box sx={{ width: 110, textAlign: 'right', typography: 'subtitle2' }}>
                {fCurrency(item.price)}
              </Box>
            </Stack>
          ))} */}
        </Scrollbar>

        {/* {renderTotal} */}
      </Stack>
    </Card>
  );
}

OrderDetailsItems.propTypes = {
  discount: PropTypes.number,
  items: PropTypes.any,
  shipping: PropTypes.number,
  subTotal: PropTypes.number,
  taxes: PropTypes.number,
  totalAmount: PropTypes.number,
  partnerSchoolDetails: PropTypes.any,
};

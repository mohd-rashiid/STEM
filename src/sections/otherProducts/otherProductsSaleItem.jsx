import { format } from 'date-fns';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import CopyToClipboard from 'react-copy-to-clipboard';
import { useDispatch, useSelector } from 'react-redux';

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
// import PreviewIcon from '@mui/icons-material/Visibility';
import { Stack, Switch, Typography } from '@mui/material';
// import ContentCopyIcon from '@mui/icons-material/ContentCopy';

import { isNaN } from 'lodash';

import { paths } from 'src/routes/routes/paths';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { frontEndUrl } from 'src/server/api/http';
import { updateOtherProductDetails } from 'src/server/api/otherProduct';

import Iconify from 'src/components/iconify';
import Label from 'src/components/label/label';

// ----------------------------------------------------------------------

export default function OtherProductsTableRowSaleItem({
  row,
  selected,
  activeTab,
  otherProduct,
  taxPercentage,
}) {
  const {
    title,
    offer_price,
    price,
    // partner_commission_amount,
    // partner_commission_percentage,
    createdAt,
    is_active,
    base_price,
  } = row;
  const { partnerDetails } = useSelector((state) => ({
    loading: state.Course.loading,
    partnerDetails: state.partner.profile,
  }));

  const directCommission = otherProduct?.direct_commission;
  const hierarchyCommission = otherProduct?.hierarchy_commission;

  const valuePrice = offer_price || price;
  const finalPrice = valuePrice - base_price;

  // Calculate without tax price value
  const priceWithoutTax = finalPrice / (1 + taxPercentage / 100);

  const finalDirectCommission = priceWithoutTax * (directCommission / 100);
  const finalHierarchyCommission = priceWithoutTax * (hierarchyCommission / 100);



  const { role } = useGetRoles();
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();

  const handleToggleActive = (e, value) => {
    const UpdateCredentials = {
      state: {
        ...row,
        is_active: value,
      },
      otherProductId: row?._id,
      dispatch,
    };

    dispatch(updateOtherProductDetails(UpdateCredentials));
  };

  const handleCopy = () => {
    enqueueSnackbar('Link copied!', { variant: 'success' });
  };

  const formattedDate = createdAt ? format(new Date(createdAt), 'dd MMM yyyy') : '';
  const formattedTitle = title?.replace(/\s+/g, '-');

  const priceDisplay =
    price === 0 ? (
      <Label variant="soft" color="success" sx={{ fontWeight: 'bold' }}>
        Free
      </Label>
    ) : (
      <Stack direction="row" alignItems="center" spacing={1}>
        {offer_price > 0 && (
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', textDecoration: 'line-through' }}
          >
            ₹{price}
          </Typography>
        )}
        <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
          ₹{offer_price > 0 ? offer_price : price}
        </Typography>
      </Stack>
    );

  return (
    <TableRow hover selected={selected}>
      <TableCell>
        <Typography variant="body2">{title}</Typography>
      </TableCell>
      {/* <TableCell align="start">
          <Label
            variant="soft"
            color={category === 'OTHER' ? 'secondary' : 'info'}
            sx={{
              borderRadius: '50px',
              backgroundColor: category === 'OTHER' ? '#C7A5FF' : '#9CD7FF',
              px: 1.5,
              height: 22,
              fontWeight: 600,
              color: category === 'OTHER' ? '#37007B' : '#003B7B',
            }}
          >
            {category?.toLowerCase()}
          </Label>
        </TableCell> */}
      <TableCell align="start">{priceDisplay}</TableCell>
      {/* <TableCell align="left">
        <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
          ₹{partner_commission_amount}{' '}
          <Typography component="span" variant="caption">
            ({partner_commission_percentage?.toFixed(2)}%)
          </Typography>
        </Typography>
      </TableCell> */}
      <TableCell>
        {isNaN(finalDirectCommission) ? 'N/A' : `₹${finalDirectCommission.toFixed(2)}`}
      </TableCell>{' '}
      <TableCell>
        {isNaN(finalHierarchyCommission) ? 'N/A' : `₹${finalHierarchyCommission.toFixed(2)}`}
      </TableCell>
      <TableCell align="left">
        <Typography variant="body2">{formattedDate}</Typography>
      </TableCell>
      {role === 'super_admin' && (
        <TableCell align="left">
          <Switch checked={is_active} onChange={handleToggleActive} />
          <Typography
            sx={{
              ...(!is_active && {
                ml: 2,
              }),
              fontSize: '0.795rem',
            }}
          >
            {is_active ? 'Published' : 'Draft'}
          </Typography>
        </TableCell>
      )}
      <TableCell align="left">
        <Stack direction="row" spacing={1}>
          <Link
            target="_blank"
            to={
              role === 'super_admin'
                ? paths.public.other_product_view(formattedTitle)
                : paths.public.other_product_view(
                    `${formattedTitle}?ref_id=${partnerDetails?.findPartner?.partner_code}`
                  )
            }
          >
            <Label
              variant="soft"
              sx={{
                backgroundColor: '#EAF4FF',
                color: '#005DC7',
                textTransform: 'none',
                cursor: 'pointer',
                borderRadius: '4px',
                px: '12px',
                height: 30,
                fontWeight: 700,
              }}
            >
              Preview
              {/* <PreviewIcon
                sx={{
                  fontSize: '17px',
                }}
              /> */}
            </Label>
          </Link>

          <CopyToClipboard
            text={
              role === 'super_admin'
                ? `${frontEndUrl}${paths.public.other_product_view(formattedTitle)}`
                : `${frontEndUrl}${paths.public.other_product_view(formattedTitle)}?ref_id=${partnerDetails?.findPartner?.partner_code}`
            }
            onCopy={handleCopy}
          >
            <Label
              variant="soft"
              sx={{
                backgroundColor: '#EAF4FF',
                color: '#005DC7',
                textTransform: 'none',
                cursor: 'pointer',
                borderRadius: '4px',
                px: '12px',
                height: 30,
                fontWeight: 700,
              }}
            >
              {/* <ContentCopyIcon
                sx={{
                  fontSize: '17px',
                }}
              /> */}
              <Iconify
                icon="fluent:copy-16-filled"
                sx={{ width: '16px', height: '16px', mr: 0.5 }}
              />
              Copy link
            </Label>
          </CopyToClipboard>
        </Stack>
      </TableCell>
    </TableRow>
  );
}

OtherProductsTableRowSaleItem.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  activeTab: PropTypes.any,
  otherProduct: PropTypes.any,
  taxPercentage: PropTypes.any,
};

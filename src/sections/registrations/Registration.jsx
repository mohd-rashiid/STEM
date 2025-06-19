import { format } from 'date-fns';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Stack, Tooltip, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { fDate } from 'src/utils/format-time';

import Label from 'src/components/label';

// ----------------------------------------------------------------------

export default function RegistrationsTableRow({ row, selected, type, tab, isDetailsReadAllowed }) {
  const {
    name,
    email,
    phone,
    is_paid,
    _id,
    createdAt,
    partner,
    country_code,
    paid_at,
    is_payment_required,
    amount,
    offer_amount,
    title,
  } = row;

  console.log('isDetailsReadAllowed', isDetailsReadAllowed);

  const { role } = useGetRoles();

  const formattedCountryCode = country_code?.startsWith('+')
    ? country_code?.slice(1)
    : `${country_code}`;
  const phoneNumber = country_code ? `+${formattedCountryCode} ${phone}` : phone;

  const formattedDate = createdAt ? format(new Date(createdAt), 'dd MMM yyyy') : '';

  const priceDisplay = !is_payment_required ? (
    <Typography sx={{ color: 'green', fontWeight: 'bold' }}>Free</Typography>
  ) : (
    <Stack direction="row" alignItems="center" spacing={1}>
      {offer_amount > 0 && (
        <Typography variant="caption" sx={{ textDecoration: 'line-through' }}>
          ₹{offer_amount + amount}
        </Typography>
      )}
      <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
        ₹{amount}
      </Typography>
    </Stack>
  );

  const ispaid = is_paid ? 'Paid' : 'Unpaid';

  return (
    <TableRow hover selected={selected}>
      <TableCell>
        <Stack direction="column" spacing={0.5}>
          <Typography variant="body2">{formattedDate}</Typography>
          <Typography variant="body2" sx={{ fontSize: '0.75rem', color: 'gray' }}>
            {createdAt ? format(new Date(createdAt), 'hh:mm a') : ''}
          </Typography>
        </Stack>
      </TableCell>
      {/* Name */}

      <TableCell>{name}</TableCell>

      <TableCell>
        <Stack direction="column" spacing={0.5}>
          <Typography>{email}</Typography>
          <Typography>{phoneNumber}</Typography>
        </Stack>
      </TableCell>

      <TableCell>{title || row?.other_product?.title}</TableCell>

      {(role === 'super_admin' ||
        type === 'country_head' ||
        type === 'sub_head' ||
        role === 'member') &&
        (tab === 'subpartner' || !tab) && (
          <TableCell>{partner?.name ? partner?.name : '---'}</TableCell>
        )}

      {is_payment_required ? (
        <TableCell>
          <Stack display="flex" flexDirection="column" alignItems="start" gap={0.5}>
            <Label
              variant="soft"
              color={ispaid === 'Paid' ? 'success' : 'error'}
              sx={{ borderRadius: '2px' }}
            >
              {ispaid}
            </Label>
            <Typography variant="caption">{fDate(paid_at)}</Typography>
          </Stack>
        </TableCell>
      ) : (
        <TableCell>
          <Label variant="soft" color="default" sx={{ borderRadius: '2px' }}>
            N/A
          </Label>
        </TableCell>
      )}

      <TableCell>{priceDisplay}</TableCell>

      <TableCell align="left">
        <Stack direction="row" alignItems="center" spacing={1}>
          <Tooltip title={isDetailsReadAllowed ? 'View' : 'You do not have permission'}>
            <span>
              <Link
                to={
                  role === 'super_admin' || role === 'member'
                    ? paths.dashboard.registration_view(_id)
                    : paths.dashboard.registration_view_partner(_id)
                }
                style={{ pointerEvents: isDetailsReadAllowed ? 'auto' : 'none' }}
              >
                <Label
                  variant="soft"
                  sx={{
                    backgroundColor: '#EAF4FF',
                    color: isDetailsReadAllowed ? 'blue' : 'gray',
                    textTransform: 'none',
                    Px: 10,
                    cursor: 'pointer',
                  }}
                >
                  View
                </Label>
              </Link>
            </span>
          </Tooltip>
        </Stack>
      </TableCell>
    </TableRow>
  );
}

RegistrationsTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  type: PropTypes.any,
  tab: PropTypes.any,
  isDetailsReadAllowed: PropTypes.any,
};

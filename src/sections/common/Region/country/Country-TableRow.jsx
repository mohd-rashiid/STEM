// import { format } from 'date-fns';
import PropTypes from 'prop-types';
// import { Link } from 'react-router-dom';

import { CardMedia } from '@mui/material';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

// import { paths } from 'src/routes/routes/paths';

// import { useGetRoles } from 'src/hooks/useHandleSessions';

// import { fDate } from 'src/utils/format-time';

// import Label from 'src/components/label';

// ----------------------------------------------------------------------

export default function CountryTableRow({ row, selected, type, tab }) {
  console.log('row uhiujkjknkj', row);

  const {
    country_code,
    // createdAt,
    currency,

    currency_symbol,
    flag_image,
    name,
  } = row;

  //
  //   const formattedCountryCode = country_code?.startsWith('+')
  //     ? country_code?.slice(1)
  //     : `${country_code}`;
  //   const phoneNumber = country_code ? `+${formattedCountryCode} ${phone}` : phone;

  //   const formattedDate = createdAt ? format(new Date(createdAt), 'dd MMM yyyy') : '';

  return (
    <TableRow hover selected={selected}>
      {/* <TableCell>
        <Stack direction="column" spacing={0.5}>
          <Typography variant="body2">{formattedDate}</Typography>
          <Typography variant="body2" sx={{ fontSize: '0.75rem', color: 'gray' }}>
            {createdAt ? format(new Date(createdAt), 'hh:mm a') : ''}
          </Typography>
        </Stack>
      </TableCell> */}
      {/* Name */}

      <TableCell align="left">
        {flag_image && flag_image.url && (
          <CardMedia
            component="img"
            src={flag_image.url}
            alt={`Flag of ${name}`}
            style={{ height: '50px', width: '50px' }}
          />
        )}
      </TableCell>
      <TableCell align="left">{name}</TableCell>

      <TableCell align="left">{currency}</TableCell>

      <TableCell align="left">{country_code}</TableCell>
      <TableCell align="left">{currency_symbol}</TableCell>
    </TableRow>
  );
}

CountryTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  type: PropTypes.any,
  tab: PropTypes.any,
};

import PropTypes from 'prop-types';

import { Typography } from '@mui/material';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

// ----------------------------------------------------------------------

export default function TalukTableRow({ row, selected, type, tab }) {
  const { district, name } = row;

  const { state, country } = district;

  return (
    <TableRow hover selected={selected}>
      <TableCell>
        <Typography variant="body2">{name}</Typography>
      </TableCell>
      {/* Name */}
      <TableCell>
        <Typography variant="body2">{district?.name}</Typography>
      </TableCell>
      <TableCell>
        <Typography variant="body2">{state}</Typography>
      </TableCell>

      <TableCell align="left">{country}</TableCell>
    </TableRow>
  );
}

TalukTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  type: PropTypes.any,
  tab: PropTypes.any,
};

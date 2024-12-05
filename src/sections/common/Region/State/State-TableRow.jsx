import PropTypes from 'prop-types';

import {  Typography } from '@mui/material';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';


// ----------------------------------------------------------------------

export default function StateTableRow({ row, selected, type, tab }) {
  console.log('row state', row);

  const { country, name } = row;


  return (
    <TableRow hover selected={selected}>
      <TableCell>
        <Typography variant="body2">{country?.name}</Typography>
      </TableCell>
      {/* Name */}

      <TableCell align="left">{name}</TableCell>
    </TableRow>
  );
}

StateTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  type: PropTypes.any,
  tab: PropTypes.any,
};

// import { format } from 'date-fns';
import PropTypes from 'prop-types';
// import { Link } from 'react-router-dom';

import {  Typography } from '@mui/material';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

// import { paths } from 'src/routes/routes/paths';


// import { fDate } from 'src/utils/format-time';

// import Label from 'src/components/label';

// ----------------------------------------------------------------------

export default function DistrictTableRow({ row, selected, type, tab }) {
  console.log('row state', row);

  const { state, name } = row;


  return (
    <TableRow hover selected={selected}>
      <TableCell>
        <Typography variant="body2">{name}</Typography>
      </TableCell>
      {/* Name */}
      <TableCell>
        <Typography variant="body2">{state?.name}</Typography>
      </TableCell>
      <TableCell align="left">{state?.country?.name}</TableCell>
    </TableRow>
  );
}

DistrictTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  type: PropTypes.any,
  tab: PropTypes.any,
};

// import { format } from 'date-fns';
import PropTypes from 'prop-types';

// import { Link } from 'react-router-dom';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Stack, IconButton, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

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
      <Stack direction="row">
          <IconButton
            size="large"
            color="inherit"
            // onClick={() => handleEditClick(item)}
          >
            <Iconify icon="eva:edit-fill" />
          </IconButton>
          <IconButton
            size="large"
            color="error"
            // onClick={() => handleDeleteClick(item)}
          >
            <Iconify icon="eva:trash-2-outline" />
          </IconButton>
        </Stack>
    </TableRow>
  );
}

DistrictTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  type: PropTypes.any,
  tab: PropTypes.any,
};

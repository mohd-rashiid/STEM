import PropTypes from 'prop-types';

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Stack, IconButton, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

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
      <Stack direction="row" >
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

StateTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  type: PropTypes.any,
  tab: PropTypes.any,
};

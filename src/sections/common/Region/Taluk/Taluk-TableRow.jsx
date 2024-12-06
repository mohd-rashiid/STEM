import PropTypes from 'prop-types';

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Stack, IconButton, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function TalukTableRow({ row, selected, type, tab }) {
  const { district, name } = row;

  console.log('row taluk',row);
  

  const { state } = district;
  const {country} = state;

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
        <Typography variant="body2">{state?.name}</Typography>
      </TableCell>

      <TableCell align="left">{country?.name}</TableCell>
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

TalukTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  type: PropTypes.any,
  tab: PropTypes.any,
};

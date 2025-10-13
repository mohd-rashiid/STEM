import PropTypes from 'prop-types';

import { Stack, Switch, TableRow, TableCell, IconButton, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';
import TextMaxLine from 'src/components/text-max-line';
// import { usePopover } from 'src/components/custom-popover';

export default function MemberTableRow({
  row,
  selected,
  handleEditClick,
  index,
  page,
  rowsPerPage,
  sort,
  onChangeStatus,
}) {
  const { name, _id, is_active, phone, country_code, member_role } = row;

  return (
    <TableRow hover selected={selected}>
      <TableCell>
        <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
          {(page - 1) * rowsPerPage + index + 1}
        </Typography>
      </TableCell>

      <TableCell
        sx={{
          maxWidth: '200px',
          minWidth: '150px',
          wordWrap: 'break-word',
          whiteSpace: 'normal',
          pr: 2,
        }}
      >
        <TextMaxLine line={2}>
          <Typography variant="caption">{name || '--'}</Typography>
        </TextMaxLine>
      </TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {phone ? `+${country_code || ''}-${phone}` : '---'}
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>{member_role?.title || '---'}</TableCell>

      <TableCell>
        <Stack direction="row" alignItems="center">
          <Switch
            color="success"
            checked={is_active}
            onChange={(e) => onChangeStatus(_id, e.target.checked)}
          />{' '}
          <Typography variant="caption">Active</Typography>
        </Stack>
      </TableCell>

      <TableCell align="left" sx={{ px: 1 }}>
        <IconButton onClick={() => handleEditClick(row)} sx={{ color: 'gray', ml: 1 }}>
          <Iconify icon="solar:pen-bold" />
        </IconButton>
        {/* <IconButton onClick={() => handleViewClick(_id)} sx={{ color: 'gray' }}>
          <Iconify icon="solar:eye-bold" />
        </IconButton> */}
      </TableCell>
    </TableRow>
  );
}

MemberTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  handleEditClick: PropTypes.func,
  index: PropTypes.number,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  sort: PropTypes.string,
  onChangeStatus: PropTypes.any,
};

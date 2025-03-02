import PropTypes from 'prop-types';

import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
// import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import { Stack, Typography, ListItemText } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { fDate, fTime } from 'src/utils/format-time';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function OrderTableRow({
  row,
  selected,
  onSelectRow,
  onViewRow,
  handleViewClick,
  onDeleteRow,
  loading,
  colSpan,
  index,
  page,
  rowsPerPage,
}) {
  const { _id, student, course, createdAt, price, order_id, is_paid } = row;
  // const navigate = useNavigate();
  const confirm = useBoolean();
  const popover = usePopover();

  // const phoneNumber = country_code ? `+${country_code} ${phone}` : phone;

  // const handleStatus = () => {
  //   if (status === 'PENDING') {
  //     return {
  //       label: 'Pending',
  //       color: 'warning',
  //     };
  //   }
  //   if (status === 'COMPLETED') {
  //     return {
  //       label: 'Completed',
  //       color: 'success',
  //     };
  //   }
  //   if (status === 'FAILED') {
  //     return {
  //       label: 'Failed',
  //       color: 'error',
  //     };
  //   }
  //   return {
  //     label: '',
  //     color: '',
  //   };
  // };
  return (
    <>
      {/* {loading ? (
        <TableRow>
          <TableCell colSpan={colSpan + 1} align="center">
            <CircularProgress size="16px" />
          </TableCell>
        </TableRow>
      ) : ( */}
      <TableRow hover selected={selected}>
        {/* <TableCell padding="checkbox">
            <Checkbox checked={selected} onClick={onSelectRow} />
          </TableCell> */}
        <TableCell>
          <ListItemText
            primary={fDate(createdAt)}
            secondary={fTime(createdAt)}
            primaryTypographyProps={{ typography: 'body2', noWrap: true }}
            secondaryTypographyProps={{
              mt: 0.5,
              component: 'span',
              typography: 'caption',
            }}
          />
        </TableCell>
        <TableCell>
          <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="body2">
            {order_id || '---'}
          </Typography>
        </TableCell>

        <TableCell>
          <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="body2">
            {student?.name || '---'}
          </Typography>
        </TableCell>

        <TableCell align="left">
          <Typography variant="body2">{course?.title || '---'}</Typography>
        </TableCell>

        <TableCell align="left">
          <Typography variant="body2">{price || 0}</Typography>
        </TableCell>
        <TableCell>
          {/* <Label variant="soft" color={is_paid ? 'success': 'default'}>
          {is_paid ? 'Paid' : 'Unpaid'}
          </Label> */}
          <Stack
            sx={{
              backgroundColor: is_paid ? '#22C55E' : '#637381',
              color: 'white',
              borderRadius: '6px',
              textAlign: 'center',
              display: 'inline-block',
              padding: '4px 18px',
            }}
          >
            <Typography fontSize={12} fontWeight={700}>
              {is_paid ? 'Paid' : 'Unpaid'}
            </Typography>
          </Stack>
        </TableCell>

        <TableCell sx={{ px: 1 }}>
          <Iconify
            icon="solar:eye-bold"
            sx={{ cursor: 'pointer' }}
            onClick={() => onViewRow(row)}
          />
        </TableCell>
      </TableRow>
      {/* )} */}

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        {/* <MenuItem>
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem> */}

        {/* <MenuItem onClick={() => handleEditClick(row)}>
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem> */}
        <MenuItem onClick={() => handleViewClick(_id)}>
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem>
        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuItem
          onClick={() => {
            confirm.onTrue();
            popover.onClose();
          }}
          sx={{ color: 'error.main' }}
        >
          <Iconify icon="solar:trash-bin-trash-bold" />
          Delete
        </MenuItem>
      </CustomPopover>
    </>
  );
}

OrderTableRow.propTypes = {
  onDeleteRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onViewRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
  handleViewClick: PropTypes.any,
  index: PropTypes.any,
  rowsPerPage: PropTypes.any,
  page: PropTypes.any,
};

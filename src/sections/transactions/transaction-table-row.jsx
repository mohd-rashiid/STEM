import PropTypes from 'prop-types';

import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
// import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import { Typography, ListItemText } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { fDate, fTime } from 'src/utils/format-time';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function TransactionTableRow({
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
  const { _id, transaction_type, user, createdAt, amount, status, payment_transaction_id } = row;
  // const navigate = useNavigate();
  const confirm = useBoolean();
  const popover = usePopover();

  // const phoneNumber = country_code ? `+${country_code} ${phone}` : phone;

  const handleStatus = () => {
    if (status === 'PENDING') {
      return {
        label: 'Pending',
        color: 'warning',
      };
    }
    if (status === 'SUCCESS') {
      return {
        label: 'Success',
        color: 'success',
      };
    }
    if (status === 'ERRORED') {
      return {
        label: 'Errored',
        color: 'error',
      };
    }
    if (status === 'FAILED') {
      return {
        label: 'Failed',
        color: 'error',
      };
    }
    return {
      label: '',
      color: '',
    };
  };

  const handleType = () => {
    if (transaction_type === 'COURSE') {
      return {
        label: 'Course',
        color: 'info',
      };
    }
    if (transaction_type === 'REGISTRATION') {
      return {
        label: 'Registration',
        color: 'primary',
      };
    }

    return {
      label: '',
      color: '',
    };
  };
  return (
    <>
      <TableRow hover selected={selected}>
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
            {user?.name || '---'}
          </Typography>
        </TableCell>
        <TableCell>
          <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="body2">
            {payment_transaction_id || '---'}
          </Typography>
        </TableCell>

        <TableCell>
          {/* <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="body2">
            {transaction_type || '---'}
          </Typography> */}

          <Label variant="soft" color={handleType()?.color}>
            {handleType()?.label}
          </Label>
        </TableCell>

        <TableCell align="left">
          <Typography variant="body2">{amount || 0}</Typography>
        </TableCell>
        <TableCell>
          <Label variant="soft" color={handleStatus()?.color}>
            {handleStatus()?.label}
          </Label>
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

TransactionTableRow.propTypes = {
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

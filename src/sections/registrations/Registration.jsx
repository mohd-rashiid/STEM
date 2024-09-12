import { format } from 'date-fns';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import { Stack, Typography } from '@mui/material';
import IconButton from '@mui/material/IconButton';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { deletePartnerCommission } from 'src/server/api/partnerCommission';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function RegistrationsTableRow({
  row,
  selected,
  onSelectRow,
  onViewRow,
  onEditRow,
  onDeleteRow,
  loading,
  colSpan,
  handleEditClick,
  index,
  page,
  rowsPerPage,
}) {
  const { name, email, phone, is_paid, _id, createdAt } = row;
  const { title, offer_price, price, is_payment_required } = row.other_product;

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();

  // Handle Delete Confirmation
  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      partnerCommissionId: id,
      dispatch,
    };
    dispatch(deletePartnerCommission(credentials));
    confirm.onFalse();
  };

  const formattedDate = createdAt ? format(new Date(createdAt), 'MM/dd/yyyy') : '';

  const priceDisplay =
    price === 0 ? (
      <Typography   sx={{color:'green', fontWeight:"bold"}}>
        Free
      </Typography>
    ) : (
      <Stack direction="row" alignItems="center" spacing={1}>
        {offer_price > 0 && (
          <Typography variant="caption" sx={{ color: 'black', textDecoration: 'line-through' }}>
            ₹{price}
          </Typography>
        )}
        <Typography variant="caption" sx={{ color: 'black', fontWeight: 'bold' }}>
          ₹{offer_price > 0 ? offer_price : price}
        </Typography>
      </Stack>
    );

  const ispaid = is_paid ? 'Paid' : 'Unpaid';

  return (
    <>
      <TableRow hover selected={selected}>
        <TableCell>
          <Stack direction="column" spacing={0.5}>
            <Typography variant="body2">{formattedDate}</Typography>
            <Typography variant="caption" sx={{ color: 'gray' }}>
              {createdAt ? format(new Date(createdAt), 'HH:mm:ss') : ''}
            </Typography>
          </Stack>
        </TableCell>

        {/* Name */}


        <TableCell>{name}</TableCell>

        <TableCell>
          <Stack direction="column" spacing={0.5}>
            <Typography variant="body2">{phone}</Typography>
            <Typography variant="caption" sx={{ color: 'gray' }}>
              {email}
            </Typography>
          </Stack>
        </TableCell>

        <TableCell>{title}</TableCell>

        {is_payment_required ? <TableCell>{ispaid}</TableCell> : <TableCell><Label variant="soft"  color="default">
         N/A</Label></TableCell>}

        <TableCell>{priceDisplay}</TableCell>

        <TableCell align="left">
          <Stack direction="row" alignItems="center" spacing={1}>
            <Label
              variant="soft"
              sx={{ backgroundColor: '#cefad0', color: 'blue', textTransform: 'none', Px: 10   }}
              onClick={() => onViewRow(row)}
            >
              View
            </Label>
          </Stack>
        </TableCell>

        {/* More options for Super Admin */}
        {role === 'super_admin' && (
          <TableCell align="right" sx={{ px: 1 }}>
            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </TableCell>
        )}
      </TableRow>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        <MenuItem
          onClick={() => {
            handleEditClick(row);
            popover.onClose();
          }}
        >
          <Iconify icon="solar:pen-bold" />
          Edit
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

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content="Are you sure you want to delete?"
        action={
          <Button variant="contained" color="error" onClick={() => handleDeleteConfirmClick(_id)}>
            Delete
          </Button>
        }
      />
    </>
  );
}

RegistrationsTableRow.propTypes = {
  onDeleteRow: PropTypes.func,
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onViewRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
  handleEditClick: PropTypes.func,
  index: PropTypes.any,
  rowsPerPage: PropTypes.any,
  page: PropTypes.any,
};

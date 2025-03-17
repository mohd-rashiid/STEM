import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

// import Button from '@mui/material/Button';
// import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
// import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import ListItemText from '@mui/material/ListItemText';
// import IconButton from '@mui/material/IconButton';
import { Switch, Tooltip, Typography } from '@mui/material';

// import { useBoolean } from 'src/hooks/use-boolean';

import { fDate, fTime } from 'src/utils/format-time';

import { updateSubscriptionPaymentStatus } from 'src/server/api/subscription';

import Label from 'src/components/label';
// import Label from 'src/components/label';
// import Iconify from 'src/components/iconify';
// import { ConfirmDialog } from 'src/components/custom-dialog';
// import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function SubscriptionTableRow({
  row,
  selected,
  onSelectRow,
  onViewRow,
  onEditRow,
  onDeleteRow,
  loading,
  colSpan,
  index,
  page,
  rowsPerPage,
  subscriptionPage,
}) {
  const {
    createdAt,
    school,
    lab_model,
    start_date,
    end_date,
    // lab_amount,
    // course_amount,
    // discount,
    total_amount,
    payment_status,
  } = row;
  // const confirm = useBoolean();
  // const popover = usePopover();
  const dispatch = useDispatch();

  const handlePaymentStatus = (e, value) => {
    const credentials = {
      state: {
        payment_status: value ? 'paid' : 'unpaid',
      },
      subscriptionId: row?._id,
      subscriptionPage,
      dispatch,
    };
    dispatch(updateSubscriptionPaymentStatus(credentials));
  };

  return (
    <>
      <TableRow hover selected={selected}>
        <TableCell>
          <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
            {(page - 1) * rowsPerPage + index + 1}
          </Typography>
        </TableCell>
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
        <TableCell align="start">{school?.name}</TableCell>
        <TableCell align="start">{lab_model?.title}</TableCell>
        <TableCell align="start">{fDate(start_date)}</TableCell>
        <TableCell align="start">{fDate(end_date)}</TableCell>
        {/* <TableCell align="center">{lab_amount}</TableCell>
        <TableCell align="center">{course_amount}</TableCell>
        <TableCell align="center">{discount}</TableCell> */}
        <TableCell align="center">{total_amount}</TableCell>
        <TableCell align="start">
          {payment_status === 'paid' ? (
            <Label variant="soft" color={payment_status === 'paid' ? 'success' : 'error'}>
              {payment_status}
            </Label>
          ) : (
            <Tooltip title="Change Payment Status" arrow>
              <Switch
                color="success"
                checked={payment_status === 'paid'}
                onChange={handlePaymentStatus}
              />
            </Tooltip>
          )}
        </TableCell>

        {/* <TableCell align="right" sx={{ px: 1 }}>
          <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell> */}
      </TableRow>

      {/* <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      > */}
      {/* <MenuItem
          onClick={() => {
            onViewRow();
            popover.onClose();
          }}
        >
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem> */}

      {/* <MenuItem
          onClick={() => {
            onEditRow();
            popover.onClose();
          }}
        >
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuItem
          onClick={() => {
            // confirm.onTrue();
            onDeleteRow();
            popover.onClose();
          }}
          sx={{ color: 'error.main' }}
        >
          <Iconify icon="solar:trash-bin-trash-bold" />
          Delete
        </MenuItem> */}
      {/* </CustomPopover> */}

      {/* <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content="Are you sure want to delete subscription ?"
        action={
          <Button variant="contained" color="error">
            Delete
          </Button>
        }
      /> */}
    </>
  );
}

SubscriptionTableRow.propTypes = {
  onDeleteRow: PropTypes.func,
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onViewRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
  index: PropTypes.any,
  rowsPerPage: PropTypes.any,
  page: PropTypes.any,
  subscriptionPage: PropTypes.any,
};

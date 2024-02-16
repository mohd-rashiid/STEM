import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import ListItemText from '@mui/material/ListItemText';
import { Typography, CircularProgress } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { CurrencySwitch } from 'src/hooks/use-currency';
import { useGetRoles, useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { fDate, fTime } from 'src/utils/format-time';

import Label from 'src/components/label';
// ----------------------------------------------------------------------

export default function EarningTableRow({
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
}) {
  const {
    commission_percentage,
    partner_type,
    total_price,
    createdAt,
    status,
    commission_amount,
    partner,
  } = row;
  const currency = CurrencySwitch();
  const { role } = useGetRoles();
  const { data: partnerType } = useGetEncryptLocalData('partnerType');
  console.log((page - 1) * rowsPerPage + index + 1);
  console.log(partnerType);

  return (
    <>
      {loading ? (
        <TableRow>
          <TableCell colSpan={colSpan + 1} align="center">
            <CircularProgress size="16px" />
          </TableCell>
        </TableRow>
      ) : (
        <TableRow hover selected={selected}>
          {/* <TableCell padding="checkbox">
            <Checkbox checked={selected} onClick={onSelectRow} />
          </TableCell> */}
          <TableCell>
            <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
              {(page - 1) * rowsPerPage + index + 1}
            </Typography>
          </TableCell>
          <TableCell>
            <ListItemText
              primary={`${fDate(createdAt)} ${fTime(createdAt)}`}
              // secondary={fTime(createdAt)}
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              // secondaryTypographyProps={{
              //   mt: 0.5,
              //   component: 'span',
              //   typography: 'caption',
              // }}
            />
          </TableCell>

          <TableCell align="left">
            <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
              {currency} {total_price}
            </Typography>
          </TableCell>

          <TableCell>
            <ListItemText
              primary={
                <>
                  {commission_amount}&nbsp;
                  <span style={{ color: 'gray' }}>({commission_percentage}%)</span>
                </>
              }
              // secondary={`${commission_percentage}%`}
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              // secondaryTypographyProps={{
              //   mt: 0.5,
              //   component: 'span',
              //   typography: 'caption',
              // }}
            />
          </TableCell>
          {(partnerType === 'country_head' ||
            role === 'super_admin') && (
              <>
                <TableCell align="left">
                  <Link to={paths.dashboard.partner_view(partner?._id)}>
                    <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                      {partner?.name || '---'}
                    </Typography>
                  </Link>
                </TableCell>
                <TableCell align="left">
                  <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                    {partner_type || '---'}
                  </Typography>
                </TableCell>
              </>
            )}

          {/* {role === 'super_admin' && (
            <>
              <TableCell align="left">
                <Link to={paths.dashboard.partner_view(partner?._id)}>
                  <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                    {partner?.name || '---'}
                  </Typography>
                </Link>
              </TableCell>
              <TableCell align="left">
                <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                  {partner_type || '---'}
                </Typography>
              </TableCell>
            </>
          )} */}

          <TableCell>
            <Label
              variant="soft"
              color={
                (status === 'paid' && 'success') ||
                (status === 'pending' && 'warning') ||
                (status === 'overdue' && 'error') ||
                'default'
              }
            >
              {status}
            </Label>
          </TableCell>

          {/* <TableCell align="right" sx={{ px: 1 }}>
          <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell> */}
        </TableRow>
      )}
      {/* <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        <MenuItem
          onClick={() => {
            onViewRow();
            popover.onClose();
          }}
        >
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem>

        <MenuItem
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
        content="Are you sure want to delete?"
        action={
          <Button variant="contained" color="error" onClick={onDeleteRow}>
            Delete
          </Button>
        }
      /> */}
    </>
  );
}

EarningTableRow.propTypes = {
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
};

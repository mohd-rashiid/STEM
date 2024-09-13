import { format } from 'date-fns';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { useDispatch } from 'react-redux';
import CopyToClipboard from 'react-copy-to-clipboard';

import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import { Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { frontEndUrl } from 'src/server/api/http';
import { deletePartnerCommission } from 'src/server/api/partnerCommission';

import Iconify from 'src/components/iconify';
import Label from 'src/components/label/label';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function OtherProductsTableRow({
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
  const { title, category, offer_price, price, partner_commission_amount, _id, createdAt } = row;

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();
  const { enqueueSnackbar } = useSnackbar();

  const handleCopy = () => {
    enqueueSnackbar('Link copied!', { variant: 'success' });
  };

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
  const formattedTitle = title?.replace(/\s+/g, '-');

  const priceDisplay =
    price === 0 ? (
      <Label variant="soft" backgroundColor="success" color="success">
        Free
      </Label>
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

  return (
    <>
      <TableRow hover selected={selected}>
        <TableCell>{title}</TableCell>

        <TableCell align="start">
          <Label
            variant="soft"
            color={category === 'OTHER' ? 'secondary' : 'success'}
            sx={{ borderRadius: '50px', px: 2 }}
          >
            {category.charAt(0).toUpperCase() + category.slice(1).toLowerCase()}
          </Label>
        </TableCell>

        <TableCell align="start">{priceDisplay}</TableCell>

        <TableCell align="left">
          <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
            <>₹{partner_commission_amount}</>
          </Typography>
        </TableCell>

        <TableCell align="left">
          <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
            {formattedDate}
          </Typography>
        </TableCell>

        <TableCell align="left">
          <Stack direction="row" alignItems="center" spacing={1}>
            <Link target="_blank" to={paths.public.other_product_view(formattedTitle)}>
              <Label
                variant="soft"
                sx={{
                  backgroundColor: '#EAF4FF',
                  color: 'blue',
                  textTransform: 'none',
                  p: 2,
                  cursor: 'pointer',
                }}
              >
                Preview
              </Label>
            </Link>
            {role === 'super_admin' ? (
              <Link to={paths.dashboard.update_otherproduct(_id)}>
                <Label
                  variant="soft"
                  sx={{
                    backgroundColor: '#EAF4FF',
                    color: 'blue',
                    textTransform: 'none',
                    p: 2,
                    cursor: 'pointer',
                  }}
                >
                  Edit
                </Label>
              </Link>
            ) : (
              <CopyToClipboard
                text={`${frontEndUrl}${paths.public.other_product_view(formattedTitle)}`}
                onCopy={handleCopy}
              >
                <Label
                  variant="soft"
                  color="primary"
                  sx={{
                    backgroundColor: '#EAF4FF',
                    color: 'blue',
                    textTransform: 'none',
                    p: 2,
                    cursor: 'pointer',
                  }}
                >
                  Copy link
                </Label>
              </CopyToClipboard>
            )}
          </Stack>
        </TableCell>

        {/* {role === 'super_admin' && (
          <TableCell align="right" sx={{ px: 1 }}>
            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </TableCell>
        )} */}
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

OtherProductsTableRow.propTypes = {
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

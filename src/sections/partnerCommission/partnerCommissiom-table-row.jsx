import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Chip, Stack, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';
// import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { deletePartnerCommission } from 'src/server/api/partnerCommission';

import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function PartnerCommissionTableRow({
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
  isDeleteAllowed,
  isUpdateAllowed,
}) {
  const { country, partner_type, hierarchy_commission, direct_commission, _id, type, priority } =
    row;
  // const navigate = useNavigate();
  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();

  // const router = useRouter();
  // console.log(row);
  // const handleEditClick = (_id) => {
  //   navigate(paths.dashboard.sale_view(_id), {
  //     state: _id,
  //   });
  // };
  // eslint-disable-next-line no-shadow
  // const handleViewClick = (_id) => {
  //   router.push({
  //     pathname: paths.dashboard.partnership_schools_view(_id),
  //     query: { state: _id }, // Using query for state information
  //   });
  // };
  // const handleEditClick = (id) => {
  //   if (row) {
  //     setOpenCountryId(row);
  //   }
  //   setOpenCreatePartnerCommissionDialog(true);
  // };
  // const handleDeleteConfirmClick = (_id) => {
  //   const credentials = {
  //     dispatch,
  //     saleId: _id,
  //   };
  //   dispatch(deleteSale(credentials));
  // };
  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      partnerCommissionId: id,
      dispatch,
      // confirm.onFalse,
      // Add other necessary properties if needed
    };

    dispatch(deletePartnerCommission(credentials));
    confirm.onFalse();
  };
  // const { data: partnerType } = useGetEncryptLocalData('partnerType');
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
          <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
            {/* {index + 1}    */}
            {(page - 1) * rowsPerPage + index + 1}
          </Typography>
        </TableCell>
        {/* <TableCell>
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
          </TableCell> */}
        {(role === 'super_admin' || role === 'member') && <TableCell>{country?.name}</TableCell>}
        {/* <TableCell>
            <Label
              variant="soft"
              color={
                (sale_status === 'approved' && 'success') ||
                (sale_status === 'processing' && 'warning') ||
                (sale_status === 'overdue' && 'rejected') ||
                'default'
              }
            >
              {sale_status}
            </Label>
          </TableCell> */}
        <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
          {type === 'country_head' && <Chip label="Partner" color="warning" size="small" />}
          {type === 'sub_head' && <Chip label="Sub Partner" color="warning" size="small" />}
          {type === 'affiliate' && <Chip label="Company Promoter" color="warning" size="small" />}
          {type !== 'country_head' && type !== 'sub_head' && type !== 'affiliate' && (
            <Chip label={type?.replace('_', ' ')} color="warning" size="small" />
          )}
        </TableCell>
        <TableCell>{partner_type?.title || 'N/A'}</TableCell>

        <TableCell>
          <Typography variant="caption">{direct_commission} %</Typography>
        </TableCell>
        <TableCell>
          <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
            {hierarchy_commission} %
          </Typography>
        </TableCell>
        {/* <TableCell align="left">
          <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
            {sale_item_type}
          </Typography>
        </TableCell> */}

        <TableCell align="left">
          <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
            {priority}
          </Typography>
        </TableCell>

        {role === 'partner' && (
          <TableCell align="left">
            <Stack direction="row" alignItems="center" justifyContent="end">
              <IconButton size="large" color="inherit" onClick={() => handleEditClick(row)}>
                <Iconify icon="eva:edit-fill" />
              </IconButton>
              <IconButton
                size="large"
                color="error"
                onClick={() => {
                  confirm.onTrue();
                  popover.onClose();
                }}
              >
                <Iconify icon="eva:trash-2-outline" />
              </IconButton>
            </Stack>
          </TableCell>
        )}

        {(role === 'super_admin' || role === 'member') && (
          <TableCell align="right" sx={{ px: 1 }}>
            <IconButton
              disabled={!isUpdateAllowed && !isDeleteAllowed}
              color={popover.open ? 'inherit' : 'default'}
              onClick={popover.onOpen}
            >
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </TableCell>
        )}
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
        {isUpdateAllowed && (
          <MenuItem
            onClick={() => {
              handleEditClick(row);
              popover.onClose();
            }}
          >
            <Iconify icon="solar:pen-bold" />
            Edit
          </MenuItem>
        )}
        <Divider sx={{ borderStyle: 'dashed' }} />
        {isDeleteAllowed && (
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
        )}
      </CustomPopover>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={`Are you sure want to delete '${type}' ?`}
        action={
          <Button variant="contained" color="error" onClick={() => handleDeleteConfirmClick(_id)}>
            Delete
          </Button>
        }
      />
    </>
  );
}

PartnerCommissionTableRow.propTypes = {
  onDeleteRow: PropTypes.func,
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onViewRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
  handleEditClick: PropTypes.any,
  index: PropTypes.any,
  rowsPerPage: PropTypes.any,
  page: PropTypes.any,
  isDeleteAllowed: PropTypes.any,
  isUpdateAllowed: PropTypes.any,
};

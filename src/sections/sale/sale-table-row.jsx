import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
// import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import ListItemText from '@mui/material/ListItemText';
import { Typography, CircularProgress } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
// import { CurrencySwitch } from 'src/hooks/Currency';
import { useGetRoles, useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { fDate, fTime } from 'src/utils/format-time';

import { deleteSale } from 'src/server/api/sale';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function SaleTableRow({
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
  minimal,
  tab,
}) {
  const {
    createdAt,
    total_price,
    status,
    type,
    partner,
    partner_type,
    _id,
    sale_item,
    amount,
    other_product,
    course,
    school,
  } = row;
  // const navigate = useNavigate();

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { data: partnerType } = useGetEncryptLocalData('partnerType');
  const { role } = useGetRoles();
  console.log('tabvalue', tab);
  // const currency = CurrencySwitch();
  // console.log(partnerType === 'country_head');

  // const handleDeleteConfirmClick = (_id) => {
  //   const credentials = {
  //     dispatch,
  //     saleId: _id,
  //   };
  //   dispatch(deleteSale(credentials));
  // };
  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      dispatch,
      saleId: id,
      // Add other necessary properties if needed
    };

    dispatch(deleteSale(credentials));

    // Optionally, close the delete dialog if needed
    // handleCloseDeleteDialog();
  };
  // console.log(currency);

  const getSaleItemDetails = () => {
    switch (type) {
      case 'other':
        return {
          title: other_product?.title,
          subtitle: 'Registration',
        };

      case 'course':
        return {
          title: course?.title,
          subtitle: '',
        };

      case 'school':
        return {
          title: school?.name,
          subtitle: school?.email,
        };

      default:
        return '';
    }
  };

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
            <Typography
              sx={{ textTransform: 'capitalize', marginLeft: '5px', cursor: 'pointer' }}
              variant="caption"
              onClick={() => handleEditClick(row)}
            >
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
          {partnerType === 'country_head' && (tab === 'subpartner' || !tab) && (
            <>
              <TableCell align="left">
                <Link to={paths.dashboard.partner_view(partner?._id)}>
                  <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                    {partner?.name}
                  </Typography>
                </Link>
              </TableCell>
              <TableCell align="left">
                <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                  {partner_type?.title || '---'}
                </Typography>
              </TableCell>
            </>
          )}

          {sale_item?.course && (
            <TableCell align="start" sx={{ textTransform: 'capitalize' }}>
              <Typography
                variant="caption"
                sx={{ textDecoration: 'underline', fontWeight: 600, cursor: 'pointer' }}
                onClick={() => handleEditClick(row)}
              >
                {sale_item?.course?.title}
              </Typography>
              <Typography
                variant="caption"
                sx={{ fontWeight: 600 }}
                onClick={() => handleEditClick(row)}
              >
                {' '}
                ({sale_item?.course?.lab_model?.title})
              </Typography>
            </TableCell>
          )}
          {sale_item?.school && (
            <TableCell align="start" sx={{ textTransform: 'capitalize' }}>
              <Typography
                variant="caption"
                sx={{ textDecoration: 'underline', fontWeight: 600, cursor: 'pointer' }}
                onClick={() => handleEditClick(row)}
              >
                {sale_item?.school?.name}
              </Typography>
              <Typography
                variant="caption"
                sx={{ fontWeight: 600 }}
                onClick={() => handleEditClick(row)}
              >
                {' '}
                ({sale_item?.school?.lab_model?.title})
              </Typography>
            </TableCell>
          )}
          {/* {other_product && ( */}
          <TableCell align="start" sx={{ textTransform: 'capitalize' }}>
            <ListItemText
              primary={getSaleItemDetails()?.title || ''}
              secondary={getSaleItemDetails()?.subtitle ?? ''}
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              secondaryTypographyProps={{
                mt: 0.5,
                component: 'span',
                typography: 'caption',
              }}
            />
          </TableCell>
          {/* // )} */}

          <TableCell align={minimal ? 'left' : 'center'} sx={{ textTransform: 'capitalize' }}>
            {type === 'other' ? 'Other Product' : type}
          </TableCell>

          <TableCell>
            <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
              ₹ {amount}
            </Typography>
          </TableCell>

          <TableCell>
            <Label
              variant="soft"
              color={
                (status === 'approved' && 'success') ||
                (status === 'processing' && 'warning') ||
                (status === 'overdue' && 'rejected') ||
                'default'
              }
            >
              {status}
            </Label>
          </TableCell>

          {role === 'super_admin' && !minimal && (
            <TableCell align="left">
              <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                {partner?.name || '−−−'}
              </Typography>
            </TableCell>
          )}

          {partnerType === 'country_head' && (
            <TableCell>
              <Iconify
                icon="solar:eye-bold"
                onClick={() => handleEditClick(row)}
                sx={{ cursor: 'pointer' }}
              />
            </TableCell>
          )}

          {role === 'super_admin' && (
            <TableCell align="right" sx={{ px: 1 }}>
              {/* <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}> */}
              <Iconify
                icon="solar:eye-bold"
                sx={{ cursor: 'pointer' }}
                onClick={() => handleEditClick(row)}
              />
              {/* </IconButton> */}
            </TableCell>
          )}
        </TableRow>
      )}

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        <MenuItem onClick={() => handleEditClick(row)}>
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem>

        {/* <MenuItem>
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem> */}

        {/* <Divider sx={{ borderStyle: 'dashed' }} /> */}

        {/* <MenuItem
          onClick={() => {
            confirm.onTrue();
            popover.onClose();
          }}
          sx={{ color: 'error.main' }}
        >
          <Iconify icon="solar:trash-bin-trash-bold" />
          Delete
        </MenuItem> */}
      </CustomPopover>

      <ConfirmDialog
        open={confirm.value}
        // open={handleDeleteConfirmClick}
        onClose={confirm.onFalse}
        title="Delete"
        content={`Are you sure want to delete '${total_price}' ?`}
        action={
          <Button
            variant="contained"
            color="error"
            // onClick={onDeleteRow}
            onClick={() => handleDeleteConfirmClick(_id)}
          >
            Delete
          </Button>
        }
      />
    </>
  );
}

SaleTableRow.propTypes = {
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
  minimal: PropTypes.any,
  tab: PropTypes.any,
};

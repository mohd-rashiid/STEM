import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
// import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import ListItemText from '@mui/material/ListItemText';
import { Stack, Typography, CircularProgress } from '@mui/material';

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
  loading,
  colSpan,
  handleEditClick,
  index,
  page,
  rowsPerPage,
  minimal,
  tab,
  isDetailsReadAllowed,
}) {
  const {
    createdAt,
    total_price,
    // status,
    type,
    partner,
    partner_type,
    _id,
    sale_item,
    amount,
    other_product,
    course,
    school,
    total_price_without_tax,
    total_tax_amount,
    tax_percentage,
    total_commission,
  } = row;
  // const navigate = useNavigate();

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { data: partnerType } = useGetEncryptLocalData('partnerType');
  const { role } = useGetRoles();

  // const handleSaleItemName = () =>
  //   other_product?.title || school?.lab_model?.title || course?.title || '---';

  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      dispatch,
      saleId: id,
    };
    dispatch(deleteSale(credentials));
  };

  const getSaleItemDetails = () => {
    switch (type) {
      case 'other':
      case 'partnership':
        return {
          title: other_product?.title,
          subtitle: '',
        };

      case 'course':
        return {
          title: course?.title,
          subtitle: '',
        };

      case 'school':
        return {
          title: school?.lab_model?.title,
          subtitle: '',
        };

      default:
        return '';
    }
  };
  const formatText = (text) =>
    text
      .replace(/_/g, ' ') // Replace underscores with spaces
      .replace(/\b\w/g, (char) => char.toUpperCase());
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
            <TableCell align="left" sx={{ display: 'flex', flexDirection: 'column' }}>
              <Link to={paths.dashboard.partner_view(partner?._id)}>
                <Typography
                  sx={{ textTransform: 'capitalize', fontWeight: 'bold', fontSize: '13px' }}
                  variant="caption"
                >
                  {partner?.name || '---'}
                </Typography>
              </Link>
              <Typography sx={{ textTransform: 'capitalize', mt: 0.5 }} variant="caption">
                {partner_type?.title || partner?.type || '---'}
              </Typography>
            </TableCell>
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
          {/* <TableCell align="start" sx={{ textTransform: 'capitalize' }}>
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
          </TableCell> */}
          {/* // )} */}

          <TableCell align="left" sx={{ textTransform: 'capitalize' }}>
            <Typography variant="body2">
              <ListItemText
                primary={getSaleItemDetails()?.title || ''}
                secondary={getSaleItemDetails()?.subtitle ?? ''}
                primaryTypographyProps={{
                  sx: {
                    maxWidth: 200,
                    wordBreak: 'break-word', // Ensure it wraps inside max-width
                    whiteSpace: 'normal', // Allow wrapping
                  },
                  typography: 'body2',
                }}
                secondaryTypographyProps={{
                  mt: 0.5,
                  component: 'span',
                  typography: 'caption',
                }}
              />
              <Label color={type === 'school' ? 'success' : 'info'}>{type}</Label>
            </Typography>
          </TableCell>

          {role === 'super_admin' && !minimal && (
            <TableCell align="left">
              <Stack spacing={0.5}>
                {' '}
                {/* Reduce spacing */}
                <Typography
                  sx={{
                    textTransform: 'capitalize',
                    fontWeight: 'bold',
                    fontSize: '13px',
                    marginBottom: 0,
                  }}
                  variant="caption"
                >
                  {partner?.name || '---'}
                </Typography>
                <Typography sx={{ textTransform: 'capitalize', marginBottom: 0 }} variant="caption">
                  {partner?.type ? formatText(partner.type) : '---'}
                </Typography>
              </Stack>
            </TableCell>
          )}

          <TableCell align="left">
            <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
              {total_price_without_tax ? `₹${total_price_without_tax?.toFixed(2)}` : '---'}
            </Typography>
          </TableCell>

          <TableCell align="left">
            <Stack direction="row" spacing={0.5}>
              <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                {total_tax_amount ? `₹${total_tax_amount?.toFixed(2)}` : '---'}
              </Typography>
              <Typography variant="caption">
                {total_tax_amount && `(${tax_percentage}%)`}
              </Typography>
            </Stack>
          </TableCell>
          <TableCell>
            <Typography sx={{ textTransform: 'capitalize', fontWeight: 'bold' }} variant="caption">
              ₹ {amount}
            </Typography>
          </TableCell>

          {role === 'super_admin' && (
            <TableCell>
              <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                ₹ {total_commission?.toFixed(2)}
              </Typography>
              {/* <Label
              variant="soft"
              color={
                (status === 'approved' && 'success') ||
                (status === 'processing' && 'warning') ||
                (status === 'overdue' && 'rejected') ||
                'default'
              }
            >
              {status}
            </Label> */}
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
  isDetailsReadAllowed: PropTypes.any,
};

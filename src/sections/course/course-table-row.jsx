import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router';
// eslint-disable-next-line import/no-extraneous-dependencies

import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
// import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import ShareIcon from '@mui/icons-material/Share';
import ListItemText from '@mui/material/ListItemText';
import { Stack, CircularProgress } from '@mui/material';

import * as hooks from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

// import { fDate, fTime } from 'src/utils/format-time';

import { deleteSale } from 'src/server/api/sale';
import noImage from 'src/assets/other/noImage.png';

import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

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
}) {
  const { title, description, images, _id } = row;
  // const navigate = useNavigate();
  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();
  const router = hooks.useRouter();
  // const { enqueueSnackbar } = useSnackbar();
  // const handleEditClick = (_id) => {
  //   navigate(paths.dashboard.sale_view(_id), {
  //     state: _id,
  //   });
  // };
  // eslint-disable-next-line no-shadow
  const handleEditClick = (id) => {
    router.push({
      pathname: paths.dashboard.sale_view(id),
      query: { state: id }, // Using query for state information
    });
  };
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
  // const handleCopy = () => {
  //   // You can add any additional logic here when the link is copied
  //   console.log('Link copied to clipboard');
  //   enqueueSnackbar('Link copied!', { variant: 'success' });
  // };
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
          <TableCell>
            <Stack sx={{ width: '50px', height: '50px' }}>
              {images.length > 0 ? (
                <img
                  src={images[0].url}
                  alt={images[0].alt}
                  style={{
                    width: '50px',
                    height: '50px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                  }}
                />
              ) : (
                <img
                  style={{
                    width: '50px',
                    height: '50px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                  }}
                  src={noImage} // Replace with the path to your default image
                  alt="default img"
                />
              )}
            </Stack>
          </TableCell>
          <TableCell>
            <ListItemText
              primary={title}
              // secondary={total_price}
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              secondaryTypographyProps={{
                mt: 0.5,
                component: 'span',
                typography: 'caption',
              }}
            />
          </TableCell>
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
          <TableCell>
            <ListItemText
              primary={description}
              // secondary={total_price}
              primaryTypographyProps={{ typography: 'body2', noWrap: false }}
              secondaryTypographyProps={{
                mt: 0.5,
                component: 'span',
                typography: 'caption',
              }}
            />
          </TableCell>

          {/* <TableCell>
            <ListItemText
              primary={fDate(updatedAt)}
              secondary={fTime(updatedAt)}
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              secondaryTypographyProps={{
                mt: 0.5,
                component: 'span',
                typography: 'caption',
              }}
            />
          </TableCell> */}
          {role === 'partner' && (
            <>
              <TableCell>
                <Iconify
                  icon="solar:eye-bold"
                  // onClick={() => handleEditClick(row)}
                  sx={{ cursor: 'pointer' }}
                />
              </TableCell>
              <TableCell>
                {/* <CopyToClipboard text={`${paths.auth.course}?ref='12344`} onCopy={handleCopy}> */}
                <Button
                  variant="outlined"
                  color="inherit"
                  size="small"
                  startIcon={<ShareIcon icon="eva:arrow-ios-forward-fill" />}
                  style={{ whiteSpace: 'nowrap', border: 'none', '&:hover': { border: 'none' } }}
                >
                  Share
                </Button>
                {/* </CopyToClipboard> */}
              </TableCell>
            </>
          )}
          {/* <TableCell>
            <CopyToClipboard text={`${paths.auth.course}?ref='12344`} onCopy={handleCopy}>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                endIcon={<Iconify icon="eva:arrow-ios-forward-fill" />}
                style={{ whiteSpace: 'nowrap' }}
              >
                Share Course
              </Button>
            </CopyToClipboard>
          </TableCell> */}

          {role === 'super_admin' && (
            <TableCell align="right" sx={{ px: 1 }}>
              <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
                <Iconify icon="eva:more-vertical-fill" />
              </IconButton>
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
        <MenuItem
          onClick={() => handleEditClick(_id)}
          // onClick={() => {
          //   onViewRow();
          //   popover.onClose();
          // }}
        >
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem>

        {/* <MenuItem>
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem> */}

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
        // open={handleDeleteConfirmClick}
        onClose={confirm.onFalse}
        title="Delete"
        content={`Are you sure want to delete '' ?`}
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

EarningTableRow.propTypes = {
  onDeleteRow: PropTypes.func,
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onViewRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
};

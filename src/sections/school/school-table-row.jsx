import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import { LoadingButton } from '@mui/lab';
import { Tooltip, Typography } from '@mui/material';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';

// import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { fDate, fTime } from 'src/utils/format-time';

import { deleteSchool } from 'src/server/api/school';

import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function SchoolTableRow({
  row,
  selected,
  loading,
  colSpan,
  index,
  page,
  rowsPerPage,
  isDetailsReadAllowed,
  isDeleteAllowed,
}) {
  const { createdAt, name, email, phone, lab_model, partner, _id, country_code } = row;
  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const navigate = useNavigate();
  const { role } = useGetRoles();

  const phoneNumber = country_code ? `+${country_code} ${phone}` : phone;

  const handleCloseDeleteDialog = () => {
    confirm.onFalse();
  };
  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      schoolId: id,
      dispatch,
      handleCloseDeleteDialog,
    };
    dispatch(deleteSchool(credentials));
  };

  const handleViewClick = (id) => {
    navigate(paths.dashboard.school_view(id), {
      state: id,
    });
  };

  console.log('isDetailsReadAllowed', isDetailsReadAllowed);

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

        <TableCell>
          <ListItemText
            primary={name}
            // secondary={total_price}
            primaryTypographyProps={{ typography: 'body2', noWrap: true }}
            secondaryTypographyProps={{
              mt: 0.5,
              component: 'span',
              typography: 'caption',
            }}
          />
        </TableCell>
        <TableCell align="start">{phoneNumber}</TableCell>
        <TableCell align="start">{email}</TableCell>
        <TableCell align="center">{lab_model?.title}</TableCell>
        {(role === 'super_admin' || role === 'member') && (
          <>
            <TableCell align="left">
              <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                {partner?.name}
              </Typography>
            </TableCell>

            <TableCell align="right" sx={{ px: 1 }}>
              <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
                <Iconify icon="eva:more-vertical-fill" />
              </IconButton>
            </TableCell>
          </>
        )}
      </TableRow>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        <Tooltip title={isDetailsReadAllowed ? 'View Details' : "You don't have permission"}>
          <MenuItem disabled={!isDetailsReadAllowed} onClick={() => handleViewClick(_id)}>
            <Iconify icon="solar:eye-bold" />
            View
          </MenuItem>
        </Tooltip>
        <Divider sx={{ borderStyle: 'dashed' }} />

        <Tooltip title={isDeleteAllowed ? 'Delete' : "You don't have permission"}>
          <MenuItem
            disabled={!isDeleteAllowed}
            onClick={() => {
              confirm.onTrue();
              popover.onClose();
            }}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </Tooltip>
      </CustomPopover>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={`Are you sure want to delete '${name}' ?`}
        action={
          <LoadingButton
            variant="contained"
            loading={loading}
            color="error"
            onClick={() => handleDeleteConfirmClick(_id)}
          >
            Delete
          </LoadingButton>
        }
      />
    </>
  );
}

SchoolTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
  index: PropTypes.any,
  rowsPerPage: PropTypes.any,
  page: PropTypes.any,
  isDetailsReadAllowed: PropTypes.any,
  isDeleteAllowed: PropTypes.any,
};

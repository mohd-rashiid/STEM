import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
// import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Tooltip, Divider, Typography, ListItemText } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { fDate, fTime } from 'src/utils/format-time';

import { deleteStudent } from 'src/server/api/student';

import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function StudentTableRow({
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
  tab,
  isDetailsReadAllowed,
  isDeleteAllowed,
}) {
  const { name, phone, email, _id, createdAt, country_code, school, student } = row;

  console.log('school', school);

  // const navigate = useNavigate();
  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();
  const navigate = useNavigate();

  const phoneNumber = country_code ? `+${country_code} ${phone}` : phone;

  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      StudentId: id,
      dispatch,
    };

    dispatch(deleteStudent(credentials));
    confirm.onFalse();
  };
  const handleViewClick = (id) => {
    navigate(paths.dashboard.student_view(id), {
      state: id,
    });
    // handleCloseMenu();
  };

  const getStudentId = () => student?._id || _id;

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
            primary={fDate(tab === 'COURSE' ? row?.start_date : createdAt)}
            secondary={fTime(tab === 'COURSE' ? row?.start_date : createdAt)}
            primaryTypographyProps={{ typography: 'body2', noWrap: true }}
            secondaryTypographyProps={{
              mt: 0.5,
              component: 'span',
              typography: 'caption',
            }}
          />
        </TableCell>

        {tab === 'COURSE' ? (
          <>
            <TableCell align="left">
              <ListItemText
                primary={row?.student?.phone || row?.student?.name || '---'}
                secondary={row?.student?.email}
                primaryTypographyProps={{ typography: 'body2', noWrap: true }}
                secondaryTypographyProps={{
                  mt: 0.5,
                  component: 'span',
                  typography: 'caption',
                }}
              />
            </TableCell>
            <TableCell align="left">
              <Typography variant="body2">{school?.name || '---'}</Typography>
            </TableCell>
            <TableCell align="left">
              <Typography variant="body2">{row?.course?.title || '---'}</Typography>
            </TableCell>
          </>
        ) : (
          <>
            <TableCell>{name || '---'}</TableCell>
            <TableCell>{school?.name || '---'}</TableCell>
            <TableCell align="left">
              <Typography variant="body2">{phoneNumber || '---'}</Typography>
            </TableCell>

            <TableCell align="left">
              <Typography variant="body2">{email || '---'}</Typography>
            </TableCell>
          </>
        )}

        {(role === 'super_admin' || role === 'member') && (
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
        {/* <MenuItem>
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem> */}

        {/* <MenuItem onClick={() => handleEditClick(row)}>
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem> */}
        {/* <MenuItem onClick={() => handleViewClick(getStudentId())}>
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem> */}

        <Tooltip title={isDetailsReadAllowed ? 'View Details' : "You don't have permission"}>
          <span>
            <MenuItem
              disabled={!isDetailsReadAllowed}
              onClick={() => handleViewClick(getStudentId())}
            >
              <Iconify icon="solar:eye-bold" />
              View
            </MenuItem>
          </span>
        </Tooltip>
        <Divider sx={{ borderStyle: 'dashed' }} />

        <Tooltip title={isDeleteAllowed ? 'Delete' : "You don't have permission"}>
          <span>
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
          </span>
        </Tooltip>
      </CustomPopover>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={`Are you sure want to delete '${name}' ?`}
        action={
          <Button variant="contained" color="error" onClick={() => handleDeleteConfirmClick(_id)}>
            Delete
          </Button>
        }
      />
    </>
  );
}

StudentTableRow.propTypes = {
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
  tab: PropTypes.any,
  isDetailsReadAllowed: PropTypes.any,
  isDeleteAllowed: PropTypes.any,
};

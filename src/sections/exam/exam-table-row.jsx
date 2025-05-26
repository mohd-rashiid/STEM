import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Chip, Switch, Tooltip, Typography, ListItemText } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';
// import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { useNavigate } from 'react-router';

import { paths } from 'src/routes/routes/paths';

import { fDate, fTime } from 'src/utils/format-time';

import { deleteExam, updateExamDetails } from 'src/server/api/exam';

import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function ExamTableRow({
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
  isDetailsReadAllowed,
  isUpdateAllowed,
  isDeleteAllowed,
}) {
  const { title, createdAt, description, exam_type, _id, is_active, is_time_limited, duration } =
    row;

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();
  const navigate = useNavigate();
  console.log(role);

  const handleExamTypeColor = (type) => {
    switch (type) {
      case 'school':
        return 'success';
      case 'course':
        return 'warning';
      case 'common':
        return 'secondary';
      default:
        return 'default';
    }
  };

  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      ExamId: id,
      dispatch,
    };

    dispatch(deleteExam(credentials));
    confirm.onFalse();
  };
  const handleViewClick = (id) => {
    navigate(paths.dashboard.exam_view(id), {
      state: id,
    });
    // handleCloseMenu();
  };

  const handleToggleActive = (e, value) => {
    const UpdateCredentials = {
      state: {
        ...row,
        is_active: value,
        course: row?.course?._id,
      },
      ExamId: row?._id,
      dispatch,
    };

    dispatch(updateExamDetails(UpdateCredentials));
  };

  const handleToggleLimit = (e, value) => {
    const UpdateCredentials = {
      state: {
        ...row,
        is_time_limited: value,
        course: row?.course?._id,
      },
      ExamId: row?._id,
      dispatch,
    };

    dispatch(updateExamDetails(UpdateCredentials));
  };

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

        <TableCell>{title}</TableCell>
        <TableCell>
          <Chip
            label={exam_type}
            variant="outlined"
            color={handleExamTypeColor(exam_type) || 'default'}
          />
        </TableCell>
        <TableCell>
          <Switch checked={is_active} onChange={handleToggleActive} />
        </TableCell>
        <TableCell>
          <Switch checked={is_time_limited} onChange={handleToggleLimit} />
        </TableCell>
        <TableCell>{duration ?? '___'}</TableCell>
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
        <TableCell>{description}</TableCell>

        <TableCell align="right" sx={{ px: 1 }}>
          <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>
      {/* )} */}

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        <Tooltip title={isDetailsReadAllowed ? 'View Details' : "You don't have permission"}>
          <span>
            <MenuItem disabled={!isDetailsReadAllowed} onClick={() => handleViewClick(_id)}>
              <Iconify icon="solar:eye-bold" />
              View
            </MenuItem>
          </span>
        </Tooltip>

        <Tooltip title={isUpdateAllowed ? 'Edit' : "You don't have permission"}>
          <span>
            <MenuItem disabled={!isUpdateAllowed} onClick={() => handleEditClick(row)}>
              <Iconify icon="solar:pen-bold" />
              Edit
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
        content={`Are you sure want to delete '${title}' ?`}
        action={
          <Button variant="contained" color="error" onClick={() => handleDeleteConfirmClick(_id)}>
            Delete
          </Button>
        }
      />
    </>
  );
}

ExamTableRow.propTypes = {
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
  isDetailsReadAllowed: PropTypes.any,
  isUpdateAllowed: PropTypes.any,
  isDeleteAllowed: PropTypes.any,
};

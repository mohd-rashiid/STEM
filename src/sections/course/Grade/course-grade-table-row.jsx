import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Box, Switch, Tooltip, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
// import { useGetRoles } from 'src/hooks/useHandleSessions';

import { deleteCourseGrade, updateCourseGradeStatus } from 'src/server/api/courses';

import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

export default function CourseGradeTableRow({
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
  sort,
  isDetailsReadAllowed,
  isDeleteAllowed,
  isUpdateAllowed,
}) {
  const { title, _id, is_active } = row;

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  // const { role } = useGetRoles();

  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      gradeId: id,
      dispatch,
    };

    dispatch(deleteCourseGrade(credentials));
    confirm.onFalse();
  };

  const handleToggleActive = (e) => {
    const UpdateCredentials = {
      gradeId: _id,
      dispatch,
    };

    dispatch(updateCourseGradeStatus(UpdateCredentials));
  };

  return (
    <>
      <TableRow hover selected={selected}>
        <TableCell>
          <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
            {(page - 1) * rowsPerPage + index + 1}
          </Typography>
        </TableCell>

        <TableCell sx={{ textDecoration: 'none' }}>
          {title}
        </TableCell>

        <TableCell align="left">
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="start"
            width="54px"
          >
            <Switch checked={is_active} onChange={handleToggleActive} />
            <Typography textAlign="center" variant="caption">
              {is_active ? 'Published' : 'Draft'}
            </Typography>
          </Box>
        </TableCell>

        <TableCell align="right" sx={{ px: 1 }}>
          <Tooltip title="More actions">
            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        <Tooltip title={isUpdateAllowed ? 'Edit Grade' : "You don't have permission"}>
          <span>
            <MenuItem
              disabled={!isUpdateAllowed}
              onClick={() => {
                handleEditClick(row);
                popover.onClose();
              }}
            >
              <Iconify icon="solar:pen-bold" />
              Edit
            </MenuItem>
          </span>
        </Tooltip>

        <Tooltip title={isDeleteAllowed ? 'Delete Grade' : "You don't have permission"}>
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

CourseGradeTableRow.propTypes = {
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
  sort: PropTypes.any,
  isDetailsReadAllowed: PropTypes.any,
  isDeleteAllowed: PropTypes.any,
  isUpdateAllowed: PropTypes.any,
};

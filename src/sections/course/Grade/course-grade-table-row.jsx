import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Box, Switch, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';
// import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

// import { fDate, fTime } from 'src/utils/format-time';

import { Link } from 'react-router-dom';

import { deleteCourseGrade, updateCourseGradeStatus } from 'src/server/api/courses';

import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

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
}) {
  const { title, _id, is_active } = row;

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();
  console.log(role);

  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      gradeId: id,
      dispatch,
    };

    dispatch(deleteCourseGrade(credentials));
    confirm.onFalse();
  };

  const handleToggleActive = (e, value) => {
    console.log('value=>', e.target.checked);

    const UpdateCredentials = {
      // state: {
      //   is_active: e.target.checked,
      // },
      gradeId: _id,
      dispatch,
    };

    dispatch(updateCourseGradeStatus(UpdateCredentials));
  };

  return (
    <>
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

        <TableCell
          component={Link}
          // to={paths.dashboard.course_view(_id)}
          sx={{
            textDecoration: 'none',
          }}
        >
          {title}
        </TableCell>
        {/* <TableCell
          // component={Link}
          // to={paths.dashboard.course_view(_id)}
          sx={{
            textDecoration: 'none',
          }}
        >
          {priority}
        </TableCell> */}

        <TableCell align="left">
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="start"
            width="54px"
          >
            <Switch checked={is_active} onChange={(e) => handleToggleActive(e)} />
            <Typography textAlign="center" variant="caption">
              {is_active ? 'Published' : 'Draft'}
            </Typography>
          </Box>
        </TableCell>

        <TableCell align="right" sx={{ px: 1 }}>
          <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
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
};

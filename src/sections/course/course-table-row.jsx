import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Box, Stack, Switch, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';
// import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { useNavigate } from 'react-router';

import { paths } from 'src/routes/routes/paths';

// import { fDate, fTime } from 'src/utils/format-time';

import { Link } from 'react-router-dom';

import { deleteCourse, hardDeleteCourse, updateCourseDetails } from 'src/server/api/courses';

import defaultImage from 'src/assets/other/noImage.png';

import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function CourseTableRow({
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
  const { title, _id, is_active, price, offer_price, base_price } = row;

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();
  const navigate = useNavigate();
  console.log(role);

  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      CourseId: id,
      dispatch,
    };

    dispatch(deleteCourse(credentials));
    confirm.onFalse();
  };

  // const handleHardDelete = (id) => {
  //   const credentials = {
  //     CourseId: id,
  //     dispatch,
  //   };

  //   dispatch(hardDeleteCourse(credentials));
  //   confirm.onFalse();
  // };

  const handleViewClick = (id) => {
    navigate(paths.dashboard.course_view(id), {
      state: id,
    });
    // handleCloseMenu();
  };

  const handleToggleActive = (e, value) => {
    const UpdateCredentials = {
      state: {
        title: row?.title,
        is_active: value,
      },
      CourseId: _id,
      dispatch,
    };

    dispatch(updateCourseDetails(UpdateCredentials));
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
        {/* <TableCell>
          {images.length > 0 && images[0]?.url.length > 0 ? (
            <img
              src={images[0]?.url}
              alt="Course"
              style={{ width: '50px', height: '50px', objectFit: 'cover' }}
            />
          ) : (
            <img
              src={defaultImage}
              alt="Default "
              style={{ width: '50px', height: '50px', objectFit: 'cover' }}
            />
          )}
        </TableCell> */}
        <TableCell
          component={Link}
          sx={{
            textDecoration: 'none',
          }}
          to={paths.dashboard.course_view(_id)}
        >
          {title}
        </TableCell>

        <TableCell>₹{base_price}</TableCell>
        <TableCell>
          <Stack direction="row" alignItems="center" spacing={1}>
            {offer_price > 0 && (
              <Typography
                variant="caption"
                sx={{ color: 'text.secondary', textDecoration: 'line-through' }}
              >
                ₹{price}
              </Typography>
            )}
            <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
              ₹{offer_price > 0 ? offer_price : price}
            </Typography>
          </Stack>
        </TableCell>
        <TableCell>
          {/* <Stack
            sx={{
              backgroundColor: is_paid ? '#22C55E' : '#637381',
              color: 'white',
              borderRadius: '6px',
              textAlign: 'center',
              display: 'inline-block',
              padding: '4px 18px',
            }}
          >
            <Typography fontSize={12} fontWeight={700}>
              {is_paid ? 'Paid' : 'Unpaid'}
            </Typography>
          </Stack> */}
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
        {/* <TableCell sx={{ maxWidth: '400px' }}>
          <TextMaxLine line={3} variant="caption">
            {description}
          </TextMaxLine>
        </TableCell> */}

        {/* <TableCell sx={{ whiteSpace: "nowrap" }}>{row?.class
          ?.title || '---'}</TableCell> */}

        {/* <TableCell>{lab_model?.title || '---'}</TableCell> */}

        <TableCell>
          <Box display="flex" flexDirection="column" alignItems="start" justifyContent="start">
            <Switch checked={is_active} onChange={(e) => handleToggleActive(e)} />
            <Typography variant="caption">{is_active ? 'Published' : 'Draft'}</Typography>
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
        <MenuItem onClick={() => handleViewClick(_id)}>
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem>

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

        {/* {sort === 'deleted' ? (
          <MenuItem
            onClick={() => {
              popover.onClose();
              handleDeleteConfirmClick(_id);
            }}
            sx={{ color: 'warning.main' }}
          >
            <Iconify icon="pajamas:repeat" />
            Restore
          </MenuItem>
        ) : (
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
        {sort === 'deleted' && (
          <MenuItem
            onClick={() => {
              handleHardDelete(_id);
              popover.onClose();
            }}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="ph:warning-octagon-fill" />
            Hard Delete
          </MenuItem>
        )} */}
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

CourseTableRow.propTypes = {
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

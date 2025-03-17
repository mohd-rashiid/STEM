import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Stack, Switch, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';
// import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { useNavigate } from 'react-router';

import { Box, Stack, Switch, TableRow, TableCell, IconButton, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

// import { useBoolean } from 'src/hooks/use-boolean';

import { useState } from 'react';

import { updateCourseDetails } from 'src/server/api/courses';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
// import { usePopover } from 'src/components/custom-popover';

export default function CourseTableRow({
  row,
  selected,
  onSelectRow,
  handleEditClick,
  index,
  page,
  rowsPerPage,
  sort,
  setSort,
}) {
  const { title, _id, is_active, price, offer_price, base_price, is_academy_course, lab_model } =
    row;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  // const confirm = useBoolean();
  // const popover = usePopover();

  const [isActive, setIsActive] = useState(is_active);

  const handleToggleActive = (e) => {
    const newActiveState = !isActive; // Toggle the state
    setIsActive(newActiveState); // Update UI immediately

    const UpdateCredentials = {
      state: { title: row?.title, is_active: newActiveState },
      CourseId: _id,
      dispatch,
    };
    dispatch(updateCourseDetails(UpdateCredentials));
  };

  const handleViewClick = (id) => {
    navigate(paths.dashboard.course_view(id));
  };

  return (
    <TableRow hover selected={selected}>
      <TableCell>
        <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
          {(page - 1) * rowsPerPage + index + 1}
        </Typography>
      </TableCell>

      <TableCell>{title}</TableCell>
      {(sort === 'academy_course' || sort === 'all') && (
        <>
          <TableCell>{base_price ? `₹${base_price}` : '---'}</TableCell>{' '}
          <TableCell>
            <Stack direction="row" alignItems="center" spacing={1}>
              {offer_price > 0 && (
                <Typography
                  variant="caption"
                  sx={{ color: 'text.secondary', textDecoration: 'line-through' }}
                >
                  {price ? `₹${price}` : '---'}
                </Typography>
              )}
              <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                {offer_price ? `₹${offer_price}` : '---'}
              </Typography>

            </Stack>
          </TableCell>
        </>
      )}
      <TableCell align="left">
        <Stack sx={{ alignItems: 'left' }}>
          <Label
            color={is_academy_course ? 'info' : 'default'}
            sx={{
              borderRadius: '6px',
              padding: '4px 8px',
              width: 'fit-content',

            )}
            <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
              ₹{offer_price > 0 ? offer_price : price}
            </Typography>
          </Stack>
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
        <TableCell sx={{ maxWidth: '400px' }}>
          <TextMaxLine line={3} variant="caption">
            {description}
          </TextMaxLine>
        </TableCell>

        {/* <TableCell sx={{ whiteSpace: "nowrap" }}>{row?.class
          ?.title || '---'}</TableCell> */}

        <TableCell>{lab_model?.title || '---'}</TableCell>

        <TableCell>
          <Switch checked={is_active} onChange={handleToggleActive} />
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

        {/* {sort === 'deleted' ? (
          <MenuItem
            onClick={() => {
              popover.onClose();
              handleDeleteConfirmClick(_id);

            }}
          >
            {is_academy_course ? 'Academy' : 'Lab Model'}
          </Label>
          {!is_academy_course && (
            <Typography
              variant="caption"
              sx={{ fontSize: '12px', fontWight: 400, ml: 1.5, mt: 0.5 }}
            >
              {lab_model?.title}
            </Typography>
          )}
        </Stack>
      </TableCell>
      <TableCell>
        <Stack flexDirection="column" alignItems="center">
          <Switch checked={is_active} onChange={handleToggleActive} />
          <Box
            sx={{
              width: '100%',
              textAlign: 'center',
            }}
          >
            <Typography variant="caption">{is_active ? 'Published' : 'Draft'}</Typography>
          </Box>
        </Stack>
      </TableCell>

      <TableCell align="left" sx={{ px: 1 }}>
        <IconButton onClick={() => handleEditClick(row)} sx={{ color: 'gray', ml: 1 }}>
          <Iconify icon="solar:pen-bold" />
        </IconButton>
        <IconButton onClick={() => handleViewClick(_id)} sx={{ color: 'gray' }}>
          <Iconify icon="solar:eye-bold" />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}

CourseTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  onSelectRow: PropTypes.func,
  handleEditClick: PropTypes.func,
  index: PropTypes.number,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  sort: PropTypes.string,
  setSort: PropTypes.func,
};

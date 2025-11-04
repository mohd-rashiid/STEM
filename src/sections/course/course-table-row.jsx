import { useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import { Stack, Switch, Tooltip, TableRow, TableCell, IconButton, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { updateCourseDetails } from 'src/server/api/courses';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';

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
  isDetailsReadAllowed,
  isDeleteAllowed,
  isUpdateAllowed,
}) {
  const {
    title,
    _id,
    is_active,
    price,
    offer_price,
    course_type,
    base_price,
    is_academy_course,
    lab_model,
    platform,
  } = row;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isActive, setIsActive] = useState(is_active);

  const handleToggleActive = () => {
    const newActiveState = !isActive;
    setIsActive(newActiveState);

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

  const handlePlatformName = (platformName) => {
    if (platformName === 'ACADEMY') {
      return 'Academy';
    }
    if (platformName === 'SCHOOL') {
      return 'School';
    }
    if (platformName === 'STEM_CENTER') {
      return 'Stem Center';
    }
    return '';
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
          <TableCell>{base_price ? `₹${base_price}` : '---'}</TableCell>
          <TableCell>
            <Stack direction="row" alignItems="center" spacing={1}>
              {course_type === 'FREE' && is_academy_course ? (
                <>
                  <Typography
                    variant="caption"
                    sx={{ color: 'text.secondary', textDecoration: 'line-through' }}
                  >
                    {price ? `₹${price}` : '---'}
                  </Typography>
                  <Label color="success">Free</Label>
                </>
              ) : (
                <>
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
                </>
              )}
            </Stack>
          </TableCell>
        </>
      )}

      <TableCell align="left">
        <Stack sx={{ alignItems: 'flex-start' }} spacing={0.5}>
          <Label
            color={is_academy_course ? 'info' : 'default'}
            sx={{
              borderRadius: '6px',
              padding: '4px 8px',
              width: 'fit-content',
            }}
          >
            {is_academy_course ? 'Academy' : 'Lab Model'}
          </Label>
          {!is_academy_course && (
            <Typography
              variant="caption"
              sx={{
                fontSize: '12px',
                fontWeight: 400,
                mt: 0.5,
              }}
            >
              {lab_model?.title}
            </Typography>
          )}
        </Stack>
      </TableCell>
      <TableCell>
        <Stack direction="column" spacing={1}>
          {platform?.length > 0
            ? platform?.map((i, key) => (
                <Label
                  key={key}
                  color="warning"
                  sx={{
                    borderRadius: '6px',
                    padding: '4px 8px',
                    width: 'fit-content',
                    textTransform: 'capitalize',
                  }}
                >
                  {handlePlatformName(i)}
                </Label>
              ))
            : '---'}
        </Stack>
      </TableCell>

      <TableCell align="right">
        <Tooltip title={isUpdateAllowed ? '' : "You don't have permission"}>
          <Stack flexDirection="column" alignItems="start" justifyContent="flex-start">
            <Switch disabled={!isUpdateAllowed} checked={isActive} onChange={handleToggleActive} />
            <Typography sx={{ width: '55px', textAlign: 'center' }} variant="caption">
              {isActive ? 'Published' : 'Draft'}
            </Typography>
          </Stack>
        </Tooltip>
      </TableCell>

      <TableCell align="left" sx={{ px: 1 }}>
        <Tooltip title={isUpdateAllowed ? 'Edit Category' : "You don't have permission"}>
          <span>
            <IconButton
              disabled={!isUpdateAllowed}
              onClick={() => handleEditClick(row)}
              sx={{ color: 'gray', ml: 1 }}
            >
              <Iconify icon="solar:pen-bold" />
            </IconButton>
          </span>
        </Tooltip>

        <Tooltip title={isDetailsReadAllowed ? 'View Details' : "You don't have permission"}>
          <span>
            <IconButton
              disabled={!isDetailsReadAllowed}
              onClick={() => handleViewClick(_id)}
              sx={{ color: 'gray' }}
            >
              <Iconify icon="solar:eye-bold" />
            </IconButton>
          </span>
        </Tooltip>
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
  isDetailsReadAllowed: PropTypes.any,
  isDeleteAllowed: PropTypes.any,
  isUpdateAllowed: PropTypes.any,
};

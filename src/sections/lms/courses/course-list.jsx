import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import { Stack } from '@mui/material';
import Pagination from '@mui/material/Pagination';

import CourseItem from './course-item';

// ----------------------------------------------------------------------

export default function CourseList({
  course,
  page,
  setPage,
  total,
  settingsDetails,
  handileSetPage,
}) {
  const totalPages = Math.ceil(total / 12);

  return (
    <>
      {course?.length > 0 && (
        <Stack sx={{ display: 'flex', justifyContent: 'flex', alignItems: 'center', mt: 5, mb: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handileSetPage}
            className="custom-pagination"
          />
        </Stack>
      )}
      <Box
        gap={3}
        sx={{ mb: 7 }}
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(1, 1fr)',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)',
        }}
      >
        {course?.map((item) =>
          item.is_active ? (
            <CourseItem key={item._id} settingsDetails={settingsDetails} course={item} />
          ) : null
        )}
      </Box>
    </>
  );
}

CourseList.propTypes = {
  course: PropTypes.array,
  page: PropTypes.number,
  total: PropTypes.number,
  setPage: PropTypes.func,
  handileSetPage: PropTypes.any,
  settingsDetails: PropTypes.object,
};

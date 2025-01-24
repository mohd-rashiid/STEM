import PropTypes from 'prop-types';

import { Box, List, Stack, ListItem, Typography, ListItemText } from '@mui/material';

const Sidebar = ({ courseCategoriesList, setSelectedCourseCategory }) => {
  const categoryList = courseCategoriesList?.courseCategories || [];

  const courses = [...categoryList];

  return (
    <Box
      sx={{
        height: { md: 560 },
        py: { xs: 10, md: 0 },
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Stack
        variant="permanent"
        anchor="left"
        sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
          },
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ padding: '16px', color: 'gray' }}>
            Select your courses
          </Typography>
          <List>
            {courses.map((course, index) => (
              <ListItem key={index}>
                <ListItemText
                  sx={{
                    color: '#1A447B',
                    cursor: 'pointer',
                    '&:hover': {
                      color: '#0F305D',
                    },
                  }}
                  primary={course.title}
                  onClick={() =>
                    setSelectedCourseCategory({
                      title: course?.title,
                      _id: course?._id,
                    })
                  }
                />
              </ListItem>
            ))}
          </List>
        </Box>
      </Stack>
    </Box>
  );
};

export default Sidebar;

Sidebar.propTypes = {
  courseCategoriesList: PropTypes.any,
  setSelectedCourseCategory: PropTypes.any,
};



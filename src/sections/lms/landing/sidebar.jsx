import PropTypes from 'prop-types';
import { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { Box, List, Stack, ListItem, Typography, ListItemText } from '@mui/material';

const Sidebar = ({ courseCategoriesList, setSelectedCourseCategory }) => {
  const categoryList = courseCategoriesList?.courseCategories || [];
  const courses = [...categoryList];

  const location = useLocation();
  const hasScrolled = useRef(false);

  const handleScroll = () => {
    if (!hasScrolled.current) {
      const scrollAmount = window.innerHeight * 0.97;
      window.scrollBy({
        top: scrollAmount,
        behavior: 'smooth',
      });
      hasScrolled.current = true;
    }
  };

  useEffect(() => {
    if (location?.state) {
      setTimeout(() => {
        handleScroll();
      }, 500);
    }
  }, [location?.state]);

  const handleSelectCategories = (course) => {
    setSelectedCourseCategory(course);
    setTimeout(() => {
      handleScroll();
    }, 500);
  };

  return (
    <Box
      sx={{
        py: { xs: 10, md: 0 },
        overflow: 'hidden',
        position: 'sticky',
        top: 120,
        zIndex: 1,
      }}
    >
      <Stack
        sx={{
          width: 240,
          flexShrink: 0,
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ padding: '16px', color: 'gray' }}>
            Select your courses
          </Typography>
          <List>
            {courses.map((course, index) => (
              <ListItem key={index} onClick={() => handleSelectCategories(course)}>
                <ListItemText
                  primary={course.title}
                  sx={{
                    color: '#1A447B',
                    cursor: 'pointer',
                    '&:hover': {
                      color: '#0F305D',
                    },
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      </Stack>
    </Box>
  );
};

Sidebar.propTypes = {
  courseCategoriesList: PropTypes.shape({
    courseCategories: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string.isRequired,
      })
    ),
  }),
  setSelectedCourseCategory: PropTypes.func.isRequired,
};

export default Sidebar;

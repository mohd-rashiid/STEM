import PropTypes from 'prop-types';
import { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { Box, List, Stack, ListItem, Typography, ListItemText } from '@mui/material';

const Sidebar = ({ courseCategoriesList, setSelectedCourseCategory }) => {
  const categoryList = courseCategoriesList?.courseCategories || [];
  const courses = [...categoryList];

  const location = useLocation();
  const isAtTop = useRef(true);

  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    // Check if the window is at the top
    if (scrollY === 0) {
      isAtTop.current = true;
    } else {
      isAtTop.current = false;
    }

    // Scroll only if the window is at the top
    if (isAtTop.current) {
      const scrollAmount = window.innerHeight * 0.8;
      window.scrollBy({
        top: scrollAmount,
        behavior: 'smooth',
      });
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
       
        top: 120,
        zIndex: 1,
        mb: 6,
        maxHeight: '100vh',
        overflowY: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
          display: 'none',
        },
      }}
    >
      <Stack>
        <Box>
          <Typography variant="h6" sx={{ paddingLeft: '13px', color: 'gray' }}>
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

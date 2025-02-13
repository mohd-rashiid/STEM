import { useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { TextField } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';

import { searchCourseState } from 'src/server/store/courses';

import Iconify from 'src/components/iconify';

function CourseSearchBar() {
  const dispatch = useDispatch();
  const location = useLocation();
  const tableSection = useRef(null);
  const hasScrolled = useRef(false);
  const isAtTop = useRef(true);

  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    if (scrollY === 0) {
      isAtTop.current = true;
    } else {
      isAtTop.current = false;
    }

    if (isAtTop.current && !hasScrolled.current) {
      const scrollAmount = window.innerHeight * 0.80;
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

  const handleSearch = (value) => {
    dispatch(searchCourseState({ search: value }));
    hasScrolled.current = false;

    setTimeout(() => {
      handleScroll();
    }, 500); 
  };

  return (
    <Box sx={{ width: '50%' }}>
      <Stack direction="row" alignItems="center" sx={{ width: '100%' }}>
        <TextField
          size="small"
          fullWidth
          onClick={handleScroll}
          placeholder="Search a Course"
          onChange={(e) => handleSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <IconButton>
                  <Iconify icon="eva:search-fill" />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Stack>

      {/* Target section to scroll to */}
      <div ref={tableSection}>
        {/* Render your search results or table here */}
        {/* Example: */}
        {/* <SearchResults /> */}
      </div>
    </Box>
  );
}

export default CourseSearchBar;
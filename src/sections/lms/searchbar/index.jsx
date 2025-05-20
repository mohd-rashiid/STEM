import { useLocation } from 'react-router-dom';
import { useRef, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  Box,
  Select,
  MenuItem,
  TextField,
  IconButton,
  FormControl,
  InputAdornment,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { getAllPublicCourseGradeList } from 'src/server/api/courses';
import { gradeCourseState, searchCourseState } from 'src/server/store/courses';

import Iconify from 'src/components/iconify';
import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';

function CourseSearchBar() {
  const dispatch = useDispatch();
  const location = useLocation();
  const tableSection = useRef(null);
  const hasScrolled = useRef(false);
  const { isMobile } = useDevice();

  const isAtTop = useRef(true);

  const { gradeList } = useSelector((state) => ({
    loading: state.Course.loading,
    gradeList: state.Course.gradeList,
  }));

  const [searchValue, setSearchValue] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('All Grades');

  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    isAtTop.current = scrollY === 0;

    if (isAtTop.current && !hasScrolled.current) {
      window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
      hasScrolled.current = true;
    }
  };

  useEffect(() => {
    if (location.pathname === `${paths.public.academy_landing}/home`) {
      dispatch(getAllPublicCourseGradeList({ dispatch }));
    }
  }, [dispatch, location.pathname]);

  useEffect(() => {
    if (location?.state) {
      setTimeout(() => {
        handleScroll();
      }, 500);
    }
  }, [location?.state]);

  const handleSearch = (value) => {
    setSearchValue(value);
    dispatch(searchCourseState({ search: value }));
    hasScrolled.current = false;

    setTimeout(() => {
      handleScroll();
    }, 500);
  };

  const handleGradeChange = (event) => {
    const selectedgrade = event.target.value;
    setSelectedGrade(selectedgrade);

    dispatch(gradeCourseState({ grade: selectedgrade === 'All Grades' ? '' : selectedgrade }));

    hasScrolled.current = false;

    setTimeout(() => {
      handleScroll();
    }, 500);
  };

  return (
    <Box sx={{ px: isMobile ? 3 : 0, width: '100%', maxWidth: 600 }}>
      {' '}
      <TextField
        size="small"
        fullWidth
        value={searchValue}
        onClick={handleScroll}
        placeholder="Search a Course"
        onChange={(e) => handleSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start" sx={{ pl: 1, alignItems: 'center' }}>
              <FormControl size="small" sx={{ minWidth: 100, mt: '4px' }}>
                <Select
                  value={selectedGrade}
                  onChange={handleGradeChange}
                  displayEmpty
                  variant="standard"
                  disableUnderline
                  sx={{
                    fontSize: '0.875rem',
                    lineHeight: '1.5',
                  }}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        width: 150,
                      },
                    },
                  }}
                >
                  <MenuItem value="All Grades">All Grades</MenuItem>
                  {gradeList?.grades?.map((grade) => (
                    <MenuItem key={grade._id} value={grade._id}>
                      {grade.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton>
                <Iconify icon="eva:search-fill" />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
      {/* Target section to scroll to */}
      <div ref={tableSection}>{/* Render search results or course table */}</div>
    </Box>
  );
}

export default CourseSearchBar;

import { useDispatch } from 'react-redux';
// import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
// import List from '@mui/material/List';
import Stack from '@mui/material/Stack';
import { TextField } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';

// import { getAllPublicCourses } from 'src/server/api/courses';
import { searchCourseState } from 'src/server/store/courses';

import Iconify from 'src/components/iconify';
// import Scrollbar from 'src/components/scrollbar';
// import SearchNotFound from 'src/components/search-not-found';

// import ResultItem from './result-item';

// ----------------------------------------------------------------------

function CourseSearchBar() {
  const dispatch = useDispatch();



  // const [searchQuery, setSearchQuery] = useState('');

  // Function to handle input changes
  // const handleSearch = useCallback((event) => {
  //   setSearchQuery(event.target.value);
  // }, []);

  const handleSearch = (value) => {
    dispatch(searchCourseState({ search: value }));
  };


  // useEffect(() => {
  //   const fetchCourses = async () => {
  //     const credentials = {
  //       page: 1,
  //       limit: 8,
  //       search: searchQuery.trim(),
  //       dispatch,
  //       labModel: '',
  //       currentClass: '',
  //     };
  //     dispatch(getAllPublicCourses(credentials));
  //   };

  //   if (searchQuery.trim()) {
  //     fetchCourses();
  //   }
  // }, [dispatch, searchQuery]);

  // const notFound = courseList?.total <= 0;

  // Render search results
  // const renderItems = () => (
  //   <List disablePadding>
  //     {courseList?.courses?.map((item) => {
  //       const { title, _id } = item;
  //       return (
  //         <ResultItem
  //           title={title}
  //           key={_id}
  //           groupLabel={searchQuery}
  //           onClickItem={() => console.log(`Course clicked: ${_id}`)}
  //         />
  //       );
  //     })}
  //   </List>
  // );

  return (
    <Box sx={{ width: '50%' }}>
      {/* Search Input */}
      <Stack direction="row" alignItems="center" sx={{ width: '100%' }}>
        <TextField
          size="small"
          fullWidth
          placeholder="Search a Course"
          // value={searchQuery}
          onChange={(e) => handleSearch (e.target.value)}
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

      {/* Search Results */}
      {/* <Scrollbar sx={{ mt: 2, maxHeight: 400 }}>
        {notFound ? <SearchNotFound query={searchQuery} sx={{ py: 3 }} /> : renderItems()}
      </Scrollbar> */}
    </Box>
  );
}

export default CourseSearchBar;

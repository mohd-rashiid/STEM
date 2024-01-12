import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { useSnackbar } from 'notistack';

import { bgGradient } from 'src/theme/css';
import { Button, Card, Grid } from '@mui/material';
import { Link } from 'react-router-dom';
import CopyToClipboard from 'react-copy-to-clipboard';
import { paths } from 'src/routes/routes/paths';
import Iconify from 'src/components/iconify';
import product from 'src/assets/Dashboard/product.png';
import { getAllCourses } from 'src/server/api/courses';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { useState } from 'react';
import CourseTableToolbar from './course-table-toolbar';

// ----------------------------------------------------------------------

export default function AppWelcome({
  title,
  description,
  address,
  details,
  action,
  img,
  ...other
}) {
  const theme = useTheme();
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();

  const { loading, courseList } = useSelector((state) => ({
    loading: state.Course.loading,
    courseList: state.Course.courses,
  }));
  const [searchText, setSearchText] = useState();
  console.log(courseList);
  const handleCopy = () => {
    // You can add any additional logic here when the link is copied
    console.log('Link copied to clipboard');
    enqueueSnackbar('Link copied!', { variant: 'success' });
  };
  useEffect(() => {
    const credentials = {
      page: '',
      limit: 5,
      search: searchText || '',
      school: '',
      dispatch,
    };
    dispatch(getAllCourses(credentials));
  }, [dispatch, searchText]);

  return (
    <Card sx={{ width: '100%' }}>
      <Grid sx={{ position: 'relative' }}>
        <Grid
          spacing={1}
          sx={{
            backgroundColor: 'transparent',
            padding: '1rem',
          }}
        >
          <Stack sx={{ justifyContent: 'space-between', flexDirection: 'row' }}>
            <Grid sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography
                sx={{ color: 'black', fontSize: '18px', fontWeight: '700', marginBottom: '2rem' }}
              >
                All Courses
              </Typography>
            </Grid>
            <Grid>
              <CourseTableToolbar
                filters=""
                isSearchAvailable
                onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
                dateFilter=""
              />
            </Grid>
          </Stack>

          {courseList?.courses &&
            courseList.courses.map((course, index) => (
              <Stack
                key={index}
                sx={{ justifyContent: 'space-between', flexDirection: 'row', marginBottom: '1rem' }}
              >
                <Grid sx={{ display: 'flex', flexDirection: 'row' }}>
                  <Grid>
                    <img src={product} alt="course img" />
                  </Grid>
                  <Grid sx={{ ml: '10px', display: 'flex', alignItems: 'center' }}>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'black',
                      }}
                    >
                      {course?.title}
                    </Typography>
                  </Grid>
                </Grid>
                <Grid>
                  <CopyToClipboard
                    text={`${paths.auth.course}?ref=${course?._id}`}
                    onCopy={handleCopy}
                  >
                    <Button
                      variant="outlined"
                      color="inherit"
                      size="small"
                      endIcon={<Iconify icon="eva:arrow-ios-forward-fill" />}
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      Share Course
                    </Button>
                  </CopyToClipboard>
                </Grid>
              </Stack>
            ))}
        </Grid>
      </Grid>
    </Card>
  );
}

AppWelcome.propTypes = {
  img: PropTypes.node,
  action: PropTypes.node,
  title: PropTypes.string,
  description: PropTypes.string,
  address: PropTypes.string,
  details: PropTypes.string,
};

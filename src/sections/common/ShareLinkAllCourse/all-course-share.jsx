import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { useSnackbar } from 'notistack';

import { bgGradient } from 'src/theme/css';
import { Box, Button, Card, Grid } from '@mui/material';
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
import { TableNoData } from 'src/components/table';
import noImage from 'src/assets/other/noImage.png';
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

  const { loading, courseList, partnerDetails } = useSelector((state) => ({
    loading: state.Course.loading,
    courseList: state.Course.courses,
    partnerDetails: state.partner.profile,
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
  const canReset = false;
  const notFound = (!courseList?.courses?.length && canReset) || !courseList?.courses?.length;
  console.log(partnerDetails?.partner_code);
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
                    {/* <img src={product} alt="course img" /> */}
                    {course?.images && course.images.length > 0 ? (
                      <img
                        style={{ width: '48px', height: '48px', borderRadius: '15px' }}
                        src={course.images[0].url}
                        alt="course img"
                      />
                    ) : (
                      <img
                        style={{ width: '48px', height: '48px', borderRadius: '15px' }}
                        src={noImage} // Replace with the path to your default image
                        alt="default img"
                      />
                    )}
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
                    text={`${partnerDetails?.partner_code}?ref=${course?._id}`}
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
          {notFound && (
            <Stack sx={{ alignItems: 'center', justifyContent: 'center' }}>
              {/* <TableNoData sx={{ width: '100%' }} notFound={notFound} /> */}
              <Box
                // notFound={notFound}
                component="img"
                alt="empty content"
                src={'/assets/icons/empty/ic_content.svg'}
                sx={{ width: 1, maxWidth: 160 }}
              />
              <Typography
                variant="h6"
                component="span"
                sx={{ mt: 1, color: 'text.disabled', textAlign: 'center' }}
              >
                No Data
              </Typography>
            </Stack>
          )}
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

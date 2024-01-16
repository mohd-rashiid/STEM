import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useState, useEffect } from 'react';
import CopyToClipboard from 'react-copy-to-clipboard';
import { useDispatch, useSelector } from 'react-redux';

import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { Box, Card, Grid, Button } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import noImage from 'src/assets/other/noImage.png';
import { getAllCourses } from 'src/server/api/courses';

import Iconify from 'src/components/iconify';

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
                Latest Courses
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
                sx={{
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                  marginBottom: '1.7rem',
                }}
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
                    text={`${course?._id}?ref=${partnerDetails?.partner_code}`}
                    onCopy={handleCopy}
                  >
                    <Button
                      variant="outlined"
                      color="inherit"
                      size="small"
                      sx={{
                        whiteSpace: 'nowrap',
                        borderRadius: '500px',
                        '&:hover': {
                          backgroundColor: 'rgba(5, 153, 64, 0.09)',
                          border: '1px solid rgba(5, 153, 64, 0.32)',
                          color: '#059940',
                        },
                      }}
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
                src="/assets/icons/empty/ic_content.svg"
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
